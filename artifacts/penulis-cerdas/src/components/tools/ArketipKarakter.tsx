import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, ChevronUp, Copy, Check, Sparkles, ExternalLink, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { archetypes, archetypeCategories } from "@/lib/archetypes";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import type { Archetype } from "@/lib/archetypes";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "@/components/AIResultPanel";

const colorMap: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  blue:    { bg: "bg-blue-50 dark:bg-blue-950/30",    text: "text-blue-700 dark:text-blue-300",    border: "border-blue-200 dark:border-blue-800",    badge: "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300" },
  red:     { bg: "bg-red-50 dark:bg-red-950/30",      text: "text-red-700 dark:text-red-300",      border: "border-red-200 dark:border-red-800",      badge: "bg-red-100 dark:bg-red-900/50 text-red-700 dark:text-red-300" },
  teal:    { bg: "bg-teal-50 dark:bg-teal-950/30",    text: "text-teal-700 dark:text-teal-300",    border: "border-teal-200 dark:border-teal-800",    badge: "bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300" },
  amber:   { bg: "bg-amber-50 dark:bg-amber-950/30",  text: "text-amber-700 dark:text-amber-300",  border: "border-amber-200 dark:border-amber-800",  badge: "bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300" },
  violet:  { bg: "bg-violet-50 dark:bg-violet-950/30",text: "text-violet-700 dark:text-violet-300",border: "border-violet-200 dark:border-violet-800",badge: "bg-violet-100 dark:bg-violet-900/50 text-violet-700 dark:text-violet-300" },
  orange:  { bg: "bg-orange-50 dark:bg-orange-950/30",text: "text-orange-700 dark:text-orange-300",border: "border-orange-200 dark:border-orange-800",badge: "bg-orange-100 dark:bg-orange-900/50 text-orange-700 dark:text-orange-300" },
  green:   { bg: "bg-green-50 dark:bg-green-950/30",  text: "text-green-700 dark:text-green-300",  border: "border-green-200 dark:border-green-800",  badge: "bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300" },
  rose:    { bg: "bg-rose-50 dark:bg-rose-950/30",    text: "text-rose-700 dark:text-rose-300",    border: "border-rose-200 dark:border-rose-800",    badge: "bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300" },
  stone:   { bg: "bg-stone-50 dark:bg-stone-900/30",  text: "text-stone-700 dark:text-stone-300",  border: "border-stone-200 dark:border-stone-700",  badge: "bg-stone-100 dark:bg-stone-800/50 text-stone-700 dark:text-stone-300" },
  indigo:  { bg: "bg-indigo-50 dark:bg-indigo-950/30",text: "text-indigo-700 dark:text-indigo-300",border: "border-indigo-200 dark:border-indigo-800",badge: "bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300" },
  lime:    { bg: "bg-lime-50 dark:bg-lime-950/30",    text: "text-lime-700 dark:text-lime-300",    border: "border-lime-200 dark:border-lime-800",    badge: "bg-lime-100 dark:bg-lime-900/50 text-lime-700 dark:text-lime-300" },
  yellow:  { bg: "bg-yellow-50 dark:bg-yellow-950/30",text: "text-yellow-700 dark:text-yellow-300",border: "border-yellow-200 dark:border-yellow-800",badge: "bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300" },
  fuchsia: { bg: "bg-fuchsia-50 dark:bg-fuchsia-950/30",text: "text-fuchsia-700 dark:text-fuchsia-300",border: "border-fuchsia-200 dark:border-fuchsia-800",badge: "bg-fuchsia-100 dark:bg-fuchsia-900/50 text-fuchsia-700 dark:text-fuchsia-300" },
};

function generateArchetypePrompt(a: Archetype, context: string): string {
  return buildPrompt({
    taskDescription: `Kembangkan karakter fiksi dengan arketip "${a.name}" untuk cerita saya.

Arketip: ${a.name}
Tagline Arketip: ${a.tagline}
Kategori: ${archetypeCategories.find(c => c.id === a.category)?.label || a.category}
${context ? `Konteks Cerita: ${context}` : ""}

Berdasarkan arketip ini, bangun profil karakter lengkap:

1. IDENTITAS
   - Nama, usia, dan latar belakang yang cocok untuk arketip ini
   - Penampilan fisik dan gesture khas

2. PSIKOLOGI MENDALAM (berdasarkan arketip ${a.name})
   - WANT (tujuan eksternal yang dikejar): pilih yang paling sesuai arketip
   - NEED (kebutuhan internal yang sering berlawanan dengan want)
   - FEAR (ketakutan terdalam): "${a.shadow}"
   - WOUND (luka masa lalu yang membentuk worldview)
   - FLAW (kelemahan khas arketip ini): "${a.traits[a.traits.length - 1]}"

3. SUARA & PERILAKU
   - Cara bicara dan kosakata khas
   - Kebiasaan unik yang tidak ada di karakter lain
   - Bagaimana mereka bereaksi ketika terancam / ketika terluka

4. ARC TRANSFORMASI
   - Status karakter di awal cerita
   - Titik kritis yang memaksa mereka berubah
   - Bagaimana arketip ini berkembang di akhir cerita

5. DIALOG CONTOH (3 kalimat khas yang langsung mencerminkan arketip "${a.name}"):
   - Ketika marah
   - Ketika menjelaskan sesuatu yang penting
   - Ketika menghadapi momen kelemahan

6. BEST USED FOR: ${a.bestFor}
   Saran penggunaan arketip ini dalam genre/konteks cerita yang cocok.`,
  });
}

