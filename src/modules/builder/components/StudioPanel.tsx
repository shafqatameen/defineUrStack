"use client"

import { useState } from "react"
import { useBuilderStore } from "../store"
import { TECH_STACKS } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import {
  FileCode, Container, Server, Database, KeyRound, Download,
  Sparkles, Calculator, ChevronRight, Copy, Check, X,
} from "lucide-react"

interface StudioAction {
  id: string
  label: string
  icon: React.ReactNode
  color: string
  generate: () => string
}

export function StudioPanel() {
  const store = useBuilderStore()
  const [activeOutput, setActiveOutput] = useState<string | null>(null)
  const [outputContent, setOutputContent] = useState<string>("")
  const [copied, setCopied] = useState(false)

  const getTechName = (cat: { id: string; name: string }[], id: string | null) =>
    cat.find((t) => t.id === id)?.name || id || "Not selected"

  const actions: StudioAction[] = [
    {
      id: "dockerfile",
      label: "Dockerfile",
      icon: <FileCode className="w-5 h-5" />,
      color: "text-blue-400",
      generate: () => {
        const fe = store.frontend
        if (fe === "nextjs" || fe === "react" || fe === "vue" || fe === "nuxt" || fe === "sveltekit") {
          return `FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production\nRUN addgroup --system --gid 1001 nodejs\nRUN adduser --system --uid 1001 appuser\nCOPY --from=builder /app/.next/standalone ./\nCOPY --from=builder /app/public ./public\nUSER appuser\nEXPOSE 3000\nCMD ["node", "server.js"]`
        }
        return `# Dockerfile for ${getTechName(TECH_STACKS.FRONTEND, fe)}\nFROM node:18-alpine\nWORKDIR /app\nCOPY . .\nRUN npm install\nEXPOSE 3000\nCMD ["npm", "start"]`
      },
    },
    {
      id: "compose",
      label: "Docker Compose",
      icon: <Container className="w-5 h-5" />,
      color: "text-cyan-400",
      generate: () => {
        const db = store.database
        let dbService = ""
        if (db === "postgresql") {
          dbService = `\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_DB: app_db\n      POSTGRES_USER: user\n      POSTGRES_PASSWORD: password\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    ports:\n      - "5432:5432"\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U user"]\n      interval: 5s\n      retries: 5`
        } else if (db === "mongodb") {
          dbService = `\n  db:\n    image: mongo:7\n    volumes:\n      - mongodata:/data/db\n    ports:\n      - "27017:27017"`
        }
        return `version: "3.9"\nservices:\n  app:\n    build: .\n    ports:\n      - "3000:3000"\n    environment:\n      - DATABASE_URL=postgresql://user:password@db:5432/app_db\n    depends_on:\n      db:\n        condition: service_healthy${dbService}\n\nvolumes:\n  ${db === "postgresql" ? "pgdata:" : db === "mongodb" ? "mongodata:" : "appdata:"}`
      },
    },
    {
      id: "nginx",
      label: "Nginx Config",
      icon: <Server className="w-5 h-5" />,
      color: "text-green-400",
      generate: () => {
        const cu = store.concurrentUsers
        const wc = Math.min(4096, Math.max(1024, cu * 10))
        return `worker_processes auto;\n\nevents {\n    worker_connections ${wc};\n}\n\nhttp {\n    upstream app_servers {\n        least_conn;\n        server app:3000;\n    }\n\n    server {\n        listen 80;\n        server_name example.com;\n\n        location / {\n            proxy_pass http://app_servers;\n            proxy_set_header Host $host;\n            proxy_set_header X-Real-IP $remote_addr;\n            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        }\n    }\n}`
      },
    },
    {
      id: "prisma",
      label: "Prisma Schema",
      icon: <Database className="w-5 h-5" />,
      color: "text-purple-400",
      generate: () => {
        const db = store.database
        const provider = db === "postgresql" ? "postgresql" : db === "mysql" ? "mysql" : db === "sqlite" ? "sqlite" : db === "mongodb" ? "mongodb" : "postgresql"
        return `generator client {\n  provider = "prisma-client-js"\n}\n\ndatasource db {\n  provider = "${provider}"\n  url      = env("DATABASE_URL")\n}\n\nmodel User {\n  id        String   @id @default(cuid())\n  email     String   @unique\n  name      String?\n  createdAt DateTime @default(now())\n  updatedAt DateTime @updatedAt\n}`
      },
    },
    {
      id: "env",
      label: "Environment",
      icon: <KeyRound className="w-5 h-5" />,
      color: "text-yellow-400",
      generate: () => {
        let env = `# defineUrStack Environment Config\nNODE_ENV=development\nNEXT_PUBLIC_API_URL=http://localhost:8000\n`
        if (store.database === "postgresql") env += `DATABASE_URL=postgresql://user:password@localhost:5432/app_db\n`
        if (store.database === "mongodb") env += `MONGODB_URI=mongodb://localhost:27017/app_db\n`
        if (store.auth === "supabase") env += `NEXT_PUBLIC_SUPABASE_URL=\nNEXT_PUBLIC_SUPABASE_ANON_KEY=\n`
        if (store.auth === "clerk") env += `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=\nCLERK_SECRET_KEY=\n`
        if (store.payments === "stripe") env += `STRIPE_SECRET_KEY=\nSTRIPE_WEBHOOK_SECRET=\n`
        return env
      },
    },
    {
      id: "export",
      label: "Export Blueprint",
      icon: <Download className="w-5 h-5" />,
      color: "text-orange-400",
      generate: () => {
        const blueprint = {
          frontend: store.frontend,
          backend: store.backend,
          database: store.database,
          orm: store.orm,
          auth: store.auth,
          tier: store.tier,
          totalUsers: store.totalUsers,
          concurrentUsers: store.concurrentUsers,
          dataVolume: store.dataVolume,
          dataUnit: store.dataUnit,
        }
        return JSON.stringify(blueprint, null, 2)
      },
    },
    {
      id: "cost",
      label: "Cost Estimate",
      icon: <Calculator className="w-5 h-5" />,
      color: "text-emerald-400",
      generate: () => {
        const cu = store.concurrentUsers
        const cpu = Math.max(1, Math.floor(cu / 50))
        const ram = Math.max(1, Math.floor(cu / 25))
        const replicas = Math.max(1, Math.floor(cu / 100))
        const computeCost = cu > 1000 ? 200 : 50
        const dbCost = store.database === "postgresql" || store.database === "mysql" ? (cu > 1000 ? 200 : 55) : 0
        return `# Infrastructure Estimate\n\n## Hardware\n- vCPUs: ${cpu}\n- RAM: ${ram} GB\n- Docker Replicas: ${replicas}\n\n## Monthly Cost (Estimated)\n- Compute: $${computeCost}\n- Database: $${dbCost}\n- **Total: $${computeCost + dbCost}/mo**`
      },
    },
  ]

  const handleAction = (action: StudioAction) => {
    if (action.id === "export") {
      const content = action.generate()
      const blob = new Blob([content], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "my-app.definestack.json"
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
      return
    }
    setActiveOutput(action.id)
    setOutputContent(action.generate())
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(outputContent)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="h-full flex flex-col border-l border-border/50 bg-background/80 backdrop-blur-xl">
      {/* Header */}
      <div className="p-4 border-b border-border/50 shrink-0">
        <h2 className="text-sm font-bold tracking-tight">Studio</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Generate outputs from your stack</p>
      </div>

      {/* Action Grid */}
      <div className="p-3 shrink-0">
        <div className="grid grid-cols-3 gap-2">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => handleAction(action)}
              className={`flex flex-col items-start gap-1.5 p-3 rounded-xl border transition-all duration-200 text-left group
                ${activeOutput === action.id
                  ? "border-[#F26522]/50 bg-[#F26522]/10"
                  : "border-border/50 bg-card/30 hover:border-[#F26522]/30 hover:bg-card/60 hover:-translate-y-0.5 hover:shadow-md"
                }`}
            >
              <span className={action.color}>{action.icon}</span>
              <span className="text-[11px] font-semibold text-foreground/80 leading-tight">{action.label}</span>
              <ChevronRight className="w-3 h-3 text-muted-foreground/40 self-end opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      {/* Output Preview */}
      <div className="flex-1 overflow-hidden flex flex-col border-t border-border/50">
        {activeOutput ? (
          <>
            <div className="flex items-center justify-between px-4 py-2 border-b border-border/30 shrink-0">
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {actions.find((a) => a.id === activeOutput)?.label}
              </span>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={handleCopy}>
                  {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setActiveOutput(null)}>
                  <X className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border">
              <pre className="text-xs font-mono text-foreground/80 whitespace-pre-wrap leading-relaxed">{outputContent}</pre>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <Sparkles className="w-8 h-8 text-muted-foreground/20 mb-3" />
            <p className="text-sm text-muted-foreground/50 font-medium">Studio output will be saved here.</p>
            <p className="text-xs text-muted-foreground/30 mt-1">Select a stack, then click an action above to generate.</p>
          </div>
        )}
      </div>
    </div>
  )
}
