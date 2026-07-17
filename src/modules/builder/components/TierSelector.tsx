"use client"

import React from "react"
import { clsx } from "clsx"
import { useBuilderStore } from "../store"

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
      </h2>
      <div className="flex p-1 bg-black/20 border border-white/10 rounded-lg max-w-fit">
        <button
          onClick={() => setTier("Hobbyist", mode)}
          className={clsx(
            "px-8 py-2.5 rounded-md text-sm font-semibold transition-all duration-300",
            tier === "Hobbyist"
              ? "bg-[#F26522] text-white shadow-[0_4px_14px_0_rgb(242,101,34,0.39)] hover:shadow-[0_6px_20px_rgba(242,101,34,0.23)] hover:bg-[#ff7a33] border border-[#F26522]/50"
              : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5 border border-transparent"
          )}
        >
          Hobbyist / Free-Tier
        </button>
        <button
          onClick={() => setTier("Production", mode)}
          className={clsx(
            "px-8 py-2.5 rounded-md text-sm font-semibold transition-all duration-300",
            tier === "Production"
              ? "bg-purple-600 text-white shadow-md"
              : "text-muted-foreground hover:text-foreground hover:bg-black/5 dark:hover:bg-white/5 border border-transparent"
          )}
        >
          Production / Dedicated
        </button>
      </div>
      <p className="text-sm text-muted-foreground mt-3 max-w-2xl">
        {tier === "Hobbyist" 
          ? "We have auto-selected a free-tier optimized stack. While in Hobbyist mode, paid and enterprise options are disabled in the dropdowns."
          : "Full control. Select any custom combination of frameworks, databases, and infrastructure."}
      </p>
    </div>
  )
}
