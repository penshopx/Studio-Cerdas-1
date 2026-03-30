import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import {
  Microscope, X, Send, Navigation, Wand2, Lightbulb,
  HelpCircle, ChevronRight, RotateCcw, ExternalLink, Loader2, Zap,
  ChevronDown, Bot,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ChatMessage, ChatPhase, AgentType, Conversation } from "./types";
import { AI_MODELS, FREE_MODELS, PREMIUM_MODELS } from "./types";

const AGENT_CONFIG: Record<AgentType, { label: string; icon: React.ReactNode; color: string; bg: string }> = {
  help: {
    label: "Agen Bantuan",
    icon: <HelpCircle className="w-3 h-3" />,
    color: "text-blue-600",
    bg: "bg-blue-50 border-blue-200",
  },
  navigation: {
    label: "Agen Navigasi",
    icon: <Navigation className="w-3 h-3" />,
    color: "text-emerald-600",
    bg: "bg-emerald-50 border-emerald-200",
  },
  task: {
    label: "Agen Tugas",
    icon: <Wand2 className="w-3 h-3" />,
    color: "text-violet-600",
    bg: "bg-violet-50 border-violet-200",
  },
  suggestion: {
    label: "Agen Saran",
    icon: <Lightbulb className="w-3 h-3" />,
    color: "text-amber-600",
    bg: "bg-amber-50 border-amber-200",
  },
  clarify: {
    label: "Agen Klarifikasi",
    icon: <HelpCircle className="w-3 h-3" />,
    color: "text-pink-600",
    bg: "bg-pink-50 border-pink-200",
  },
};

const STARTER_PROMPTS = [
  "Bagaimana cara mulai skripsi dari awal?",
  "Bantu saya pilih metode penelitian yang tepat",
  "Tools apa yang tersedia untuk Dosen di Studio ini?",
  "Cara membuat proposal hibah DIKTI yang lolos reviewer?",
  "Saya mau nulis novel, dari mana mulai?",
  "Bagaimana cara buat outline buku non-fiksi yang menarik?",
  "Apa bedanya Studio Kreator dengan Studio Profesional?",
  "Cara buat silabus kelas online yang menjual?",
];

const CAPABILITIES = [
  { icon: <HelpCircle className="w-4 h-4" />, title: "Jawab Pertanyaan", desc: "Penjelasan fitur & cara pakai", color: "text-blue-500" },
  { icon: <Navigation className="w-4 h-4" />, title: "Navigasi Tool", desc: "Arahkan ke tool yang tepat", color: "text-emerald-500" },
  { icon: <Wand2 className="w-4 h-4" />, title: "Kerjakan Tugas", desc: "Generate konten & prompt", color: "text-violet-500" },
  { icon: <Lightbulb className="w-4 h-4" />, title: "Beri Saran", desc: "Rekomendasi & roadmap personal", color: "text-amber-500" },
];

function BlinkingMicroscope({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "w-4 h-4", md: "w-5 h-5", lg: "w-6 h-6" };
  return (
    <motion.div
      animate={{
        opacity: [1, 1, 1, 1, 1, 1, 1, 1, 0.1, 1, 0.1, 1],
        scale:   [1, 1, 1, 1, 1, 1, 1, 1, 0.85, 1.1, 0.9, 1],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        times: [0, 0.60, 0.70, 0.78, 0.82, 0.84, 0.86, 0.87, 0.88, 0.91, 0.94, 1],
        ease: "easeInOut",
      }}
    >
      <Microscope className={sizes[size]} />
    </motion.div>
  );
}

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-teal-400"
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

