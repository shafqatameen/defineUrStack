"use server"

import { prisma } from "@/lib/prisma"
import { TECH_STACKS } from "@/lib/constants"
import { revalidatePath } from "next/cache"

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
    // TODO: AI Generation logic. For MVP, we will simulate or just return a placeholder.
    generatedOutput = `# AI Generated Production Blueprint
    
*(LLM Integration Pending...)* 

You selected ${frontendName}, ${backendName}, ${dbName}, and ${ormName}.
The AI will generate a highly customized architecture guide based on your throughput of ${dataPerSec}.
`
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
