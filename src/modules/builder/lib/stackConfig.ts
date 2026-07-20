export type Tag = 'js' | 'node' | 'sql' | 'nosql' | 'python' | 'go' | 'react' | 'vue' | 'ruby' | 'php' | 'csharp' | 'serverless' | 'java' | 'mobile' | 'ios' | 'android' | 'cross-platform' | 'tailwind' | 'vercel' | 'cloudflare' | 'aws' | 'vm' | 'docker' | 'k8s';

export type CompatTier = 'excellent' | 'limited' | 'incompatible' | 'neutral';

export interface StackOption {
  id: string;
  label: string;
  tags: Tag[];
  npmPackages?: string[];
}

export interface ConfigItem {
  id: string;
  title: string;
  required: boolean;
  description: string;
  label: string;
  placeholder: string;
  options: StackOption[];
}

export const webFrontendOptions: StackOption[] = [
  { id: 'nextjs', label: 'Next.js', tags: ['js', 'react', 'node'], npmPackages: ['next', 'react', 'react-dom'] },
  { id: 'nuxt', label: 'Nuxt', tags: ['js', 'vue', 'node'], npmPackages: ['nuxt', 'vue'] },
  { id: 'sveltekit', label: 'SvelteKit', tags: ['js', 'node'], npmPackages: ['@sveltejs/kit', 'svelte'] },
  { id: 'remix', label: 'Remix', tags: ['js', 'react', 'node'], npmPackages: ['@remix-run/react', 'react', 'react-dom'] },
  { id: 'astro', label: 'Astro', tags: ['js', 'node'], npmPackages: ['astro'] },
  { id: 'angular', label: 'Angular', tags: ['js'], npmPackages: ['@angular/core'] },
  { id: 'solidjs', label: 'Solid.js', tags: ['js'], npmPackages: ['solid-js'] },
  { id: 'qwik', label: 'Qwik', tags: ['js'], npmPackages: ['@builder.io/qwik'] },
  { id: 'vitereact', label: 'Vite + React', tags: ['js', 'react'], npmPackages: ['vite', 'react', 'react-dom'] },
  { id: 'vitevue', label: 'Vite + Vue', tags: ['js', 'vue'], npmPackages: ['vite', 'vue'] },
];

export const webBackendOptions: StackOption[] = [
  { id: 'express', label: 'Express (Node.js)', tags: ['js', 'node'] },
  { id: 'nestjs', label: 'NestJS (Node.js)', tags: ['js', 'node'] },
  { id: 'fastapi', label: 'FastAPI (Python)', tags: ['python'] },
  { id: 'django', label: 'Django (Python)', tags: ['python'] },
  { id: 'gin', label: 'Gin (Go)', tags: ['go'] },
  { id: 'rails', label: 'Ruby on Rails', tags: ['ruby'] },
  { id: 'laravel', label: 'Laravel (PHP)', tags: ['php'] },
  { id: 'springboot', label: 'Spring Boot (Java)', tags: ['java'] },
  { id: 'fastify', label: 'Fastify (Node.js)', tags: ['js', 'node'] },
  { id: 'bunelysia', label: 'Elysia (Bun)', tags: ['js'] },
  { id: 'aspnet', label: 'ASP.NET Core (C#)', tags: ['csharp'] },
  { id: 'serverless', label: 'Serverless Functions', tags: ['serverless'] },
  { id: 'nextjsroutes', label: 'Next.js API Routes', tags: ['js', 'node', 'react'] },
];

export const databaseOptions: StackOption[] = [
  { id: 'postgresql', label: 'PostgreSQL', tags: ['sql'], npmPackages: ['pg'] },
  { id: 'mysql', label: 'MySQL', tags: ['sql'], npmPackages: ['mysql2'] },
  { id: 'sqlite', label: 'SQLite', tags: ['sql'], npmPackages: ['sqlite3'] },
  { id: 'mongodb', label: 'MongoDB', tags: ['nosql'], npmPackages: ['mongodb'] },
  { id: 'redis', label: 'Redis (Cache/DB)', tags: ['nosql'], npmPackages: ['redis'] },
  { id: 'supabase', label: 'Supabase', tags: ['sql'], npmPackages: ['@supabase/supabase-js'] },
  { id: 'neon', label: 'Neon (Serverless Postgres)', tags: ['sql', 'serverless'], npmPackages: ['@neondatabase/serverless'] },
  { id: 'planetscale', label: 'PlanetScale (MySQL)', tags: ['sql', 'serverless'], npmPackages: ['@planetscale/database'] },
  { id: 'turso', label: 'Turso (SQLite)', tags: ['sql', 'serverless'], npmPackages: ['@libsql/client'] },
  { id: 'cockroachdb', label: 'CockroachDB', tags: ['sql'] },
  { id: 'dynamodb', label: 'DynamoDB', tags: ['nosql', 'serverless'] },
];

