import { useState, useMemo } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { PROMPT_BANK_DATA, COLOR_MAP, type PromptItem, type PromptCategory } from "@/lib/prompt-bank-data";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Copy, Check, BookOpen, GraduationCap, Sparkles, ChevronDown, ChevronUp, X } from "lucide-react";
import { cn } from "@/lib/utils";

type TrackFilter = 'all' | 'fiksi' | 'akademik';

function PromptCard({ item, color }: { item: PromptItem; color: string }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { toast } = useToast();
  const colors = COLOR_MAP[color] || COLOR_MAP['violet'];
  const isLong = item.text.length > 140;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopied(true);
      toast({ title: "Prompt Disalin! ✅", description: "Silakan paste di ChatGPT, Gemini, atau Claude." });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast({ title: "Gagal menyalin", variant: "destructive" });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "group relative border rounded-xl p-4 transition-all duration-200 hover:shadow-md",
        colors.bg, colors.border
      )}
    >
      <p className={cn("text-[13px] leading-relaxed", colors.text, !expanded && isLong && "line-clamp-3")}>
        {item.text}
      </p>
      <div className="flex items-center justify-between mt-3 pt-2 border-t border-current/10">
        {isLong ? (
          <button
            onClick={() => setExpanded(!expanded)}
            className={cn("text-[10px] font-semibold flex items-center gap-0.5 opacity-60 hover:opacity-100 transition-opacity", colors.text)}
          >
            {expanded ? <><ChevronUp className="w-3 h-3" /> Ringkas</> : <><ChevronDown className="w-3 h-3" /> Selengkapnya</>}
          </button>
        ) : <span />}
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all duration-200",
            copied
              ? "bg-emerald-500 text-white"
              : cn("opacity-0 group-hover:opacity-100", colors.badge)
          )}
        >
          {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          {copied ? "Tersalin!" : "Copy"}
        </button>
      </div>
    </motion.div>
  );
}

function CategorySection({ category, defaultOpen }: { category: PromptCategory; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const colors = COLOR_MAP[category.color] || COLOR_MAP['violet'];

  return (
    <div className="border border-border/60 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-3 p-4 sm:p-5 hover:bg-muted/20 transition-colors text-left"
      >
        <span className="text-2xl shrink-0">{category.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-sm text-foreground">{category.title}</h3>
            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", colors.badge)}>
              {category.prompts.length} prompt
            </span>
            <span className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full border",
              category.track === 'fiksi'
                ? "bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:border-violet-800/40"
                : "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/40"
            )}>
              {category.track === 'fiksi' ? '✍️ Fiksi' : '🎓 Akademik'}
            </span>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">{category.description}</p>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground/50 shrink-0 transition-transform duration-200", open && "rotate-180")} />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border/50"
          >
            <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
              {category.prompts.map((item, i) => (
                <PromptCard key={item.id} item={item} color={category.color} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function PromptBankPage() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>('all');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = useMemo(() => {
    let cats = PROMPT_BANK_DATA;
    if (trackFilter !== 'all') {
      cats = cats.filter(c => c.track === trackFilter);
    }
    if (selectedCategory) {
      cats = cats.filter(c => c.id === selectedCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      cats = cats
        .map(cat => ({
          ...cat,
          prompts: cat.prompts.filter(p => p.text.toLowerCase().includes(q)),
        }))
        .filter(cat => cat.prompts.length > 0);
    }
    return cats;
  }, [trackFilter, search, selectedCategory]);

  const totalPrompts = filteredCategories.reduce((sum, c) => sum + c.prompts.length, 0);

  return (
    <AppLayout>
      <div className="space-y-6 pb-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-violet-500/10 via-primary/5 to-blue-500/5 p-6 sm:p-8"
        >
          <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/8 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Studio Penulis Cerdas</p>
                <h1 className="text-xl sm:text-2xl font-black text-foreground">Bank Prompt Penulisan</h1>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-xl">
              Koleksi {PROMPT_BANK_DATA.reduce((s, c) => s + c.prompts.length, 0)}+ prompt terkurasi untuk Studio Fiksi dan Akademik.
              Klik prompt mana pun untuk menyalinnya, lalu paste langsung ke ChatGPT, Gemini, atau Claude.
            </p>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Cari prompt..."
              className="w-full h-10 pl-9 pr-8 text-sm bg-muted/30 border border-border rounded-xl focus:outline-none focus:border-primary focus:bg-background transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Track Filter */}
          <div className="flex gap-1.5 p-1 bg-muted/40 rounded-xl border border-border/50">
            {([
              { id: 'all', label: 'Semua', icon: '📚' },
              { id: 'fiksi', label: 'Fiksi', icon: '✍️' },
              { id: 'akademik', label: 'Akademik', icon: '🎓' },
            ] as const).map(t => (
              <button
                key={t.id}
                onClick={() => { setTrackFilter(t.id); setSelectedCategory(null); }}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                  trackFilter === t.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <span>{t.icon}</span> {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category chips */}
        <div className="flex flex-wrap gap-2">
          {PROMPT_BANK_DATA
            .filter(c => trackFilter === 'all' || c.track === trackFilter)
            .map(cat => {
              const colors = COLOR_MAP[cat.color] || COLOR_MAP['violet'];
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(isSelected ? null : cat.id)}
                  className={cn(
                    "flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-150",
                    isSelected
                      ? cn(colors.bg, colors.border, colors.text, "ring-1 ring-offset-1 ring-current/30")
                      : "bg-muted/30 border-border/50 text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  <span>{cat.icon}</span> {cat.title}
                </button>
              );
            })}
          {selectedCategory && (
            <button
              onClick={() => setSelectedCategory(null)}
              className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-full border border-destructive/30 text-destructive/70 hover:text-destructive bg-destructive/5 transition-all"
            >
              <X className="w-3 h-3" /> Reset
            </button>
          )}
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Menampilkan <span className="font-bold text-foreground">{totalPrompts}</span> prompt
            dalam <span className="font-bold text-foreground">{filteredCategories.length}</span> kategori
          </p>
          {(search || selectedCategory) && (
            <button
              onClick={() => { setSearch(''); setSelectedCategory(null); }}
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Hapus semua filter
            </button>
          )}
        </div>

        {/* Content */}
        {filteredCategories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🔍</p>
            <p className="font-semibold text-foreground">Tidak ada prompt yang ditemukan</p>
            <p className="text-sm text-muted-foreground mt-1">Coba kata kunci yang berbeda</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredCategories.map((cat, i) => (
              <CategorySection
                key={cat.id}
                category={cat}
                defaultOpen={i === 0 || !!search || !!selectedCategory}
              />
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
