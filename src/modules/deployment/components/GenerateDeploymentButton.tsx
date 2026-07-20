// @ts-nocheck
"use client"

import { useState } from "react"
import { useBuilderStore } from "@/modules/builder/store"
import { Button } from "@/components/ui/button"
import { Loader2, Server } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { BlueprintViewer } from "@/modules/blueprints/components/BlueprintViewer"
import { X } from "lucide-react"
import { InfoTooltip } from "@/components/ui/info-tooltip"

export function GenerateDeploymentButton() {
  const store = useBuilderStore()
  const { 
    frontend, backend, database, orm,
    hostingProvider, deliveryMethod, executionEngine
  } = store
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [resultMessage, setResultMessage] = useState<string | null>(null)
  const [outputMethod, setOutputMethod] = useState("ai")
  const [workspacePath, setWorkspacePath] = useState("")
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string | null>(null)

  const isCoreReady = frontend && backend && database && orm
  const isDeploymentReady = hostingProvider && deliveryMethod && executionEngine
  const isReady = isCoreReady && isDeploymentReady

  const handleGenerate = async () => {
    if (!isReady) return
    setIsGenerating(true)
    setResultMessage(null)
    
    try {
      // Structure the call for a Python backend response (FastAPI)
      const response = await fetch('http://127.0.0.1:8000/api/deploy-pipeline', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          stack: {
            frontend: store.frontend,
            backend: store.backend,
            database: store.database,
            orm: store.orm,
          },
          deployment: {
            hostingProvider: store.hostingProvider,
            deliveryMethod: store.deliveryMethod,
            executionEngine: store.executionEngine,
            output_method: outputMethod,
            workspace_path: outputMethod === 'local_fs' ? workspacePath : null
          },
          scale: {
            totalUsers: store.totalUsers,
            concurrentUsers: store.concurrentUsers,
            dataVolume: store.dataVolume,
            dataUnit: store.dataUnit
          }
        })
      })

      if (response.ok) {
        const data = await response.json()
        if (outputMethod === 'ai' && data.markdown) {
          setGeneratedMarkdown(data.markdown)
          setResultMessage("AI Deployment Architecture generated successfully!")
        } else if (outputMethod === 'template') {
          setResultMessage("Config package downloaded!")
        } else if (outputMethod === 'local_fs') {
          setResultMessage("Scripts written to workspace path!")
        } else {
          setResultMessage(data.message || "Deployment scripts generated successfully.")
        }
      } else {
        setResultMessage("Failed to generate deployment scripts.")
      }
    } catch (error) {
      console.error(error)
      setResultMessage("Could not connect to Python backend.")
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <>
      <div className="flex flex-col items-center gap-6 p-6 bg-card rounded-xl border shadow-sm sticky top-8">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-lg font-semibold flex items-center">
          Ready to build your stack?
          <InfoTooltip content="Configure your deployment variables to generate production-ready scripts." />
        </h3>
      </div>

      <div className="w-full max-w-sm space-y-4 my-2">
        <div className="space-y-2">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Output Method</Label>
          <Select value={outputMethod} onValueChange={setOutputMethod}>
            <SelectTrigger className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border-white/30 dark:border-white/10 focus:ring-indigo-500/50">
              <SelectValue placeholder="Select output method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ai">Stream Architecture Guide (AI Mode)</SelectItem>
              <SelectItem value="template">Download Config Package (Template Mode)</SelectItem>
              <SelectItem value="local_fs">Write to Workspace (Local FS Mode)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {outputMethod === 'local_fs' && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Target Directory</Label>
            <Input 
              placeholder="Enter local project path (e.g., /users/project)"
              value={workspacePath}
              onChange={(e) => setWorkspacePath(e.target.value)}
              className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border-white/30 dark:border-white/10 focus-visible:ring-indigo-500/50"
            />
          </div>
        )}
      </div>

      <Button 
        size="lg" 
        className="w-full max-w-sm text-lg h-14 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20"
        disabled={!isReady || isGenerating}
        onClick={handleGenerate}
      >
        {isGenerating ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Generating Scripts...
          </>
        ) : (
          <>
            <Server className="mr-2 h-5 w-5" />
            Generate Instructions
          </>
        )}
      </Button>

      {!isCoreReady && (
        <p className="text-xs text-amber-500 font-medium text-center">
          Please select your core tech stack first in the Web Application builder.
        </p>
      )}
      
      {isCoreReady && !isDeploymentReady && (
        <p className="text-xs text-amber-500 font-medium text-center">
          Please select all deployment options before generating.
        </p>
      )}

      {resultMessage && (
        <p className={`text-sm font-medium text-center ${resultMessage.includes('connect') || resultMessage.includes('Failed') ? 'text-red-500' : 'text-green-600'}`}>
          {resultMessage}
        </p>
      )}
    </div>

    {generatedMarkdown && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
        <div className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-xl shadow-2xl flex flex-col border">
          <Button 
            variant="outline" 
            size="icon" 
            className="absolute top-4 right-4 z-50 rounded-full shadow-md bg-background/80 backdrop-blur-md"
            onClick={() => setGeneratedMarkdown(null)}
          >
            <X className="h-4 w-4" />
          </Button>
          <div className="w-full h-full overflow-auto bg-card rounded-xl">
            <BlueprintViewer markdown={generatedMarkdown} />
          </div>
        </div>
      </div>
    )}
    </>
  )
}
