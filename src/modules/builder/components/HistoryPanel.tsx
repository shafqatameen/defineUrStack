import React from 'react';
import { cn } from '@/lib/utils';
import { BuilderProject } from '../hooks/useBuilderPersistence';
import { X, Folder, Plus, Trash2, Copy, FileText, CheckCircle2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  projects: BuilderProject[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onCreateProject: () => void;
  onDeleteProject: (id: string) => void;
  onRenameProject: (id: string, newName: string) => void;
  onDuplicateProject: (id: string) => void;
}

export function HistoryPanel({
  isOpen,
  onClose,
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject,
  onRenameProject,
  onDuplicateProject,
}: HistoryPanelProps) {
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editName, setEditName] = React.useState('');

  const handleRenameSubmit = (id: string) => {
    if (editName.trim()) {
      onRenameProject(id, editName.trim());
    }
    setEditingId(null);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Slide-over panel */}
      <div 
        className={cn(
          "fixed top-0 left-0 h-full w-80 bg-[#f6f6ef] border-r border-black/10 shadow-xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between p-4 border-b border-black/10 bg-white">
          <div className="flex items-center gap-2">
            <Folder className="w-5 h-5 text-slate-700" />
            <h2 className="font-bold text-slate-800">Projects</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-slate-100 rounded-md transition-colors"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="p-4">
          <button 
            onClick={() => {
              onCreateProject();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Project
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-3">
          {projects.length === 0 ? (
            <div className="text-center py-8 text-sm text-slate-500">
              No saved projects.
            </div>
          ) : (
            projects.map(project => {
              const isActive = project.id === activeProjectId;
              
              return (
                <div 
                  key={project.id}
                  className={cn(
                    "bg-white border rounded-xl p-3 shadow-sm transition-all relative group",
                    isActive ? "border-[#ff6600] ring-1 ring-[#ff6600]/20" : "border-black/5 hover:border-black/20"
                  )}
                >
                  <div className="flex justify-between items-start mb-2">
                    {editingId === project.id ? (
                      <input
                        type="text"
                        autoFocus
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        onBlur={() => handleRenameSubmit(project.id)}
                        onKeyDown={e => e.key === 'Enter' && handleRenameSubmit(project.id)}
                        className="text-sm font-bold bg-slate-50 border border-[#ff6600] rounded px-1.5 py-0.5 w-full outline-none"
                      />
                    ) : (
                      <h3 
                        className="font-bold text-slate-800 text-sm truncate cursor-pointer hover:text-[#ff6600] mr-6"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingId(project.id);
                          setEditName(project.name);
                        }}
                        title="Click to rename"
                      >
                        {project.name}
                      </h3>
                    )}
                    {isActive && (
                      <CheckCircle2 className="w-4 h-4 text-[#ff6600] absolute right-3 top-3" />
                    )}
                  </div>
                  
                  <div 
                    className="cursor-pointer"
                    onClick={() => {
                      onSelectProject(project.id);
                      onClose();
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                        {project.tier} {project.appType}
                      </span>
                      {project.blueprint && (
                        <span className="text-[10px] flex items-center gap-1 uppercase font-bold tracking-wider text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded" title="Blueprint Generated">
                          <FileText className="w-3 h-3" /> BP
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
                      <span>Health: {project.healthScore}</span>
                      <span>
                        {formatDistanceToNow(new Date(project.updatedAt), { addSuffix: true })}
                      </span>
                    </div>
                  </div>

                  <div className="absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 bg-white pl-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onDuplicateProject(project.id);
                      }}
                      className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-md"
                      title="Duplicate"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Are you sure you want to delete this project?')) {
                          onDeleteProject(project.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-md"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
