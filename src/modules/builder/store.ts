import { create } from 'zustand'

export interface BuilderState {
  // Stack Selection
  frontend: string | null
  backend: string | null
  database: string | null
  orm: string | null
  auth: string | null
  
  // Integrations & Extras
  styling: string | null
  stateManagement: string | null
  storage: string | null
  payments: string | null
  testing: string | null
  cicd: string | null
  analytics: string | null

  // Deployment Pipeline
  hostingProvider: string | null
  deliveryMethod: string | null
  executionEngine: string | null

  // Architecture Params
  tier: 'Hobbyist' | 'Production'
  totalUsers: number
  concurrentUsers: number
  dataVolume: number
  dataUnit: 'GB' | 'TB' | 'PB'
  generationMode: 'TEMPLATE' | 'AI'
  compatibleOptions: Record<string, string[]> | null

  // Actions
  setTier: (tier: 'Hobbyist' | 'Production', mode: 'web' | 'app') => void
  setStack: (category: 'frontend' | 'backend' | 'database' | 'orm' | 'auth' | 'styling' | 'stateManagement' | 'storage' | 'payments' | 'testing' | 'cicd' | 'analytics' | 'hostingProvider' | 'deliveryMethod' | 'executionEngine', value: string, mode?: 'web' | 'app') => Promise<void>
  setBulkStack: (updates: Partial<BuilderState>, mode?: 'web' | 'app') => Promise<void>
  setArchParam: (param: 'totalUsers' | 'concurrentUsers' | 'dataVolume' | 'dataUnit', value: any) => void
  setGenerationMode: (mode: 'TEMPLATE' | 'AI') => void
  checkCompatibility: (mode: 'web' | 'app') => Promise<void>
  reset: () => void
}

const initialState = {
  frontend: null,
  backend: null,
  database: null,
  orm: null,
  auth: null,
  styling: null,
  stateManagement: null,
  storage: null,
  payments: null,
  testing: null,
  cicd: null,
  analytics: null,
  hostingProvider: null,
  deliveryMethod: null,
  executionEngine: null,
  tier: 'Production' as const,
  totalUsers: 1500,
  concurrentUsers: 300,
  dataVolume: 50,
  dataUnit: 'GB',
  generationMode: 'TEMPLATE' as const,
  compatibleOptions: null,
} as const

export const useBuilderStore = create<BuilderState>((set, get) => ({
  ...initialState,
  setTier: (tier, mode) => set((state) => {
    if (tier === 'Hobbyist') {
      if (mode === 'web') {
        return {
          ...state,
          tier,
          frontend: 'nextjs',
          backend: 'nextjs',
          database: 'postgresql',
          orm: 'prisma',
          auth: 'supabase',
          styling: 'tailwind',
          stateManagement: 'zustand',
          storage: 'supabase-storage',
          payments: 'lemonsqueezy',
          testing: 'vitest',
          cicd: 'github-actions',
          analytics: 'posthog',
        }
      } else if (mode === 'app') {
        return {
          ...state,
          tier,
          frontend: 'reactnative',
          backend: 'supabase',
          database: 'sqlite',
          auth: 'supabase',
          styling: 'tailwind',
          stateManagement: 'zustand',
          storage: 'supabase-storage',
          payments: 'lemonsqueezy',
          testing: 'jest',
          cicd: 'github-actions',
          analytics: 'posthog',
        }
      }
    }
    return { ...state, tier }
  }),
  checkCompatibility: async (mode) => {
    const state = get()
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 1500);
      const response = await fetch('http://127.0.0.1:8000/api/compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          frontend: state.frontend,
          backend: state.backend,
          database: state.database,
          orm: state.orm,
          auth: state.auth,
          styling: state.styling,
          stateManagement: state.stateManagement,
          storage: state.storage,
          payments: state.payments,
          testing: state.testing,
          cicd: state.cicd,
          analytics: state.analytics,
          tier: state.tier,
          mode: mode
        })
      })
      clearTimeout(timeoutId);
      if (response.ok) {
        const data = await response.json()
        set({ compatibleOptions: data.compatible_options })
      }
    } catch (e) {
      console.warn("Failed to check compatibility with Python backend. Falling back to local mock.", e)
      
      // Fallback mock logic for the user to see it working without Python
      const restrictions: Record<string, string[]> = {}
      
      if (mode === 'web') {
        if (state.database === 'mongodb') {
          restrictions['orm'] = ['mongoose', 'prisma', 'typeorm', 'none']
        }
        if (state.frontend === 'react') {
          restrictions['backend'] = ['express', 'nestjs', 'fastapi', 'django', 'spring', 'go']
        }
      }
      
      set({ compatibleOptions: restrictions })
    }
  },
  setStack: async (category, value, mode = 'web') => {
    set((state) => ({ ...state, [category]: value }))
    await get().checkCompatibility(mode)
  },
  setBulkStack: async (updates, mode = 'web') => {
    set((state) => ({ ...state, ...updates }))
    await get().checkCompatibility(mode)
  },
  setArchParam: (param, value) => set((state) => ({ ...state, [param]: value })),
  setGenerationMode: (mode) => set({ generationMode: mode }),
  reset: () => set(initialState),
}))
