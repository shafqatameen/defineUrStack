import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { streamText } from 'ai';
import { z } from 'zod';

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const result = await streamText({
      model: google('gemini-3.5-flash'),
      system: `You are an elite Principal Software Architect. Your job is to help the user choose the perfect tech stack for their web or mobile application.
      
      1. First, ask 1 or 2 clarifying questions about their project (e.g., scale, team expertise, specific features).
      2. Once you have a good understanding, recommend a FULL stack including deployment. You MUST explicitly write out your recommendations as a conversational response in the chat first, so the user can read your rationale and see the list of tools you chose.
      3. After explaining your choices, you MUST use the \`applyStack\` tool to lock in your recommendation so it configures the user's visual builder.
      
      Available options (try to stick to these, but you can suggest others if strictly necessary):
      - Frontend: nextjs, react, reactnative, vue, svelte
      - Backend: nextjs, express, nestjs, fastapi, django, supabase, firebase
      - Database: postgresql, mysql, mongodb, sqlite
      - ORM: prisma, typeorm, mongoose, drizzle
      - Auth: supabase, clerk, next-auth, firebase
      - Styling: tailwind, css-modules, styled-components, material-ui
      - State Management: zustand, redux, context, jotai
      - Storage: supabase-storage, s3, firebase-storage, uploadthing
      - Payments: stripe, lemonsqueezy, none
      - Testing: jest, vitest, cypress, playwright
      - CI/CD: github-actions, gitlab-ci, vercel, circleci
      - Analytics: posthog, google-analytics, vercel-analytics, plausible
      - Hosting: vercel, aws, railway, render, digitalocean
      - Delivery Method: docker, serverless, traditional
      - Execution Engine: node, bun, deno
      
      Keep your responses concise and professional.`,
      messages,
      tools: {
        applyStack: {
          description: 'Automatically configure the user\'s visual builder with the recommended technology stack.',
          inputSchema: z.object({
            frontend: z.string().describe('The chosen frontend technology'),
            backend: z.string().describe('The chosen backend technology'),
            database: z.string().describe('The chosen database technology'),
            orm: z.string().describe('The chosen ORM (Object Relational Mapper)'),
            auth: z.string().describe('The chosen authentication provider'),
            styling: z.string().describe('The chosen styling solution'),
            stateManagement: z.string().describe('The chosen state management library'),
            storage: z.string().describe('The chosen file storage solution'),
            payments: z.string().describe('The chosen payment gateway'),
            testing: z.string().describe('The chosen testing framework'),
            cicd: z.string().describe('The chosen CI/CD pipeline'),
            analytics: z.string().describe('The chosen analytics provider'),
            hostingProvider: z.string().describe('The chosen hosting provider'),
            deliveryMethod: z.string().describe('The chosen delivery method (e.g. docker)'),
            executionEngine: z.string().describe('The chosen execution engine (e.g. node)'),
          }),
        },
      },
    });

    return result.toUIMessageStreamResponse();
  } catch (error: any) {
    console.error("API ROUTE ERROR:", error);
    return new Response(JSON.stringify({ error: error.message, stack: error.stack }), { status: 500 });
  }
}
