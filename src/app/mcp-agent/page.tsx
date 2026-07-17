import React from 'react';
import { Plug, Sparkles, Terminal, Server, Copy } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InfoTooltip } from "@/components/ui/info-tooltip";

export default function McpAgentPage() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 relative z-10">
      
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-foreground flex items-center gap-3">
          <Sparkles className="w-10 h-10 text-[#F26522]" />
          Connect Your Agent
        </h1>
        <div className="text-xl text-muted-foreground flex items-center gap-2">
          Elevate your local IDE with native access to our architecture engines via MCP.
          <InfoTooltip content="The Model Context Protocol (MCP) enables your AI agents to directly call our scaffolding and sizing tools, injecting generated infrastructure right into your local files." />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Standard IO Connection */}
        <Card className="border-border/50 bg-card/40 backdrop-blur-md shadow-xl border-[#F26522]/20">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl flex items-center gap-2">
                <Terminal className="w-6 h-6" />
                Standard IO (Local)
                <InfoTooltip content="Connect Cursor or Windsurf directly to the local Python process. This method runs the MCP server locally in your workspace, allowing the agent full access to read our templates directly." />
              </CardTitle>
              <Badge variant="outline" className="bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20">Recommended</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-[#0D1117] border border-border/40 rounded-lg p-4 font-mono text-sm text-gray-300 relative group overflow-hidden">
              <div className="flex flex-col gap-2">
                <span className="text-gray-500"># Run this command in your IDE's MCP config</span>
                <span className="text-green-400">"command": "python"</span>
                <span className="text-green-400">"args": ["-m", "backend.run_mcp_stdio"]</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SSE Connection */}
        <Card className="border-border/50 bg-card/40 backdrop-blur-md shadow-xl border-[#F26522]/20">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Server className="w-6 h-6" />
              Server-Sent Events (SSE)
              <InfoTooltip content="Connect to our running FastAPI backend via HTTP streams. Best if you are already running the FastAPI backend via uvicorn. The agent communicates over HTTP." />
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-[#0D1117] border border-border/40 rounded-lg p-4 font-mono text-sm text-gray-300 relative group overflow-hidden">
              <div className="flex flex-col gap-2">
                <span className="text-gray-500"># Add this URL to your IDE's SSE endpoint config</span>
                <span className="text-blue-400">http://localhost:8000/mcp/sse</span>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      <div className="pt-8">
        <h3 className="text-2xl font-bold mb-4 border-b border-border/50 pb-2 flex items-center gap-2">
          <Plug className="w-6 h-6" />
          Available Capabilities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border border-[#F26522]/10 rounded-lg bg-card/20 hover:bg-[#F26522]/5 transition-colors">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-1">
              scaffold_stack
              <InfoTooltip content="Generates exact file contents (like docker-compose.yml) natively into your IDE." />
            </h4>
          </div>
          <div className="p-4 border border-[#F26522]/10 rounded-lg bg-card/20 hover:bg-[#F26522]/5 transition-colors">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-1">
              calculate_infrastructure
              <InfoTooltip content="Computes vCPUs, RAM, and exact Nginx proxy configs based on scale." />
            </h4>
          </div>
          <div className="p-4 border border-[#F26522]/10 rounded-lg bg-card/20 hover:bg-[#F26522]/5 transition-colors">
            <h4 className="font-bold text-lg mb-2 flex items-center gap-1">
              Next.js Guidelines
              <InfoTooltip content="Exposes a native MCP Resource containing our architecture standards for context. Loaded directly as a context resource so the agent learns your rules instantly." />
            </h4>
          </div>
        </div>
      </div>

    </div>
  );
}
