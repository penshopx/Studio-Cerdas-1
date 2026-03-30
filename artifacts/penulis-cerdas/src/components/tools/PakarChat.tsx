import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Send, ChevronLeft, MessageCircle, RotateCcw,
  Copy, Check, Loader2, Sparkles, BookOpen, FlaskConical, Briefcase,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AKADEMIK_AGENTS,
  METODOLOGI_AGENTS,
  PROFESIONAL_AGENTS,
  type PakarAgent,
} from "@/lib/pakar-agents";
import { AI_MODELS, FREE_MODELS, PREMIUM_MODELS } from "@/components/chatbot/types";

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
  const inlineStyle = (s: string) =>
    s
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<code class="bg-violet-50 px-1 rounded text-violet-700 text-xs border border-violet-100 font-mono">$1</code>')
      .replace(/~~(.+?)~~/g, "<del>$1</del>");
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();
    if (trimmed.startsWith("```")) {
      closeList();
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) { codeLines.push(lines[i]); i++; }
      out.push(`<div class="my-2 rounded-lg overflow-hidden border border-gray-200">${lang ? `<div class="bg-gray-100 px-3 py-1 text-xs text-gray-500 font-mono border-b border-gray-200">${lang}</div>` : ""}<pre class="bg-gray-50 p-3 overflow-x-auto text-xs font-mono text-gray-800 whitespace-pre">${codeLines.map(l => l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")).join("\n")}</pre></div>`);
      i++; continue;
    }
    const hm = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hm) {
      closeList();
      const lvl = hm[1].length;
      const cls = ["text-base font-bold mt-3 mb-1","text-sm font-bold mt-2 mb-1","text-sm font-semibold mt-2","text-xs font-semibold mt-1"][lvl-1] ?? "font-semibold";
      out.push(`<p class="${cls}">${inlineStyle(hm[2])}</p>`); i++; continue;
    }
    if (/^[-*]\s/.test(trimmed)) {
      if (!inUl) { out.push('<ul class="list-disc pl-5 space-y-0.5 my-1">'); inUl = true; }
      out.push(`<li class="text-sm leading-relaxed">${inlineStyle(trimmed.slice(2))}</li>`); i++; continue;
    }
    if (/^\d+\.\s/.test(trimmed)) {
      if (!inOl) { out.push('<ol class="list-decimal pl-5 space-y-0.5 my-1">'); inOl = true; }
      out.push(`<li class="text-sm leading-relaxed">${inlineStyle(trimmed.replace(/^\d+\.\s/, ""))}</li>`); i++; continue;
    }
    closeList();
    if (trimmed === "") { out.push('<div class="h-2"></div>'); } else { out.push(`<p class="text-sm leading-relaxed">${inlineStyle(trimmed)}</p>`); }
    i++;
  }
  closeList();
  return out.join("");
}

type Tab = "akademik" | "metodologi" | "profesional";
type Screen = "picker" | "chat";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
  timestamp: number;
}

const BASE_URL = import.meta.env.BASE_URL ?? "/";
const API_BASE = `${BASE_URL}api/anthropic/conversations`.replace(/\/+/g, "/");

const DEFAULT_MODEL = FREE_MODELS[0]?.id ?? "meta-llama/llama-3.3-70b-instruct:free";

function useBaseUrl() {
  return BASE_URL.endsWith("/") ? BASE_URL.slice(0, -1) : BASE_URL;
}

