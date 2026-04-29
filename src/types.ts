export interface ProjectPhase {
  phase: string;
  deliverables: string[];
}

export interface KPI {
  name: string;
  target: string;
}

export interface Stakeholder {
  name: string;
  role: string;
  responsibility: string;
}

export interface ServiceData {
  category: string;
  value: number;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