function renderMarkdown(raw: string): string {
  const lines = raw.split("\n");
  const out: string[] = [];
  let i = 0;
  let inUl = false;
  let inOl = false;

  const closeList = () => {
    if (inUl) { out.push("</ul>"); inUl = false; }
    if (inOl) { out.push("</ol>"); inOl = false; }
  };

  const inlineStyle = (s: string): string =>
    s
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<code class="bg-teal-50 px-1 rounded text-teal-700 text-xs border border-teal-100 font-mono">$1</code>')
      .replace(/~~(.+?)~~/g, "<del>$1</del>");

  const isTableRow = (line: string) => line.trim().startsWith("|") && line.trim().endsWith("|");
  const isSeparatorRow = (line: string) => /^\|[\s\-:|]+\|$/.test(line.trim());

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Fenced code block
    if (trimmed.startsWith("```")) {
      closeList();
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      out.push(
        `<div class="my-2 rounded-lg overflow-hidden border border-gray-200">` +
        (lang ? `<div class="bg-gray-100 px-3 py-1 text-xs text-gray-500 font-mono border-b border-gray-200">${lang}</div>` : "") +
        `<pre class="bg-gray-50 p-3 overflow-x-auto text-xs font-mono text-gray-800 whitespace-pre">${codeLines.map(l => l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")).join("\n")}</pre></div>`
      );
      i++;
      continue;
    }

    // Table
    if (isTableRow(trimmed)) {
      closeList();
      const headerCells = trimmed.slice(1, -1).split("|").map(c => c.trim());
      i++;
      // skip separator row
      if (i < lines.length && isSeparatorRow(lines[i].trim())) i++;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i].trim())) {
        rows.push(lines[i].trim().slice(1, -1).split("|").map(c => c.trim()));
        i++;
      }
      const th = headerCells.map(c =>
        `<th class="px-3 py-2 text-left text-xs font-semibold text-gray-700 bg-teal-50 border border-gray-200 whitespace-nowrap">${inlineStyle(c)}</th>`
      ).join("");
      const trs = rows.map(cells => {
        const tds = cells.map((c, ci) =>
          `<td class="px-3 py-1.5 text-xs text-gray-700 border border-gray-200">${inlineStyle(cells[ci] ?? "")}</td>`
        ).join("");
        return `<tr class="even:bg-gray-50 hover:bg-teal-50 transition-colors">${tds}</tr>`;
      }).join("");
      out.push(
        `<div class="my-2 overflow-x-auto rounded-lg border border-gray-200 shadow-sm">` +
        `<table class="w-full border-collapse text-xs">` +
        `<thead><tr>${th}</tr></thead>` +
        `<tbody>${trs}</tbody>` +
        `</table></div>`
      );
      continue;
    }

    // Headings
    const h4 = trimmed.match(/^#{3,}\s+(.+)$/);
    const h3 = trimmed.match(/^#{2}\s+(.+)$/);
    const h2 = trimmed.match(/^#{1}\s+(.+)$/);
    if (h4) { closeList(); out.push(`<p class="font-semibold text-gray-800 mt-3 mb-0.5 text-sm">${inlineStyle(h4[1])}</p>`); i++; continue; }
    if (h3) { closeList(); out.push(`<p class="font-bold text-gray-900 mt-3 mb-1 text-sm">${inlineStyle(h3[1])}</p>`); i++; continue; }
    if (h2) { closeList(); out.push(`<p class="font-bold text-gray-900 mt-2 mb-1">${inlineStyle(h2[1])}</p>`); i++; continue; }

    // Unordered list
    const ulMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (!inUl) { out.push('<ul class="mt-1 mb-1 space-y-0.5 pl-1">'); inUl = true; }
      out.push(`<li class="flex gap-1.5 text-gray-700"><span class="text-teal-500 mt-0.5 shrink-0">•</span><span>${inlineStyle(ulMatch[1])}</span></li>`);
      i++; continue;
    }

    // Ordered list
    const olMatch = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (olMatch) {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (!inOl) { out.push('<ol class="mt-1 mb-1 space-y-0.5 pl-1 list-decimal list-inside">'); inOl = true; }
      out.push(`<li class="text-gray-700 pl-1">${inlineStyle(olMatch[1])}</li>`);
      i++; continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      closeList();
      out.push('<hr class="my-2 border-gray-200" />');
      i++; continue;
    }

    // Blank line
    if (trimmed === "") {
      closeList();
      out.push('<div class="h-1.5"></div>');
      i++; continue;
    }

    // Normal paragraph
    closeList();
    out.push(`<p class="text-gray-700 leading-relaxed">${inlineStyle(trimmed)}</p>`);
    i++;
  }

  closeList();
  return out.join("");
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
        <div className="max-w-[85%] bg-teal-500 text-white rounded-2xl rounded-tr-sm px-3 py-2 text-sm shadow-sm">
          {msg.content}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {msg.isOrchestrating ? (
        <div className="flex items-center gap-2 text-gray-400 text-xs">
          <Loader2 className="w-3 h-3 animate-spin text-teal-500" />
          <span>Chaesa menganalisis pertanyaan Anda...</span>
        </div>
      ) : (
        <>
          {msg.agentType && (
            <div className="flex items-center gap-2">
              <AgentBadge agentType={msg.agentType} />
            </div>
          )}
          <div className="max-w-[92%] bg-white border border-gray-200 text-gray-700 rounded-2xl rounded-tl-sm px-3 py-2.5 text-sm shadow-sm">
            {msg.isStreaming && !msg.content ? (
              <TypingDots />
            ) : (
              <div
                className="leading-relaxed text-sm"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content) }}
              />
            )}
            {msg.isStreaming && msg.content && (
              <span className="inline-block w-0.5 h-3.5 bg-teal-500 animate-pulse ml-0.5 align-middle" />
            )}
          </div>

          {!msg.isStreaming && (
            <>
              {msg.targetPath && (
                <button
                  onClick={() => onNavigate(msg.targetPath!)}
                  className="self-start flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-700 text-xs rounded-lg transition-colors font-medium"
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
                      className="flex items-center gap-1 px-2.5 py-1.5 bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-teal-300 text-gray-600 hover:text-teal-700 text-xs rounded-lg transition-all"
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
        <div className="w-14 h-14 rounded-2xl bg-teal-500 flex items-center justify-center shadow-md text-white">
          <BlinkingMicroscope size="lg" />
        </div>
        <div className="text-center">
          <p className="text-gray-800 font-bold text-base">Chaesa</p>
          <p className="text-gray-500 text-xs">AI Helpdesk Studio Penulis Cerdas</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 w-full">
        {CAPABILITIES.map((cap, i) => (
          <div key={i} className="flex flex-col gap-1 p-2.5 bg-gray-50 border border-gray-200 rounded-xl">
            <div className={cap.color}>{cap.icon}</div>
            <p className="text-gray-700 text-xs font-medium leading-tight">{cap.title}</p>
            <p className="text-gray-400 text-[10px] leading-tight">{cap.desc}</p>
          </div>
        ))}
      </div>

      <div className="w-full">
        <p className="text-gray-400 text-xs mb-2 font-medium">Mulai bertanya 👇</p>
        <div className="flex flex-col gap-1.5">
          {STARTER_PROMPTS.slice(0, 4).map((p, i) => (
            <button
              key={i}
              onClick={() => onStarterClick(p)}
              className="w-full text-left px-3 py-2 bg-white hover:bg-teal-50 border border-gray-200 hover:border-teal-300 text-gray-600 hover:text-teal-700 text-xs rounded-lg transition-all flex items-center gap-2"
            >
              <Zap className="w-3 h-3 shrink-0 text-teal-400" />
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
  const [selectedModelId, setSelectedModelId] = useState(AI_MODELS[0].id);
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [, navigate] = useLocation();

  const selectedModel = AI_MODELS.find((m) => m.id === selectedModelId) ?? AI_MODELS[0];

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

  const createConversation = async (model: string): Promise<number> => {
    const res = await fetch("/api/anthropic/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Chat dengan Chaesa", model }),
    });
    const data = await res.json() as Conversation;
    return data.id;
  };

  const handleModelChange = (modelId: string) => {
    setSelectedModelId(modelId);
    setShowModelPicker(false);
    abortRef.current?.abort();
    setMessages([]);
    setConversationId(null);
    setPhase('idle');
    setInput("");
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
        convId = await createConversation(selectedModelId);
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
      let shouldStop = false;

      const cleanupStuckMessages = (errorText?: string) => {
        setMessages((prev) => {
          const cleaned = prev
            .filter((m) => !m.isOrchestrating)
            .map((m) =>
              m.isStreaming
                ? {
                    ...m,
                    isStreaming: false,
                    content: m.content || errorText || "Maaf, respons terputus. Coba lagi.",
                  }
                : m
            );
          // If nothing was streaming, don't add duplicate error
          return cleaned;
        });
      };

      while (!shouldStop) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (shouldStop) break;
          if (!line.startsWith("data:")) continue;
          try {
            const event = JSON.parse(line.slice(5).trim()) as Record<string, unknown>;

            if (event.type === "status") {
              // still orchestrating — keep spinner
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
              shouldStop = true;
              break;
            } else if (event.type === "error") {
              const errMsg = (event.message as string) || "Terjadi kesalahan pada model AI.";
              const isRateLimit = !!(event.isRateLimit);
              cleanupStuckMessages();
              setMessages((prev) => [
                ...prev,
                {
                  id: `err-${Date.now()}`,
                  role: 'assistant' as const,
                  content: isRateLimit
                    ? "⚠️ **Rate limit model gratis.** Tunggu 1-2 menit lalu coba lagi, atau pilih model lain."
                    : `❌ ${errMsg}`,
                  agentType: 'help' as AgentType,
                  timestamp: Date.now(),
                  suggestedOptions: isRateLimit
                    ? ["Coba lagi sekarang", "Ganti model lain"]
                    : [],
                },
              ]);
              setPhase('idle');
              shouldStop = true;
              break;
            }
          } catch {
            // skip malformed SSE line
          }
        }
      }

      // Final safety cleanup: stop any spinner that wasn't resolved
      cleanupStuckMessages();
      setPhase('idle');
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setMessages((prev) =>
          prev
            .filter((m) => !m.isOrchestrating)
            .map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
        );
        setPhase('idle');
        return;
      }
      setMessages((prev) => {
        const withoutSpinners = prev
          .filter((m) => !m.isOrchestrating)
          .map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m));
        return [
          ...withoutSpinners,
          {
            id: `err-${Date.now()}`,
            role: 'assistant' as const,
            content: "Maaf, terjadi kesalahan koneksi. Silakan coba lagi.",
            agentType: 'help' as AgentType,
            timestamp: Date.now(),
          },
        ];
      });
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
            className="fixed bottom-20 right-4 z-50 w-[360px] max-h-[calc(100vh-100px)] flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-gray-200"
            style={{ background: "#f8fafc" }}
          >
            {/* Header */}
            <div className="shrink-0" style={{ background: "linear-gradient(90deg, #0d9488, #0f766e)" }}>
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center text-white">
                    <BlinkingMicroscope size="sm" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm leading-tight">Chaesa</p>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-200 animate-pulse" />
                      <p className="text-teal-100 text-[10px]">AI Helpdesk · Multi-Agent</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {!isEmpty && (
                    <button
                      onClick={handleNewChat}
                      className="p-1.5 rounded-lg hover:bg-white/20 text-teal-100 hover:text-white transition-colors"
                      title="Chat baru"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-white/20 text-teal-100 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {/* Model selector bar */}
              <div className="px-4 pb-2.5">
                <button
                  onClick={() => setShowModelPicker((v) => !v)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 border border-white/20 transition-colors w-full text-left"
                >
                  <Bot className="w-3 h-3 text-teal-100 shrink-0" />
                  <span className="text-white text-xs font-medium flex-1">{selectedModel.name}</span>
                  {selectedModel.free ? (
                    <span className="text-[9px] font-bold text-green-300 bg-green-900/40 px-1.5 py-0.5 rounded-full">GRATIS</span>
                  ) : (
                    <span className="text-[9px] text-amber-200/70 bg-amber-900/30 px-1.5 py-0.5 rounded-full">credits</span>
                  )}
                  <ChevronDown className={cn("w-3 h-3 text-teal-100 transition-transform", showModelPicker && "rotate-180")} />
                </button>
              </div>
            </div>

            {/* Model picker dropdown */}
            <AnimatePresence>
              {showModelPicker && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden border-b border-gray-200 shrink-0"
                  style={{ background: "#f1f5f9" }}
                >
                  <div className="p-2 space-y-2">
                    {/* FREE section */}
                    <div>
                      <div className="flex items-center gap-1.5 px-1 mb-1.5">
                        <span className="text-[9px] font-bold text-green-600 uppercase tracking-wide">✦ GRATIS — Tanpa Biaya</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {FREE_MODELS.map((m) => (
                          <button
                            key={m.id}
                            onClick={() => handleModelChange(m.id)}
                            className={cn(
                              "flex flex-col gap-0.5 p-2 rounded-lg border text-left transition-all",
                              selectedModelId === m.id
                                ? "border-green-400 bg-green-50 shadow-sm"
                                : "border-gray-200 bg-white hover:border-green-300 hover:bg-green-50/50"
                            )}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-semibold text-gray-800 leading-tight truncate">{m.name}</span>
                              {selectedModelId === m.id && (
                                <div className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                              )}
                            </div>
                            <span className="text-[9px] text-gray-400 leading-tight">{m.description}</span>
                            <span className="text-[9px] font-medium mt-0.5" style={{ color: m.color }}>{m.badge}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* PREMIUM section */}
                    <div>
                      <div className="flex items-center gap-1.5 px-1 mb-1.5 mt-0.5">
                        <span className="text-[9px] font-bold text-amber-600 uppercase tracking-wide">◈ PREMIUM — Replit Credits</span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {PREMIUM_MODELS.map((m) => (
                          <button
                            key={m.id}
                            onClick={() => handleModelChange(m.id)}
                            className={cn(
                              "flex flex-col gap-0.5 p-2 rounded-lg border text-left transition-all",
                              selectedModelId === m.id
                                ? "border-amber-400 bg-amber-50 shadow-sm"
                                : "border-gray-200 bg-white hover:border-amber-300 hover:bg-amber-50/50"
                            )}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-semibold text-gray-800 leading-tight truncate">{m.name}</span>
                              {selectedModelId === m.id && (
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                              )}
                            </div>
                            <span className="text-[9px] text-gray-400 leading-tight">{m.description}</span>
                            <span className="text-[9px] font-medium mt-0.5" style={{ color: m.color }}>{m.badge}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="px-3 pb-2 text-[9px] text-gray-400 text-center">Ganti model → percakapan baru dimulai otomatis</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0"
              style={{ maxHeight: "420px", background: "#f8fafc" }}
            >
              {isEmpty ? (
                <EmptyState onStarterClick={(p) => handleSend(p)} />
              ) : (
                messages.map((msg) => (
                  <MessageBubble
                    key={msg.id}
                    msg={msg}
                    onOptionClick={(opt) => {
                      if (opt === "Ganti model lain") {
                        setShowModelPicker(true);
                      } else {
                        handleSend(opt);
                      }
                    }}
                    onNavigate={handleNavigate}
                  />
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-gray-200 p-3 shrink-0 bg-white">
              <div className="flex items-end gap-2">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tanya Chaesa apa saja..."
                  disabled={isLoading}
                  rows={1}
                  className="flex-1 bg-gray-50 border border-gray-300 focus:border-teal-400 rounded-xl px-3 py-2 text-sm text-gray-800 placeholder-gray-400 outline-none resize-none transition-colors disabled:opacity-50"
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
                  className="shrink-0 w-9 h-9 rounded-xl bg-teal-500 hover:bg-teal-600 disabled:bg-gray-200 disabled:text-gray-400 text-white flex items-center justify-center transition-colors"
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 px-0.5">
                <p className="text-gray-400 text-[10px]">Enter kirim · Shift+Enter baris baru</p>
                <div className="flex items-center gap-1">
                  {['help', 'navigation', 'task', 'suggestion'].map((agent) => {
                    const cfg = AGENT_CONFIG[agent as AgentType];
                    return (
                      <div key={agent} className={cn("flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full border", cfg.bg, cfg.color)}>
                        {cfg.icon}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setIsOpen((o) => !o)}
        className={cn(
          "fixed bottom-4 right-4 z-50 rounded-2xl shadow-lg flex items-center justify-center transition-all border",
          isOpen
            ? "bg-white border-gray-200 text-teal-600"
            : "bg-teal-500 hover:bg-teal-600 border-teal-400 text-white"
        )}
        style={{ width: 52, height: 52 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        title="Chat dengan Chaesa"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <BlinkingMicroscope size="md" />
              {!isEmpty && (
                <div className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 rounded-full bg-amber-400 border-2 border-teal-500" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
