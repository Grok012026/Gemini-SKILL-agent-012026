
import React, { useState } from 'react';
import { AppState } from '../types';
import { TRANSLATIONS } from '../constants';
import { Sparkles, FileText, Search, Copy, Check, Save, Layers, List, AlignLeft, Maximize2 } from 'lucide-react';
import { extractKeywords, formatMarkdown } from '../services/geminiService';

interface NoteKeeperProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const NoteKeeper: React.FC<NoteKeeperProps> = ({ state, setState }) => {
  const t = TRANSLATIONS[state.language];
  const [isFormatting, setIsFormatting] = useState(false);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [copying, setCopying] = useState(false);

  const handleMagicFormat = async () => {
    setIsFormatting(true);
    try {
      const formatted = await formatMarkdown(state.currentNote.content);
      setState(prev => ({
        ...prev,
        currentNote: { ...prev.currentNote, content: formatted }
      }));
    } finally {
      setIsFormatting(false);
    }
  };

  const handleExtractKeywords = async () => {
    setIsFormatting(true);
    try {
      const keywords = await extractKeywords(state.currentNote.content);
      setState(prev => ({
        ...prev,
        currentNote: { ...prev.currentNote, keywords }
      }));
    } finally {
      setIsFormatting(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(state.currentNote.content);
    setCopying(true);
    setTimeout(() => setCopying(false), 2000);
  };

  return (
    <div className="space-y-4 h-[calc(100vh-16rem)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex bg-slate-800/50 p-1 rounded-lg border border-white/10">
          <button 
            onClick={() => setViewMode('edit')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'edit' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5'}`}
          >
            Edit Mode
          </button>
          <button 
            onClick={() => setViewMode('preview')}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'preview' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5'}`}
          >
            Markdown View
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button 
            onClick={handleMagicFormat}
            disabled={isFormatting}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 px-3 py-1.5 rounded-lg text-sm font-medium hover:scale-105 transition-transform disabled:opacity-50"
          >
            <Sparkles size={16} /> {t.magicFormat}
          </button>
          <button 
            onClick={handleExtractKeywords}
            disabled={isFormatting}
            className="flex items-center gap-2 bg-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors disabled:opacity-50"
          >
            <Search size={16} /> {t.magicKeywords}
          </button>
          <button 
            onClick={copyToClipboard}
            className="flex items-center gap-2 bg-slate-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-slate-600 transition-colors"
          >
            {copying ? <Check size={16} /> : <Copy size={16} />}
            {copying ? 'Copied!' : t.copy}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-full">
        {/* Main Editor Area */}
        <div className="lg:col-span-3 h-full">
          <div className="relative h-full rounded-xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden flex flex-col">
            {viewMode === 'edit' ? (
              <textarea
                className="w-full h-full p-6 bg-transparent text-sm font-mono focus:outline-none resize-none leading-relaxed"
                placeholder={t.inputPlaceholder}
                value={state.currentNote.content}
                onChange={(e) => setState(prev => ({
                  ...prev,
                  currentNote: { ...prev.currentNote, content: e.target.value, lastModified: Date.now() }
                }))}
              />
            ) : (
              <div className="w-full h-full p-6 overflow-y-auto prose prose-invert max-w-none">
                {/* Simplified markdown preview simulation */}
                {state.currentNote.content.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold mb-4">{line.substring(2)}</h1>;
                  if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-6 mb-3">{line.substring(3)}</h2>;
                  if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc">{line.substring(2)}</li>;
                  return <p key={i} className="mb-2">{line}</p>;
                })}
              </div>
            )}
            {isFormatting && (
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-10">
                <div className="flex items-center gap-3">
                  <Sparkles size={24} className="text-blue-400 animate-pulse" />
                  <span className="font-bold">AI Magic is working...</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
              <Layers size={14} /> Keywords
            </h4>
            <div className="flex flex-wrap gap-2">
              {state.currentNote.keywords.length > 0 ? (
                state.currentNote.keywords.map((kw, i) => (
                  <span key={i} className="px-2 py-1 bg-blue-500/20 border border-blue-500/40 rounded text-[10px] font-bold text-blue-300 uppercase">
                    {kw}
                  </span>
                ))
              ) : (
                <span className="text-xs italic opacity-40 italic">Run keyword magic...</span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
              <Sparkles size={14} /> Quick Actions
            </h4>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 text-left transition-colors">
                <div className="w-8 h-8 rounded bg-orange-500/20 flex items-center justify-center text-orange-500"><AlignLeft size={16} /></div>
                <div className="text-xs font-medium">{t.magicSummary}</div>
              </button>
              <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 text-left transition-colors">
                <div className="w-8 h-8 rounded bg-green-500/20 flex items-center justify-center text-green-500"><List size={16} /></div>
                <div className="text-xs font-medium">{t.magicActionItems}</div>
              </button>
              <button className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 text-left transition-colors">
                <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-500"><Maximize2 size={16} /></div>
                <div className="text-xs font-medium">{t.magicExpand}</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteKeeper;
