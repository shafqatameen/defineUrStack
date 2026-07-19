"use client"

import React from "react"
import { useBuilderStore } from "../store"
import { InfoTooltip } from "@/components/ui/info-tooltip"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface TierSelectorProps {
  mode: 'web' | 'app'
}

export const TierSelector: React.FC<TierSelectorProps> = ({ mode }) => {
  const { tier, setTier } = useBuilderStore()

  return (
    <div className="flex flex-col mb-8">
      <h2 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 text-sm">✦</span>
        Architecture Tier
        <InfoTooltip content={tier === "Hobbyist" ? "We have auto-selected a free-tier optimized stack. While in Hobbyist mode, paid and enterprise options are disabled in the dropdowns." : "Full control. Select any custom combination of frameworks, databases, and infrastructure."} />
      </h2>
      
      <Tabs 
        value={tier} 
        onValueChange={(v) => setTier(v as "Hobbyist" | "Production", mode)}
        className="w-full max-w-[400px]"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="Hobbyist" className="text-xs">
            Hobbyist
          </TabsTrigger>
          <TabsTrigger value="Production" className="text-xs">
            Production
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  )
}
