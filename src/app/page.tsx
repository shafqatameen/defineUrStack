import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Layers, Cpu, Database } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gradient-to-b from-background to-muted/20">
      
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        
        <div className="flex justify-center gap-4 text-indigo-500 mb-8">
          <Layers className="w-12 h-12" />
          <Cpu className="w-12 h-12" />
          <Database className="w-12 h-12" />
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          Define Your Stack. <br /> Generate Your Future.
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Select your preferred technologies, define your expected load, and instantly generate a production-ready architecture blueprint powered by AI.
        </p>

        <div className="pt-8">
          <Link href="/builder">
            <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-500/25 transition-all hover:scale-105">
              Start Building Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>

      </div>

    </main>
  )
}
