// @ts-nocheck
"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"
import { PanelLeftOpen, PanelRightOpen, CornerDownRight, History, Cpu, Map as MapIcon, Layers, User, AlertTriangle, CheckCircle2, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { ArchitectureCalculator, ArchSummary, fmtNum } from "./ArchitectureCalculator"
import { ArchitectureDiagram } from "./ArchitectureDiagram"
import { getWebConfigItems, getAppConfigItems, getServerConfigItems, getCompatibility, checkAllConflicts, calculateStackHealth, allOptionsMap } from "../lib/stackConfig"
import { useBuilderPersistence } from "../hooks/useBuilderPersistence"
import { HistoryPanel } from "./HistoryPanel"
import { BlueprintModal } from "./BlueprintModal"
import { IntegrationsPanel } from "./IntegrationsPanel"
import { Sparkles, Save, Puzzle } from "lucide-react"

function NotebookLeftCloseIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
      <line x1="9" y1="3" x2="9" y2="21" />
      <polyline points="15 8 11 12 15 16" />
    </svg>
  )
}

function NotebookRightCloseIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="3" ry="3" />
      <line x1="15" y1="3" x2="15" y2="21" />
      <polyline points="9 8 13 12 9 16" />
    </svg>
  )
}

const categoryColors: Record<string, string> = {
  frontend:         '#3b82f6',
  backend:          '#22c55e',
  database:         '#a855f7',
  orm:              '#6366f1',
  local_db:         '#a855f7',
  remote_db:        '#7c3aed',
  mobile_framework: '#ec4899',
  auth:             '#f59e0b',
  styling:          '#db2777',
  state:            '#06b6d4',
  storage:          '#84cc16',
  payments:         '#10b981',
  testing:          '#f97316',
  cicd:             '#64748b',
  analytics:        '#0ea5e9',
  notifications:    '#8b5cf6',
}

// End category colors