interface ArchetypeCardProps {
  archetype: Archetype;
  isSelected: boolean;
  onSelect: () => void;
}

function ArchetypeCard({ archetype: a, isSelected, onSelect }: ArchetypeCardProps) {
  const c = colorMap[a.color] || colorMap.blue;
  const cat = archetypeCategories.find(cat => cat.id === a.category);
  return (
    <motion.button
      layout
      onClick={onSelect}
      className={cn(
        "text-left rounded-2xl border-2 p-4 transition-all duration-150 w-full",
        isSelected
          ? `${c.border} ${c.bg} shadow-lg ring-2 ring-offset-1 ring-current`
          : "border-border/50 bg-card hover:border-border hover:shadow-md"
      )}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="text-lg leading-tight">{cat?.emoji}</span>
        {isSelected && (
          <div className={cn("w-2 h-2 rounded-full mt-1 shrink-0", c.text.replace("text-", "bg-").split(" ")[0])} />
        )}
      </div>
      <p className={cn("font-bold text-sm leading-snug mb-1", isSelected ? c.text : "text-foreground")}>
        {a.name}
      </p>
      <p className="text-xs text-muted-foreground leading-relaxed italic">
        "{a.tagline}"
      </p>
    </motion.button>
  );
}

interface ArchetypeDetailProps {
  archetype: Archetype;
  onClose: () => void;
}