export const ormOptions: StackOption[] = [
  { id: 'prisma', label: 'Prisma', tags: ['js', 'node', 'sql'], npmPackages: ['prisma', '@prisma/client'] },
  { id: 'drizzle', label: 'Drizzle ORM', tags: ['js', 'node', 'sql'], npmPackages: ['drizzle-orm', 'drizzle-kit'] },
  { id: 'typeorm', label: 'TypeORM', tags: ['js', 'node', 'sql'], npmPackages: ['typeorm', 'reflect-metadata'] },
  { id: 'mongoose', label: 'Mongoose', tags: ['js', 'node', 'nosql'], npmPackages: ['mongoose'] },
  { id: 'sequelize', label: 'Sequelize', tags: ['js', 'node', 'sql'], npmPackages: ['sequelize'] },
  { id: 'sqlalchemy', label: 'SQLAlchemy', tags: ['python', 'sql'] },
  { id: 'gorm', label: 'GORM', tags: ['go', 'sql'] },
  { id: 'hibernate', label: 'Hibernate', tags: ['java', 'sql'] },
  { id: 'activerecord', label: 'ActiveRecord', tags: ['ruby', 'sql'] },
];

export const authOptions: StackOption[] = [
  { id: 'nextauth', label: 'Auth.js (NextAuth)', tags: ['js', 'node', 'react'], npmPackages: ['next-auth'] },
  { id: 'clerk', label: 'Clerk', tags: ['js', 'react'], npmPackages: ['@clerk/nextjs'] },
  { id: 'supabaseauth', label: 'Supabase Auth', tags: ['js', 'sql'], npmPackages: ['@supabase/supabase-js', '@supabase/ssr'] },
  { id: 'firebaseauth', label: 'Firebase Auth', tags: ['js', 'nosql'], npmPackages: ['firebase'] },
  { id: 'lucia', label: 'Lucia', tags: ['js', 'node'], npmPackages: ['lucia', 'oslo'] },
  { id: 'betterauth', label: 'Better Auth', tags: ['js', 'node'], npmPackages: ['better-auth'] },
  { id: 'kinde', label: 'Kinde', tags: ['js'], npmPackages: ['@kinde-oss/kinde-auth-nextjs'] },
  { id: 'workos', label: 'WorkOS', tags: ['js'], npmPackages: ['@workos-inc/authkit-nextjs'] },
];

export const stylingOptions: StackOption[] = [
  { id: 'tailwind', label: 'Tailwind CSS', tags: ['tailwind'], npmPackages: ['tailwindcss', 'postcss', 'autoprefixer'] },
  { id: 'shadcn', label: 'shadcn/ui', tags: ['react', 'tailwind'], npmPackages: ['lucide-react', 'clsx', 'tailwind-merge', 'class-variance-authority'] },
  { id: 'radix', label: 'Radix UI', tags: ['react'], npmPackages: ['@radix-ui/react-primitives'] },
  { id: 'antdesign', label: 'Ant Design', tags: ['react'], npmPackages: ['antd'] },
  { id: 'mantine', label: 'Mantine', tags: ['react'], npmPackages: ['@mantine/core', '@mantine/hooks'] },
  { id: 'daisyui', label: 'DaisyUI', tags: ['tailwind'], npmPackages: ['daisyui'] },
  { id: 'emotion', label: 'Emotion (CSS-in-JS)', tags: ['react', 'js'], npmPackages: ['@emotion/react', '@emotion/styled'] },
  { id: 'cssmodules', label: 'CSS Modules', tags: [] },
  { id: 'unocss', label: 'UnoCSS', tags: ['tailwind'], npmPackages: ['unocss'] },
];

