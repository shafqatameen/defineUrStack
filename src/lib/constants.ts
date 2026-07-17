export const TECH_STACKS = {
  FRONTEND: [
    { id: 'nextjs', name: 'Next.js (App Router)', isFree: true },
    { id: 'react', name: 'React (Vite)', isFree: true },
    { id: 'vue', name: 'Vue 3', isFree: true },
    { id: 'sveltekit', name: 'SvelteKit', isFree: true },
    { id: 'nuxt', name: 'Nuxt.js', isFree: true },
  ],
  BACKEND: [
    { id: 'nextjs', name: 'Next.js (Server Actions)', isFree: true },
    { id: 'express', name: 'Node.js + Express', isFree: true },
    { id: 'nestjs', name: 'NestJS', isFree: true },
    { id: 'fastapi', name: 'Python + FastAPI', isFree: true },
    { id: 'django', name: 'Python + Django', isFree: true },
    { id: 'spring', name: 'Java + Spring Boot', isFree: true },
    { id: 'go', name: 'Go + Gin', isFree: true },
  ],
  DATABASE: [
    { id: 'postgresql', name: 'PostgreSQL', isFree: true },
    { id: 'mysql', name: 'MySQL', isFree: true },
    { id: 'mongodb', name: 'MongoDB', isFree: true },
    { id: 'sqlite', name: 'SQLite', isFree: true },
    { id: 'redis', name: 'Redis (Cache/KV)', isFree: true },
    { id: 'aws-rds', name: 'AWS RDS (Dedicated)', isFree: false },
  ],
  ORM: [
    { id: 'prisma', name: 'Prisma', isFree: true },
    { id: 'drizzle', name: 'Drizzle ORM', isFree: true },
    { id: 'typeorm', name: 'TypeORM', isFree: true },
    { id: 'mongoose', name: 'Mongoose', isFree: true },
    { id: 'sqlalchemy', name: 'SQLAlchemy', isFree: true },
    { id: 'prisma-accelerate', name: 'Prisma Accelerate', isFree: false },
    { id: 'none', name: 'None (Raw SQL)', isFree: true },
  ],
  AUTH: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'nextauth', name: 'NextAuth.js (Auth.js)', isFree: true },
    { id: 'clerk', name: 'Clerk', isFree: true },
    { id: 'auth0', name: 'Auth0 (Enterprise)', isFree: false },
    { id: 'supabase', name: 'Supabase Auth', isFree: true },
    { id: 'firebase', name: 'Firebase Auth', isFree: true },
    { id: 'custom-jwt', name: 'Custom JWT / Sessions', isFree: true },
  ],
  STYLING: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'tailwind', name: 'Tailwind CSS', isFree: true },
    { id: 'shadcn', name: 'Shadcn UI', isFree: true },
    { id: 'mui', name: 'Material UI', isFree: true },
    { id: 'chakra', name: 'Chakra UI', isFree: true },
    { id: 'styled-components', name: 'Styled Components', isFree: true },
  ],
  STATE_MANAGEMENT: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'zustand', name: 'Zustand', isFree: true },
    { id: 'redux', name: 'Redux Toolkit', isFree: true },
    { id: 'context', name: 'React Context API', isFree: true },
    { id: 'recoil', name: 'Recoil', isFree: true },
  ],
  STORAGE: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 's3', name: 'AWS S3', isFree: false },
    { id: 'cloudinary', name: 'Cloudinary', isFree: true },
    { id: 'firebase-storage', name: 'Firebase Storage', isFree: true },
    { id: 'supabase-storage', name: 'Supabase Storage', isFree: true },
  ],
  PAYMENTS: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'stripe', name: 'Stripe', isFree: true },
    { id: 'paypal', name: 'PayPal', isFree: true },
    { id: 'braintree', name: 'Braintree', isFree: true },
    { id: 'lemonsqueezy', name: 'Lemon Squeezy', isFree: true },
  ],
  TESTING: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'jest', name: 'Jest + RTL (Unit)', isFree: true },
    { id: 'playwright', name: 'Playwright (E2E)', isFree: true },
    { id: 'cypress', name: 'Cypress (E2E)', isFree: true },
    { id: 'vitest', name: 'Vitest', isFree: true },
  ],
  CICD: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'github-actions', name: 'GitHub Actions', isFree: true },
    { id: 'gitlab-ci', name: 'GitLab CI', isFree: true },
    { id: 'circleci', name: 'CircleCI (Enterprise)', isFree: false },
  ],
  ANALYTICS: [

    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'posthog', name: 'PostHog', isFree: true },
    { id: 'sentry', name: 'Sentry (Error Tracking)', isFree: true },
    { id: 'mixpanel', name: 'Mixpanel', isFree: true },
    { id: 'google-analytics', name: 'Google Analytics', isFree: true },
    { id: 'datadog', name: 'Datadog (Enterprise)', isFree: false },
  ],
  APP_FRONTEND: [
    { id: 'reactnative', name: 'React Native (Expo)', isFree: true },
    { id: 'flutter', name: 'Flutter', isFree: true },
    { id: 'swift', name: 'Swift (iOS Native)', isFree: true },
    { id: 'kotlin', name: 'Kotlin (Android Native)', isFree: true },
    { id: 'ionic', name: 'Ionic', isFree: true },
  ],
  APP_BACKEND: [
    { id: 'firebase', name: 'Firebase (BaaS)', isFree: true },
    { id: 'supabase', name: 'Supabase (BaaS)', isFree: true },
    { id: 'awsamplify', name: 'AWS Amplify', isFree: true },
    { id: 'custom-node', name: 'Custom Node.js API', isFree: true },
    { id: 'custom-python', name: 'Custom Python API', isFree: true },
  ],
  APP_DATABASE: [
    { id: 'firestore', name: 'Cloud Firestore', isFree: true },
    { id: 'postgresql', name: 'PostgreSQL (via API)', isFree: true },
    { id: 'realm', name: 'MongoDB Realm', isFree: true },
    { id: 'sqlite', name: 'SQLite (Local)', isFree: true },
    { id: 'aws-rds-app', name: 'AWS RDS (Dedicated)', isFree: false },
  ],
  APP_AUTH: [

    { id: 'none', name: 'None / Skip', isFree: true },
    { id: 'none', name: 'None / Skip', isFree: true },    { id: 'firebase', name: 'Firebase Auth', isFree: true },
    { id: 'supabase', name: 'Supabase Auth', isFree: true },
    { id: 'auth0', name: 'Auth0 (Enterprise)', isFree: false },
    { id: 'clerk', name: 'Clerk', isFree: true },
    { id: 'cognito', name: 'AWS Cognito', isFree: false },
    { id: 'custom', name: 'Custom API Auth', isFree: true },
  ],
  HOSTING_PROVIDERS: [
    { id: 'generic-linux', name: 'Generic Linux/Ubuntu Server (Best for Docker)', isFree: true },
    { id: 'aws-ec2', name: 'AWS (EC2)', isFree: true },
    { id: 'digitalocean', name: 'DigitalOcean (Droplets)', isFree: true },
    { id: 'gcp', name: 'Google Cloud Compute', isFree: true },
    { id: 'hetzner', name: 'Hetzner', isFree: true },
    { id: 'vercel', name: 'Vercel (Frontend only)', isFree: true },
    { id: 'other', name: 'Other (Specify Custom Provider)', isFree: true },
  ],
  DELIVERY_METHODS: [
    { id: 'github-actions', name: 'GitHub Actions', isFree: true },
    { id: 'gitlab-ci', name: 'GitLab CI/CD', isFree: true },
    { id: 'python-automation', name: 'Python-based Automation (Fabric/Invoke)', isFree: true },
  ],
  EXECUTION_ENGINES: [
    { id: 'docker-compose', name: 'Docker Compose', isFree: true },
    { id: 'kubernetes', name: 'Kubernetes', isFree: true },
    { id: 'pulumi', name: 'Pulumi (Python IaC)', isFree: true },
    { id: 'systemd', name: 'Systemd', isFree: true },
  ],
}