function ArchetypeDetail({ archetype: a, onClose }: ArchetypeDetailProps) {
  const [context, setContext] = useState("");
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);
  const c = colorMap[a.color] || colorMap.blue;
  const cat = archetypeCategories.find(cat => cat.id === a.category);
  const savedOutputs = useStudioStore(s => s.savedOutputs);
  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const markComplete = useStudioStore(s => s.markToolComplete);
  const { result: aiResult, phase: aiPhase, error: aiError, agentLabel, run: runAI, reset: resetAI } = useAIStream();

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const p = generateArchetypePrompt(a, context);
      setPrompt(p);
      setGenerating(false);
      // Save to history
      const prev = savedOutputs["arketip-karakter"] || [];
      const entry = { text: p, timestamp: Date.now() };
      setSavedOutputs("arketip-karakter", [entry, ...prev].slice(0, 3));
      markComplete("arketip-karakter");
    }, 100);
  };

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className={cn("rounded-2xl border-2 p-6", c.border, c.bg)}
    >
      {/* Header */}
      <div className="flex items-start gap-4 mb-5">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0", c.badge)}>
          {cat?.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className={cn("text-xl font-bold", c.text)}>{a.name}</h3>
            <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium", c.badge)}>
              {cat?.label}
            </span>
          </div>
          <p className="text-sm text-muted-foreground italic">"{a.tagline}"</p>
        </div>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors shrink-0 text-lg leading-none"
          aria-label="Tutup"
        >×</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        {/* Traits */}
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Karakteristik Kunci</p>
          <ul className="space-y-1.5">
            {a.traits.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className={cn("mt-0.5 shrink-0 font-bold", c.text)}>→</span>
                <span className="text-foreground/80">{t}</span>
              </li>
            ))}
          </ul>
        </div>
        {/* Best for + Shadow */}
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">Cocok untuk</p>
            <p className="text-sm text-foreground/80">{a.bestFor}</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">⚠️ Shadow / Kelemahan Inti</p>
            <p className="text-sm text-foreground/80 italic">{a.shadow}</p>
          </div>
        </div>
      </div>

      {/* Context input */}
      {!prompt && (
        <div className="mb-4">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider block mb-1.5">
            Konteks Ceritamu (opsional)
          </label>
          <textarea
            value={context}
            onChange={e => setContext(e.target.value)}
            rows={2}
            placeholder={`Contoh: Novel thriller Jakarta 2040, ${a.name} sebagai antagonis utama yang...`}
            className="w-full rounded-xl border border-border/60 bg-background px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      )}

      {/* Generate button */}
      {!prompt && (
        <button
          onClick={handleGenerate}
          disabled={generating}
          className={cn(
            "w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all",
            "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20",
            generating && "opacity-70 cursor-wait"
          )}
        >
          <Sparkles className="w-4 h-4" />
          {generating ? "Membuat Prompt..." : `Generate Prompt — Profil ${a.name}`}
        </button>
      )}

      {/* Output */}
      {prompt && (
        <div className="mt-2">
          <div className="flex items-center justify-between mb-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Prompt Siap Pakai</p>
            <div className="flex gap-2">
              <button
                onClick={() => setPrompt(null)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-lg hover:bg-background/50"
              >
                Ubah Konteks
              </button>
              <button
                onClick={handleCopy}
                className={cn(
                  "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-xl font-semibold transition-all",
                  copied
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-primary text-primary-foreground hover:bg-primary/90"
                )}
              >
                {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
              </button>
            </div>
          </div>
          <div className="rounded-xl border border-border/60 bg-background p-3 max-h-52 overflow-y-auto">
            <pre className="text-xs text-foreground/80 whitespace-pre-wrap font-mono leading-relaxed">
              {prompt}
            </pre>
          </div>
          <div className="mt-3 flex gap-2 flex-wrap items-center">
            <button
              onClick={() => prompt && runAI(prompt)}
              disabled={aiPhase === 'creating' || aiPhase === 'streaming'}
              className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
            >
              <Zap className="w-3 h-3" />
              {aiPhase === 'creating' || aiPhase === 'streaming' ? 'Berjalan…' : 'Jalankan dengan AI'}
            </button>
            {[
              { label: "ChatGPT", url: "https://chatgpt.com/" },
              { label: "Gemini", url: "https://gemini.google.com/" },
              { label: "Claude", url: "https://claude.ai/" },
            ].map(ai => (
              <a
                key={ai.label}
                href={ai.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-border/60 bg-background hover:bg-muted transition-colors font-medium text-muted-foreground hover:text-foreground"
              >
                <ExternalLink className="w-3 h-3" /> Buka {ai.label}
              </a>
            ))}
          </div>
          {aiPhase !== 'idle' && (
            <AIResultPanel
              result={aiResult}
              phase={aiPhase}
              error={aiError}
              agentLabel={agentLabel}
              onReset={resetAI}
              toolTitle={`Arketip: ${a.name}`}
            />
          )}
        </div>
      )}
    </motion.div>
  );
}

interface NextStepBannerProps {
  nextStep?: { title: string; href: string };
}

export function ArketipKarakter({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showCount, setShowCount] = useState(20);

  const filtered = archetypes.filter(a => {
    const matchCat = activeCategory === "all" || a.category === activeCategory;
    const matchSearch = search === "" ||
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.tagline.toLowerCase().includes(search.toLowerCase()) ||
      a.traits.some(t => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const selected = selectedId ? archetypes.find(a => a.id === selectedId) : null;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-1">🎭 Perpustakaan Arketip Karakter</h2>
        <p className="text-muted-foreground text-sm">
          {archetypes.length} arketip dalam {archetypeCategories.length} kategori. Pilih arketip → generate prompt profil karakter lengkap.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={search}
          onChange={e => { setSearch(e.target.value); setShowCount(20); setSelectedId(null); }}
          placeholder="Cari nama atau ciri arketip..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border/60 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >×</button>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex gap-1.5 flex-wrap">
        <button
          onClick={() => { setActiveCategory("all"); setSelectedId(null); setShowCount(20); }}
          className={cn(
            "px-3 py-1.5 rounded-full text-xs font-semibold transition-all border",
            activeCategory === "all"
              ? "bg-primary text-primary-foreground border-primary shadow-sm"
              : "bg-background border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
          )}
        >
          Semua ({archetypes.length})
        </button>
        {archetypeCategories.map(cat => {
          const count = archetypes.filter(a => a.category === cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setSelectedId(null); setShowCount(20); }}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-semibold transition-all border",
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "bg-background border-border/60 text-muted-foreground hover:text-foreground hover:border-border"
              )}
            >
              {cat.emoji} {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Selected Detail Panel */}
      <AnimatePresence mode="wait">
        {selected && (
          <ArchetypeDetail
            key={selected.id}
            archetype={selected}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <p className="text-4xl mb-3">🔍</p>
          <p className="font-medium">Tidak ada arketip yang cocok dengan "{search}"</p>
          <p className="text-sm mt-1">Coba kata kunci lain</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered.slice(0, showCount).map(a => (
              <ArchetypeCard
                key={a.id}
                archetype={a}
                isSelected={selectedId === a.id}
                onSelect={() => {
                  setSelectedId(prev => prev === a.id ? null : a.id);
                  // Scroll into view after a tick
                  setTimeout(() => {
                    document.getElementById("archetype-detail-anchor")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                  }, 100);
                }}
              />
            ))}
          </div>
          {filtered.length > showCount && (
            <button
              onClick={() => setShowCount(n => n + 20)}
              className="w-full py-2.5 rounded-xl border border-dashed border-border/60 text-sm text-muted-foreground hover:text-foreground hover:border-border transition-all"
            >
              Tampilkan lebih banyak ({filtered.length - showCount} tersisa)
            </button>
          )}
        </>
      )}
    </div>
  );
}
