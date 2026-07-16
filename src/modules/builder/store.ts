import { create } from 'zustand'

export interface BuilderState {
  // Stack Selection
  frontend: string | null
  backend: string | null
  database: string | null
  orm: string | null

  // Architecture Params
  totalUsers: number
  concurrentUsers: number
  dataVolume: number
  dataUnit: string

  // Mode
  generationMode: 'TEMPLATE' | 'AI'

  // Actions
  setStack: (category: 'frontend' | 'backend' | 'database' | 'orm', value: string) => void
  setArchParam: (param: 'totalUsers' | 'concurrentUsers' | 'dataVolume' | 'dataUnit', value: any) => void
  setGenerationMode: (mode: 'TEMPLATE' | 'AI') => void
  reset: () => void
}

const initialState = {
  frontend: null,
  backend: null,
  database: null,
  orm: null,
  totalUsers: 1500,
  concurrentUsers: 300,
  dataVolume: 50,
  dataUnit: 'MB/s',
  generationMode: 'TEMPLATE' as const,
}

export const useBuilderStore = create<BuilderState>((set) => ({
  ...initialState,
  setStack: (category, value) => set((state) => ({ ...state, [category]: value })),
  setArchParam: (param, value) => set((state) => ({ ...state, [param]: value })),
  setGenerationMode: (mode) => set({ generationMode: mode }),
  reset: () => set(initialState),
}))
