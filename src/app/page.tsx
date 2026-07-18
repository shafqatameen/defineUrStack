"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Server, Code2, Rocket, Settings, Cloud, Database } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Dockerfile");

  const codeSnippets: Record<string, string> = {
    "Dockerfile": `FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package.json ./\nRUN npm install\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine AS runner\nWORKDIR /app\nCOPY --from=builder /app/.next/standalone ./\nEXPOSE 3000\nCMD ["node", "server.js"]`,
    "nginx.conf": `server {\n    listen 80;\n    server_name api.example.com;\n\n    location / {\n        proxy_pass http://localhost:8000;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n    }\n}`,
    "deploy.yml": `name: Deploy\non:\n  push:\n    branches: [main]\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Build & Push\n        run: docker compose build && docker compose push\n      - name: Deploy to Prod\n        run: ssh user@server 'docker compose pull && docker compose up -d'`,
    "mcp_server.py": `from mcp.server.fastmcp import FastMCP\n\nmcp = FastMCP("Production Blueprint Engine")\n\n@mcp.tool()\ndef generate_blueprint(stack: str, db: str):\n    """Generates an optimized stack config."""\n    return f"Blueprint ready for {stack} + {db}"\n\nif __name__ == "__main__":\n    mcp.run()`
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-start p-6 bg-transparent pb-24">
      
      {/* Hero Section */}
      <div className="max-w-5xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10 pt-20">
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center rounded-full border border-[#F26522]/30 bg-[#F26522]/10 px-4 py-1.5 text-sm font-semibold text-[#F26522] mb-2 backdrop-blur-md">
          🚀 The Zero-Configuration Production Blueprint Engine
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[1.1]">
          Define Your Stack.<br />
          Expose Your Pipeline.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26522] to-[#ff985c]">
            Live in Minutes.
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium">
          Select your frontend, backend, database, and deployment configurations. Instantly generate optimized, production-grade Docker environments, Nginx configurations, CI/CD workflows, and headless MCP agent tools.
        </p>

        {/* Call to Action */}
        <div className="pt-6 flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/builder">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-xl bg-[#F26522] hover:bg-[#ff7a33] text-white shadow-[0_4px_14px_0_rgb(242,101,34,0.39)] hover:shadow-[0_6px_20px_rgba(242,101,34,0.23)] transition-all hover:-translate-y-1 border border-[#F26522]/50">
              Start Generating
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/history">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-xl bg-card/50 backdrop-blur-xl border-border hover:bg-card hover:-translate-y-1 transition-all shadow-sm">
              View History
            </Button>
          </Link>
        </div>
      </div>

      {/* Interactive Blueprint Preview Section */}
      <div className="max-w-6xl w-full mt-24 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Side: Input Snippet */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <div className="bg-card/40 border border-border/50 rounded-2xl p-6 backdrop-blur-xl shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 bg-gradient-to-b from-[#F26522] to-transparent h-full"></div>
              <h3 className="text-lg font-bold text-foreground mb-6 flex items-center">
                <Settings className="w-5 h-5 mr-2 text-[#F26522]" />
                Stack Configuration
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <Code2 className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-sm">Frontend</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">Next.js App Router</span>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-sm">Backend</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">FastAPI</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <Database className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-sm">Database</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">PostgreSQL</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-background/50 border border-border/50">
                  <div className="flex items-center gap-3">
                    <Server className="w-5 h-5 text-muted-foreground" />
                    <span className="font-medium text-sm">Infrastructure</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">Docker + Actions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Code Output */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden bg-[#0D1117] border border-border/50 shadow-2xl flex flex-col h-[400px]">
              {/* Tab Header */}
              <div className="flex overflow-x-auto bg-[#161B22] border-b border-white/10 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                {Object.keys(codeSnippets).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-3 text-sm font-mono whitespace-nowrap transition-colors outline-none focus:outline-none ${
                      activeTab === tab
                        ? "text-white border-b-2 border-[#F26522] bg-white/5"
                        : "text-muted-foreground hover:text-white/80 hover:bg-white/5"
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

      {/* How It Works Section */}
      <div className="max-w-6xl w-full mt-32">
        <h2 className="text-3xl font-black text-center mb-16 tracking-tight">How It Works</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="flex flex-col items-center text-center p-6 bg-card/20 rounded-3xl border border-border/30 hover:border-[#F26522]/30 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-[#F26522]/10 flex items-center justify-center mb-6 text-[#F26522]">
              <Code2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">1. Select Your Stack</h3>
            <p className="text-muted-foreground leading-relaxed">
              Choose your specific frontend, backend logic, and database layer. We support the modern standards you love.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center text-center p-6 bg-card/20 rounded-3xl border border-border/30 hover:border-[#F26522]/30 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-[#F26522]/10 flex items-center justify-center mb-6 text-[#F26522]">
              <Cloud className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">2. Configure Infrastructure</h3>
            <p className="text-muted-foreground leading-relaxed">
              Set your active traffic metrics (e.g., 300 concurrent users) and choose your target host cloud.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center text-center p-6 bg-card/20 rounded-3xl border border-border/30 hover:border-[#F26522]/30 transition-colors">
            <div className="w-16 h-16 rounded-2xl bg-[#F26522]/10 flex items-center justify-center mb-6 text-[#F26522]">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">3. Eject to Production</h3>
            <p className="text-muted-foreground leading-relaxed">
              Stream the AI guide, download a clean Jinja2 template ZIP, or instantly map it as a headless MCP server tool in Cursor.
            </p>
          </div>
        </div>
      </div>

    </main>
  );
}
