import { useState, useEffect, useCallback } from 'react';
import { ArchSummary } from '../components/ArchitectureCalculator';

export interface BuilderProject {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  appType: 'website' | 'app';
  tier: 'hobbyist' | 'production';
  selections: Record<string, string>;
  archParams: Record<string, number>;
  archSummary: ArchSummary | null;
  healthScore: number;
  integrations: Record<string, string>;
  blueprint?: string;
}

const STORAGE_KEY_PROJECTS = 'defineUrStack:projects';
const STORAGE_KEY_ACTIVE = 'defineUrStack:activeProject';

export function useBuilderPersistence() {
  const [projects, setProjects] = useState<BuilderProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const storedProjects = localStorage.getItem(STORAGE_KEY_PROJECTS);
      const storedActive = localStorage.getItem(STORAGE_KEY_ACTIVE);
      
      let parsedProjects: BuilderProject[] = [];
      if (storedProjects) {
        parsedProjects = JSON.parse(storedProjects);
        setProjects(parsedProjects);
      }

      if (storedActive && parsedProjects.find(p => p.id === storedActive)) {
        setActiveProjectId(storedActive);
      } else if (parsedProjects.length > 0) {
        setActiveProjectId(parsedProjects[0].id);
        localStorage.setItem(STORAGE_KEY_ACTIVE, parsedProjects[0].id);
      }
    } catch (err) {
      console.error('Failed to load projects from localStorage:', err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  const saveProject = useCallback((
    id: string,
    data: Partial<Omit<BuilderProject, 'id' | 'createdAt' | 'updatedAt'>>
  ) => {
    setProjects(prev => {
      const existing = prev.find(p => p.id === id);
      const now = new Date().toISOString();
      let updated: BuilderProject[];

      if (existing) {
        updated = prev.map(p => p.id === id ? { ...p, ...data, updatedAt: now } : p);
      } else {
        const newProject: BuilderProject = {
          id,
          name: data.name || 'Untitled Project',
          createdAt: now,
          updatedAt: now,
          appType: data.appType || 'website',
          tier: data.tier || 'hobbyist',
          selections: data.selections || {},
          archParams: data.archParams || {},
          archSummary: data.archSummary || null,
          healthScore: data.healthScore || 0,
          integrations: data.integrations || {},
          blueprint: data.blueprint,
        };
        updated = [newProject, ...prev];
      }

      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(updated));
      setLastSaved(new Date());
      return updated;
    });
  }, []);

  const switchProject = useCallback((id: string) => {
    setActiveProjectId(id);
    localStorage.setItem(STORAGE_KEY_ACTIVE, id);
  }, []);

  const createProject = useCallback(() => {
    const newId = crypto.randomUUID();
    const newProject: BuilderProject = {
      id: newId,
      name: 'Untitled Project',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      appType: 'website',
      tier: 'hobbyist',
      selections: {},
      archParams: {},
      archSummary: null,
      healthScore: 0,
      integrations: {},
    };
    
    setProjects(prev => {
      const updated = [newProject, ...prev];
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(updated));
      return updated;
    });
    
    switchProject(newId);
    return newId;
  }, [switchProject]);

  const deleteProject = useCallback((id: string) => {
    setProjects(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(updated));
      
      if (activeProjectId === id) {
        if (updated.length > 0) {
          switchProject(updated[0].id);
        } else {
          setActiveProjectId(null);
          localStorage.removeItem(STORAGE_KEY_ACTIVE);
        }
      }
      return updated;
    });
  }, [activeProjectId, switchProject]);

  const activeProject = projects.find(p => p.id === activeProjectId);

  return {
    isHydrated,
    projects,
    activeProject,
    activeProjectId,
    lastSaved,
    saveProject,
    switchProject,
    createProject,
    deleteProject,
  };
}
