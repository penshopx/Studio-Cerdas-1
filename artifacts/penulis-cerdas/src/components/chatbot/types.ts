export type AgentType = 'help' | 'navigation' | 'task' | 'suggestion' | 'clarify';

export interface OrchestratorResult {
  agent: AgentType;
  agentLabel: string;
  suggestedOptions: string[];
  targetPath: string | null;
  targetTool: string | null;
  needsClarification: boolean;
  clarificationQuestion: string | null;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  agentLabel?: string;
  agentType?: AgentType;
  suggestedOptions?: string[];
  targetPath?: string | null;
  targetTool?: string | null;
  isStreaming?: boolean;
  isOrchestrating?: boolean;
  timestamp: number;
}

export interface Conversation {
  id: number;
  title: string;
  createdAt: string;
}

export type ChatPhase = 'idle' | 'orchestrating' | 'streaming' | 'complete' | 'error';
