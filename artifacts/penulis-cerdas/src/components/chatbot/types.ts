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
  model: string;
  createdAt: string;
}

export interface AIModel {
  id: string;
  name: string;
  provider: 'anthropic' | 'google' | 'openrouter';
  badge: string;
  color: string;
  description: string;
}

export const AI_MODELS: AIModel[] = [
  { id: "claude-sonnet-4-6", name: "Claude Sonnet", provider: "anthropic", badge: "⭐ Default", color: "#d97706", description: "Terbaik untuk analisis mendalam" },
  { id: "claude-haiku-4-5", name: "Claude Haiku", provider: "anthropic", badge: "⚡ Cepat", color: "#0891b2", description: "Super cepat, ringan" },
  { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", provider: "google", badge: "🔵 Google", color: "#4285f4", description: "Cepat & multitasking" },
  { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", provider: "google", badge: "🔷 Powerful", color: "#1a73e8", description: "Reasoning canggih" },
  { id: "qwen/qwen3.5-27b", name: "Qwen 3.5 27B", provider: "openrouter", badge: "🟣 Qwen", color: "#7c3aed", description: "Model Alibaba, kuat & efisien" },
  { id: "deepseek/deepseek-v3.2", name: "DeepSeek V3", provider: "openrouter", badge: "🔮 DeepSeek", color: "#059669", description: "Reasoning & coding terbaik" },
  { id: "meta-llama/llama-3.3-70b-instruct:free", name: "Llama 3.3 70B", provider: "openrouter", badge: "🟢 Gratis", color: "#16a34a", description: "Meta AI, open-source, gratis" },
  { id: "mistralai/mistral-small-2603", name: "Mistral Small", provider: "openrouter", badge: "🌬 Mistral", color: "#f59e0b", description: "Ringan, efisien, cepat" },
];

export type ChatPhase = 'idle' | 'orchestrating' | 'streaming' | 'complete' | 'error';