export function BuilderWorkspace() {
  const [leftPanelOpen, setLeftPanelOpen] = useState(true)
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [blueprintOpen, setBlueprintOpen] = useState(false)
  const [editName, setEditName] = useState('')
  const [isEditingName, setIsEditingName] = useState(false)
  
  const [appType, setAppType] = useState<'website'|'app'>('website')
  const [tier, setTier] = useState<'hobbyist'|'production'>('production')
  const [activeMenu, setActiveMenu] = useState<'architecture'|'web'|'server'|'integrations'|null>(null)

  const leftPanelRef = useRef<any>(null)
  const rightPanelRef = useRef<any>(null)

  const [selections, setSelections] = useState<Record<string, string>>({})
  const [integrations, setIntegrations] = useState<Record<string, string>>({})
  const [archSummary, setArchSummary] = useState<ArchSummary | null>(null)

  const {
    isHydrated,
    projects,
    activeProject,
    activeProjectId,
    lastSaved,
    saveProject,
    switchProject,
    createProject,
    deleteProject,
  } = useBuilderPersistence()

  // Sync from persistence to local state when activeProject changes
  useEffect(() => {
    if (activeProject && isHydrated) {
      setAppType(activeProject.appType)
      setTier(activeProject.tier)
      setSelections(activeProject.selections)
      setIntegrations(activeProject.integrations || {})
      if (activeProject.archSummary) {
        setArchSummary(activeProject.archSummary)
      }
      setEditName(activeProject.name)
    }
  }, [activeProjectId, isHydrated]) // only run when active project switches or initial hydrate

  // Auto-save local state changes to persistence
  useEffect(() => {
    if (activeProjectId && isHydrated) {
      const handler = setTimeout(() => {
        saveProject(activeProjectId, {
          appType,
          tier,
          selections,
          integrations,
          archSummary,
          healthScore: calculateStackHealth(selections).score
        })
      }, 800)
      return () => clearTimeout(handler)
    }
  }, [appType, tier, selections, integrations, archSummary, activeProjectId, isHydrated, saveProject])

  const handleNameSubmit = () => {
    setIsEditingName(false)
    if (activeProjectId && editName.trim()) {
      saveProject(activeProjectId, { name: editName.trim() })
    }
  }
  
  const currentConfigItems = activeMenu === 'web'
    ? (appType === 'website' ? getWebConfigItems(tier) : getAppConfigItems(tier))
    : activeMenu === 'server'
    ? getServerConfigItems(tier)
    : [];
  const selectedCount = Object.keys(selections).length
  const conflicts = checkAllConflicts(selections)
  const health = calculateStackHealth(selections)

  const handleSelect = (id: string, value: string) => {
    setSelections(prev => {
      const next = { ...prev }
      if (!value) { delete next[id] } else { next[id] = value }
      return next
    })
  }

  const handleIntegrationSelect = (categoryId: string, optionId: string) => {
    setIntegrations(prev => {
      const next = { ...prev }
      if (!optionId) { delete next[categoryId] } else { next[categoryId] = optionId }
      return next
    })
  }

  const handleArchChange = useCallback((s: ArchSummary) => setArchSummary(s), [])

  // Remove the auto-clear since we want to keep selections when switching tiers unless we want strict reset.
  // We'll let the user manually change things or rely on compatibility engine to show errors.

  const toggleLeftPanel = () => {
    if (leftPanelRef.current) {
      if (leftPanelOpen) {
        leftPanelRef.current.collapse()
      } else {
        leftPanelRef.current.expand()
      }
    }
  }

  const toggleRightPanel = () => {
    if (rightPanelRef.current) {
      if (rightPanelOpen) {
        rightPanelRef.current.collapse()
      } else {
        rightPanelRef.current.expand()
      }
    }
  }

  return (
    // YC Light Theme Main Container
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-[#f6f6ef] text-slate-900 font-sans">
      
      {/* Global Header (Top Bar) */}
      <header className="flex-none h-14 bg-white border-b border-black/10 flex items-center justify-between px-4 shadow-sm z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#ff6600] flex items-center justify-center text-white font-bold rounded-sm text-lg shadow-sm">Y</div>
          <span className="font-semibold text-base tracking-tight hidden md:inline-block">DefineUrStack</span>
          
          <div className="w-px h-4 bg-black/10 mx-2 hidden md:block" />
          
          {/* Project Name Editor */}
          {activeProject && (
            <div className="flex items-center gap-2">
              {isEditingName ? (
                <input 
                  autoFocus
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  onBlur={handleNameSubmit}
                  onKeyDown={e => e.key === 'Enter' && handleNameSubmit()}
                  className="h-8 px-2 text-sm font-bold bg-slate-50 border border-[#ff6600] rounded outline-none min-w-[200px]"
                />
              ) : (
                <div 
                  onClick={() => setIsEditingName(true)}
                  className="h-8 px-2 flex items-center text-sm font-bold hover:bg-slate-100 rounded cursor-pointer transition-colors border border-transparent hover:border-slate-200"
                  title="Click to rename"
                >
                  {activeProject.name}
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setHistoryOpen(true)}
            className="h-8 px-3 rounded-md text-slate-600 hover:bg-black/5 hover:text-slate-900 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <History className="w-3.5 h-3.5" />
            Projects
          </button>
          <Link href="/mcp-agent" className="h-8 px-3 rounded-md text-slate-600 hover:bg-black/5 hover:text-slate-900 text-xs font-semibold flex items-center gap-1.5 transition-colors">
            <Cpu className="w-3.5 h-3.5" />
            MCP Agent
          </Link>
          <Link href="/builder" className="h-8 px-3 rounded-md text-[#ff6600] bg-[#ff6600]/10 hover:bg-[#ff6600]/20 text-xs font-semibold flex items-center gap-1.5 transition-colors">
            <MapIcon className="w-3.5 h-3.5" />
            Application Map
          </Link>

          
          {/* Profile Avatar */}
          <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 ml-2 overflow-hidden flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer">
            <User className="w-4 h-4" />
          </div>
        </div>
      </header>

      {/* Main Workspace Area */}
      <main className="flex-1 overflow-hidden p-2 md:p-4">
        {/* @ts-ignore: Shadcn resizable panel types erroring locally */}
        <ResizablePanelGroup direction="horizontal" className="h-full w-full gap-3">
          
          {/* LEFT PANEL */}
          <ResizablePanel 
            id="panel-left-v5"
            order={1}
            ref={leftPanelRef}
            defaultSize={20} 
            minSize={15}
            collapsible={true}
            collapsedSize={0}
            onResize={(size) => {
              if (size === 0) {
                if (leftPanelOpen) setLeftPanelOpen(false)
              } else {
                if (!leftPanelOpen) setLeftPanelOpen(true)
              }
            }}
            className={cn("min-w-0 transition-all duration-300 ease-in-out")}
          >
            <div className={cn(
              "w-full h-full bg-white border border-black/10 rounded-xl shadow-sm flex flex-col overflow-hidden",
              !leftPanelOpen && "hidden"
            )}>
              <div className="flex-none h-12 border-b border-black/5 flex items-center justify-between px-3">
                <span className="font-semibold text-sm">Configuration</span>
                <button onClick={toggleLeftPanel} className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors" title="Collapse Left Panel">
                  <NotebookLeftCloseIcon className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 min-h-0">
                {/* App Type Selection */}
                <div className="flex">
                  <button 
                    onClick={() => setAppType('website')}
                    className={cn(
                      "flex-1 h-10 border text-sm font-medium transition-colors rounded-l-md focus:z-10 relative", 
                      appType === 'website' 
                        ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5 z-10" 
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-r-transparent"
                    )}
                  >
                    website
                  </button>
                  <button 
                    onClick={() => setAppType('app')}
                    className={cn(
                      "flex-1 h-10 border text-sm font-medium transition-colors rounded-r-md focus:z-10 relative -ml-px", 
                      appType === 'app' 
                        ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5 z-10" 
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    app
                  </button>
                </div>

                {/* Tier Selection */}
                <div className="flex">
                  <button 
                    onClick={() => setTier('hobbyist')}
                    className={cn(
                      "flex-1 h-10 border text-xs font-medium transition-colors rounded-l-md focus:z-10 relative", 
                      tier === 'hobbyist' 
                        ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5 z-10" 
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-r-transparent"
                    )}
                  >
                    Hobbyist / Free-Tier
                  </button>
                  <button 
                    onClick={() => setTier('production')}
                    className={cn(
                      "flex-1 h-10 border text-xs font-medium transition-colors rounded-r-md focus:z-10 relative -ml-px", 
                      tier === 'production' 
                        ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5 z-10" 
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    Production / Dedicated
                  </button>
                </div>

                {/* Main Menus */}
                <button 
                  onClick={() => setActiveMenu('architecture')}
                  className={cn("w-full h-12 border rounded-sm text-sm font-medium transition-colors", activeMenu === 'architecture' ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5" : "border-slate-200 text-slate-600 hover:border-slate-300")}
                >
                  Architecture Parameters
                </button>

                <button 
                  onClick={() => setActiveMenu('web')}
                  className={cn("w-full h-12 border rounded-sm text-sm font-medium transition-colors", activeMenu === 'web' ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5" : "border-slate-200 text-slate-600 hover:border-slate-300")}
                >
                  {appType === 'app' ? 'Mobile Application Framework' : 'Web Application Framework'}
                </button>

                <button 
                  onClick={() => setActiveMenu('server')}
                  className={cn("w-full h-12 border rounded-sm text-sm font-medium transition-colors", activeMenu === 'server' ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5" : "border-slate-200 text-slate-600 hover:border-slate-300")}
                >
                  {appType === 'app' ? 'App Distribution & Deployment' : 'Server & Deployment'}
                </button>
                
                <button 
                  onClick={() => setActiveMenu('integrations')}
                  className={cn("w-full h-12 border rounded-sm text-sm font-medium transition-colors flex items-center justify-center gap-2", activeMenu === 'integrations' ? "border-[#ff6600] text-[#ff6600] bg-[#ff6600]/5" : "border-slate-200 text-slate-600 hover:border-slate-300")}
                >
                  <Puzzle className="w-4 h-4" />
                  3rd Party Integrations
                  {Object.keys(integrations).length > 0 && (
                    <span className="bg-[#ff6600] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ml-1">
                      {Object.keys(integrations).length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </ResizablePanel>

          {/* Drag handle between Left and Center */}
          <ResizableHandle className={cn("w-1 bg-black/8 hover:bg-[#ff6600]/40 transition-colors cursor-col-resize rounded-full", !leftPanelOpen && "hidden")} />

          {/* CENTER PANEL */}
          <ResizablePanel 
            id="panel-center-v5" 
            order={2} 
            defaultSize={60} 
            minSize={30}
            className="min-w-0"
          >
            <div className="w-full h-full bg-white border border-black/10 rounded-xl shadow-sm flex flex-col overflow-hidden relative">
              {/* Overlay Toggles (Show when panels are collapsed) */}
              {!leftPanelOpen && (
                <button
                  onClick={toggleLeftPanel}
                  className="absolute left-4 top-4 z-20 p-2 bg-white border border-black/10 rounded-md shadow-sm text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <PanelLeftOpen className="w-4 h-4" />
                </button>
              )}
              {!rightPanelOpen && (
                <button
                  onClick={toggleRightPanel}
                  className="absolute right-4 top-4 z-20 p-2 bg-white border border-black/10 rounded-md shadow-sm text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <PanelRightOpen className="w-4 h-4" />
                </button>
              )}

              {/* Main Content Area */}
              <div className="flex-1 overflow-y-auto p-8 md:p-12 min-h-0">
                {activeMenu === 'architecture' && (
                  <ArchitectureCalculator onSummaryChange={handleArchChange} />
                )}
                {activeMenu === 'web' && (
                  <div className="max-w-[1200px] mx-auto">
                    <h2 className="text-2xl font-bold tracking-tight mb-2">
                      {appType === 'app' ? 'Mobile Application Framework' : 'Web Application Framework'}
                    </h2>
                    <p className="text-sm text-slate-500 mb-8">Select frameworks and tools for your {tier} {appType}.</p>
                    
                    <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
                      {currentConfigItems.map((item) => {
                        const hasConflict = conflicts[item.id];
                        
                        const groupedOptions = {
                          excellent: [] as any[],
                          compatible: [] as any[],
                          limited: [] as any[],
                          incompatible: [] as any[],
                        };
                        
                        item.options.forEach(opt => {
                          const mockSelections = { ...selections, [item.id]: opt.id };
                          const comp = getCompatibility(mockSelections, opt.id, item.id);
                          if (comp.tier === 'excellent') groupedOptions.excellent.push(opt);
                          else if (comp.tier === 'limited') groupedOptions.limited.push(opt);
                          else if (comp.tier === 'incompatible') groupedOptions.incompatible.push({ ...opt, reason: comp.reason });
                          else groupedOptions.compatible.push(opt);
                        });

                        return (
                          <div 
                            key={item.id} 
                            className={cn(
                              "bg-[#f6f6ef] p-5 rounded-xl flex flex-col border transition-all duration-300 group",
                              hasConflict ? "border-red-500 shadow-sm shadow-red-500/20" : "border-black/5 hover:border-[#ff6600]/40 hover:shadow-lg hover:-translate-y-1"
                            )}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <h3 className={cn("font-bold text-sm transition-colors", hasConflict ? "text-red-600" : "text-slate-900 group-hover:text-[#ff6600]")}>
                                {item.title} {item.required && <span className="text-red-500">*</span>}
                              </h3>
                              {selections[item.id] && (
                                hasConflict ? <XCircle className="w-4 h-4 text-red-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mb-5">{item.description}</p>
                            
                            <div className="mt-auto space-y-2">
                              {hasConflict && (
                                <div className="text-[10px] bg-red-50 text-red-600 p-2 rounded border border-red-100 flex items-start gap-1.5 leading-tight">
                                  <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
                                  <span>{hasConflict.reason}</span>
                                </div>
                              )}
                              
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">{item.label}</label>
                                <div className="relative">
                                  <select 
                                    value={selections[item.id] ?? ""}
                                    onChange={(e) => handleSelect(item.id, e.target.value)}
                                    className={cn(
                                      "w-full h-8 px-2.5 text-xs bg-white/60 hover:bg-white border rounded-md appearance-none focus:outline-none focus:ring-1 transition-colors cursor-pointer",
                                      hasConflict ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-slate-300 focus:border-[#ff6600] focus:ring-[#ff6600] group-hover:border-[#ff6600]/40"
                                    )}
                                  >
                                    <option value="">{item.placeholder}</option>
                                    {groupedOptions.excellent.length > 0 && (
                                      <optgroup label="★ Recommended">
                                        {groupedOptions.excellent.map(opt => <option key={opt.id} value={opt.id}>★ {opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.compatible.length > 0 && (
                                      <optgroup label="Compatible">
                                        {groupedOptions.compatible.map(opt => <option key={opt.id} value={opt.id}>{opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.limited.length > 0 && (
                                      <optgroup label="⚠️ Limited Support">
                                        {groupedOptions.limited.map(opt => <option key={opt.id} value={opt.id}>⚠️ {opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.incompatible.length > 0 && (
                                      <optgroup label="❌ Incompatible">
                                        {groupedOptions.incompatible.map(opt => <option key={opt.id} value={opt.id} disabled>❌ {opt.label}</option>)}
                                      </optgroup>
                                    )}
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
                )}
                {activeMenu === 'server' && (
                  <div className="max-w-3xl mx-auto">
                    <h2 className="text-2xl font-bold tracking-tight mb-2">Server & Deployment</h2>
                    <p className="text-sm text-slate-500 mb-8">Set up hosting and CI/CD for your {tier} {appType}.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {currentConfigItems.map(item => {
                        const hasConflict = conflicts[item.id];
                        
                        // Group options for dropdown
                        const groupedOptions = {
                          excellent: [] as any[],
                          compatible: [] as any[],
                          limited: [] as any[],
                          incompatible: [] as any[],
                        };
                        
                        item.options.forEach(opt => {
                          const mockSelections = { ...selections, [item.id]: opt.id };
                          const comp = getCompatibility(mockSelections, opt.id, item.id);
                          if (comp.tier === 'excellent') groupedOptions.excellent.push(opt);
                          else if (comp.tier === 'limited') groupedOptions.limited.push(opt);
                          else if (comp.tier === 'incompatible') groupedOptions.incompatible.push({ ...opt, reason: comp.reason });
                          else groupedOptions.compatible.push(opt);
                        });

                        return (
                          <div 
                            key={item.id} 
                            className={cn(
                              "bg-[#f6f6ef] p-5 rounded-xl flex flex-col border transition-all duration-300 group",
                              hasConflict ? "border-red-500 shadow-sm shadow-red-500/20" : "border-black/5 hover:border-[#ff6600]/40 hover:shadow-lg hover:-translate-y-1"
                            )}
                          >
                            <div className="flex items-start justify-between mb-1">
                              <h3 className={cn("font-bold text-sm transition-colors", hasConflict ? "text-red-600" : "text-slate-900 group-hover:text-[#ff6600]")}>
                                {item.title} {item.required && <span className="text-red-500">*</span>}
                              </h3>
                              {selections[item.id] && (
                                hasConflict ? <XCircle className="w-4 h-4 text-red-500" /> : <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                              )}
                            </div>
                            <p className="text-xs text-slate-500 mb-5">{item.description}</p>
                            
                            <div className="mt-auto space-y-2">
                              {hasConflict && (
                                <div className="text-[10px] bg-red-50 text-red-600 p-2 rounded border border-red-100 flex items-start gap-1.5 leading-tight">
                                  <AlertTriangle className="w-3 h-3 shrink-0 mt-0.5" />
                                  <span>{hasConflict.reason}</span>
                                </div>
                              )}
                              
                              <div>
                                <label className="block text-[11px] font-semibold text-slate-700 mb-1.5">{item.label}</label>
                                <div className="relative">
                                  <select 
                                    value={selections[item.id] ?? ""}
                                    onChange={(e) => handleSelect(item.id, e.target.value)}
                                    className={cn(
                                      "w-full h-8 px-2.5 text-xs bg-white/60 hover:bg-white border rounded-md appearance-none focus:outline-none focus:ring-1 transition-colors cursor-pointer",
                                      hasConflict ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-slate-300 focus:border-[#ff6600] focus:ring-[#ff6600] group-hover:border-[#ff6600]/40"
                                    )}
                                  >
                                    <option value="">{item.placeholder}</option>
                                    {groupedOptions.excellent.length > 0 && (
                                      <optgroup label="★ Recommended">
                                        {groupedOptions.excellent.map(opt => <option key={opt.id} value={opt.id}>★ {opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.compatible.length > 0 && (
                                      <optgroup label="Compatible">
                                        {groupedOptions.compatible.map(opt => <option key={opt.id} value={opt.id}>{opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.limited.length > 0 && (
                                      <optgroup label="⚠️ Limited Support">
                                        {groupedOptions.limited.map(opt => <option key={opt.id} value={opt.id}>⚠️ {opt.label}</option>)}
                                      </optgroup>
                                    )}
                                    {groupedOptions.incompatible.length > 0 && (
                                      <optgroup label="❌ Incompatible">
                                        {groupedOptions.incompatible.map(opt => <option key={opt.id} value={opt.id} disabled>❌ {opt.label}</option>)}
                                      </optgroup>
                                    )}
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
                )}
                {activeMenu === 'integrations' && (
                  <IntegrationsPanel 
                    integrations={integrations} 
                    tier={tier} 
                    onSelect={handleIntegrationSelect} 
                  />
                )}
                {!activeMenu && (
                  <div className="h-full flex items-center justify-center">
                    <p className="text-slate-400 font-medium text-sm">Select a configuration category from the left panel.</p>
                  </div>
                )}
              </div>
            </div>
          </ResizablePanel>

          {/* Drag handle between Center and Right */}
          <ResizableHandle className={cn("w-1 bg-black/8 hover:bg-[#ff6600]/40 transition-colors cursor-col-resize rounded-full", !rightPanelOpen && "hidden")} />

          {/* RIGHT PANEL */}
          <ResizablePanel 
            id="panel-right-v5"
            order={3}
            ref={rightPanelRef}
            defaultSize={20} 
            minSize={15}
            collapsible={true}
            collapsedSize={0}
            onResize={(size) => {
              if (size === 0) {
                if (rightPanelOpen) setRightPanelOpen(false)
              } else {
                if (!rightPanelOpen) setRightPanelOpen(true)
              }
            }}
            className={cn("min-w-0 transition-all duration-300 ease-in-out relative")}
          >
            <div className={cn(
              "w-full h-full bg-white border border-black/10 rounded-xl shadow-sm flex flex-col overflow-hidden relative",
              !rightPanelOpen && "hidden"
            )}>
              <div className="flex-none h-12 border-b border-black/5 flex items-center justify-between px-3 relative z-10 bg-white">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm">Studio</span>
                  <span className="text-[10px] font-bold text-white bg-[#ff6600] px-1.5 py-0.5 rounded-full">{selectedCount}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setBlueprintOpen(true)}
                    disabled={selectedCount < 3}
                    className="h-7 px-2 rounded flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    AI Blueprint
                  </button>
                  <button onClick={toggleRightPanel} className="p-1 hover:bg-black/5 rounded-md text-slate-400 hover:text-slate-700">
                    <NotebookRightCloseIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto min-h-0 bg-[#f6f6ef]">
                <ArchitectureDiagram 
                  appType={appType}
                  tier={tier}
                  selections={selections}
                  archSummary={archSummary}
                  conflicts={conflicts}
                  health={health}
                  integrations={integrations}
                  onIntegrationRemove={(id) => handleIntegrationSelect(id, '')}
                />
              </div>
            </div>
          </ResizablePanel>

        </ResizablePanelGroup>
      </main>
      {/* Persistent Saved Indicator */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
        {lastSaved && (
          <div className="bg-slate-900/80 backdrop-blur text-white text-[10px] font-medium px-2 py-1 rounded flex items-center gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Saved just now
          </div>
        )}
      </div>

      <HistoryPanel
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={switchProject}
        onCreateProject={createProject}
        onDeleteProject={deleteProject}
        onRenameProject={(id, name) => saveProject(id, { name })}
        onDuplicateProject={(id) => {
          const toDup = projects.find(p => p.id === id);
          if (toDup) {
            const newId = createProject();
            setTimeout(() => {
              saveProject(newId, {
                ...toDup,
                name: `${toDup.name} (Copy)`,
              })
            }, 100);
          }
        }}
      />

      <BlueprintModal 
        isOpen={blueprintOpen}
        onClose={() => setBlueprintOpen(false)}
        payload={{
          projectName: activeProject?.name || 'Untitled',
          appType, tier, selections, integrations,
          healthScore: health.score,
          archSummary
        }}
        onSaveToHistory={(markdown) => {
          if (activeProjectId) saveProject(activeProjectId, { blueprint: markdown });
        }}
      />
    </div>
  )
}