export const stateOptions: StackOption[] = [
  { id: 'zustand', label: 'Zustand', tags: ['react', 'js'], npmPackages: ['zustand'] },
  { id: 'redux', label: 'Redux Toolkit', tags: ['react', 'js'], npmPackages: ['@reduxjs/toolkit', 'react-redux'] },
  { id: 'jotai', label: 'Jotai', tags: ['react', 'js'], npmPackages: ['jotai'] },
  { id: 'context', label: 'React Context', tags: ['react'] },
  { id: 'tanstackquery', label: 'TanStack Query', tags: ['react', 'js'], npmPackages: ['@tanstack/react-query'] },
  { id: 'swr', label: 'SWR', tags: ['react', 'js'], npmPackages: ['swr'] },
  { id: 'valtio', label: 'Valtio', tags: ['react', 'js'], npmPackages: ['valtio'] },
  { id: 'recoil', label: 'Recoil', tags: ['react', 'js'], npmPackages: ['recoil'] },
  { id: 'xstate', label: 'XState', tags: ['js'], npmPackages: ['xstate', '@xstate/react'] },
];

export const getWebConfigItems = (tier: 'hobbyist' | 'production'): ConfigItem[] => [
  {
    id: 'frontend', title: 'Frontend Framework', required: true,
    description: 'The core technology for your user interface.',
    label: 'Framework', placeholder: 'Select a framework',
    options: webFrontendOptions
  },
  {
    id: 'backend', title: 'Backend / API Layer', required: true,
    description: 'Where your business logic and API endpoints live.',
    label: 'Backend', placeholder: 'Select a backend',
    options: webBackendOptions
  },
  {
    id: 'database', title: 'Database', required: true,
    description: 'Primary data storage solution.',
    label: 'Database', placeholder: 'Select a database',
    options: databaseOptions
  },
  {
    id: 'orm', title: 'ORM / Database Client', required: false,
    description: 'How your backend interacts with the database.',
    label: 'ORM', placeholder: 'Select an ORM',
    options: ormOptions
  },
  {
    id: 'auth', title: 'Authentication', required: false,
    description: 'User identity and access management.',
    label: 'Provider', placeholder: 'Select auth provider',
    options: authOptions
  },
  {
    id: 'styling', title: 'Styling & UI', required: false,
    description: 'How you style your components.',
    label: 'Styling', placeholder: 'Select styling approach',
    options: stylingOptions
  },
  {
    id: 'state', title: 'State Management', required: false,
    description: 'Client-side data and state handling.',
    label: 'Library', placeholder: 'Select state library',
    options: stateOptions
  },
];

export const cloudProviderOptions: StackOption[] = [
  { id: 'aws', label: 'AWS', tags: ['aws'] },
  { id: 'gcp', label: 'Google Cloud (GCP)', tags: [] },
  { id: 'azure', label: 'Microsoft Azure', tags: [] },
  { id: 'vercel', label: 'Vercel', tags: ['vercel', 'serverless'] },
  { id: 'netlify', label: 'Netlify', tags: ['serverless'] },
  { id: 'cloudflare', label: 'Cloudflare', tags: ['cloudflare', 'serverless'] },
  { id: 'digitalocean', label: 'DigitalOcean', tags: ['vm'] },
  { id: 'flyio', label: 'Fly.io', tags: ['docker'] },
  { id: 'railway', label: 'Railway', tags: ['docker'] },
  { id: 'render', label: 'Render', tags: ['docker'] },
  { id: 'hetzner', label: 'Hetzner', tags: ['vm'] },
];

export const computeOptions: StackOption[] = [
  { id: 'ec2', label: 'EC2 (VM)', tags: ['vm', 'aws'] },
  { id: 'lambda', label: 'Lambda (Serverless)', tags: ['serverless', 'aws'] },
  { id: 'cloudrun', label: 'Cloud Run (Container)', tags: ['docker'] },
  { id: 'ecs', label: 'ECS / Fargate', tags: ['docker', 'aws'] },
  { id: 'appengine', label: 'App Engine', tags: [] },
  { id: 'vercelfunc', label: 'Vercel Functions', tags: ['serverless', 'vercel'] },
  { id: 'netlifyfunc', label: 'Netlify Functions', tags: ['serverless'] },
  { id: 'cfworkers', label: 'Cloudflare Workers', tags: ['serverless', 'cloudflare'] },
  { id: 'baremetal', label: 'Bare Metal', tags: ['vm'] },
  { id: 'vps', label: 'VPS (e.g. Droplet)', tags: ['vm'] },
];

