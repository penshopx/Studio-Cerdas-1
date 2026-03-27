import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  MessageCircle, X, Plus, Send, Sparkles, Bot,
  Navigation, Wand2, Lightbulb, HelpCircle, ChevronRight,
  RotateCcw, ExternalLink, Loader2, BookOpen, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage, ChatPhase, AgentType, Conversation } from "./types";

const AGENT_CONFIG: Record<AgentType, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  help: {
    label: "Agen Bantuan",
    icon: <HelpCircle className="w-3 h-3" />,
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  navigation: {
    label: "Agen Navigasi",
    icon: <Navigation className="w-3 h-3" />,
    color: "text-emerald-400",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  task: {
    label: "Agen Tugas",
    icon: <Wand2 className="w-3 h-3" />,
    color: "text-violet-400",
    bg: "bg-violet-500/10 border-violet-500/20",
  },
  suggestion: {
    label: "Agen Saran",
    icon: <Lightbulb className="w-3 h-3" />,
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  clarify: {
    label: "Agen Klarifikasi",
    icon: <HelpCircle className="w-3 h-3" />,
    color: "text-pink-400",
    bg: "bg-pink-500/10 border-pink-500/20",
  },
};

const STARTER_PROMPTS = [
  "Apa yang bisa ARIA bantu untuk saya?",
  "Bagaimana cara mulai skripsi dari awal?",
  "Bantu saya pilih metode penelitian yang tepat",
  "Cara menulis bab 1 skripsi yang baik?",
  "Tools apa yang tersedia di Studio Fiksi?",
  "Apa itu Bank Prompt dan cara pakainya?",
  "Saya bingung mau mulai dari mana untuk jurnal",
  "Bantu saya generate topik skripsi",
];

const CAPABILITIES = [
  { icon: <HelpCircle className="w-4 h-4" />, title: "Jawab Pertanyaan", desc: "Penjelasan fitur & cara pakai" },
  { icon: <Navigation className="w-4 h-4" />, title: "Navigasi Tool", desc: "Arahkan ke tool yang tepat" },
  { icon: <Wand2 className="w-4 h-4" />, title: "Kerjakan Tugas", desc: "Generate konten & prompt" },
  { icon: <Lightbulb className="w-4 h-4" />, title: "Beri Saran", desc: "Rekomendasi & roadmap personal" },
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-teal-400/60"
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

function AgentBadge({ agentType }: { agentType: AgentType }) {
  const cfg = AGENT_CONFIG[agentType];
  return (
    <div className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-medium", cfg.bg, cfg.color)}>
      {cfg.icon}
      {cfg.label}
    </div>
  );
}

function renderMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^### (.+)$/gm, '<h4 class="font-semibold text-white/90 mt-3 mb-1 text-sm">$1</h4>')
    .replace(/^## (.+)$/gm, '<h3 class="font-bold text-white/95 mt-3 mb-1">$1</h3>')
    .replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-white/80">$1</li>')
    .replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal text-white/80">$1</li>')
    .replace(/`(.+?)`/g, '<code class="bg-white/10 px-1 rounded text-teal-300 text-xs">$1</code>')
    .replace(/\n\n/g, '</p><p class="mt-2">')
    .replace(/\n/g, '<br/>');
}

interface MessageBubbleProps {
  msg: ChatMessage;
  onOptionClick: (opt: string) => void;
  onNavigate: (path: string) => void;
}

function MessageBubble({ msg, onOptionClick, onNavigate }: MessageBubbleProps) {
  if (msg.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] bg-teal-600/80 text-white rounded-2xl rounded-tr-sm px-3 py-2 text-sm shadow-sm">
          {msg.content}
        </div>
      </div>
    );
  }

  const agentCfg = msg.agentType ? AGENT_CONFIG[msg.agentType] : null;

  return (
    <div className="flex flex-col gap-2">
      {msg.isOrchestrating ? (
        <div className="flex items-center gap-2 text-white/40 text-xs">
          <Loader2 className="w-3 h-3 animate-spin" />
          <span>ARIA menganalisis pertanyaan Anda...</span>
        </div>
      ) : (
        <>
          {msg.agentType && (
            <div className="flex items-center gap-2">
              <AgentBadge agentType={msg.agentType} />
            </div>
          )}
          <div className="max-w-[92%] bg-white/5 border border-white/10 text-white/85 rounded-2xl rounded-tl-sm px-3 py-2.5 text-sm shadow-sm">
            {msg.isStreaming && !msg.content ? (
              <TypingDots />
            ) : (
              <div
                className="leading-relaxed space-y-1"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
              />
            )}
            {msg.isStreaming && msg.content && (
              <span className="inline-block w-0.5 h-3.5 bg-teal-400 animate-pulse ml-0.5 align-middle" />
            )}
          </div>

          {!msg.isStreaming && (
            <>
              {msg.targetPath && (
                <button
                  onClick={() => onNavigate(msg.targetPath!)}
                  className="self-start flex items-center gap-1.5 px-3 py-1.5 bg-teal-600/20 hover:bg-teal-600/30 border border-teal-500/30 text-teal-400 text-xs rounded-lg transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Buka {msg.targetTool || 'Tool'}
                </button>
              )}
              {msg.suggestedOptions && msg.suggestedOptions.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {msg.suggestedOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => onOptionClick(opt)}
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/30 text-white/70 hover:text-teal-300 text-xs rounded-lg transition-all"
                    >
                      <ChevronRight className="w-2.5 h-2.5 shrink-0" />
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

function EmptyState({ onStarterClick }: { onStarterClick: (p: string) => void }) {
  return (
    <div className="flex flex-col items-center gap-5 py-4 px-2">
      <div className="flex flex-col items-center gap-2">
        <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
          <Bot className="w-6 h-6 text-teal-400" />
        </div>
        <div className="text-center">
          <p className="text-white font-semibold text-sm">ARIA</p>
          <p className="text-white/40 text-xs">Asisten Riset & Inspirasi cerdAs</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 w-full">
        {CAPABILITIES.map((cap, i) => (
          <div key={i} className="flex flex-col gap-1 p-2.5 bg-white/4 border border-white/8 rounded-xl">
            <div className="text-teal-400">{cap.icon}</div>
            <p className="text-white/85 text-xs font-medium leading-tight">{cap.title}</p>
            <p className="text-white/40 text-[10px] leading-tight">{cap.desc}</p>
          </div>
        ))}
      </div>

      <div className="w-full">
        <p className="text-white/40 text-xs mb-2">Mulai dari sini 👇</p>
        <div className="flex flex-col gap-1.5">
          {STARTER_PROMPTS.slice(0, 4).map((p, i) => (
            <button
              key={i}
              onClick={() => onStarterClick(p)}
              className="w-full text-left px-3 py-2 bg-white/4 hover:bg-white/8 border border-white/8 hover:border-teal-500/30 text-white/70 hover:text-teal-300 text-xs rounded-lg transition-all flex items-center gap-2"
            >
              <Zap className="w-3 h-3 shrink-0 text-teal-500/60" />
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<ChatPhase>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [conversationId, setConversationId] = useState<number | null>(null);
  const [, navigate] = useLocation();

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const createConversation = async (): Promise<number> => {
    const res = await fetch("/api/anthropic/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Chat dengan ARIA" }),
    });
    const data = await res.json() as Conversation;
    return data.id;
  };

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || phase !== 'idle') return;

    setInput("");
    setPhase('orchestrating');

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: Date.now(),
    };

    const orchestratingMsg: ChatMessage = {
      id: `orch-${Date.now()}`,
      role: 'assistant',
      content: '',
      isOrchestrating: true,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg, orchestratingMsg]);

    try {
      let convId = conversationId;
      if (!convId) {
        convId = await createConversation();
        setConversationId(convId);
      }

      const abort = new AbortController();
      abortRef.current = abort;

      const streamingMsgId = `asst-${Date.now()}`;

      const res = await fetch(`/api/anthropic/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
        signal: abort.signal,
      });

      if (!res.ok) throw new Error("Stream request failed");
      if (!res.body) throw new Error("No stream body");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let orchestratorData: { agent: AgentType; agentLabel: string; suggestedOptions: string[]; targetPath: string | null; targetTool: string | null } | null = null;
      let streamingAdded = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          try {
            const event = JSON.parse(line.slice(5).trim()) as Record<string, unknown>;

            if (event.type === "status") {
              // still orchestrating — nothing to update
            } else if (event.type === "orchestrator") {
              orchestratorData = {
                agent: (event.agent as AgentType) ?? 'help',
                agentLabel: (event.agentLabel as string) ?? "Agen Bantuan",
                suggestedOptions: (event.suggestedOptions as string[]) ?? [],
                targetPath: (event.targetPath as string | null) ?? null,
                targetTool: (event.targetTool as string | null) ?? null,
              };
              setPhase('streaming');

              if (!streamingAdded) {
                streamingAdded = true;
                setMessages((prev) =>
                  prev
                    .filter((m) => !m.isOrchestrating)
                    .concat({
                      id: streamingMsgId,
                      role: 'assistant',
                      content: '',
                      agentType: orchestratorData!.agent,
                      agentLabel: orchestratorData!.agentLabel,
                      isStreaming: true,
                      timestamp: Date.now(),
                    })
                );
              }
            } else if (event.type === "content") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamingMsgId
                    ? { ...m, content: m.content + (event.content as string) }
                    : m
                )
              );
            } else if (event.type === "done") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === streamingMsgId
                    ? {
                        ...m,
                        isStreaming: false,
                        suggestedOptions: (event.suggestedOptions as string[]) ?? orchestratorData?.suggestedOptions ?? [],
                        targetPath: (event.targetPath as string | null) ?? orchestratorData?.targetPath ?? null,
                        targetTool: orchestratorData?.targetTool ?? null,
                      }
                    : m
                )
              );
              setPhase('idle');
            } else if (event.type === "error") {
              throw new Error(event.message as string);
            }
          } catch (parseErr) {
            if ((parseErr as Error).message?.includes("message")) throw parseErr;
          }
        }
      }
      setPhase('idle');
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setPhase('idle');
        return;
      }
      setMessages((prev) =>
        prev
          .filter((m) => !m.isOrchestrating)
          .concat({
            id: `err-${Date.now()}`,
            role: 'assistant',
            content: "Maaf, terjadi kesalahan. Silakan coba lagi.",
            agentType: 'help',
            timestamp: Date.now(),
          })
      );
      setPhase('idle');
    }
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  const handleNewChat = () => {
    abortRef.current?.abort();
    setMessages([]);
    setConversationId(null);
    setPhase('idle');
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isLoading = phase === 'orchestrating' || phase === 'streaming';
  const isEmpty = messages.length === 0;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-20 right-4 z-50 w-[360px] max-h-[calc(100vh-100px)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            style={{ background: "linear-gradient(135deg, #0f172a 0%, #111827 100%)" }}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 shrink-0"
              style={{ background: "linear-gradient(90deg, rgba(20,184,166,0.12), rgba(139,92,246,0.08))" }}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">ARIA</p>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                    <p className="text-white/40 text-[10px]">Multi-Agent Helpdesk</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {!isEmpty && (
                  <button
                    onClick={handleNewChat}
                    className="p-1.5 rounded-lg hover:bg-white/8 text-white/40 hover:text-white/70 transition-colors"
                    title="Chat baru"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/8 text-white/40 hover:text-white/70 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0" style={{ maxHeight: "420px" }}>
              {isEmpty ? (
                <EmptyState onStarterClick={(p) => handleSend(p)} />
              ) : (
                messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    msg={msg}
                    onOptionClick={(opt) => handleSend(opt)}
                    onNavigate={handleNavigate}
                  />
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="border-t border-white/10 p-3 shrink-0">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tanya ARIA apa saja..."
                  disabled={isLoading}
                  rows={1}
                  className="flex-1 bg-white/5 border border-white/10 focus:border-teal-500/50 rounded-xl px-3 py-2 text-sm text-white placeholder-white/30 outline-none resize-none transition-colors disabled:opacity-50"
                  style={{ maxHeight: "100px", minHeight: "38px" }}
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.style.height = 'auto';
                    el.style.height = Math.min(el.scrollHeight, 100) + 'px';
                  }}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="shrink-0 w-9 h-9 rounded-xl bg-teal-600 hover:bg-teal-500 disabled:bg-white/10 disabled:text-white/20 text-white flex items-center justify-center transition-colors"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between mt-1.5 px-0.5">
                <p className="text-white/20 text-[10px]">Enter kirim · Shift+Enter baris baru</p>
                <div className="flex items-center gap-1">
                  {['help', 'navigation', 'task', 'suggestion'].map((agent) => {
                    const cfg = AGENT_CONFIG[agent as AgentType];
                    return (
                      <div key={agent} className={cn("flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full border", cfg.bg, cfg.color)}>
                        {cfg.icon}
                        <span className="hidden xs:inline">{cfg.label.split(' ')[1]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          "fixed bottom-4 right-4 z-50 w-13 h-13 rounded-2xl shadow-lg flex items-center justify-center transition-all",
          isOpen
            ? "bg-slate-800 border-white/20 border"
            : "bg-teal-600 hover:bg-teal-500 border-teal-400/30 border"
        )}
        style={{ width: 52, height: 52 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Chat dengan ARIA"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X className="w-5 h-5 text-white/70" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }} className="relative">
              <Sparkles className="w-5 h-5 text-white" />
              {!isEmpty && (
                <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-teal-300 border-2 border-teal-700" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
