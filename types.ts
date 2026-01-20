
export type Language = 'EN' | 'TC';
export type ThemeMode = 'light' | 'dark';

export enum PainterStyle {
  Modern = 'Modern',
  VanGogh = 'VanGogh',
  Monet = 'Monet',
  Picasso = 'Picasso',
  Dali = 'Dali',
  Warhol = 'Warhol',
  Kandinsky = 'Kandinsky',
  Mondrian = 'Mondrian',
  Rembrandt = 'Rembrandt',
  Hokusai = 'Hokusai',
  Klimt = 'Klimt',
  Banksy = 'Banksy',
  Vermeer = 'Vermeer',
  Matisse = 'Matisse',
  Basquiat = 'Basquiat',
  Kahlo = 'Kahlo',
  Magritte = 'Magritte',
  Pollock = 'Pollock',
  // Renamed from O'Keeffe to OKeeffe to fix identifier syntax errors in the enum definition
  OKeeffe = 'OKeeffe',
  Hockney = 'Hockney'
}

export interface AgentConfig {
  id: string;
  name: string;
  role: string;
  model: string;
  systemPrompt: string;
  status: 'idle' | 'running' | 'success' | 'error';
}

export interface ExecutionStep {
  agentId: string;
  input: string;
  output: string;
  timestamp: number;
}

export interface Note {
  id: string;
  content: string;
  keywords: string[];
  lastModified: number;
}

export interface AppState {
  language: Language;
  themeMode: ThemeMode;
  painterStyle: PainterStyle;
  agents: AgentConfig[];
  workflow: string[]; // List of agent IDs
  executionHistory: ExecutionStep[];
  currentNote: Note;
  tokenUsage: number;
}