export const webServerOptions: StackOption[] = [
  { id: 'nginx', label: 'Nginx', tags: ['vm'] },
  { id: 'apache', label: 'Apache', tags: ['vm'] },
  { id: 'caddy', label: 'Caddy', tags: ['vm'] },
  { id: 'traefik', label: 'Traefik', tags: ['docker'] },
  { id: 'nowebserver', label: 'None (Serverless handles it)', tags: ['serverless'] },
];

export const containerizationOptions: StackOption[] = [
  { id: 'docker', label: 'Docker', tags: ['docker'] },
  { id: 'podman', label: 'Podman', tags: ['docker'] },
  { id: 'nocontainer', label: 'None', tags: [] },
];

export const orchestrationOptions: StackOption[] = [
  { id: 'k8s', label: 'Kubernetes (self-managed)', tags: ['k8s', 'docker'] },
  { id: 'eks', label: 'AWS EKS', tags: ['k8s', 'docker', 'aws'] },
  { id: 'gke', label: 'Google GKE', tags: ['k8s', 'docker'] },
  { id: 'aks', label: 'Azure AKS', tags: ['k8s', 'docker'] },
  { id: 'dockerswarm', label: 'Docker Swarm', tags: ['docker'] },
  { id: 'noorchestration', label: 'None', tags: [] },
];

export const cicdOptions: StackOption[] = [
  { id: 'githubactions', label: 'GitHub Actions', tags: [] },
  { id: 'gitlabci', label: 'GitLab CI', tags: [] },
  { id: 'circleci', label: 'CircleCI', tags: [] },
  { id: 'jenkins', label: 'Jenkins', tags: [] },
  { id: 'bitrise', label: 'Bitrise (Mobile)', tags: ['mobile'] },
  { id: 'fastlane', label: 'Fastlane', tags: ['mobile'] },
  { id: 'renderauto', label: 'Render auto-deploy', tags: [] },
  { id: 'vercelauto', label: 'Vercel auto-deploy', tags: ['vercel'] },
];

export const cdnOptions: StackOption[] = [
  { id: 'cfcdn', label: 'Cloudflare', tags: [] },
  { id: 'cloudfront', label: 'AWS CloudFront', tags: ['aws'] },
  { id: 'vercelcdn', label: 'Vercel Edge Network', tags: ['vercel'] },
  { id: 'fastly', label: 'Fastly', tags: [] },
  { id: 'azurecdn', label: 'Azure CDN', tags: [] },
  { id: 'bunnycdn', label: 'BunnyCDN', tags: [] },
];

export const monitoringOptions: StackOption[] = [
  { id: 'datadog', label: 'Datadog', tags: [] },
  { id: 'newrelic', label: 'New Relic', tags: [] },
  { id: 'grafana', label: 'Grafana + Prometheus', tags: [] },
  { id: 'sentry', label: 'Sentry', tags: [] },
  { id: 'logtail', label: 'Logtail (Better Stack)', tags: [] },
  { id: 'axiom', label: 'Axiom', tags: [] },
  { id: 'opentelemetry', label: 'OpenTelemetry', tags: [] },
  { id: 'cloudwatch', label: 'AWS CloudWatch', tags: ['aws'] },
];

export const iacOptions: StackOption[] = [
  { id: 'terraform', label: 'Terraform', tags: [] },
  { id: 'pulumi', label: 'Pulumi', tags: [] },
  { id: 'awscdk', label: 'AWS CDK', tags: ['aws'] },
  { id: 'cloudformation', label: 'CloudFormation', tags: ['aws'] },
  { id: 'noiac', label: 'None', tags: [] },
];

