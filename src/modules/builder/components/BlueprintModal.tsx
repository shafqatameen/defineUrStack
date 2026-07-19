import React, { useState } from 'react';
import { X, Copy, Download, Save, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '@/lib/utils';

interface BlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  payload: any;
  onSaveToHistory: (markdown: string) => void;
}

export function BlueprintModal({ isOpen, onClose, payload, onSaveToHistory }: BlueprintModalProps) {
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    if (isOpen && !markdown && !isGenerating && !error) {
      generateBlueprint();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const generateBlueprint = async () => {
    setIsGenerating(true);
    setError(null);
    try {
      const res = await fetch('/api/blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate blueprint');
      }
      
      setMarkdown(data.markdown);
      onSaveToHistory(data.markdown);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (markdown) {
      navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (markdown) {
      const blob = new Blob([markdown], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${payload.projectName || 'architecture'}-blueprint.md`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-800">AI Architecture Blueprint</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition-colors text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 bg-white relative">
          {isGenerating ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-500 space-y-4">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <p className="font-medium animate-pulse">AI is analyzing your stack...</p>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-64 text-red-500 space-y-4">
              <X className="w-12 h-12" />
              <p className="font-medium">{error}</p>
              <button 
                onClick={generateBlueprint}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 font-semibold"
              >
                Try Again
              </button>
            </div>
          ) : markdown ? (
            <div className="prose prose-sm md:prose-base prose-slate max-w-none prose-headings:text-slate-800 prose-a:text-blue-600">
              <ReactMarkdown>{markdown}</ReactMarkdown>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        {markdown && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50">
            <div className="text-sm text-emerald-600 font-medium flex items-center gap-1.5">
              <Save className="w-4 h-4" /> Saved to History
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-lg text-sm font-semibold transition-colors"
              >
                <Copy className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy Markdown'}
              </button>
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors"
              >
                <Download className="w-4 h-4" />
                Download .md
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
