
import React, { useState, useEffect } from 'react';
import { AppState, PainterStyle, Language, ThemeMode } from './types';
import { INITIAL_AGENTS, TRANSLATIONS } from './constants';
import ArtisticWrapper from './components/ArtisticWrapper';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AgentOrchestrator from './components/AgentOrchestrator';
import NoteKeeper from './components/NoteKeeper';
import { LayoutDashboard, Workflow, StickyNote, Settings as SettingsIcon, Dices } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    language: 'EN',
    themeMode: 'dark',
    painterStyle: PainterStyle.Modern,
    agents: INITIAL_AGENTS,
    workflow: INITIAL_AGENTS.map(a => a.id),
    executionHistory: [],
    currentNote: {
      id: 'default',
      content: '',
      keywords: [],
      lastModified: Date.now()
    },
    tokenUsage: 0
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'orchestrator' | 'notekeeper'>('dashboard');

  const t = TRANSLATIONS[state.language];

  const triggerJackpot = () => {
    const styles = Object.values(PainterStyle);
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];
    setState(prev => ({ ...prev, painterStyle: randomStyle }));
  };

  return (
    <ArtisticWrapper style={state.painterStyle} mode={state.themeMode}>
      <div className="flex flex-col lg:flex-row gap-6 h-full">
        {/* Navigation Sidebar */}
        <aside className="w-full lg:w-64 space-y-6 flex-shrink-0">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Workflow className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight">AI Multi-Agent</h1>
              <p className="text-[10px] uppercase tracking-widest opacity-50">Orchestrator v2.5</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5'}`}
            >
              <LayoutDashboard size={20} />
              <span className="font-semibold">{t.dashboard}</span>
            </button>
            <button 
              onClick={() => setActiveTab('orchestrator')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'orchestrator' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5'}`}
            >
              <Workflow size={20} />
              <span className="font-semibold">{t.orchestrator}</span>
            </button>
            <button 
              onClick={() => setActiveTab('notekeeper')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${activeTab === 'notekeeper' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5'}`}
            >
              <StickyNote size={20} />
              <span className="font-semibold">{t.noteKeeper}</span>
            </button>
          </nav>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-widest opacity-50 block mb-2">{t.painter}</label>
              <select 
                value={state.painterStyle}
                onChange={(e) => setState(prev => ({ ...prev, painterStyle: e.target.value as PainterStyle }))}
                className="w-full bg-black/30 border border-white/10 rounded-lg p-2 text-xs focus:ring-1 focus:ring-blue-500 outline-none"
              >
                {Object.values(PainterStyle).map(style => (
                  <option key={style} value={style}>{style}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={triggerJackpot}
              className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-yellow-500 via-red-500 to-pink-500 rounded-xl font-bold text-xs uppercase text-white hover:scale-105 transition-transform"
            >
              <Dices size={16} /> {t.jackpot}
            </button>

            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">{t.language}</span>
              <div className="flex bg-black/20 p-1 rounded-lg border border-white/10">
                <button 
                  onClick={() => setState(prev => ({ ...prev, language: 'EN' }))}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold ${state.language === 'EN' ? 'bg-blue-600 text-white' : 'hover:bg-white/5'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => setState(prev => ({ ...prev, language: 'TC' }))}
                  className={`px-3 py-1 rounded-md text-[10px] font-bold ${state.language === 'TC' ? 'bg-blue-600 text-white' : 'hover:bg-white/5'}`}
                >
                  TC
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0">
          <header className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                {activeTab === 'dashboard' && t.dashboard}
                {activeTab === 'orchestrator' && t.orchestrator}
                {activeTab === 'notekeeper' && t.noteKeeper}
              </h2>
              <p className="text-sm opacity-50">Manage multi-model AI workflows & documentation</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                System Online
              </div>
              <button className="p-2 rounded-xl border border-white/10 hover:bg-white/5 transition-colors">
                <SettingsIcon size={20} className="opacity-70" />
              </button>
            </div>
          </header>

          <div className="animate-in fade-in duration-500">
            {activeTab === 'dashboard' && <Dashboard state={state} />}
            {activeTab === 'orchestrator' && <AgentOrchestrator state={state} setState={setState} />}
            {activeTab === 'notekeeper' && <NoteKeeper state={state} setState={setState} />}
          </div>
        </main>
      </div>
    </ArtisticWrapper>
  );
};

export default App;
