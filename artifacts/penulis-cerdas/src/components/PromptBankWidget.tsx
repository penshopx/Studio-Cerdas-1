import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Sparkles, Copy, Check, ChevronDown, ExternalLink } from "lucide-react";
import { PROMPT_BANK_DATA, COLOR_MAP } from "@/lib/prompt-bank-data";
import { useStudioStore } from "@/lib/store";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// ── Tool → Bank Prompt category mapping ─────────────────────────────────────
const TOOL_PROMPT_MAP: Record<string, string[]> = {
  // Akademik Skripsi
  'wizard-ide':         ['sm-topik-judul', 'topik-penelitian'],
  'gap-analysis':       ['sm-topik-judul', 'topik-penelitian'],
  'rq-builder':         ['sm-topik-judul', 'riset-metodologi'],
  'rancang-metode':     ['toolkit-riset', 'rl-statistik-lanjut'],
  'operasional-var':    ['toolkit-riset', 'rl-analisis-kuantitatif'],
  'kalkulator-sampel':  ['toolkit-riset', 'rl-analisis-kuantitatif'],
  'outline-bab1-5':     ['struktur-akademik', 'sm-proposal-sumber'],
  'outline-bab1':       ['struktur-akademik'],
  'draft-bab1':         ['sm-proposal-sumber', 'rl-ai-research'],
  'draft-bab2':         ['sm-tinjauan-pustaka', 'rl-ai-research'],
  'draft-bab3':         ['riset-metodologi', 'rl-statistik-lanjut'],
  'draft-bab4':         ['rl-analisis-kuantitatif', 'rl-analisis-kualitatif'],
  'draft-bab5':         ['sm-pembahasan-dosbing', 'rl-analisis-kuantitatif'],
  'revisi-teks':        ['alat-bahasa', 'struktur-akademik'],
  'simulasi-sempro':    ['professor-ai-system', 'rl-statistik-lanjut'],
  'simulasi-sidang':    ['professor-ai-system'],
  'proposal-lengkap':   ['sm-proposal-sumber', 'rl-ai-research'],
  'proposal-latar':     ['sm-proposal-sumber', 'topik-penelitian'],
  'proposal-gap':       ['sm-topik-judul', 'rl-ai-research'],
  // Jurnal
  'jurnal-topik':       ['professor-ai-system', 'rl-ai-research'],
  'jurnal-gap':         ['professor-ai-system', 'sm-tinjauan-pustaka'],
  'imrad-intro':        ['professor-ai-system', 'sm-proposal-sumber'],
  'imrad-methods':      ['riset-metodologi', 'rl-statistik-lanjut'],
  // Fiksi
  'generator-premis':   ['elemen-cerita', 'struktur-plot'],
  'logline-builder':    ['elemen-cerita'],
  'genre-tone':         ['gaya-penulisan'],
  'profil-tokoh':       ['pengembangan-karakter'],
  'antagonis':          ['pengembangan-karakter', 'konflik-ketegangan'],
  'karakter-pendukung': ['pengembangan-karakter'],
  'world-building':     ['membangun-dunia'],
  'setting-detail':     ['setting-latar'],
  'struktur-3babak':    ['struktur-plot', 'konflik-ketegangan'],
  'scene-list':         ['struktur-plot'],
  'opening-scene':      ['elemen-cerita', 'gaya-penulisan'],
  'dialogue-workshop':  ['seni-dialog'],
  'deskripsi-adegan':   ['setting-latar', 'gaya-penulisan'],
  'consistency-check':  ['elemen-cerita'],
  'pacing-check':       ['struktur-plot', 'konflik-ketegangan'],
};

// Map locked decision key → placeholder strings to replace
const LOCK_PLACEHOLDER_MAP: Record<string, string[]> = {
  topik:   ['[TOPIK]', '[BIDANG]', '[SKRIPSI/THESIS/DISERTASI]'],
  gap:     ['[TULIS GAP]', '[GAP]'],
  rq:      ['[COPAS RUMUSAN MASALAH]', '[RUMUSAN MASALAH]'],
  metode:  ['[METODE]'],
  outline: ['[COPAS LATAR BELAKANG]'],
};

