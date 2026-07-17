"use client"

import { useState } from "react"
import { useBuilderStore } from "@/modules/builder/store"
import { Button } from "@/components/ui/button"
import { Loader2, Server } from "lucide-react"

export function GenerateDeploymentButton() {
  const store = useBuilderStore()
  const { 
    frontend, backend, database, orm,
    hostingProvider, deliveryMethod, executionEngine
  } = store
  
  const [isGenerating, setIsGenerating] = useState(false)
  const [resultMessage, setResultMessage] = useState<string | null>(null)

  const isCoreReady = frontend && backend && database && orm
  const isDeploymentReady = hostingProvider && deliveryMethod && executionEngine
  const isReady = isCoreReady && isDeploymentReady

  const handleGenerate = async () => {
    if (!isReady) return
    setIsGenerating(true)
    setResultMessage(null)
    
    try {
      // Structure the call for a Python backend response (FastAPI)
      const response = await fetch('http://localhost:8000/api/deploy-pipeline', {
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
        setResultMessage(data.message || "Deployment scripts generated successfully.")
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
    <div className="flex flex-col items-center gap-6 p-6 bg-card rounded-xl border shadow-sm sticky top-8">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-lg font-semibold">Ready to build your stack?</h3>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          Configure your deployment variables to generate production-ready scripts.
        </p>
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
  )
}
