"use client";

import React, { useState } from "react";

type Provider = "AWS" | "DigitalOcean" | "Hetzner" | "GCP";

interface PlanSpecs {
  vCPU: number;
  ram: number;
}

const PRICING_DATA: Record<Provider, { baseRate: number; name: string; logo: string }> = {
  Hetzner: { baseRate: 2.5, name: "Hetzner", logo: "🚀" },
  DigitalOcean: { baseRate: 5, name: "DigitalOcean", logo: "💧" },
  AWS: { baseRate: 8, name: "AWS", logo: "☁️" },
  GCP: { baseRate: 7.5, name: "Google Cloud", logo: "🌐" },
};

export const PricingMatrix: React.FC = () => {
  const [specs, setSpecs] = useState<PlanSpecs>({ vCPU: 2, ram: 4 });

  // Dummy cost model: baseRate * (vCPU/2) * (RAM/4)
  const calculateCost = (provider: Provider) => {
    const rate = PRICING_DATA[provider].baseRate;
    const cost = rate * (specs.vCPU / 2) * (specs.ram / 4) * 2; // Arbitrary multiplier for demo
    return cost.toFixed(2);
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl">
      <h2 className="text-2xl font-bold text-white mb-6">Real-time Cost Comparison</h2>
      
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex-1 space-y-2">
          <label className="text-sm text-gray-400 font-medium">vCPU Cores: {specs.vCPU}</label>
          <input 
            type="range" 
            min="1" max="16" step="1"
            value={specs.vCPU} 
            onChange={(e) => setSpecs({ ...specs, vCPU: parseInt(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>
        <div className="flex-1 space-y-2">
          <label className="text-sm text-gray-400 font-medium">RAM (GB): {specs.ram}</label>
          <input 
            type="range" 
            min="1" max="64" step="1"
            value={specs.ram} 
            onChange={(e) => setSpecs({ ...specs, ram: parseInt(e.target.value) })}
            className="w-full accent-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {(Object.keys(PRICING_DATA) as Provider[]).map((provider) => (
          <div key={provider} className="bg-black/20 p-5 rounded-xl border border-white/5 hover:border-blue-500/50 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <span className="text-2xl">{PRICING_DATA[provider].logo}</span>
              <span className="text-sm font-semibold text-gray-300">{PRICING_DATA[provider].name}</span>
            </div>
            <div className="text-3xl font-black text-white">
              ${calculateCost(provider)}
              <span className="text-sm text-gray-400 font-normal">/mo</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
