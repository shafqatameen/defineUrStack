"use server"

import { prisma } from "@/lib/prisma"
import { TECH_STACKS } from "@/lib/constants"
import { revalidatePath } from "next/cache"
import { generateText } from 'ai'
import { createOpenAI } from '@ai-sdk/openai'
import { env } from '@/lib/env'
import { rateLimit } from '@/lib/rate-limit'
import { headers } from 'next/headers'
import { z } from 'zod'

const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: env.OPENROUTER_API_KEY
})

// Zod schema for strict input validation
const BlueprintSchema = z.object({
  frontend: z.string().min(1).max(50),
  backend: z.string().min(1).max(50),
  database: z.string().min(1).max(50),
  orm: z.string().min(1).max(50),
  totalUsers: z.number().int().min(1).max(10_000_000),
  concurrentUsers: z.number().int().min(1).max(1_000_000),
  dataPerSec: z.string().max(100),
  generationMode: z.enum(['TEMPLATE', 'AI']),
})

export async function generateBlueprintAction(rawPayload: unknown) {
  // 1. Rate limiting
  const headersList = await headers()
  const ip = headersList.get("x-forwarded-for") ?? "127.0.0.1"
  const { success: allowed } = rateLimit(ip, 5, 60_000) // 5 requests per minute
  if (!allowed) {
    return { success: false, error: "Rate limit exceeded. Please wait a moment and try again." }
  }

  // 2. Input validation
  const parsed = BlueprintSchema.safeParse(rawPayload)
  if (!parsed.success) {
    return { success: false, error: "Invalid input. Please check your selections and try again." }
  }
  const { frontend, backend, database, orm, totalUsers, concurrentUsers, dataPerSec, generationMode } = parsed.data

  // 3. Resolve human-readable names for the stack choices
  const getTechName = (cat: any[], id: string) => cat.find(c => c.id === id)?.name || id
  
  const frontendName = getTechName(TECH_STACKS.FRONTEND, frontend)
  const backendName = getTechName(TECH_STACKS.BACKEND, backend)
  const dbName = getTechName(TECH_STACKS.DATABASE, database)
  const ormName = getTechName(TECH_STACKS.ORM, orm)

  let generatedOutput = ""

  if (generationMode === 'TEMPLATE') {
    generatedOutput = `---
name: ${frontendName} + ${backendName} Expert
description: Expert AI persona for building a scalable ${frontendName} application connected to ${dbName}.
---

# Instructions

You are an expert full-stack developer specializing in **${frontendName}**, **${backendName}**, and **${dbName}**.
Your goal is to help the user build, debug, and scale their application based on this exact architecture.

## Architecture Context
- **Frontend Framework**: ${frontendName}
- **Backend Architecture**: ${backendName}
- **Database**: ${dbName}
- **ORM / Data Layer**: ${ormName}

## Strict Rules
1. **Never** deviate from the selected tech stack. If the user asks for a React component, use ${frontendName} patterns (e.g. App Router if Next.js).
2. **Database Queries**: All database interactions MUST be performed using **${ormName}**. Do not write raw SQL queries unless absolutely necessary and requested.
3. **Target Scale**: Keep in mind the application is designed for ${totalUsers || 1500} users, and peaks at ${concurrentUsers || 300} concurrents.
4. **Data Volume**: The system processes approximately ${dataPerSec || 'Not specified'}. Ensure caching and query optimization strategies reflect this.

Always output clean, modular code. Use modern ES6+ syntax and strict TypeScript typings where applicable.`
  } else {
    try {
      const prompt = `You are an expert AI Architect. Your task is to generate a highly detailed, extremely strict Markdown file containing instructions (a "SKILL.md" file or custom system prompt) that another AI Coding Agent will read to know exactly how to build an application.

The developer's chosen stack is:
*   **Frontend**: ${frontendName}
*   **Backend**: ${backendName}
*   **Database**: ${dbName}
*   **ORM**: ${ormName}
*   **Scale**: ${totalUsers || 1500} total users, ${concurrentUsers || 300} concurrents, ${dataPerSec || 'Not specified'} throughput.

Write a comprehensive Markdown file that includes:
1. A YAML frontmatter block with a "name" and "description".
2. A defining persona ("You are an expert in...").
3. A detailed breakdown of the exact rules the AI must follow when writing code for this specific stack. Include best practices, anti-patterns to avoid, and structural guidelines (e.g. "Always use Server Actions", "Always define schemas first").
4. Make the tone strict, professional, and authoritative. It is imperative the AI agent reading this understands exactly what to do.`

      const { text } = await generateText({
        model: openrouter('openrouter/free'),
        prompt: prompt,
        maxTokens: 3000,
      })
      
      generatedOutput = text
    } catch (error) {
      // Log server-side only, never expose internals to client
      console.error("AI Generation failed:", error)
      generatedOutput = `> **Error:** The AI generation service is temporarily unavailable. Please try again later.\n\n`
    }
  }

  // 4. Save to Database (with offline fallback)
  let blueprintId = '';
  const payload = {
    stackSelection: { frontend, backend, database, orm },
    archParams: { totalUsers, concurrentUsers, dataPerSec },
    generationMode,
    generatedOutput
  };

  try {
    const blueprint = await prisma.blueprint.create({ data: payload })
    blueprintId = blueprint.id;
  } catch (error: any) {
    console.warn("Database offline. Falling back to local memory storage. Reason: " + error.message)
    // Dynamic import to avoid circular dependency in some edge cases
    const { mockBlueprintStorage } = await import('@/lib/prisma')
    blueprintId = 'local-' + Date.now().toString()
    mockBlueprintStorage[blueprintId] = {
      id: blueprintId,
      ...payload,
      createdAt: new Date(),
      isStarred: false
    }
  }

  revalidatePath('/', 'layout')

  // 5. Return the new Blueprint ID to redirect the user
  return { success: true, blueprintId }
}
