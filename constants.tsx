
import { AgentConfig, PainterStyle } from './types';

export const MODELS = [
  { id: 'gemini-3-flash-preview', name: 'Gemini 3 Flash (Fast)', type: 'Google' },
  { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro (Smart)', type: 'Google' },
  // Using the standardized alias for Flash Lite as per Gemini SDK documentation
  { id: 'gemini-flash-lite-latest', name: 'Gemini 2.5 Lite', type: 'Google' },
];

export const INITIAL_AGENTS: AgentConfig[] = [
  {
    id: 'analyst',
    name: 'Analyst Agent',
    role: 'Deep researcher and fact checker.',
    model: 'gemini-3-pro-preview',
    systemPrompt: 'You are an expert analyst. Extract key facts and data points from the input.',
    status: 'idle'
  },
  {
    id: 'critic',
    name: 'Critic Agent',
    role: 'Identifying biases and logical fallacies.',
    model: 'gemini-3-flash-preview',
    systemPrompt: 'You are a critical thinker. Evaluate the provided analysis for logical consistency and depth.',
    status: 'idle'
  },
  {
    id: 'writer',
    name: 'Formatter Agent',
    role: 'Technical writer and Markdown specialist.',
    model: 'gemini-3-flash-preview',
    systemPrompt: 'You are a professional technical writer. Format the input into clean, structured Markdown with professional headings.',
    status: 'idle'
  }
];

export const THEME_CONFIGS: Record<PainterStyle, string> = {
  [PainterStyle.Modern]: 'bg-slate-50 text-slate-900 border-slate-200',
  [PainterStyle.VanGogh]: 'bg-[#0f172a] text-[#fbbf24] border-[#1e293b] shadow-[0_0_15px_rgba(251,191,36,0.1)]',
  [PainterStyle.Monet]: 'bg-[#f0f4f8] text-[#4a5568] border-[#cbd5e0] accent-[#a0aec0]',
  [PainterStyle.Picasso]: 'bg-[#f7fafc] text-[#2d3748] border-[#4a5568] border-r-8 border-b-8',
  [PainterStyle.Dali]: 'bg-[#1a202c] text-[#e2e8f0] border-dashed border-[#ed8936]',
  [PainterStyle.Warhol]: 'bg-[#ff00ff] text-[#00ffff] border-[#ffff00] border-4',
  [PainterStyle.Kandinsky]: 'bg-[#ffffff] text-[#000000] border-black border-4 ring-offset-4 ring-2 ring-blue-500',
  [PainterStyle.Mondrian]: 'bg-white text-black border-[12px] border-black',
  [PainterStyle.Rembrandt]: 'bg-[#1c1917] text-[#e7e5e4] border-[#44403c] shadow-inner',
  [PainterStyle.Hokusai]: 'bg-[#e0f2fe] text-[#0c4a6e] border-[#075985] rounded-tl-[100px]',
  [PainterStyle.Klimt]: 'bg-[#1a1a1a] text-[#d4af37] border-[#d4af37] border-double border-4',
  [PainterStyle.Banksy]: 'bg-zinc-900 text-zinc-100 border-zinc-700 font-mono grayscale',
  [PainterStyle.Vermeer]: 'bg-[#fefce8] text-[#713f12] border-[#ca8a04]',
  [PainterStyle.Matisse]: 'bg-[#fff7ed] text-[#ea580c] border-[#f97316] rounded-[40px]',
  [PainterStyle.Basquiat]: 'bg-[#000000] text-[#ffffff] border-[#ef4444] border-8 italic uppercase font-bold',
  [PainterStyle.Kahlo]: 'bg-[#f0fdf4] text-[#166534] border-[#15803d]',
  [PainterStyle.Magritte]: 'bg-[#f8fafc] text-[#334155] border-t-[30px] border-slate-800',
  [PainterStyle.Pollock]: 'bg-stone-50 text-stone-900 border-stone-300 backdrop-blur-sm',
  // Updated key from O'Keeffe to OKeeffe to match the fixed enum definition
  [PainterStyle.OKeeffe]: 'bg-[#fff1f2] text-[#be123c] border-[#fb7185]',
  [PainterStyle.Hockney]: 'bg-[#ecfeff] text-[#0e7490] border-[#22d3ee]'
};

export const TRANSLATIONS = {
  EN: {
    dashboard: 'Dashboard',
    orchestrator: 'Agent Workflow',
    noteKeeper: 'AI Note Keeper',
    settings: 'Settings',
    runWorkflow: 'Execute Workflow',
    running: 'Running...',
    idle: 'Ready',
    success: 'Success',
    error: 'Error',
    language: 'Language',
    theme: 'Theme',
    painter: 'Artistic Style',
    jackpot: 'Style Jackpot!',
    tokenLimit: 'Max Tokens',
    agentsActive: 'Active Agents',
    usage: 'Usage',
    clear: 'Clear',
    copy: 'Copy',
    magicFormat: 'AI Magic: Format',
    magicKeywords: 'AI Magic: Keywords',
    magicExpand: 'AI Magic: Expand',
    magicSummary: 'AI Magic: Summary',
    magicActionItems: 'AI Magic: Tasks',
    inputPlaceholder: 'Paste raw notes or documents here...',
  },
  TC: {
    dashboard: '儀表板',
    orchestrator: '代理工作流',
    noteKeeper: 'AI 筆記助手',
    settings: '設置',
    runWorkflow: '執行工作流',
    running: '執行中...',
    idle: '就緒',
    success: '成功',
    error: '錯誤',
    language: '語言',
    theme: '主題',
    painter: '藝術風格',
    jackpot: '隨機風格！',
    tokenLimit: '最大 Token',
    agentsActive: '活動代理',
    usage: '用量',
    clear: '清除',
    copy: '複製',
    magicFormat: 'AI 魔法：格式化',
    magicKeywords: 'AI 魔法：關鍵詞',
    magicExpand: 'AI 魔法：內容擴展',
    magicSummary: 'AI 魔法：摘要',
    magicActionItems: 'AI 魔法：待辦事項',
    inputPlaceholder: '在此粘貼原始筆記或文檔...',
  }
};
