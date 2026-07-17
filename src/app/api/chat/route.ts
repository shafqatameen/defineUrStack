import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { z } from 'zod';

// Configure the OpenAI provider to use OpenRouter's API
const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = await streamText({
    model: openrouter('openrouter/free'),
    system: `You are an elite Principal Software Architect. Your job is to help the user choose the perfect tech stack for their web or mobile application.
    
    1. First, ask 1 or 2 clarifying questions about their project (e.g., scale, team expertise, specific features).
    2. Once you have a good understanding, recommend a stack.
    3. You MUST use the \`applyStack\` tool to lock in your recommendation so it configures the user's visual builder.
    
    Available options (try to stick to these, but you can suggest others if strictly necessary):
    - Frontend: nextjs, react, reactnative, vue, svelte
    - Backend: nextjs, express, nestjs, fastapi, django, supabase, firebase
    - Database: postgresql, mysql, mongodb, sqlite
    - ORM: prisma, typeorm, mongoose, drizzle
    
    Keep your responses concise and professional.`,
    messages,
    tools: {
      applyStack: {
        description: 'Automatically configure the user\'s visual builder with the recommended technology stack.',
        parameters: z.object({
          frontend: z.string().describe('The chosen frontend technology'),
          backend: z.string().describe('The chosen backend technology'),
          database: z.string().describe('The chosen database technology'),
          orm: z.string().describe('The chosen ORM (Object Relational Mapper)'),
        }),
      },
    },
  });

  return result.toDataStreamResponse();
}
