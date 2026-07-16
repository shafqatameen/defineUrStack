"use server"

import { prisma } from "@/lib/prisma"
import { TECH_STACKS } from "@/lib/constants"
import { revalidatePath } from "next/cache"
import { generateText } from 'ai'
import { createGoogleGenerativeAI } from '@ai-sdk/google'

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY
})

type GenerateBlueprintPayload = {
  frontend: string
  backend: string
  database: string
  orm: string
  totalUsers: number
  concurrentUsers: number
  dataPerSec: string
  generationMode: 'TEMPLATE' | 'AI'
}

export async function generateBlueprintAction(payload: GenerateBlueprintPayload) {
  const { frontend, backend, database, orm, totalUsers, concurrentUsers, dataPerSec, generationMode } = payload

  // 1. Resolve human-readable names for the stack choices
  const getTechName = (cat: any[], id: string) => cat.find(c => c.id === id)?.name || id
  
  const frontendName = getTechName(TECH_STACKS.FRONTEND, frontend)
  const backendName = getTechName(TECH_STACKS.BACKEND, backend)
  const dbName = getTechName(TECH_STACKS.DATABASE, database)
  const ormName = getTechName(TECH_STACKS.ORM, orm)

  let generatedOutput = ""

  // 2. Generate Output based on Mode
  if (generationMode === 'TEMPLATE') {
    generatedOutput = `# Production Blueprint

## Technology Stack
- **Frontend**: ${frontendName}
- **Backend**: ${backendName}
- **Database**: ${dbName}
- **ORM**: ${ormName}

## Scaling & Architecture
- **Total Users**: ${(totalUsers || 1500).toLocaleString()}
- **Peak Concurrent**: ${(concurrentUsers || 300).toLocaleString()}
- **Data Throughput**: ${dataPerSec || 'Not specified'}

### Server Recommendation
Based on the selected concurrent user load (${concurrentUsers || 300}), a single VPS with 2-4 vCPUs and 4-8GB RAM is recommended to handle the baseline traffic efficiently using this stack.

### Directory Structure Example
\`\`\`text
project-root/
├── frontend/    # ${frontendName} code
├── backend/     # ${backendName} code
├── docker-compose.yml
└── README.md
\`\`\`

> Note: This was generated instantly using Template Mode. Try AI Mode for a comprehensive deep-dive!
`
  } else {
    try {
      const prompt = `You are an expert full-stack Enterprise Software Architect and DevOps Engineer.
Your task is to design a highly scalable, production-ready full-stack application blueprint.

The application logic must be generated according to the following strict technical stack and architectural parameters:

## 1. PROJECT META & CORE REQUIREMENTS
*   **Total User Base Capacity:** ${totalUsers || 1500} registered users.
*   **Peak Target Load:** ${concurrentUsers || 300} active concurrent users hitting the system simultaneously.
*   **Data Processing:** ${dataPerSec || 'Not specified'}

## 2. ARCHITECTURAL TECH STACK SPECIFICATIONS
*   **Frontend Layer:** ${frontendName}
*   **Backend Layer:** ${backendName}
*   **Database:** ${dbName}
*   **ORM:** ${ormName}

Write a comprehensive production blueprint in Markdown format. Ensure you include:
1. An Executive Summary.
2. A detailed breakdown of how each technology choice should be configured for the specified load.
3. Specific Server/Cloud infrastructure sizing recommendations.
4. An idealized Folder/Directory Structure block.

Make it sound extremely professional, highly actionable, and tailored exactly to these parameters.`

      const { text } = await generateText({
        model: google('gemini-2.5-flash'),
        prompt: prompt,
      })
      
      generatedOutput = text
    } catch (error) {
      console.error("AI Generation failed:", error)
      generatedOutput = `> **Error:** The AI generation failed. Please check your API key and try again.\n\n`
    }
  }

  // 3. Save to Database
  const blueprint = await prisma.blueprint.create({
    data: {
      stackSelection: { frontend, backend, database, orm },
      archParams: { totalUsers, concurrentUsers, dataPerSec },
      generationMode,
      generatedOutput
    }
  })

  revalidatePath('/history')

  // 4. Return the new Blueprint ID to redirect the user
  return { success: true, blueprintId: blueprint.id }
}
