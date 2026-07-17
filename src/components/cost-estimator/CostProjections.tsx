"use client";

import React, { useState } from "react";

export const CostProjections: React.FC = () => {
  const [concurrentUsers, setConcurrentUsers] = useState<number>(300);

  // Simplified projection model
  const baseCost = 20; // DO base for 300 users
  const scaleFactor = concurrentUsers / 300;
  
  // As it scales, we assume auto-scaling groups which might have non-linear costs
  const projectedCost = (baseCost * Math.pow(scaleFactor, 1.1)).toFixed(2);
  const instancesNeeded = Math.ceil(scaleFactor);

  return (
    <div className="w-full bg-black/40 border border-white/10 p-6 rounded-2xl">
      <h2 className="text-xl font-bold text-white mb-2">Architectural Cost Projections</h2>
      <p className="text-gray-400 text-sm mb-6">Estimate your auto-scaling budget based on traffic spikes.</p>

      <div className="space-y-6">
        <div>
          <label className="flex justify-between text-sm font-medium text-gray-300 mb-2">
            <span>Concurrent Users</span>
            <span className="text-blue-400">{concurrentUsers.toLocaleString()}</span>
          </label>
          <input 
            type="range" 
            min="50" max="10000" step="50"
            value={concurrentUsers} 
            onChange={(e) => setConcurrentUsers(parseInt(e.target.value))}
            className="w-full accent-purple-500"
          />
        </div>

        <div className="bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-400">Estimated Monthly Bill</div>
            <div className="text-3xl font-black text-white">${projectedCost}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-400">Layout</div>
            <div className="text-lg font-semibold text-purple-400">{instancesNeeded}x App Instances</div>
            <div className="text-xs text-gray-500">+ Managed Database</div>
          </div>
        </div>
        
        <div className="text-xs text-gray-500 bg-blue-500/10 p-3 rounded text-blue-300 border border-blue-500/20">
          💡 <strong>Tip:</strong> At {concurrentUsers} users, we recommend enabling Read Replicas and CDN caching to reduce load on the primary database.
        </div>
      </div>
    </div>
  );
};