export const getServerConfigItems = (tier: 'hobbyist' | 'production'): ConfigItem[] => [
  { id: 'cloud_provider', title: 'Cloud Provider', required: true, description: 'Where your app lives', label: 'Provider', placeholder: 'Select Provider', options: cloudProviderOptions },
  { id: 'compute', title: 'Compute / Runtime', required: true, description: 'How it runs (VM, container, serverless, edge)', label: 'Compute', placeholder: 'Select Compute', options: computeOptions },
  { id: 'web_server', title: 'Web Server', required: true, description: 'Reverse proxy / HTTP server', label: 'Server', placeholder: 'Select Web Server', options: webServerOptions },
  { id: 'containerization', title: 'Containerization', required: true, description: 'Docker, Podman, none', label: 'Container', placeholder: 'Select Container', options: containerizationOptions },
  { id: 'orchestration', title: 'Orchestration', required: false, description: 'Kubernetes, ECS, Docker Swarm, none', label: 'Orchestration', placeholder: 'Select Orchestrator', options: orchestrationOptions },
  { id: 'cicd', title: 'CI/CD Pipeline', required: true, description: 'Automated build + deploy', label: 'CI/CD', placeholder: 'Select CI/CD', options: cicdOptions },
  { id: 'cdn', title: 'CDN / Edge', required: false, description: 'Content delivery + caching layer', label: 'CDN', placeholder: 'Select CDN', options: cdnOptions },
  { id: 'monitoring', title: 'Monitoring & Logging', required: false, description: 'Observability stack', label: 'Monitoring', placeholder: 'Select Monitoring', options: monitoringOptions },
  { id: 'iac', title: 'Infrastructure as Code', required: false, description: 'How infra is provisioned', label: 'IaC', placeholder: 'Select IaC', options: iacOptions },
];

export const getAppConfigItems = (tier: 'hobbyist' | 'production'): ConfigItem[] => [
  { id: 'framework', title: 'App Framework', required: true, description: 'Core framework for building the app', label: 'Framework', placeholder: 'Select framework', options: [{ id: 'reactnative', label: 'React Native (Expo)', tags: ['js', 'react', 'mobile', 'cross-platform'] }, { id: 'flutter', label: 'Flutter', tags: ['mobile', 'cross-platform'] }, { id: 'swift', label: 'SwiftUI (iOS Native)', tags: ['ios', 'mobile'] }] },
  { id: 'backend', title: 'Backend Services (BaaS)', required: false, description: 'Hosted backend for your app', label: 'Backend', placeholder: 'Select backend', options: [{ id: 'supabase', label: 'Supabase', tags: ['sql'] }, { id: 'firebase', label: 'Firebase', tags: ['nosql'] }, { id: 'custom', label: 'Custom API', tags: [] }] },
  { id: 'database', title: 'Local Database', required: false, description: 'On-device storage', label: 'Database', placeholder: 'Select local DB', options: [{ id: 'sqlite', label: 'SQLite', tags: ['sql', 'mobile'] }, { id: 'watermelon', label: 'WatermelonDB', tags: ['js', 'sql'] }, { id: 'realm', label: 'Realm', tags: ['nosql', 'mobile'] }] },
  { id: 'auth', title: 'Authentication', required: false, description: 'User login and identity', label: 'Provider', placeholder: 'Select auth provider', options: [{ id: 'firebaseauth', label: 'Firebase Auth', tags: ['nosql'] }, { id: 'supabaseauth', label: 'Supabase Auth', tags: ['sql'] }, { id: 'clerk', label: 'Clerk', tags: ['js'] }] },
];


// --- COMPATIBILITY LOGIC ---

type CompatRules = {
  incompatibleWith?: string[]; 
  requiresTags?: Tag[];        
  conflictsWithTags?: Tag[];   
};

