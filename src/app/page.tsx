import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Bot, Code2, Database } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-transparent">
      
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 relative z-10">
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-semibold text-primary mb-4 backdrop-blur-md">
          <Bot className="w-4 h-4 mr-2" />
          The Ultimate Meta-Tool for AI Agents
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground">
          Define Your Stack.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F26522] to-[#ff985c]">
            Generate Your AI Skills.
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
          Select your preferred technologies, define your load, and instantly generate an authoritative <code className="text-primary bg-primary/10 px-2 py-0.5 rounded-md">SKILL.md</code> file that teaches your AI Agent exactly how to build your app.
        </p>

        {/* Call to Action */}
        <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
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

        {/* Feature Icons */}
        <div className="flex justify-center gap-12 text-muted-foreground/50 pt-16 mt-8 border-t border-border/50">
          <div className="flex flex-col items-center gap-2">
            <Code2 className="w-8 h-8" />
            <span className="text-xs font-bold uppercase tracking-wider">Frontend</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Database className="w-8 h-8" />
            <span className="text-xs font-bold uppercase tracking-wider">Backend</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Bot className="w-8 h-8" />
            <span className="text-xs font-bold uppercase tracking-wider">AI Persona</span>
          </div>
        </div>

      </div>

    </main>
  )
}
