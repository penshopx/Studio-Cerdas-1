import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Copy, Check, ExternalLink, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { julyciaPersonas, julyciaIndustries } from "@/lib/julycia-personas";
import { useStudioStore } from "@/lib/store";

// ─── Colors ──────────────────────────────────────────────────────────────────
const ACCENT = "from-violet-600 to-indigo-600";
const ACCENT_HOVER = "hover:from-violet-700 hover:to-indigo-700";
const JULYCIA_DOT = "bg-emerald-400";

// ─── Persona Card ─────────────────────────────────────────────────────────────
function PersonaCard({
  persona,
  selected,
  onSelect,
}: {
  persona: typeof julyciaPersonas[0];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "text-left rounded-2xl border-2 p-3.5 transition-all duration-150 w-full group",
        selected
          ? "border-violet-400 bg-violet-50 dark:bg-violet-950/40 shadow-lg ring-2 ring-violet-300/50 ring-offset-1"
          : "border-border/50 bg-card hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-950/20"
      )}
    >
      <div className="flex items-start gap-2.5">
        <span className="text-xl leading-none mt-0.5 shrink-0">{persona.icon}</span>
        <div className="min-w-0">
          <p className={cn(
            "font-semibold text-xs leading-snug mb-0.5 truncate",
            selected ? "text-violet-700 dark:text-violet-300" : "text-foreground"
          )}>
            {persona.shortName}
          </p>
          <p className="text-[10px] text-muted-foreground leading-tight line-clamp-2">
            {persona.description.split(":")[0]}
          </p>
        </div>
        {selected && (
          <div className="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-1" />
        )}
      </div>
    </button>
  );
}

