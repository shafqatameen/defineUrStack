"use client";

import React, { useState } from "react";
import { clsx } from "clsx";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { InfoTooltip } from "@/components/ui/info-tooltip";

type Provider = "AWS" | "DigitalOcean" | "Hetzner" | "GCP";
type Tier = "Hobbyist" | "Production";

const PRICING_DATA: Record<Provider, { baseRate: number; storageRate: number; bandwidthRate: number; name: string; logo: string }> = {
  Hetzner: { baseRate: 2.5, storageRate: 0.04, bandwidthRate: 0.01, name: "Hetzner", logo: "🚀" },
  DigitalOcean: { baseRate: 5, storageRate: 0.10, bandwidthRate: 0.01, name: "DigitalOcean", logo: "💧" },
  GCP: { baseRate: 7.5, storageRate: 0.17, bandwidthRate: 0.08, name: "Google Cloud", logo: "🌐" },
  AWS: { baseRate: 8, storageRate: 0.08, bandwidthRate: 0.09, name: "AWS", logo: "☁️" },
};

export const CostEstimatorDashboard: React.FC = () => {
  // Master State
  const [vCPU, setVCPU] = useState<number>(2);
  const [ram, setRam] = useState<number>(4);
  const [storage, setStorage] = useState<number>(50); // GB
  const [bandwidth, setBandwidth] = useState<number>(100); // GB
  const [concurrentUsers, setConcurrentUsers] = useState<number>(300);
  const [tier, setTier] = useState<Tier>("Hobbyist");

  const handleTierToggle = (newTier: Tier) => setTier(newTier);

  const calculateProviderCost = (provider: Provider) => {
    const p = PRICING_DATA[provider];
    const computeCost = p.baseRate * (vCPU / 2) * (ram / 4);
    const storageCost = p.storageRate * storage;
    const bandwidthCost = p.bandwidthRate * bandwidth;
    const total = computeCost + storageCost + bandwidthCost;
    return {
      compute: computeCost,
      storage: storageCost,
      bandwidth: bandwidthCost,
      total: total
    };
  };

  // Simplified projection model
  const scaleFactor = concurrentUsers / 300;
  // Use DigitalOcean total cost as a baseline for the projection
  const baseCost = calculateProviderCost("DigitalOcean").total;
  const projectedCost = (baseCost * Math.pow(scaleFactor, 1.1)).toFixed(2);
  const instancesNeeded = Math.ceil(scaleFactor);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      {/* Left/Main Column */}
      <div className="xl:col-span-2 space-y-8">
        
        {/* Specification Controls */}
        <div className="bg-[#0b0b0c]/80 backdrop-blur-xl border border-neutral-800 p-6 rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">Infrastructure Specifications</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* vCPU */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm text-neutral-400 font-medium flex items-center">
                  vCPU Cores
                  <InfoTooltip content="The number of virtual processor cores allocated to handle your application's computing tasks and logic execution." />
                </label>
                <input 
                  type="number" 
                  min="1" max="128" 
                  value={vCPU} 
                  onChange={(e) => setVCPU(Number(e.target.value))}
                  className="w-16 bg-neutral-900 border border-neutral-800 text-white text-sm rounded-md px-2 py-1 text-center focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <input 
                type="range" 
                min="1" max="64" step="1"
                value={vCPU} 
                onChange={(e) => setVCPU(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            {/* RAM */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm text-neutral-400 font-medium flex items-center">
                  RAM (GB)
                  <InfoTooltip content="Random Access Memory required to keep your application backend running smoothly and handle active user sessions concurrently." />
                </label>
                <input 
                  type="number" 
                  min="1" max="512" 
                  value={ram} 
                  onChange={(e) => setRam(Number(e.target.value))}
                  className="w-16 bg-neutral-900 border border-neutral-800 text-white text-sm rounded-md px-2 py-1 text-center focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              <input 
                type="range" 
                min="1" max="256" step="1"
                value={ram} 
                onChange={(e) => setRam(parseInt(e.target.value))}
                className="w-full accent-purple-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Storage */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm text-neutral-400 font-medium flex items-center">
                  Storage (SSD)
                  <InfoTooltip content="High-speed solid-state disk space allocated for your operating system, application files, and core database storage." />
                </label>
                <input 
                  type="number" 
                  min="10" max="10000" 
                  value={storage} 
                  onChange={(e) => setStorage(Number(e.target.value))}
                  className="w-20 bg-neutral-900 border border-neutral-800 text-white text-sm rounded-md px-2 py-1 text-center focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <input 
                type="range" 
                min="10" max="2000" step="10"
                value={storage} 
                onChange={(e) => setStorage(parseInt(e.target.value))}
                className="w-full accent-blue-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Bandwidth */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm text-neutral-400 font-medium flex items-center">
                  Bandwidth (Egress)
                  <InfoTooltip content="The volume of data transferred out from your host server to users' browsers per month. Exceeding limits may incur egress fees." />
                </label>
                <input 
                  type="number" 
                  min="100" max="50000" 
                  value={bandwidth} 
                  onChange={(e) => setBandwidth(Number(e.target.value))}
                  className="w-20 bg-neutral-900 border border-neutral-800 text-white text-sm rounded-md px-2 py-1 text-center focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <input 
                type="range" 
                min="100" max="10000" step="100"
                value={bandwidth} 
                onChange={(e) => setBandwidth(parseInt(e.target.value))}
                className="w-full accent-blue-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Pricing Matrix Output */}
        <div className="bg-[#0b0b0c]/80 backdrop-blur-xl border border-neutral-800 p-6 rounded-2xl shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white tracking-tight flex items-center">
              Real-time Cost Comparison
              <TooltipProvider delay={200}>
                <Tooltip>
                  <TooltipTrigger className="ml-2 focus:outline-none"><Info className="w-5 h-5 text-neutral-500 hover:text-white cursor-help" /></TooltipTrigger>
                  <TooltipContent>
                    <p>Estimated monthly costs based on standard listed rates. Does not include free-tier limits.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {(Object.keys(PRICING_DATA) as Provider[]).map((provider) => {
              const costs = calculateProviderCost(provider);
              return (
                <div key={provider} className="bg-[#111113] p-5 rounded-xl border border-neutral-800 hover:border-purple-500/50 transition-all flex flex-col h-full shadow-lg hover:shadow-purple-500/10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-2xl">{PRICING_DATA[provider].logo}</span>
                    <span className="text-sm font-bold text-neutral-300">{PRICING_DATA[provider].name}</span>
                  </div>
                  
                  <div className="flex-1 space-y-3 mb-6">
                    <div className="flex justify-between text-xs text-neutral-500 font-medium border-b border-neutral-800 pb-1">
                      <span>Compute</span>
                      <span>${costs.compute.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-500 font-medium border-b border-neutral-800 pb-1">
                      <span>Storage</span>
                      <span>${costs.storage.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-500 font-medium border-b border-neutral-800 pb-1">
                      <span>Bandwidth</span>
                      <span>${costs.bandwidth.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-neutral-800">
                    <div className="text-3xl font-black text-white flex items-baseline gap-1 tracking-tight">
                      ${costs.total.toFixed(2)}
                      <span className="text-xs text-neutral-500 font-normal tracking-normal">/mo</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Right Column: Cost Projections & Tier */}
      <div className="xl:col-span-1 space-y-8">
        <section className="bg-[#0b0b0c]/80 p-6 rounded-2xl border border-neutral-800 shadow-xl h-full flex flex-col">
          <h2 className="text-xl font-bold tracking-tight mb-8 flex items-center gap-2 text-white">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-purple-500/10 text-purple-400 text-sm">3</span>
            Architecture Type
          </h2>
          
          <div className="flex-1 flex flex-col gap-8">
            {/* Native Tab Design for Tier Switch */}
            <div className="flex flex-col gap-6">
              <div className="flex p-1 bg-neutral-900 rounded-lg border border-neutral-800 w-full shadow-inner">
                <button
                  onClick={() => handleTierToggle("Hobbyist")}
                  className={clsx(
                    "flex-1 py-2 rounded-md text-sm font-semibold transition-all duration-200",
                    tier === "Hobbyist" 
                      ? "bg-neutral-800 text-white shadow-sm border border-neutral-700" 
                      : "text-neutral-500 hover:text-white"
                  )}
                >
                  Hobbyist
                </button>
                <button
                  onClick={() => handleTierToggle("Production")}
                  className={clsx(
                    "flex-1 py-2 rounded-md text-sm font-semibold transition-all duration-200",
                    tier === "Production" 
                      ? "bg-purple-600/20 text-purple-400 shadow-sm border border-purple-500/30" 
                      : "text-neutral-500 hover:text-white"
                  )}
                >
                  Production
                </button>
              </div>

              <div className="mb-4">
                {tier === "Hobbyist" ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h3 className="text-base font-bold text-neutral-200 flex items-center gap-1">
                      Free-Tier Optimized
                      <InfoTooltip content="We recommend Vercel (Free) for frontend and Supabase (Free) for PostgreSQL. Ideal for MVPs and side projects with zero upfront cost." />
                    </h3>
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h3 className="text-base font-bold text-purple-400 flex items-center gap-1">
                      High-Availability Architecture
                      <InfoTooltip content="Multi-region layouts with auto-scaling groups, Read Replicas, and dedicated instances. Designed for scale, reliability, and guaranteed uptime." />
                    </h3>
                  </div>
                )}
              </div>
            </div>

            <div className="w-full h-px bg-neutral-800/80 my-2"></div>

            {/* Architectural Projections */}
            <div className="flex-1 flex flex-col justify-end gap-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Cost Projections</h3>
                <p className="text-neutral-400 text-sm mb-6">Estimate your auto-scaling budget based on traffic spikes.</p>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center text-sm font-medium text-neutral-300 mb-3">
                    <span className="flex items-center">
                      Concurrent Users
                      <InfoTooltip content="The maximum number of active users hitting the application server simultaneously at peak traffic spikes." />
                    </span>
                    <span className="text-purple-400 font-mono bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">{concurrentUsers.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="50" max="10000" step="50"
                    value={concurrentUsers} 
                    onChange={(e) => setConcurrentUsers(parseInt(e.target.value))}
                    className="w-full accent-purple-500 h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Fixed Flexbox Overlap */}
              <div className="bg-[#111113] p-5 rounded-xl border border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg shadow-black/50">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Estimated Monthly Bill</span>
                  <span className="text-3xl font-black text-white">${projectedCost}</span>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-1">
                  <span className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Layout</span>
                  <span className="text-sm font-bold text-purple-400 whitespace-nowrap">{instancesNeeded}x App Instances</span>
                  <span className="text-xs text-neutral-400 whitespace-nowrap">+ Managed Database</span>
                </div>
              </div>
              
              {/* Refined Tip Banner */}
              <div className="flex justify-end mt-4">
                <span className="text-sm font-semibold text-amber-500 flex items-center gap-1">
                  Scale Tip
                  <InfoTooltip content={`At ${concurrentUsers.toLocaleString()} users, we recommend enabling Read Replicas and CDN caching to reduce load on the primary database.`} />
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

    </div>
  );
};
