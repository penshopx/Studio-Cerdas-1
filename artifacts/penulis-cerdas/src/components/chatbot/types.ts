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
  free: boolean;
}

export const AI_MODELS: AIModel[] = [
  // ── GRATIS (OpenRouter :free) ──────────────────────────────────
  {
    id: "meta-llama/llama-3.3-70b-instruct:free",
    name: "Llama 3.3 70B",
    provider: "openrouter",
    badge: "Meta AI",
    color: "#0066cc",
    description: "Populer & andal, 70B param",
    free: true,
  },
  {
    id: "nousresearch/hermes-3-llama-3.1-405b:free",
    name: "Hermes 3 405B",
    provider: "openrouter",
    badge: "NousResearch",
    color: "#7c3aed",
    description: "Model raksasa 405B, canggih",
    free: true,
  },
  {
    id: "qwen/qwen3-next-80b-a3b-instruct:free",
    name: "Qwen3 80B",
    provider: "openrouter",
    badge: "Alibaba",
    color: "#059669",
    description: "Qwen generasi terbaru, 80B",
    free: true,
  },
  {
    id: "mistralai/mistral-small-3.1-24b-instruct:free",
    name: "Mistral Small 3.1",
    provider: "openrouter",
    badge: "Mistral AI",
    color: "#f59e0b",
    description: "Ringan, cepat, 24B",
    free: true,
  },
  {
    id: "google/gemma-3-27b-it:free",
    name: "Gemma 3 27B",
    provider: "openrouter",
    badge: "Google",
    color: "#4285f4",
    description: "Gemma by Google, 27B",
    free: true,
  },
  {
    id: "nvidia/nemotron-3-super-120b-a12b:free",
    name: "Nemotron 120B",
    provider: "openrouter",
    badge: "NVIDIA",
    color: "#76b900",
    description: "NVIDIA Nemotron, 120B param",
    free: true,
  },

  // ── PREMIUM (billed to Replit credits) ────────────────────────
  {
    id: "claude-sonnet-4-6",
    name: "Claude Sonnet",
    provider: "anthropic",
    badge: "Anthropic",
    color: "#d97706",
    description: "Multi-agent terbaik, sangat akurat",
    free: false,
  },
  {
    id: "claude-haiku-4-5",
    name: "Claude Haiku",
    provider: "anthropic",
    badge: "Anthropic",
    color: "#0891b2",
    description: "Super cepat, multi-agent",
    free: false,
  },
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "google",
    badge: "Google",
    color: "#4285f4",
    description: "Google AI, cepat & multitasking",
    free: false,
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "google",
    badge: "Google",
    color: "#1a73e8",
    description: "Google AI, reasoning canggih",
    free: false,
  },
  {
    id: "deepseek/deepseek-v3.2",
    name: "DeepSeek V3",
    provider: "openrouter",
    badge: "DeepSeek",
    color: "#059669",
    description: "Reasoning & coding terbaik",
    free: false,
  },
];

export const FREE_MODELS = AI_MODELS.filter((m) => m.free);
export const PREMIUM_MODELS = AI_MODELS.filter((m) => !m.free);

export type ChatPhase = 'idle' | 'orchestrating' | 'streaming' | 'complete' | 'error';
