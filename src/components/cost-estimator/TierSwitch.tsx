"use client";

import React, { useState } from "react";
import { clsx } from "clsx";

export type Tier = "Hobbyist" | "Production";

interface TierSwitchProps {
  onTierChange?: (tier: Tier) => void;
}

export const TierSwitch: React.FC<TierSwitchProps> = ({ onTierChange }) => {
  const [tier, setTier] = useState<Tier>("Hobbyist");

  const handleToggle = (newTier: Tier) => {
    setTier(newTier);
    if (onTierChange) {
      onTierChange(newTier);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-black/40 border border-white/10 rounded-2xl">
      <div className="flex p-1 bg-white/5 rounded-full mb-6">
        <button
          onClick={() => handleToggle("Hobbyist")}
          className={clsx(
            "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300",
            tier === "Hobbyist" 
              ? "bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
              : "text-gray-400 hover:text-white"
          )}
        >
          Hobbyist
        </button>
        <button
          onClick={() => handleToggle("Production")}
          className={clsx(
            "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300",
            tier === "Production" 
              ? "bg-purple-600 text-white shadow-[0_0_15px_rgba(147,51,234,0.5)]" 
              : "text-gray-400 hover:text-white"
          )}
        >
          Production
        </button>
      </div>

      <div className="text-center max-w-md">
        {tier === "Hobbyist" ? (
          <div className="animate-in fade-in zoom-in duration-300">
            <h3 className="text-lg font-bold text-blue-400 mb-2">Free-Tier Optimized</h3>
            <p className="text-sm text-gray-400">
              We recommend <strong>Vercel (Free)</strong> for frontend and <strong>Supabase (Free)</strong> for PostgreSQL. Ideal for MVPs, side projects, and validating ideas with zero upfront cost.
            </p>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in duration-300">
            <h3 className="text-lg font-bold text-purple-400 mb-2">High-Availability Architecture</h3>
            <p className="text-sm text-gray-400">
              Multi-region layouts with auto-scaling groups, Read Replicas, and dedicated instances on AWS or GCP. Designed for scale, reliability, and guaranteed uptime.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