export default function PakarChat() {
  const base = useBaseUrl();
  const [tab, setTab] = useState<Tab>("akademik");
  const [search, setSearch] = useState("");
  const [screen, setScreen] = useState<Screen>("picker");
  const [selectedAgent, setSelectedAgent] = useState<PakarAgent | null>(null);
  const [convId, setConvId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_MODEL);
  const [showModelPicker, setShowModelPicker] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const filteredAgents = (() => {
    const q = search.toLowerCase().trim();
    const pool =
      tab === "akademik" ? AKADEMIK_AGENTS :
      tab === "metodologi" ? METODOLOGI_AGENTS :
      PROFESIONAL_AGENTS;
    if (!q) return pool;
    return pool.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.shortName.toLowerCase().includes(q) ||
        a.expertise.toLowerCase().includes(q)
    );
  })();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function startChat(agent: PakarAgent) {
    setSelectedAgent(agent);
    setMessages([]);
    setConvId(null);
    setScreen("chat");
    setInput("");
    try {
      const res = await fetch(`${base}/api/anthropic/conversations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Chat Pakar: ${agent.name}`,
          model: selectedModel,
          agentId: agent.id,
        }),
      });
      if (!res.ok) throw new Error("Gagal membuat sesi chat");
      const data = await res.json();
      setConvId(data.id);
      // Send greeting message from agent as a starter prompt hint
      setMessages([{
        id: "welcome",
        role: "assistant",
        content: `Halo! Saya **${agent.name}**.\n\nSaya siap membantu Anda dengan pertanyaan seputar **${agent.expertise.split(",")[0].trim()}** dan bidang terkait lainnya.\n\nSilakan tanyakan apa pun — dari konsep dasar hingga topik riset terdepan! 💬`,
        timestamp: Date.now(),
      }]);
    } catch (e) {
      console.error(e);
      setScreen("picker");
    }
  }

  const sendMessage = useCallback(async (text?: string) => {
    const msgText = (text ?? input).trim();
    if (!msgText || !convId || sending) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: msgText,
      timestamp: Date.now(),
    };
    const assistantId = `a-${Date.now()}`;
    const assistantMsg: ChatMsg = {
      id: assistantId,
      role: "assistant",
      content: "",
      isStreaming: true,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput("");
    setSending(true);

    try {
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      const res = await fetch(`${base}/api/anthropic/conversations/${convId}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: msgText }),
        signal: abortRef.current.signal,
      });

      if (!res.ok || !res.body) throw new Error("Gagal mengirim pesan");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const evt = JSON.parse(line.slice(6));
            if (evt.type === "content") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + evt.content }
                    : m
                )
              );
            }
            if (evt.type === "done" || evt.type === "error") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId ? { ...m, isStreaming: false } : m
                )
              );
            }
          } catch {}
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: "Maaf, terjadi kesalahan. Silakan coba lagi.", isStreaming: false }
              : m
          )
        );
      }
    } finally {
      setSending(false);
      setMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, isStreaming: false } : m))
      );
      inputRef.current?.focus();
    }
  }, [input, convId, sending, base]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  async function copyText(id: string, text: string) {
    await navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  }

  const currentModel = AI_MODELS.find((m) => m.id === selectedModel);

  const tabConfig: { id: Tab; label: string; icon: React.ReactNode; count: number }[] = [
    { id: "akademik", label: "Pakar Akademik", icon: <BookOpen className="w-4 h-4" />, count: AKADEMIK_AGENTS.length },
    { id: "metodologi", label: "Metodologi", icon: <FlaskConical className="w-4 h-4" />, count: METODOLOGI_AGENTS.length },
    { id: "profesional", label: "Departemen Profesional", icon: <Briefcase className="w-4 h-4" />, count: PROFESIONAL_AGENTS.length },
  ];

  if (screen === "chat" && selectedAgent) {
    return (
      <div className="flex flex-col h-full min-h-[520px] max-h-[80vh] bg-background border border-border rounded-xl overflow-hidden shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-muted/30">
          <button
            onClick={() => { abortRef.current?.abort(); setScreen("picker"); }}
            className="p-1.5 hover:bg-muted rounded-lg transition-colors"
            title="Kembali ke daftar agen"
          >
            <ChevronLeft className="w-4 h-4 text-muted-foreground" />
          </button>
          <span className="text-xl">{selectedAgent.icon}</span>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-sm text-foreground truncate">{selectedAgent.name}</p>
            <p className="text-xs text-muted-foreground truncate">{selectedAgent.expertise.split(",").slice(0, 2).join(", ")}</p>
          </div>
          {/* Model selector */}
          <div className="relative">
            <button
              onClick={() => setShowModelPicker((s) => !s)}
              className="flex items-center gap-1.5 text-xs border border-border rounded-lg px-2.5 py-1.5 bg-background hover:bg-muted transition-colors"
            >
              <Sparkles className="w-3 h-3 text-violet-500" />
              <span className="max-w-[80px] truncate">{currentModel?.name ?? "Model"}</span>
            </button>
            <AnimatePresence>
              {showModelPicker && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute right-0 top-full mt-1 z-50 bg-background border border-border rounded-xl shadow-lg p-2 w-64 max-h-72 overflow-y-auto"
                >
                  {[{ label: "Model Gratis", list: FREE_MODELS }, { label: "Model Premium", list: PREMIUM_MODELS }].map(({ label, list }) => (
                    <div key={label}>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground px-2 py-1">{label}</p>
                      {list.map((m) => (
                        <button
                          key={m.id}
                          onClick={() => { setSelectedModel(m.id); setShowModelPicker(false); }}
                          className={cn(
                            "w-full text-left flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-sm hover:bg-muted transition-colors",
                            selectedModel === m.id && "bg-violet-50 text-violet-700"
                          )}
                        >
                          <span className="flex-1 font-medium truncate">{m.name}</span>
                          <span className={cn("text-[10px] px-1.5 py-0.5 rounded font-medium", m.free ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700")}>
                            {m.badge}
                          </span>
                        </button>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            onClick={() => startChat(selectedAgent)}
            className="p-1.5 hover:bg-muted rounded-lg transition-colors"
            title="Mulai percakapan baru"
          >
            <RotateCcw className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scroll-smooth">
          {selectedAgent.starterPrompts.length > 0 && messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 pb-2">
              {selectedAgent.starterPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  disabled={sending}
                  className="text-xs px-3 py-1.5 rounded-full border border-border bg-muted/50 hover:bg-muted hover:border-violet-300 transition-colors text-foreground/80 disabled:opacity-50"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex gap-2.5",
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              )}
            >
              {msg.role === "assistant" && (
                <div className="shrink-0 w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-base mt-0.5">
                  {selectedAgent.icon}
                </div>
              )}
              <div
                className={cn(
                  "group relative max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-violet-600 text-white rounded-tr-sm"
                    : "bg-muted border border-border rounded-tl-sm"
                )}
              >
                {msg.role === "assistant" ? (
                  <div className="space-y-0.5">
                    <div dangerouslySetInnerHTML={{ __html: renderMarkdown(msg.content || (msg.isStreaming ? "…" : "")) }} />
                    {msg.isStreaming && (
                      <span className="inline-block w-1.5 h-4 bg-violet-500 rounded-sm animate-pulse ml-0.5 -mb-0.5" />
                    )}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                )}
                {msg.role === "assistant" && !msg.isStreaming && msg.content && (
                  <button
                    onClick={() => copyText(msg.id, msg.content)}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-border"
                    title="Salin teks"
                  >
                    {copiedId === msg.id
                      ? <Check className="w-3 h-3 text-green-500" />
                      : <Copy className="w-3 h-3 text-muted-foreground" />}
                  </button>
                )}
              </div>
            </motion.div>
          ))}

          {sending && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex gap-2.5">
              <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center text-base">
                {selectedAgent.icon}
              </div>
              <div className="bg-muted border border-border rounded-2xl rounded-tl-sm px-3.5 py-3">
                <Loader2 className="w-4 h-4 animate-spin text-violet-500" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border px-4 py-3">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`Tanya ${selectedAgent.shortName}... (Enter untuk kirim)`}
              rows={1}
              disabled={!convId || sending}
              className={cn(
                "flex-1 resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm",
                "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300",
                "min-h-[40px] max-h-[120px] transition-all",
                "disabled:opacity-50"
              )}
              style={{ height: "auto" }}
              onInput={(e) => {
                const el = e.currentTarget;
                el.style.height = "auto";
                el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
              }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || !convId || sending}
              className={cn(
                "shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                input.trim() && convId && !sending
                  ? "bg-violet-600 hover:bg-violet-700 text-white shadow-sm"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              {sending
                ? <Loader2 className="w-4 h-4 animate-spin" />
                : <Send className="w-4 h-4" />
              }
            </button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1.5 text-center">
            AI dapat membuat kesalahan. Verifikasi informasi penting dari sumber akademik terpercaya.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-violet-600" />
          Chat Pakar
        </h2>
        <p className="text-sm text-muted-foreground">
          Pilih pakar yang ingin Anda ajak berdiskusi — dari 52 bidang akademik, 6 metodologi penelitian, hingga 23 departemen profesional.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari pakar, bidang, atau keahlian..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-300 transition-all"
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/50 rounded-xl">
        {tabConfig.map((t) => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setSearch(""); }}
            className={cn(
              "flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition-all",
              tab === t.id
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t.icon}
            <span className="hidden sm:inline">{t.label}</span>
            <span className="text-[10px] bg-violet-100 text-violet-700 rounded-full px-1.5 py-0.5 font-bold">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Agent Grid */}
      {filteredAgents.length === 0 ? (
        <div className="text-center py-10 text-muted-foreground text-sm">
          <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p>Tidak ada hasil untuk "<strong>{search}</strong>"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {filteredAgents.map((agent) => (
            <motion.button
              key={agent.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => startChat(agent)}
              className="group flex items-start gap-3 text-left rounded-xl border border-border bg-background p-3.5 hover:border-violet-300 hover:bg-violet-50/50 hover:shadow-sm transition-all duration-200"
            >
              <span className="text-2xl mt-0.5 shrink-0">{agent.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-foreground group-hover:text-violet-700 transition-colors truncate">
                  {agent.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 leading-relaxed">
                  {agent.expertise.split(",").slice(0, 3).join(", ")}
                </p>
              </div>
              <div className="shrink-0 w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity mt-0.5">
                <MessageCircle className="w-3.5 h-3.5 text-violet-600" />
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
