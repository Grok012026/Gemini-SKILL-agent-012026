
import React, { useState } from 'react';
import { AppState, AgentConfig, ExecutionStep } from '../types';
import { TRANSLATIONS } from '../constants';
import { Play, ChevronRight, Edit3, Trash2, CheckCircle, AlertCircle, Loader2, Activity } from 'lucide-react';
import { generateAgentResponse } from '../services/geminiService';

interface OrchestratorProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const AgentOrchestrator: React.FC<OrchestratorProps> = ({ state, setState }) => {
  const t = TRANSLATIONS[state.language];
  const [initialInput, setInitialInput] = useState("");
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);

  const runWorkflow = async () => {
    if (!initialInput.trim() || isExecuting) return;
    
    setIsExecuting(true);
    setCurrentStepIndex(0);
    
    let currentData = initialInput;
    const newHistory: ExecutionStep[] = [];

    // Reset agent statuses
    const resetAgents = state.agents.map(a => ({ ...a, status: 'idle' as const }));
    setState(prev => ({ ...prev, agents: resetAgents, executionHistory: [] }));

    try {
      for (let i = 0; i < state.agents.length; i++) {
        setCurrentStepIndex(i);
        const agent = state.agents[i];
        
        // Update current agent status to running
        setState(prev => ({
          ...prev,
          agents: prev.agents.map((a, idx) => idx === i ? { ...a, status: 'running' } : a)
        }));

        const result = await generateAgentResponse(
          agent.model,
          agent.systemPrompt,
          `Context from previous agent: ${currentData}`,
          12000
        );

        newHistory.push({
          agentId: agent.id,
          input: currentData,
          output: result,
          timestamp: Date.now()
        });

        currentData = result;

        setState(prev => ({
          ...prev,
          agents: prev.agents.map((a, idx) => idx === i ? { ...a, status: 'success' } : a),
          executionHistory: [...newHistory],
          tokenUsage: prev.tokenUsage + (result.length / 4) // Simplified token estimation
        }));
      }
    } catch (error) {
      console.error(error);
      setState(prev => ({
        ...prev,
        agents: prev.agents.map((a, idx) => idx === currentStepIndex ? { ...a, status: 'error' } : a)
      }));
    } finally {
      setIsExecuting(false);
      setCurrentStepIndex(-1);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Workflow Definitions */}
        <div className="lg:col-span-1 space-y-4">
          <div className="p-4 rounded-xl border bg-white/5 backdrop-blur-sm">
            <h3 className="font-bold mb-4 flex items-center justify-between">
              Workflow Sequence
              <button 
                onClick={runWorkflow}
                disabled={isExecuting}
                className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-3 py-1 rounded-lg flex items-center gap-2 text-sm transition-colors"
              >
                {isExecuting ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
                {t.runWorkflow}
              </button>
            </h3>
            
            <div className="space-y-3">
              {state.agents.map((agent, idx) => (
                <div key={agent.id} className="relative">
                  <div className={`p-4 rounded-lg border flex items-center gap-3 ${
                    agent.status === 'running' ? 'border-blue-500 bg-blue-500/10' : 
                    agent.status === 'success' ? 'border-green-500 bg-green-500/10' :
                    'border-white/10'
                  }`}>
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{agent.name}</div>
                      <div className="text-[10px] opacity-60 uppercase tracking-tighter">{agent.model}</div>
                    </div>
                    <div>
                      {agent.status === 'running' && <Loader2 size={16} className="animate-spin text-blue-500" />}
                      {agent.status === 'success' && <CheckCircle size={16} className="text-green-500" />}
                      {agent.status === 'error' && <AlertCircle size={16} className="text-red-500" />}
                    </div>
                  </div>
                  {idx < state.agents.length - 1 && (
                    <div className="flex justify-center my-1">
                      <ChevronRight size={16} className="rotate-90 opacity-30" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Execution & Editing */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-4 rounded-xl border bg-white/5 backdrop-blur-sm flex flex-col h-full min-h-[500px]">
            <h3 className="font-bold mb-4">Input & Output Buffer</h3>
            
            <textarea
              className="w-full bg-black/20 rounded-lg p-3 border border-white/10 text-sm font-mono min-h-[100px] mb-4 focus:ring-1 focus:ring-blue-500 outline-none"
              placeholder={t.inputPlaceholder}
              value={initialInput}
              onChange={(e) => setInitialInput(e.target.value)}
            />

            <div className="flex-1 space-y-4 overflow-y-auto max-h-[400px] pr-2">
              {state.executionHistory.length === 0 && !isExecuting && (
                <div className="h-full flex flex-col items-center justify-center opacity-40 text-center">
                  <div className="mb-2"><Activity size={48} /></div>
                  <p>Workflow logs will appear here...</p>
                </div>
              )}

              {state.executionHistory.map((step, idx) => (
                <div key={idx} className="p-4 rounded-lg bg-black/30 border border-white/5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                      {state.agents.find(a => a.id === step.agentId)?.name} Output
                    </span>
                    <span className="text-[10px] opacity-50">
                      {new Date(step.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <pre className="text-xs whitespace-pre-wrap font-mono leading-relaxed opacity-90">
                    {step.output}
                  </pre>
                </div>
              ))}

              {isExecuting && (
                <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/20 animate-pulse flex items-center gap-3">
                  <Loader2 size={16} className="animate-spin text-blue-400" />
                  <span className="text-sm">Agent is thinking...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgentOrchestrator;
