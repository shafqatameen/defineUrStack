import React from "react"
import { cn } from "@/lib/utils"
import { ArchSummary, fmtNum } from "./ArchitectureCalculator"
import { allOptionsMap } from "../lib/stackConfig"
import { getIntegrationOption, integrationCategories } from "../lib/integrationConfig"
import { Users, Globe, Lock, Cpu, Database, Smartphone, Cloud, X } from "lucide-react"

interface ArchitectureDiagramProps {
  appType: 'website' | 'app'
  tier: 'hobbyist' | 'production'
  selections: Record<string, string>
  archSummary: ArchSummary | null
  conflicts: Record<string, { tier: string, reason: string }>
  health: { score: number, maxScore: number, issues: string[] }
  integrations?: Record<string, string>
  onIntegrationRemove?: (id: string) => void
}

const getOptionLabel = (id?: string) => id ? (allOptionsMap[id]?.label || id) : null

function ConnectorArrow({ label, active }: { label: string, active: boolean }) {
  return (
    <div className={cn("flex flex-col items-center justify-center my-1 opacity-0 animate-[fade-in_0.5s_ease-out_forwards]", active ? "opacity-100" : "opacity-30")}>
      <div className="h-4 w-px bg-slate-300" />
      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-100/80 border border-slate-200">
        <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500">{label}</span>
      </div>
      <div className="h-4 w-px bg-slate-300 relative">
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[3px] border-l-transparent border-r-[3px] border-r-transparent border-t-[4px] border-t-slate-300" />
      </div>
    </div>
  )
}

