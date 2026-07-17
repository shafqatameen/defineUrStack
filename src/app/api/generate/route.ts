import { NextResponse } from 'next/server';
import JSZip from 'jszip';
import fs from 'fs';
import path from 'path';
import { z } from 'zod';
import { rateLimit } from '@/lib/rate-limit';

// Strict input validation schema
const GenerateSchema = z.object({
  projectName: z.string()
    .min(1)
    .max(50)
    .regex(/^[a-zA-Z0-9_-]+$/, 'Project name must be alphanumeric with dashes/underscores only'),
  dbProvider: z.enum(['postgresql', 'mysql', 'sqlite', 'mongodb', 'sqlserver']),
  port: z.string().regex(/^\d{2,5}$/, 'Port must be a valid number'),
  concurrentUsers: z.number().int().min(1).max(1_000_000),
});

export async function POST(req: Request) {
  try {
    // Rate limiting
    const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1';
    const { success: allowed } = rateLimit(ip, 10, 60_000); // 10 per minute
    if (!allowed) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    // Validate input
    const body = await req.json();
    const parsed = GenerateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid input. Please check your parameters.' },
        { status: 400 }
      );
    }

    const { projectName, dbProvider, port, concurrentUsers } = parsed.data;

    const zip = new JSZip();
    const templatesDir = path.join(process.cwd(), 'templates');

    // Helper to read and replace template variables
    const processTemplate = (fileName: string, replacements: Record<string, string>) => {
      let content = fs.readFileSync(path.join(templatesDir, fileName), 'utf-8');
      for (const [key, value] of Object.entries(replacements)) {
        content = content.replaceAll(`{{${key}}}`, value);
      }
      return content;
    };

    // 1. Dockerfile
    const dockerfile = processTemplate('Dockerfile', { PORT: port });
    zip.file('Dockerfile', dockerfile);

    // 2. docker-compose.yml — use placeholder credentials, NOT hardcoded passwords
    const dockerCompose = processTemplate('docker-compose.yml', {
      PORT: port,
      DB_USER: '${DB_USER:-admin}',
      DB_PASS: '${DB_PASS:-CHANGE_ME_BEFORE_DEPLOY}',
      DB_NAME: `${projectName}_db`,
    });
    zip.file('docker-compose.yml', dockerCompose);

    // 3. schema.prisma
    const schema = processTemplate('schema.prisma', { DB_PROVIDER: dbProvider });
    zip.file('prisma/schema.prisma', schema);

    // 4. Prometheus config
    const prometheus = processTemplate('prometheus.yml', {
      PROJECT_NAME: projectName,
      PORT: port,
    });
    zip.file('monitoring/prometheus.yml', prometheus);

    // 5. Backup Script — use env var references, NOT hardcoded passwords
    const pgDump = processTemplate('pg_dump.sh', {
      DB_NAME: `${projectName}_db`,
      DB_USER: '${DB_USER:-admin}',
      DB_PASS: '${DB_PASS:-CHANGE_ME_BEFORE_DEPLOY}',
      S3_BUCKET_NAME: `${projectName}-backups`,
    });
    zip.file('scripts/pg_dump.sh', pgDump);

    // 6. Nginx config
    const rateL = Math.ceil(concurrentUsers / 10);
    const burstLimit = Math.ceil(concurrentUsers * 1.5);
    const nginx = processTemplate('nginx.conf', {
      PORT: port,
      RATE_LIMIT: rateL.toString(),
      BURST_LIMIT: burstLimit.toString(),
    });
    zip.file('nginx/nginx.conf', nginx);

    // 7. .env.example so users know what vars to set
    zip.file('.env.example', `DB_USER=admin\nDB_PASS=\nDATABASE_URL=\n`);

    // Generate zip buffer
    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });

    // Sanitized project name for Content-Disposition header
    return new NextResponse(new Uint8Array(zipBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="${projectName}-stack.zip"`,
      },
    });

  } catch (error) {
    // NEVER expose internal error details to the client
    console.error('Error generating stack:', error);
    return NextResponse.json(
      { error: 'An internal error occurred. Please try again.' },
      { status: 500 }
    );
  }
}