const compatMatrix: Record<string, CompatRules> = {
  // Server Compatibility Rules
  'vercel': { requiresTags: ['vercel'], incompatibleWith: ['nginx', 'caddy', 'apache', 'traefik', 'terraform', 'awscdk', 'cloudformation', 'k8s', 'eks', 'gke', 'aks', 'dockerswarm', 'docker', 'podman', 'ec2', 'ecs', 'vps', 'baremetal'] },
  'cloudflare': { requiresTags: ['cloudflare'], incompatibleWith: ['k8s', 'eks', 'gke', 'aks', 'dockerswarm', 'ec2', 'ecs', 'vps', 'baremetal', 'docker', 'podman'] },
  'aws': { requiresTags: ['aws'] },
  
  'nowebserver': { requiresTags: ['serverless'] },
  'nginx': { requiresTags: ['vm'] },
  'caddy': { requiresTags: ['vm'] },
  'apache': { requiresTags: ['vm'] },
  
  'noorchestration': { incompatibleWith: ['k8s', 'eks', 'gke', 'aks', 'dockerswarm'] },
  'nocontainer': { incompatibleWith: ['k8s', 'eks', 'gke', 'aks', 'dockerswarm', 'cloudrun', 'ecs'] },
  
  'docker': { requiresTags: ['docker'] },
  'podman': { requiresTags: ['docker'] },
  
  'vercelauto': { requiresTags: ['vercel'] },
  
  // Previous rules
  'mongoose': { incompatibleWith: ['postgresql', 'mysql', 'sqlite', 'supabase', 'neon', 'planetscale', 'turso', 'cockroachdb'], requiresTags: ['nosql'] },
  'prisma': { incompatibleWith: ['dynamodb'], requiresTags: ['sql'] },
  'drizzle': { incompatibleWith: ['mongodb', 'dynamodb'], requiresTags: ['sql'] },
  'sqlalchemy': { requiresTags: ['python'] },
  'gorm': { requiresTags: ['go'] },
  'hibernate': { requiresTags: ['java'] },
  'activerecord': { requiresTags: ['ruby'] },
  'typeorm': { requiresTags: ['sql'] },
  'sequelize': { incompatibleWith: ['mongodb', 'dynamodb'], requiresTags: ['sql'] },
  
  'planetscale': { incompatibleWith: ['postgresql', 'sqlite', 'mongodb', 'dynamodb'] },
  
  'nextjsroutes': { requiresTags: ['react'] },

  'shadcn': { requiresTags: ['react', 'tailwind'] },
  'daisyui': { requiresTags: ['tailwind'] },

  'zustand': { requiresTags: ['react'] },
  'redux': { requiresTags: ['react'] },
  'jotai': { requiresTags: ['react'] },
  'context': { requiresTags: ['react'] },
  'valtio': { requiresTags: ['react'] },
  'recoil': { requiresTags: ['react'] },
  
  'nextauth': { requiresTags: ['react'] },
  'clerk': { requiresTags: ['react'] },
};


const getAllOptions = (): Record<string, StackOption> => {
  const all: Record<string, StackOption> = {};
  const allArrays = [webFrontendOptions, webBackendOptions, databaseOptions, ormOptions, authOptions, stylingOptions, stateOptions, getAppConfigItems('production').flatMap(c => c.options), cloudProviderOptions, computeOptions, webServerOptions, containerizationOptions, orchestrationOptions, cicdOptions, cdnOptions, monitoringOptions, iacOptions];
  for (const arr of allArrays) {
    for (const opt of arr) {
      all[opt.id] = opt;
    }
  }
  return all;
};

export const allOptionsMap = getAllOptions();