function LayerBlock({ 
  id, 
  title, 
  icon: Icon, 
  primaryText, 
  secondaryItems = [],
  color,
  hasConflict = false,
  isEmpty = false
}: { 
  id: string, 
  title: string, 
  icon: React.ElementType, 
  primaryText?: string | null,
  secondaryItems?: (string | null)[],
  color: string,
  hasConflict?: boolean,
  isEmpty?: boolean
}) {
  const activeSecondary = secondaryItems.filter(Boolean) as string[];

  if (isEmpty) {
    return (
      <div className="border-2 border-dashed border-slate-200 bg-white/40 rounded-xl p-3 flex items-center gap-3 opacity-50 relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-slate-400" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{title}</p>
          <p className="text-xs text-slate-400 italic">Not selected</p>
        </div>
      </div>
    )
  }

  return (
    <div 
      className={cn(
        "bg-white rounded-xl p-3 flex flex-col gap-2 relative border shadow-sm transition-all animate-[slide-down_0.3s_ease-out_forwards]",
        hasConflict ? "border-red-300 bg-red-50/50" : "border-black/5"
      )}
      style={{ borderLeftWidth: '4px', borderLeftColor: hasConflict ? '#ef4444' : color }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-slate-50 flex items-center justify-center border border-black/5">
            <Icon className="w-3.5 h-3.5" style={{ color: hasConflict ? '#ef4444' : color }} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{title}</span>
        </div>
        
        {/* Status Dot */}
        <div className={cn("w-2 h-2 rounded-full", hasConflict ? "bg-red-500 animate-pulse" : "bg-emerald-500")} />
      </div>

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 mt-1 pl-1">
        <span className={cn("text-sm font-bold", hasConflict ? "text-red-900" : "text-slate-800")}>
          {primaryText}
        </span>
        
        {activeSecondary.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 ml-auto">
            {activeSecondary.map((item, idx) => (
              <span key={idx} className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function ArchitectureDiagram({ appType, tier, selections, archSummary, conflicts, health, integrations = {}, onIntegrationRemove }: ArchitectureDiagramProps) {
  
  // Extract data for layers
  const isApp = appType === 'app';
  
  const frontend = getOptionLabel(selections[isApp ? 'mobile_framework' : 'frontend']);
  const styling = getOptionLabel(selections['styling']);
  const state = getOptionLabel(selections['state']);
  
  const auth = getOptionLabel(selections['auth']);
  
  const backend = getOptionLabel(selections['backend']);
  
  const db = getOptionLabel(selections[isApp ? 'remote_db' : 'database']);
  const localDb = getOptionLabel(selections['local_db']);
  const orm = getOptionLabel(selections['orm']);
  
  const cloudProvider = getOptionLabel(selections['cloud_provider']);
  const compute = getOptionLabel(selections['compute']);
  const cicd = getOptionLabel(selections['cicd']);
  const cdn = getOptionLabel(selections['cdn']);
  const container = getOptionLabel(selections['containerization']);

  // Figure out connector labels
  const getDbLabel = () => {
    if (orm) return orm;
    if (db?.toLowerCase().includes('sql') && !db.toLowerCase().includes('nosql')) return 'SQL';
    if (db?.toLowerCase().includes('mongo') || db?.toLowerCase().includes('dynamo') || db?.toLowerCase().includes('firebase')) return 'NoSQL';
    return 'TCP / Connection';
  };

  return (
    <div className="flex flex-col h-full animate-[fade-in_0.3s_ease-out]">
      {/* ── APP IDENTITY CARD ── */}
      <div className="bg-white border border-black/5 rounded-xl p-3 shadow-sm flex items-center gap-3 mb-2 shrink-0">
        <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center border border-indigo-100">
           {isApp ? <Smartphone className="w-5 h-5 text-indigo-500" /> : <Globe className="w-5 h-5 text-indigo-500" />}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-slate-800 text-sm">My {isApp ? 'Mobile App' : 'Web Application'}</h3>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={cn("w-1.5 h-1.5 rounded-full", tier === 'production' ? 'bg-orange-500' : 'bg-blue-500')} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {tier === 'production' ? 'Production Tier' : 'Hobbyist Tier'}
            </span>
          </div>
        </div>
      </div>

      {/* ── STACK HEALTH ── */}
      <div className="mx-1 mt-2 mb-4 bg-white border border-black/5 rounded-lg p-2.5 shadow-sm shrink-0">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Stack Health</span>
          <span className="text-xs font-bold text-slate-700">{health.score} / {health.maxScore}</span>
        </div>
        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            className={cn("h-full transition-all duration-500", health.score / health.maxScore >= 0.8 || health.maxScore === 0 ? "bg-emerald-500" : health.score / health.maxScore >= 0.5 ? "bg-amber-500" : "bg-red-500")}
            style={{ width: `${health.maxScore > 0 ? (health.score / health.maxScore) * 100 : 100}%` }}
          />
        </div>
      </div>

      {/* ── DIAGRAM AREA ── */}
      <div className="flex-1 overflow-y-auto px-2 pb-8 diagram-scrollbar">
        <div className="max-w-[280px] mx-auto flex flex-col">
          
          {/* USERS / SCALE LAYER */}
          <LayerBlock 
            id="scale" 
            title="Users & Traffic" 
            icon={Users}
            color="#f97316"
            primaryText={archSummary ? `${fmtNum(archSummary.peakRps)} req/s` : "Unknown Scale"}
            secondaryItems={archSummary ? [archSummary.scaleProfile] : []}
            isEmpty={!archSummary}
          />
          
          <ConnectorArrow label="CDN / Edge" active={!!archSummary && !!frontend} />

          {/* CLIENT LAYER */}
          <LayerBlock 
            id="client"
            title="Client Layer"
            icon={Globe}
            color="#3b82f6"
            primaryText={frontend}
            secondaryItems={[styling, state]}
            isEmpty={!frontend}
            hasConflict={!!conflicts[isApp ? 'mobile_framework' : 'frontend'] || !!conflicts['styling'] || !!conflicts['state']}
          />

          <ConnectorArrow label="HTTPS" active={!!frontend && !!auth} />

          {/* AUTH GATEWAY */}
          <LayerBlock 
            id="auth"
            title="Auth Gateway"
            icon={Lock}
            color="#f59e0b"
            primaryText={auth}
            isEmpty={!auth}
            hasConflict={!!conflicts['auth']}
          />

          <ConnectorArrow label="JWT / Session" active={!!auth && !!backend} />

          {/* BACKEND LAYER */}
          <LayerBlock 
            id="backend"
            title="API / Backend"
            icon={Cpu}
            color="#22c55e"
            primaryText={backend}
            isEmpty={!backend}
            hasConflict={!!conflicts['backend']}
          />

          <ConnectorArrow label={getDbLabel()} active={!!backend && (!!db || !!localDb)} />

          {/* DATA LAYER */}
          <LayerBlock 
            id="data"
            title="Data Layer"
            icon={Database}
            color="#a855f7"
            primaryText={db || localDb}
            secondaryItems={db && localDb ? [localDb] : orm ? [orm] : []}
            isEmpty={!db && !localDb}
            hasConflict={!!conflicts['database'] || !!conflicts['remote_db'] || !!conflicts['local_db'] || !!conflicts['orm']}
          />

          <ConnectorArrow label={`runs on ${container && container !== 'None' ? container : 'Platform'}`} active={(!!db || !!localDb) && (!!cloudProvider || !!compute)} />
          
          {/* DEPLOYMENT LAYER */}
          <LayerBlock 
            id="deployment"
            title="Deployment Layer"
            icon={Cloud}
            color="#06b6d4"
            primaryText={cloudProvider || compute ? `${cloudProvider || 'Any Cloud'} — ${compute || 'Default Compute'}` : null}
            secondaryItems={[cicd, cdn]}
            isEmpty={!cloudProvider && !compute}
            hasConflict={!!conflicts['cloud_provider'] || !!conflicts['compute'] || !!conflicts['cicd'] || !!conflicts['cdn']}
          />

          {/* INTEGRATIONS SECTION */}
          {Object.keys(integrations).length > 0 && (
            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="w-full border-t border-slate-300 border-dashed"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-[#f6f6ef] px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  Integrations
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {Object.entries(integrations).map(([catId, optId]) => {
                  const category = integrationCategories.find(c => c.id === catId);
                  const option = getIntegrationOption(catId, optId);
                  if (!category || !option) return null;
                  
                  return (
                    <div 
                      key={catId} 
                      className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-slate-200 rounded-full shadow-sm text-xs font-semibold text-slate-700 animate-[fade-in_0.3s_ease-out]"
                    >
                      <span className={category.color}>■</span>
                      <span>{option.label}</span>
                      {onIntegrationRemove && (
                        <button 
                          onClick={() => onIntegrationRemove(catId)}
                          className="ml-1 p-0.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>
      </div>
      
      {/* Custom styles for animations and scrollbar */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes slide-down {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .diagram-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .diagram-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .diagram-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0,0,0,0.1);
          border-radius: 4px;
        }
      `}} />
    </div>
  )
}