function applyLockedDecisions(text: string, lockedDecisions: Record<string, { content: string; label: string }>): string {
  let result = text;
  for (const [key, placeholders] of Object.entries(LOCK_PLACEHOLDER_MAP)) {
    const decision = lockedDecisions[key];
    if (decision?.content) {
      // Use first 100 chars of locked content as the fill value
      const fill = decision.content.slice(0, 100).replace(/\n/g, ' ');
      for (const ph of placeholders) {
        result = result.replace(new RegExp(ph.replace(/[[\]]/g, '\\$&'), 'g'), fill);
      }
    }
  }
  return result;
}

interface MiniPromptCardProps {
  text: string;
  color: string;
}

function MiniPromptCard({ text, color }: MiniPromptCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const colors = COLOR_MAP[color] || COLOR_MAP['violet'];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({ title: "Prompt Disalin! ✅", description: "Paste ke ChatGPT, Gemini, atau Claude." });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: "Gagal menyalin", variant: "destructive" });
    }
  };

  return (
    <div className={cn("group relative flex gap-2 p-3 rounded-xl border transition-all hover:shadow-sm", colors.bg, colors.border)}>
      <p className={cn("text-[11.5px] leading-relaxed flex-1 line-clamp-3", colors.text)}>{text}</p>
      <button
        onClick={handleCopy}
        className={cn(
          "shrink-0 self-start mt-0.5 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100",
          copied ? "bg-emerald-500 text-white" : cn(colors.badge)
        )}
      >
        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      </button>
    </div>
  );
}

interface PromptBankWidgetProps {
  toolId: string;
  /** Max number of prompts to show. Default 4 */
  maxPrompts?: number;
  /** Default collapsed state */
  defaultCollapsed?: boolean;
}

export function PromptBankWidget({ toolId, maxPrompts = 4, defaultCollapsed = true }: PromptBankWidgetProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const { lockedDecisions } = useStudioStore();
  const hasLocks = Object.keys(lockedDecisions).length > 0;

  const categoryIds = TOOL_PROMPT_MAP[toolId] || [];

  const selectedPrompts = useMemo(() => {
    const results: { text: string; color: string; categoryTitle: string }[] = [];
    for (const catId of categoryIds) {
      const cat = PROMPT_BANK_DATA.find(c => c.id === catId);
      if (!cat) continue;
      // Pick prompts evenly from each category
      const perCat = Math.ceil(maxPrompts / categoryIds.length);
      cat.prompts.slice(0, perCat).forEach(p => {
        const text = hasLocks ? applyLockedDecisions(p.text, lockedDecisions) : p.text;
        results.push({ text, color: cat.color, categoryTitle: cat.title });
      });
    }
    return results.slice(0, maxPrompts);
  }, [categoryIds, maxPrompts, lockedDecisions, hasLocks]);

  // Don't render if no prompts mapped for this tool
  if (categoryIds.length === 0 || selectedPrompts.length === 0) return null;

  return (
    <div className="border border-primary/15 rounded-2xl overflow-hidden bg-primary/3">
      {/* Header toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center gap-2.5 px-4 py-3 hover:bg-primary/5 transition-colors"
      >
        <div className="w-6 h-6 rounded-lg bg-primary/15 flex items-center justify-center shrink-0">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
        </div>
        <div className="flex-1 text-left">
          <span className="text-[12.5px] font-bold text-foreground">Inspirasi dari Bank Prompt</span>
          {hasLocks && (
            <span className="ml-2 text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400">
              🔒 Terisi dari keputusan dikunci
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">{selectedPrompts.length} prompt relevan</span>
          <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground/50 transition-transform duration-200", !collapsed && "rotate-180")} />
        </div>
      </button>

      {/* Prompt cards */}
      {!collapsed && (
        <div className="px-4 pb-4 space-y-2 border-t border-primary/10">
          {hasLocks && (
            <p className="text-[10.5px] text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/30 rounded-lg px-2.5 py-1.5 mt-3 border border-amber-200/50 dark:border-amber-800/30">
              ✨ Placeholder seperti [TOPIK] sudah diisi otomatis dari keputusan yang kamu kunci di Orchestrator
            </p>
          )}
          <div className="grid grid-cols-1 gap-2 mt-3">
            {selectedPrompts.map((p, i) => (
              <MiniPromptCard key={i} text={p.text} color={p.color} />
            ))}
          </div>
          <div className="flex justify-end pt-1">
            <Link href="/prompt-bank">
              <span className="flex items-center gap-1 text-[11px] text-primary font-semibold hover:underline cursor-pointer">
                Lihat semua prompt di Bank Prompt <ExternalLink className="w-3 h-3" />
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
