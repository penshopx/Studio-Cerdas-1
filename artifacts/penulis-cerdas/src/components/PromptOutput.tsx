import { useState, useMemo } from "react";
import { Link } from "wouter";
import {
  Copy, Check, ExternalLink, Bookmark, Clock, ChevronDown, Trash2,
  Lock, LockOpen, Sparkles, ArrowRight, Zap, FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useStudioStore, TOOL_LOCK_MAP } from "@/lib/store";
import { PROMPT_BANK_DATA, COLOR_MAP, TOOL_PROMPT_MAP } from "@/lib/prompt-bank-data";
import { cn } from "@/lib/utils";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "./AIResultPanel";

interface PromptOutputProps {
  prompt: string;
  onComplete?: () => void;
  toolId?: string;
  toolTitle?: string;
  nextStep?: { title: string; href: string };
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function PromptOutput({ prompt, onComplete, toolId, toolTitle, nextStep }: PromptOutputProps) {
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [savedJustNow, setSavedJustNow] = useState(false);
  const [lockedKeys, setLockedKeys] = useState<Set<string>>(new Set());
  const [showRelated, setShowRelated] = useState(false);
  const [copiedRelated, setCopiedRelated] = useState<string | null>(null);
  const { toast } = useToast();
  const { savedOutputs, addSavedOutput, clearSavedOutputs, lockDecision, unlockDecision, lockedDecisions } = useStudioStore();

  const { result, phase, error, agentLabel, run, reset } = useAIStream();

  const relatedPrompts = useMemo(() => {
    if (!toolId) return [];
    const categoryIds = TOOL_PROMPT_MAP[toolId] || [];
    const results: { text: string; color: string; catTitle: string }[] = [];
    for (const catId of categoryIds) {
      const cat = PROMPT_BANK_DATA.find(c => c.id === catId);
      if (!cat) continue;
      cat.prompts.slice(0, 2).forEach(p => results.push({ text: p.text, color: cat.color, catTitle: cat.title }));
    }
    return results.slice(0, 3);
  }, [toolId]);

  const handleCopyRelated = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRelated(text);
      toast({ title: "Prompt Disalin! ✅", description: "Paste ke ChatGPT, Gemini, atau Claude." });
      setTimeout(() => setCopiedRelated(null), 2000);
    } catch { /* ignore */ }
  };

  const history = toolId ? (savedOutputs[toolId] || []) : [];
  const lockOptions = toolId ? (TOOL_LOCK_MAP[toolId] || []) : [];

  const handleCopy = async (text = prompt) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (onComplete) onComplete();
      toast({
        title: "Prompt Disalin! ✅",
        description: "Silakan paste di ChatGPT, Gemini, atau Claude.",
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({ title: "Gagal menyalin", variant: "destructive" });
    }
  };

  const handleSave = () => {
    if (!prompt || !toolId) return;
    addSavedOutput(toolId, prompt, toolTitle);
    setSavedJustNow(true);
    toast({ title: "Disimpan ke Riwayat!", description: "Cek di bagian Riwayat di bawah." });
    setTimeout(() => setSavedJustNow(false), 3000);
  };

  const handleLock = (opt: { key: string; label: string; btnLabel: string }) => {
    const alreadyLocked = lockedDecisions[opt.key];
    if (alreadyLocked) {
      unlockDecision(opt.key);
      setLockedKeys(prev => { const s = new Set(prev); s.delete(opt.key); return s; });
      toast({ title: `🔓 Kunci Dilepas`, description: `"${opt.label}" sudah tidak dikunci.` });
    } else {
      const contentToLock = prompt.slice(0, 800);
      lockDecision(opt.key, opt.label, contentToLock, toolId || '');
      setLockedKeys(prev => new Set([...prev, opt.key]));
      toast({
        title: `🔒 Keputusan Dikunci!`,
        description: `"${opt.label}" sekarang menjadi referensi wajib di semua prompt berikutnya.`,
      });
    }
  };

  const handleRunWithAI = () => {
    if (onComplete) onComplete();
    run(prompt);
  };

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const words = wordCount(prompt);

  if (!prompt) return null;

  const isAIRunning = phase === 'creating' || phase === 'streaming';
  const aiHasStarted = phase !== 'idle';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header row */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-foreground">Prompt Siap Pakai</h3>
          <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md flex items-center gap-1">
            <FileText className="w-3 h-3" />
            {words.toLocaleString('id-ID')} kata
          </span>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button
            variant="outline" size="sm"
            className="text-xs gap-1.5 h-8"
            onClick={() => window.open("https://chat.openai.com", "_blank")}
          >
            <ExternalLink className="w-3 h-3" /> ChatGPT
          </Button>
          <Button
            variant="outline" size="sm"
            className="text-xs gap-1.5 h-8 text-blue-600 border-blue-200 hover:bg-blue-50"
            onClick={() => window.open("https://gemini.google.com", "_blank")}
          >
            <ExternalLink className="w-3 h-3" /> Gemini
          </Button>
          <Button
            variant="outline" size="sm"
            className="text-xs gap-1.5 h-8 text-orange-600 border-orange-200 hover:bg-orange-50"
            onClick={() => window.open("https://claude.ai", "_blank")}
          >
            <ExternalLink className="w-3 h-3" /> Claude
          </Button>
        </div>
      </div>

      {/* Prompt box */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 to-blue-500/8 rounded-2xl blur-xl opacity-60 transition-all group-hover:blur-2xl" />
        <div className="relative bg-card border border-border/60 rounded-2xl p-5 shadow-sm">
          <textarea
            readOnly
            value={prompt}
            className="w-full h-64 bg-transparent resize-y focus:outline-none text-[13px] text-foreground/80 leading-relaxed custom-scrollbar font-mono"
            spellCheck={false}
          />

          {/* Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-border/40 mt-2 flex-wrap gap-2">
            <div className="flex items-center gap-2">
              {toolId && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSave}
                  className={cn(
                    "h-7 text-xs gap-1.5 transition-all",
                    savedJustNow ? "text-emerald-600" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Bookmark className={cn("w-3.5 h-3.5", savedJustNow && "fill-current")} />
                  {savedJustNow ? "Tersimpan!" : "Simpan"}
                </Button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => handleCopy()}
                variant="outline"
                className="gap-2 h-9 font-semibold transition-all duration-300"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Tersalin!" : "Copy Prompt"}
              </Button>
              <Button
                onClick={handleRunWithAI}
                disabled={isAIRunning}
                className={cn(
                  "gap-2 h-9 font-semibold transition-all duration-300 shadow-md",
                  isAIRunning
                    ? "bg-primary/60 cursor-not-allowed"
                    : "bg-primary hover:bg-primary/90 shadow-primary/20 hover:-translate-y-0.5"
                )}
              >
                <Zap className="w-4 h-4" />
                {isAIRunning ? "Sedang Berjalan…" : "Jalankan dengan AI"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ── AI RESULT PANEL ────────────────────────────────────────────────── */}
      {aiHasStarted && (
        <AIResultPanel
          result={result}
          phase={phase}
          error={error}
          agentLabel={agentLabel}
          onReset={reset}
          toolTitle={toolTitle}
        />
      )}

      {/* ── LOCK DECISION BANNER ──────────────────────────────────────────── */}
      {lockOptions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-amber-300/60 dark:border-amber-700/40 bg-amber-50/70 dark:bg-amber-950/20 rounded-xl px-4 py-3.5"
        >
          <div className="flex items-center gap-2 mb-2.5">
            <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="text-xs font-bold text-amber-800 dark:text-amber-300">Kunci Keputusan Ini</span>
            <span className="text-[10px] text-amber-600/70 dark:text-amber-500/70 hidden sm:block">
              — dikunci = otomatis jadi referensi di semua prompt berikutnya
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {lockOptions.map(opt => {
              const isLocked = !!lockedDecisions[opt.key];
              return (
                <button
                  key={opt.key}
                  onClick={() => handleLock(opt)}
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200",
                    isLocked
                      ? "bg-amber-500 text-white border-amber-500 hover:bg-amber-600"
                      : "bg-white dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700/60 hover:bg-amber-100 dark:hover:bg-amber-900/40"
                  )}
                >
                  {isLocked
                    ? <><Check className="w-3 h-3" /> {opt.label} Dikunci</>
                    : <><Lock className="w-3 h-3" /> {opt.btnLabel}</>
                  }
                </button>
              );
            })}
          </div>
          {lockOptions.some(opt => lockedDecisions[opt.key]) && (
            <p className="text-[10px] text-amber-600/70 dark:text-amber-500/60 mt-2 flex items-center gap-1">
              <LockOpen className="w-3 h-3" />
              Klik tombol kuning untuk melepas kunci
            </p>
          )}
        </motion.div>
      )}

      {/* ── PROMPT TERKAIT dari Bank Prompt ────────────────────────────────── */}
      {relatedPrompts.length > 0 && (
        <div className="border border-border/50 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowRelated(!showRelated)}
            className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-muted/30 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-primary shrink-0" />
            <span className="text-sm font-semibold text-foreground flex-1 text-left">
              Prompt Terkait dari Bank Prompt
            </span>
            <span className="text-[10px] text-muted-foreground mr-1">{relatedPrompts.length} prompt</span>
            <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", showRelated && "rotate-180")} />
          </button>

          <AnimatePresence initial={false}>
            {showRelated && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-border/50"
              >
                <div className="p-3 space-y-2">
                  {relatedPrompts.map((rp, i) => {
                    const colors = COLOR_MAP[rp.color] || COLOR_MAP['violet'];
                    const isCopied = copiedRelated === rp.text;
                    return (
                      <div key={i} className={cn("group relative flex gap-2 p-3 rounded-xl border", colors.bg, colors.border)}>
                        <div className="flex-1 min-w-0">
                          <p className={cn("text-[11.5px] leading-relaxed line-clamp-2", colors.text)}>{rp.text}</p>
                          <p className="text-[10px] text-muted-foreground/60 mt-1">{rp.catTitle}</p>
                        </div>
                        <button
                          onClick={() => handleCopyRelated(rp.text)}
                          className={cn(
                            "shrink-0 self-start mt-0.5 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100",
                            isCopied ? "bg-emerald-500 text-white opacity-100" : cn(colors.badge)
                          )}
                        >
                          {isCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                    );
                  })}
                  <div className="flex justify-end pt-1">
                    <Link href="/prompt-bank">
                      <span className="flex items-center gap-1 text-[11px] text-primary font-semibold hover:underline cursor-pointer">
                        Lihat semua di Bank Prompt <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Next step banner — tampil setelah prompt ada */}
      {nextStep && prompt && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-between bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl px-4 py-3.5 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
              <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide">Langkah Selanjutnya</p>
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-200">{nextStep.title}</p>
            </div>
          </div>
          <a href={nextStep.href}>
            <Button size="sm" className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 shadow-sm">
              Lanjut <ArrowRight className="w-3 h-3" />
            </Button>
          </a>
        </motion.div>
      )}

      {/* Saved history */}
      {toolId && history.length > 0 && (
        <div className="border border-border/50 rounded-xl overflow-hidden">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full flex items-center justify-between px-4 py-3 text-sm hover:bg-muted/30 transition-colors"
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span className="font-medium">Riwayat Tersimpan</span>
              <span className="text-xs bg-muted text-muted-foreground px-1.5 py-0.5 rounded-full font-semibold">{history.length}</span>
            </div>
            <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", showHistory && "rotate-180")} />
          </button>

          <AnimatePresence initial={false}>
            {showHistory && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: "auto" }}
                exit={{ height: 0 }}
                className="overflow-hidden border-t border-border/50"
              >
                <div className="divide-y divide-border/40">
                  {history.map((item, i) => (
                    <div key={i} className="px-4 py-3 group">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">{formatTime(item.timestamp)}</span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost" size="sm"
                            className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                            onClick={() => handleCopy(item.prompt)}
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-xs text-foreground/60 line-clamp-2 font-mono leading-relaxed">
                        {item.prompt.slice(0, 200)}...
                      </p>
                    </div>
                  ))}
                  <div className="px-4 py-2 flex justify-end">
                    <Button
                      variant="ghost" size="sm"
                      className="h-6 text-xs text-muted-foreground hover:text-destructive gap-1"
                      onClick={() => { if (toolId) clearSavedOutputs(toolId); setShowHistory(false); }}
                    >
                      <Trash2 className="w-3 h-3" /> Hapus Riwayat
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
