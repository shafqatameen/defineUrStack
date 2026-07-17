"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useBuilderStore } from "../store"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Loader2, Wand2, FileText } from "lucide-react"

import { generateBlueprintAction } from "@/modules/generation/actions"

export function GenerateButton() {
  const router = useRouter()
  const store = useBuilderStore()
  const { frontend, backend, database, orm, generationMode, setGenerationMode } = store
  const [isGenerating, setIsGenerating] = useState(false)

  const isReady = frontend && backend && database && orm

  const handleGenerate = async () => {
    if (!isReady) return
    setIsGenerating(true)
    
    try {
      const res = await generateBlueprintAction({
        frontend: store.frontend as string,
        backend: store.backend as string,
        database: store.database as string,
        orm: store.orm as string,
        totalUsers: store.totalUsers,
        concurrentUsers: store.concurrentUsers,
        dataPerSec: `${store.dataVolume} ${store.dataUnit}`,
        generationMode: store.generationMode
      })

      if (res.success) {
        router.push(`/result/${res.blueprintId}`)
      }
    } catch (error) {
      console.error(error)
      setIsGenerating(false)
    }
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-card rounded-xl border shadow-sm">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-lg font-semibold">Ready to build your stack?</h3>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Choose between instant template generation or let our AI analyze your scaling parameters to generate a custom production blueprint.
        </p>
      </div>

      <Tabs 
        value={generationMode} 
        onValueChange={(v) => setGenerationMode(v as 'TEMPLATE' | 'AI')}
        className="w-full max-w-sm"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="TEMPLATE" className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Template Mode
          </TabsTrigger>
          <TabsTrigger value="AI" className="flex items-center gap-2">
            <Wand2 className="w-4 h-4" />
            AI Mode
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <Button 
        size="lg" 
        className="w-full max-w-sm text-lg h-14 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20"
        disabled={!isReady || isGenerating}
        onClick={handleGenerate}
      >
        {isGenerating ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Generating AI Skills...
          </>
        ) : (
          <>
            {generationMode === 'AI' ? <Wand2 className="mr-2 h-5 w-5" /> : <FileText className="mr-2 h-5 w-5" />}
            Generate Instructions
          </>
        )}
      </Button>

      {!isReady && (
        <p className="text-xs text-amber-500 font-medium">
          Please select all stack options before generating.
        </p>
      )}
    </div>
  )
}
