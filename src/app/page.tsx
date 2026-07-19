"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Server, Code2, Rocket, Settings, Cloud, Database, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dockerfile");

  const codeSnippets: Record<string, string> = {
    "Dockerfile": `FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine AS runner\nWORKDIR /app\nCOPY --from=builder /app/.next/standalone ./\nEXPOSE 3000\nCMD ["node", "server.js"]`,
    "nginx.conf": `server {\n    listen 80;\n    server_name api.example.com;\n\n    location / {\n        proxy_pass http://localhost:8000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}`,
    "deploy.yml": `name: Deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Build & Push\n        run: docker compose build && docker compose push\n      - name: Deploy to Prod\n        run: ssh user@server 'docker compose pull && docker compose up -d'`,
    "mcp_server.py": `from mcp.server.fastmcp import FastMCP\n\nmcp = FastMCP("Production Blueprint Engine")\n\n@mcp.tool()\ndef generate_blueprint(stack: str, db: str):\n    """Generates an optimized stack config."""\n    return f"Blueprint ready for {stack} + {db}"\n\nif __name__ == "__main__":\n    mcp.run()`
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-6 bg-background pb-24 font-sans selection:bg-[#ff6600]/30">
      
      {/* Background Accent */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-gradient-to-b from-[#ff6600]/5 to-transparent pointer-events-none -z-10" />

      {/* Navigation Bar (Minimalist) */}
      <nav className="w-full max-w-6xl mx-auto flex items-center justify-between py-6 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-2 font-black text-xl tracking-tight">
          <div className="w-6 h-6 bg-[#ff6600] flex items-center justify-center text-white text-xs font-bold rounded-sm">Y</div>
          <span>DefineUrStack</span>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/history" className="text-muted-foreground hover:text-foreground transition-colors">History</Link>
          <Link href="/docs" className="text-muted-foreground hover:text-foreground transition-colors">Docs</Link>
          <Link href="/builder">
            <Button variant="outline" className="border-[#ff6600] text-[#ff6600] hover:bg-[#ff6600] hover:text-white transition-all rounded-sm h-9 px-4 font-bold">
              Launch App
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10 pt-24 pb-12">
        
        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05]">
          Build your stack.<br />
          Deploy in <span className="text-[#ff6600]">minutes.</span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          The zero-configuration production blueprint engine. Select your technologies and instantly generate Docker environments, Nginx configs, and CI/CD pipelines.
        </p>

        {/* Call to Action */}
        <div className="pt-8 flex justify-center">
          <Link href="/builder">
            <Button size="lg" className="h-14 px-8 text-lg font-bold rounded-sm bg-[#ff6600] hover:bg-[#e55c00] text-white shadow-lg shadow-[#ff6600]/20 transition-all hover:-translate-y-0.5 active:translate-y-0">
              Start Generating
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Interactive Blueprint Preview Section */}
      <div className="max-w-5xl w-full mt-16 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Side: Input Snippet */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2">Visual Configuration</h3>
            
            <div className="space-y-3">
              {[
                { icon: Code2, label: "Frontend", value: "Next.js App Router" },
                { icon: Terminal, label: "Backend", value: "FastAPI" },
                { icon: Database, label: "Database", value: "PostgreSQL" },
                { icon: Server, label: "Infrastructure", value: "Docker + Actions" }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-md bg-card border border-border hover:border-[#ff6600]/50 transition-colors shadow-sm group cursor-default">
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-muted-foreground group-hover:text-[#ff6600] transition-colors" />
                    <span className="font-medium text-sm text-muted-foreground">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Code Output (Mac Terminal Style) */}
          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden bg-[#0D1117] border border-border/50 shadow-2xl flex flex-col h-[420px] relative group">
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                  <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="text-xs font-mono text-muted-foreground absolute left-1/2 -translate-x-1/2">
                  builder ~ generate
                </div>
              </div>

              {/* Tab Header */}
              <div className="flex overflow-x-auto bg-[#0D1117] border-b border-white/10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {Object.keys(codeSnippets).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2.5 text-xs font-mono whitespace-nowrap transition-colors outline-none focus:outline-none border-b-2 ${
                      activeTab === tab
                        ? "text-white border-[#ff6600] bg-white/5"
                        : "text-muted-foreground border-transparent hover:text-white/80 hover:bg-white/5"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              
              {/* Code Content */}
              <div className="flex-1 p-6 overflow-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] text-sm font-mono text-[#E6EDF3] leading-relaxed">
                <pre><code>{codeSnippets[activeTab]}</code></pre>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-5xl w-full mt-32">
        <h2 className="text-3xl font-black text-center mb-12 tracking-tight">Everything you need to ship.</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Cloud, title: "Production Ready", desc: "Dockerfiles and compose configs optimized for zero-downtime deployments." },
            { icon: Rocket, title: "CI/CD Included", desc: "GitHub Actions workflows generated automatically for your specific stack." },
            { icon: Settings, title: "MCP Integration", desc: "Export your entire architecture as an MCP Server for Cursor and Claude." },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-start p-8 bg-card border border-border rounded-lg hover:border-[#ff6600]/30 hover:shadow-[0_8px_30px_rgb(255,102,0,0.05)] transition-all group">
              <div className="w-12 h-12 rounded-md bg-[#ff6600]/10 flex items-center justify-center mb-6 text-[#ff6600] group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </main>
  );
}
