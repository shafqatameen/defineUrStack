import React from 'react';
import { cn } from '@/lib/utils';
import { integrationCategories } from '../lib/integrationConfig';
import { CreditCard, Mail, BarChart, Activity, Search, ToggleLeft, Bell, Map, Headphones, Terminal } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  CreditCard: <CreditCard className="w-5 h-5" />,
  Mail: <Mail className="w-5 h-5" />,
  BarChart: <BarChart className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  Search: <Search className="w-5 h-5" />,
  ToggleLeft: <ToggleLeft className="w-5 h-5" />,
  Bell: <Bell className="w-5 h-5" />,
  Map: <Map className="w-5 h-5" />,
  Headphones: <Headphones className="w-5 h-5" />,
  Terminal: <Terminal className="w-5 h-5" />
};

interface IntegrationsPanelProps {
  integrations: Record<string, string>;
  tier: 'hobbyist' | 'production';
  onSelect: (categoryId: string, optionId: string) => void;
}

export function IntegrationsPanel({ integrations, tier, onSelect }: IntegrationsPanelProps) {
  return (
    <div className="max-w-[1200px] mx-auto">
      <h2 className="text-2xl font-bold tracking-tight mb-2">3rd Party Integrations</h2>
      <p className="text-sm text-slate-500 mb-8">Extend your stack with best-in-class services.</p>
      
      <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
        {integrationCategories.map(category => {
          const selectedValue = integrations[category.id] || "";
          
          return (
            <div 
              key={category.id} 
              className={cn(
                "bg-[#f6f6ef] p-5 rounded-xl flex flex-col border transition-all duration-300 group border-black/5 hover:border-[#ff6600]/40 hover:shadow-lg hover:-translate-y-1"
              )}
            >
              <div className="flex items-start justify-between mb-1">
                <div className="flex items-center gap-2">
                  <div className={cn(category.color, "group-hover:scale-110 transition-transform")}>
                    {iconMap[category.icon] || <Terminal className="w-5 h-5" />}
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#ff6600] transition-colors">
                    {category.title}
                  </h3>
                </div>
              </div>
              <p className="text-xs text-slate-500 mb-5">{category.description}</p>
              
              <div className="mt-auto space-y-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">Select provider</label>
                  <div className="relative">
                    <select 
                      value={selectedValue}
                      onChange={(e) => onSelect(category.id, e.target.value)}
                      className={cn(
                        "w-full h-8 px-2.5 text-xs bg-white/60 hover:bg-white border rounded-md appearance-none focus:outline-none focus:ring-1 transition-colors cursor-pointer",
                        "border-slate-300 focus:border-[#ff6600] focus:ring-[#ff6600] group-hover:border-[#ff6600]/40"
                      )}
                    >
                      <option value="">None / Skip</option>
                      {category.options.map(opt => {
                        const isDisabled = tier === 'hobbyist' && !opt.freeTier;
                        return (
                          <option 
                            key={opt.id} 
                            value={opt.id} 
                            disabled={isDisabled}
                          >
                            {opt.label} {isDisabled ? '(Paid)' : ''}
                          </option>
                        );
                      })}
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#ff6600]/70 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
