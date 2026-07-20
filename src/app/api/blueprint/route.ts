import { NextResponse } from 'next/server';
import { allOptionsMap, StackOption } from '@/modules/builder/lib/stackConfig';
import { getIntegrationOption, integrationCategories } from '@/modules/builder/lib/integrationConfig';

export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { projectName, appType, tier, selections, integrations, healthScore, archSummary } = payload;

    if (!process.env.OPENROUTER_API_KEY) {
      return NextResponse.json({ error: 'OPENROUTER_API_KEY is not configured in .env' }, { status: 500 });
    }

    // --- 1. GATHER DETERMINISTIC DATA ---
    const allNpmPackages: string[] = [];
    const allEnvVars: string[] = [];
    
    // Process Stack Selections
    const stackItems: { category: string; label: string; npm: string[] }[] = [];
    if (selections) {
      for (const [key, value] of Object.entries(selections)) {
        const option = allOptionsMap[value as string] as StackOption | undefined;
        if (option) {
          stackItems.push({
            category: key,
            label: option.label,
            npm: option.npmPackages || []
          });
          if (option.npmPackages) allNpmPackages.push(...option.npmPackages);
        }
      }
    }

    // Process Integrations
    const integrationItems: { category: string; label: string; setup: string; env: string[]; docs: string; npm: string[] }[] = [];
    if (integrations) {
      for (const [catId, optId] of Object.entries(integrations)) {
        const category = integrationCategories.find(c => c.id === catId);
        const option = getIntegrationOption(catId, optId as string);
        if (category && option) {
          integrationItems.push({
            category: category.title,
            label: option.label,
            setup: option.setupNote,
            env: option.envVars,
            docs: option.docsUrl,
            npm: option.npmPackages || []
          });
          if (option.envVars) allEnvVars.push(...option.envVars);
          if (option.npmPackages) allNpmPackages.push(...option.npmPackages);
        }
      }
    }

    // --- 2. BUILD DETERMINISTIC SECTIONS ---
    
    let deterministicMd = `# 🤖 AI System Prompt — ${projectName || 'Untitled Project'}\n\n`;
    deterministicMd += `> You are an expert full-stack developer. This document is your COMPLETE\n`;
    deterministicMd += `> specification. Follow it EXACTLY. Do not deviate. Do not suggest alternatives.\n`;
    deterministicMd += `> Every technology choice has already been made. Your job is to BUILD, not advise.\n`;
    deterministicMd += `>\n`;
    deterministicMd += `> RULES:\n`;
    deterministicMd += `> - Never ask "which framework should I use?" — it's all decided below.\n`;
    deterministicMd += `> - Use ONLY the packages listed in the Package Manifest.\n`;
    deterministicMd += `> - Follow the Directory Structure exactly.\n`;
    deterministicMd += `> - All ENV variables are listed — create a .env.example with them.\n`;
    deterministicMd += `> - When the user says "build this", start from Section 5 (Bootstrap).\n\n`;

    deterministicMd += `## 1. Project Identity\n`;
    deterministicMd += `- **Name**: ${projectName || 'Untitled Project'}\n`;
    deterministicMd += `- **Type**: ${appType || 'Unknown'}\n`;
    deterministicMd += `- **Tier**: ${tier || 'Unknown'}\n`;
    deterministicMd += `- **Scale**: ${archSummary ? \`DAU: \${archSummary.dau} · Peak RPS: \${archSummary.peakRps} · Storage: \${archSummary.annualStorageTB}TB · SLA: \${archSummary.sla}\` : 'Unknown'}\n`;
    deterministicMd += `- **Stack Health**: ${healthScore}/150\n\n`;

    deterministicMd += `## 2. Tech Stack\n\n`;
    deterministicMd += `| Layer | Technology |\n`;
    deterministicMd += `|---|---|\n`;
    stackItems.forEach(item => {
      deterministicMd += `| **${item.category}** | ${item.label} |\n`;
    });
    deterministicMd += `\n`;

    deterministicMd += `## 3. Package Manifest\n\n`;
    deterministicMd += `### Core Dependencies\n`;
    const uniquePackages = [...new Set(allNpmPackages)];
    if (uniquePackages.length > 0) {
      deterministicMd += `\`\`\`bash\nnpm install ${uniquePackages.join(' ')}\n\`\`\`\n\n`;
    } else {
      deterministicMd += `*No specific NPM packages mapped yet.*\n\n`;
    }

    deterministicMd += `## 4. 3rd Party Integrations\n\n`;
    if (integrationItems.length > 0) {
      integrationItems.forEach(item => {
        deterministicMd += `### ${item.category} — ${item.label}\n`;
        deterministicMd += `- **Packages**: \`${item.npm.join('\`, \`') || 'None'}\`\n`;
        deterministicMd += `- **Setup**: ${item.setup}\n`;
        deterministicMd += `- **ENV Variables**: \`${item.env.join('\`, \`')}\`\n`;
        deterministicMd += `- **Docs**: [${item.docs}](${item.docs})\n\n`;
      });
    } else {
      deterministicMd += `*None selected.*\n\n`;
    }

    deterministicMd += `## 5. Environment Variables Template\n\n`;
    deterministicMd += `Create a \`.env.example\` file with:\n\n`;
    deterministicMd += `\`\`\`env\n`;
    deterministicMd += `# Database\nDATABASE_URL=""\n\n`;
    if (allEnvVars.length > 0) {
      deterministicMd += `# Integrations\n`;
      allEnvVars.forEach(v => {
        deterministicMd += `${v}=""\n`;
      });
    }
    deterministicMd += `\`\`\`\n\n`;

    // --- 3. PROMPT AI FOR DYNAMIC SECTIONS ---

    const aiPrompt = `You are an expert Solutions Architect. We are generating an AI System Prompt document for a non-technical user to feed into another AI (like Cursor/Claude) to build a project.
I have already generated Sections 1 through 5 (Project Identity, Tech Stack, Packages, Integrations, ENVs).
You must generate the REMAINING sections (6 through 11).

### The Stack Context:
Project Type: ${appType}
Stack Details:
${stackItems.map(i => `- ${i.category}: ${i.label}`).join('\n')}

### Requirements:
Generate ONLY the following Markdown sections. DO NOT wrap your response in \`\`\`markdown. DO NOT output Sections 1-5. Start exactly at Section 6.
Make the output highly technical, directive, and structured as an actionable prompt for another AI to execute.

## 6. Project Bootstrap
List the exact sequence of terminal commands (npx create-..., npm install, etc.) the AI should run to initialize this exact stack combination.

## 7. Directory Structure
Show the exact file tree conventions the AI must follow for this specific framework combination.

## 8. Database & ORM Setup
Show a starter schema or exact initialization steps if applicable to this stack.

## 9. Authentication Setup
Show exact setup patterns (middleware, providers) if auth is selected.

## 10. Coding Conventions
List 5-8 strict rules the AI must follow when writing code for this specific framework (e.g. "Use Server Actions for mutations", "Use Zod for validation").

## 11. ⚠️ Common Pitfalls
List 3 critical warnings or known issues with this specific combination of technologies that the AI must avoid.
`;

    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': \`Bearer \${process.env.OPENROUTER_API_KEY}\`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'DefineUrStack Builder',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o-mini',
        messages: [{ role: 'user', content: aiPrompt }],
        temperature: 0.2,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(\`OpenRouter API error: \${res.status} \${errorText}\`);
    }

    const data = await res.json();
    let aiMarkdown = data.choices?.[0]?.message?.content;

    if (!aiMarkdown) {
      throw new Error('Failed to generate markdown from AI');
    }

    // --- 4. COMBINE AND RETURN ---
    // Remove potential markdown wrappers the AI might have still included
    aiMarkdown = aiMarkdown.replace(/^\`\`\`markdown\\n/i, '').replace(/\`\`\`$/i, '');

    const finalMarkdown = deterministicMd + aiMarkdown;

    return NextResponse.json({ markdown: finalMarkdown });

  } catch (error: any) {
    console.error('Blueprint Generation Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
