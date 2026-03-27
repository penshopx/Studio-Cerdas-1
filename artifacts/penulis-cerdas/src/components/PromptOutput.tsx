import { useState } from "react";
import { Copy, Check, ExternalLink, Bookmark, Clock, ChevronDown, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface PromptOutputProps {
  prompt: string;
  onComplete?: () => void;
  toolId?: string;
  toolTitle?: string;
  nextStep?: { title: string; href: string };
}

export function PromptOutput({ prompt, onComplete, toolId, toolTitle, nextStep }: PromptOutputProps) {
  const [copied, setCopied] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [savedJustNow, setSavedJustNow] = useState(false);
  const { toast } = useToast();
  const { savedOutputs, addSavedOutput, clearSavedOutputs } = useStudioStore();

  const history = toolId ? (savedOutputs[toolId] || []) : [];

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

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    return d.toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  if (!prompt) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-foreground">Prompt Siap Pakai</h3>
        <div className="flex gap-2">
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
            className="w-full h-64 bg-transparent resize-none focus:outline-none text-[13px] text-foreground/80 leading-relaxed custom-scrollbar font-mono"
            spellCheck={false}
          />

          {/* Actions */}
          <div className="flex items-center justify-between pt-3 border-t border-border/40 mt-2">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground bg-muted/60 px-2 py-1 rounded-md">
                {prompt.length.toLocaleString()} karakter
              </span>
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
            <Button
              onClick={() => handleCopy()}
              className={cn(
                "gap-2 h-9 font-semibold transition-all duration-300 shadow-md",
                copied
                  ? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20"
                  : "bg-primary hover:bg-primary/90 shadow-primary/20"
              )}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Tersalin!" : "Copy Prompt"}
            </Button>
          </div>
        </div>
      </div>

      {/* Next step banner */}
      {nextStep && copied && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl px-4 py-3"
        >
          <div className="flex items-center gap-2.5">
            <Check className="w-4 h-4 text-emerald-500 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Langkah selanjutnya yang disarankan:</p>
              <p className="text-sm font-bold text-emerald-800 dark:text-emerald-200">{nextStep.title}</p>
            </div>
          </div>
          <a href={nextStep.href}>
            <Button size="sm" variant="outline" className="h-7 text-xs border-emerald-300 text-emerald-700 hover:bg-emerald-100">
              Lanjut →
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
                      onClick={() => { clearSavedOutputs(toolId); setShowHistory(false); }}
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
