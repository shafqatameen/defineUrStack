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

  const handleDownloadBlueprint = () => {
    if (!isReady) return
    const blueprintData = {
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
      styling: store.styling,
      stateManagement: store.stateManagement,
      storage: store.storage,
      payments: store.payments,
      testing: store.testing,
      cicd: store.cicd,
      analytics: store.analytics,
      hostingProvider: store.hostingProvider,
      deliveryMethod: store.deliveryMethod,
      executionEngine: store.executionEngine,
      mode: store.generationMode
    }
    
    const blob = new Blob([JSON.stringify(blueprintData, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "my-app.definestack.json"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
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
        className="w-full"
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

      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <Button 
          size="lg" 
          variant="outline"
          className="w-full sm:w-1/3 text-sm h-14"
          disabled={!isReady || isGenerating}
          onClick={handleDownloadBlueprint}
        >
          <FileText className="mr-2 h-4 w-4" />
          Export JSON
        </Button>

        <Button 
          size="lg" 
          className="w-full sm:w-2/3 text-lg h-14"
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
      </div>

      {!isReady && (
        <p className="text-xs text-amber-500 font-medium">
          Please select all stack options before generating.
        </p>
      )}
    </div>
  )
}