export function getCompatibility(
  currentSelections: Record<string, string>,
  targetOptionId: string,
  targetCategoryId: string
): { tier: CompatTier; reason?: string } {
  
  const targetOpt = allOptionsMap[targetOptionId];
  if (!targetOpt) return { tier: 'neutral' };

  const rules = compatMatrix[targetOptionId];
  
  for (const [catId, selOptId] of Object.entries(currentSelections)) {
    if (catId === targetCategoryId) continue;
    
    const selOpt = allOptionsMap[selOptId];
    if (!selOpt) continue;

    if (rules?.incompatibleWith?.includes(selOptId)) {
      return { tier: 'incompatible', reason: `${targetOpt.label} is incompatible with ${selOpt.label}` };
    }
    
    const selRules = compatMatrix[selOptId];
    if (selRules?.incompatibleWith?.includes(targetOptionId)) {
       return { tier: 'incompatible', reason: `${targetOpt.label} is incompatible with ${selOpt.label}` };
    }
    
    if (rules?.conflictsWithTags?.some(t => selOpt.tags.includes(t))) {
       return { tier: 'incompatible', reason: `${targetOpt.label} conflicts with technologies used by ${selOpt.label}` };
    }
    if (selRules?.conflictsWithTags?.some(t => targetOpt.tags.includes(t))) {
       return { tier: 'incompatible', reason: `${targetOpt.label} conflicts with technologies used by ${selOpt.label}` };
    }
  }

  if (rules?.requiresTags && rules.requiresTags.length > 0) {
    let hasSatisfyingTag = false;
    let hasRelevantCategorySelected = false;
    
    for (const [catId, selOptId] of Object.entries(currentSelections)) {
      if (catId === targetCategoryId) continue;
      const selOpt = allOptionsMap[selOptId];
      if (!selOpt) continue;
      
      hasRelevantCategorySelected = true;
      if (selOpt.tags.some(t => rules.requiresTags!.includes(t))) {
        hasSatisfyingTag = true;
        break;
      }
    }
    
    if (hasRelevantCategorySelected && !hasSatisfyingTag) {
        if (rules.requiresTags.includes('sql') || rules.requiresTags.includes('nosql')) {
           const dbSelection = currentSelections['database'];
           if (dbSelection) {
             const dbOpt = allOptionsMap[dbSelection];
             if (dbOpt && !dbOpt.tags.some(t => rules.requiresTags!.includes(t))) {
                 return { tier: 'incompatible', reason: `${targetOpt.label} requires a specific database type` };
             }
           }
        }
        
        if (rules.requiresTags.includes('python') || rules.requiresTags.includes('go') || rules.requiresTags.includes('java') || rules.requiresTags.includes('ruby')) {
            const backendSelection = currentSelections['backend'];
            if (backendSelection) {
                const backOpt = allOptionsMap[backendSelection];
                if (backOpt && !backOpt.tags.some(t => rules.requiresTags!.includes(t))) {
                    return { tier: 'incompatible', reason: `${targetOpt.label} requires a specific backend language` };
                }
            }
        }
        
        if (rules.requiresTags.includes('react') || rules.requiresTags.includes('vue') || rules.requiresTags.includes('tailwind')) {
            const frontendSelection = currentSelections['frontend'];
            if (frontendSelection) {
                const frontOpt = allOptionsMap[frontendSelection];
                if (frontOpt && !frontOpt.tags.some(t => rules.requiresTags!.includes(t))) {
                    return { tier: 'incompatible', reason: `${targetOpt.label} requires a specific frontend framework` };
                }
            }
        }
    }
  }
  
  let sharedTags = false;
  for (const [catId, selOptId] of Object.entries(currentSelections)) {
    if (catId === targetCategoryId) continue;
    const selOpt = allOptionsMap[selOptId];
    if (selOpt && targetOpt.tags.some(t => selOpt.tags.includes(t))) {
        sharedTags = true;
        break;
    }
  }
  
  if (sharedTags) {
      return { tier: 'excellent' };
  }
  
  return { tier: 'neutral' };
}

export function checkAllConflicts(selections: Record<string, string>): Record<string, { tier: string, reason: string }> {
  const conflicts: Record<string, { tier: string, reason: string }> = {};
  
  for (const [catId, optId] of Object.entries(selections)) {
     const comp = getCompatibility(selections, optId, catId);
     if (comp.tier === 'incompatible') {
         conflicts[catId] = { tier: 'incompatible', reason: comp.reason || 'Incompatible selection' };
     } else if (comp.tier === 'limited') {
         conflicts[catId] = { tier: 'limited', reason: comp.reason || 'Limited compatibility' };
     }
  }
  
  return conflicts;
}

export function calculateStackHealth(selections: Record<string, string>): { score: number, maxScore: number, issues: string[] } {
    let score = 0;
    let maxScore = 0;
    const issues: string[] = [];
    
    const catKeys = Object.keys(selections);
    maxScore = catKeys.length * 10;
    
    if (catKeys.length === 0) return { score: 0, maxScore: 0, issues };
    
    for (const catId of catKeys) {
        const optId = selections[catId];
        const comp = getCompatibility(selections, optId, catId);
        
        if (comp.tier === 'incompatible') {
            issues.push(comp.reason || `Incompatible ${catId}`);
        } else if (comp.tier === 'limited') {
            score += 5;
            issues.push(`${allOptionsMap[optId]?.label} has limited compatibility`);
        } else if (comp.tier === 'excellent') {
            score += 10;
        } else {
            score += 8;
        }
    }
    
    return { score, maxScore, issues };
}