// ─── Industry Pill ────────────────────────────────────────────────────────────
function IndustryPill({
  industry,
  selected,
  onSelect,
}: {
  industry: typeof julyciaIndustries[0];
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all",
        selected
          ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-200 dark:shadow-indigo-900/40"
          : "bg-background border-border/60 text-muted-foreground hover:border-indigo-300 hover:text-indigo-700"
      )}
    >
      <span>{industry.icon}</span>
      <span>{industry.label}</span>
    </button>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export function JulyciaOrkestrasi({ nextStep }: { nextStep?: { title: string; href: string } }) {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null);
  const [selectedIndustryId, setSelectedIndustryId] = useState("umum");
  const [fields, setFields] = useState<Record<string, string>>({});
  const [prompt, setPrompt] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [personaOpen, setPersonaOpen] = useState(true);
  const [industryOpen, setIndustryOpen] = useState(true);

  const savedOutputs = useStudioStore(s => s.savedOutputs);
  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const markComplete = useStudioStore(s => s.markToolComplete);

  const persona = julyciaPersonas.find(p => p.id === selectedPersonaId);
  const industry = julyciaIndustries.find(i => i.id === selectedIndustryId);

  const handleSelectPersona = (id: string) => {
    if (selectedPersonaId !== id) {
      setSelectedPersonaId(id);
      setFields({});
      setPrompt(null);
    }
  };

  const handleFieldChange = (fieldId: string, value: string) => {
    setFields(prev => ({ ...prev, [fieldId]: value }));
    setPrompt(null);
  };

  const handleGenerate = () => {
    if (!persona) return;
    setGenerating(true);
    setTimeout(() => {
      const p = persona.systemPrompt(selectedIndustryId, fields);
      setPrompt(p);
      setGenerating(false);
      const prev = savedOutputs["julycia-orkestrasi"] || [];
      const entry = { text: p, timestamp: Date.now() };
      setSavedOutputs("julycia-orkestrasi", [entry, ...prev].slice(0, 3));
      markComplete("julycia-orkestrasi");
    }, 120);
  };

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPrompt(null);
    setFields({});
  };

  const canGenerate = !!selectedPersonaId;

  return (
    <div className="space-y-6">
      {/* ── Header / Julycia Branding ── */}
      <div className="rounded-2xl overflow-hidden border border-violet-200/60 dark:border-violet-800/40">
        <div className={cn("bg-gradient-to-r", ACCENT, "px-6 py-5")}>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <span className="text-2xl">🎓</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-0.5">
                Sistem Orkestrasi Akademik
              </p>
              <h2 className="text-xl font-bold text-white">Julycia AI</h2>
            </div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            20 persona akademik spesialis × 11 industri. Pilih persona + industri → isi parameter unik → generate prompt berkualitas reviewer nyata.
          </p>
        </div>

        {/* Status bar */}
        <div className="bg-white/5 dark:bg-black/10 border-t border-violet-200/30 dark:border-violet-800/30 px-6 py-3 flex items-center gap-3">
          <div className={cn("w-2 h-2 rounded-full", JULYCIA_DOT, "animate-pulse")} />
          <span className="text-xs font-medium text-muted-foreground">
            {persona
              ? <>Julycia AI · <span className="text-violet-600 dark:text-violet-400 font-semibold">{persona.name}</span> · <span className="text-indigo-600 dark:text-indigo-400">{industry?.label}</span></>
              : "Logic Engine Siap Berkolaborasi — Pilih persona di bawah"}
          </span>
        </div>
      </div>

      {/* ── Step 1: Persona Selection ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button
          onClick={() => setPersonaOpen(v => !v)}
          className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
              persona ? "bg-violet-600 text-white" : "bg-muted text-muted-foreground"
            )}>
              {persona ? "✓" : "1"}
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Langkah 1</p>
              <p className="text-sm font-semibold text-foreground">
                {persona ? `Persona: ${persona.name}` : "Pilih Persona Spesialis"}
              </p>
            </div>
          </div>
          {personaOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        <AnimatePresence initial={false}>
          {personaOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="p-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
                {julyciaPersonas.map(p => (
                  <PersonaCard
                    key={p.id}
                    persona={p}
                    selected={selectedPersonaId === p.id}
                    onSelect={() => {
                      handleSelectPersona(p.id);
                      setPersonaOpen(false);
                      setIndustryOpen(true);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Step 2: Industry ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button
          onClick={() => setIndustryOpen(v => !v)}
          className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
              selectedIndustryId !== "umum" ? "bg-indigo-600 text-white" : "bg-muted text-muted-foreground"
            )}>
              2
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Langkah 2</p>
              <p className="text-sm font-semibold text-foreground">
                Terapkan pada Industri: <span className="text-indigo-600 dark:text-indigo-400">{industry?.icon} {industry?.label}</span>
              </p>
            </div>
          </div>
          {industryOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </button>

        <AnimatePresence initial={false}>
          {industryOpen && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="p-5 flex flex-wrap gap-2">
                {julyciaIndustries.map(ind => (
                  <IndustryPill
                    key={ind.id}
                    industry={ind}
                    selected={selectedIndustryId === ind.id}
                    onSelect={() => { setSelectedIndustryId(ind.id); setIndustryOpen(false); setPrompt(null); }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Step 3: Unique Config (persona-specific fields) ── */}
      <AnimatePresence mode="wait">
        {persona && (
          <motion.div
            key={persona.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="rounded-2xl border border-border/60 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 bg-muted/30 border-b border-border/60">
              <span className="w-7 h-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-bold shrink-0">
                3
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Langkah 3 — Konfigurasi Unik</p>
                <p className="text-sm font-semibold text-foreground">Parameter Spesialis: {persona.name}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-xl">{persona.icon}</span>
                <span className="text-xs text-muted-foreground hidden sm:block">{persona.expertise}</span>
              </div>
            </div>

            <div className="p-5 space-y-5">
              {persona.fields.map(field => (
                <div key={field.id}>
                  <label className="text-xs font-semibold text-foreground/80 block mb-1.5 uppercase tracking-wider">
                    {field.label}
                  </label>
                  {field.isTextarea ? (
                    <textarea
                      rows={3}
                      value={fields[field.id] || ""}
                      onChange={e => handleFieldChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-violet-400/30 placeholder:text-muted-foreground/50"
                    />
                  ) : (
                    <input
                      type="text"
                      value={fields[field.id] || ""}
                      onChange={e => handleFieldChange(field.id, e.target.value)}
                      placeholder={field.placeholder}
                      className="w-full rounded-xl border border-border/60 bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400/30 placeholder:text-muted-foreground/50"
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Generate Button ── */}
      {canGenerate && !prompt && (
        <button
          onClick={handleGenerate}
          disabled={generating}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl",
            "bg-gradient-to-r text-white font-bold text-base shadow-xl shadow-violet-500/20",
            ACCENT, ACCENT_HOVER,
            "transition-all duration-200",
            generating && "opacity-70 cursor-wait"
          )}
        >
          <Sparkles className="w-5 h-5" />
          {generating ? "Mengorkestrasikan Julycia..." : `Mulai Orkestrasi Julycia — ${persona?.shortName}`}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-violet-200/60 dark:border-violet-800/40 overflow-hidden"
          >
            {/* Output header */}
            <div className={cn("bg-gradient-to-r", ACCENT, "px-5 py-3 flex items-center justify-between")}>
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{persona?.icon}</span>
                <div>
                  <p className="text-xs text-white/60 font-medium">Prompt Julycia AI</p>
                  <p className="text-sm font-bold text-white">{persona?.name} · {industry?.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> Ubah
                </button>
                <button
                  onClick={handleCopy}
                  className={cn(
                    "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all",
                    copied ? "bg-emerald-500 text-white" : "bg-white text-violet-700 hover:bg-white/90"
                  )}
                >
                  {copied ? <><Check className="w-3.5 h-3.5" />Tersalin!</> : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>

            {/* Prompt text */}
            <div className="bg-slate-950 p-5 max-h-80 overflow-y-auto">
              <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">
                {prompt}
              </pre>
            </div>

            {/* AI links */}
            <div className="px-5 py-3 bg-muted/30 border-t border-border/60 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-muted-foreground font-medium">Buka di:</span>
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
                  <ExternalLink className="w-3 h-3" /> {ai.label}
                </a>
              ))}
              {nextStep && (
                <a
                  href={nextStep.href}
                  className="ml-auto text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
                >
                  Lanjut: {nextStep.title} →
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Empty state ── */}
      {!canGenerate && (
        <div className="rounded-2xl border border-dashed border-violet-300/40 dark:border-violet-700/30 py-10 text-center">
          <p className="text-4xl mb-3">🎓</p>
          <p className="text-sm font-semibold text-muted-foreground">Pilih persona spesialis di atas untuk memulai</p>
          <p className="text-xs text-muted-foreground/70 mt-1">20 persona × 11 industri tersedia</p>
        </div>
      )}
    </div>
  );
}
