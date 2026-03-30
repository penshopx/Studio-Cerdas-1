import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Copy, Check, ExternalLink, ChevronDown, ChevronUp,
  RotateCcw, Lightbulb, ListChecks, BookOpen, Info, Users, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { julyciaPersonas, julyciaIndustries, julyciaPersonaGroups } from "@/lib/julycia-personas";
import { useStudioStore } from "@/lib/store";
import { useAIStream } from "@/hooks/use-ai-stream";
import { AIResultPanel } from "@/components/AIResultPanel";

// ─── Tag colors cycling ───────────────────────────────────────────────────────
const TAG_COLORS = [
  "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
];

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
      <div className="flex items-start gap-2.5 mb-2">
        <span className="text-xl leading-none mt-0.5 shrink-0">{persona.icon}</span>
        <div className="min-w-0 flex-1">
          <p className={cn(
            "font-semibold text-xs leading-snug mb-0.5",
            selected ? "text-violet-700 dark:text-violet-300" : "text-foreground"
          )}>
            {persona.shortName}
          </p>
          <p className="text-[10px] text-muted-foreground leading-tight line-clamp-2">
            {persona.description}
          </p>
        </div>
        {selected && (
          <div className="w-2 h-2 rounded-full bg-violet-500 shrink-0 mt-1" />
        )}
      </div>
      <div className="flex flex-wrap gap-1">
        {persona.tags.map((tag, i) => (
          <span
            key={tag}
            className={cn(
              "text-[9px] font-semibold px-1.5 py-0.5 rounded-full",
              TAG_COLORS[i % TAG_COLORS.length]
            )}
          >
            {tag}
          </span>
        ))}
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

// ─── Persona Profile Bio Panel ────────────────────────────────────────────────
function PersonaProfile({
  persona,
  industry,
}: {
  persona: typeof julyciaPersonas[0];
  industry: typeof julyciaIndustries[0];
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 4 }}
      className="rounded-2xl overflow-hidden border border-violet-200/60 dark:border-violet-800/40"
    >
      {/* Profile header */}
      <div className="bg-gradient-to-r from-violet-600/10 to-indigo-600/10 dark:from-violet-900/30 dark:to-indigo-900/30 px-5 py-4 border-b border-violet-200/40 dark:border-violet-800/30">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/50 dark:to-indigo-900/50 flex items-center justify-center text-3xl shrink-0 border border-violet-200/60 dark:border-violet-700/40 shadow-sm">
            {persona.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="text-base font-bold text-foreground">{persona.name}</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-semibold">
                {industry.icon} {industry.label}
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-2">{persona.description}</p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground/70">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span className="italic">{persona.expertise}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tags + Output Sections */}
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Expertise tags */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Spesialisasi</p>
          <div className="flex flex-wrap gap-1.5">
            {persona.tags.map((tag, i) => (
              <span key={tag} className={cn("text-xs font-semibold px-2.5 py-1 rounded-full", TAG_COLORS[i % TAG_COLORS.length])}>
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Output sections */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <ListChecks className="w-3.5 h-3.5 text-violet-500 shrink-0" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Output yang Akan Dihasilkan</p>
          </div>
          <ol className="space-y-1">
            {persona.outputSections.map((section, i) => (
              <li key={section} className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-600 dark:text-violet-400 text-[9px] font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-xs text-foreground/80 font-medium">{section}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Ideal Untuk section */}
      <div className="mx-5 mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200/60 dark:border-emerald-700/30 px-4 py-3">
        <div className="flex items-center gap-1.5 mb-2">
          <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Ideal Untuk</p>
        </div>
        <ul className="space-y-1.5">
          {persona.idealFor.map((item, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold text-xs mt-0.5 shrink-0">✓</span>
              <span className="text-xs text-emerald-900 dark:text-emerald-100 leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tip callout */}
      <div className="mx-5 mb-5 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/30 px-4 py-3 flex items-start gap-2.5">
        <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-0.5">Tips Penggunaan Optimal</p>
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">{persona.tip}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Parsed Prompt Renderer ───────────────────────────────────────────────────
const SECTION_COLORS = [
  "border-l-violet-400 bg-violet-50/50 dark:bg-violet-950/20",
  "border-l-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20",
  "border-l-blue-400 bg-blue-50/50 dark:bg-blue-950/20",
  "border-l-purple-400 bg-purple-50/50 dark:bg-purple-950/20",
  "border-l-fuchsia-400 bg-fuchsia-50/50 dark:bg-fuchsia-950/20",
  "border-l-cyan-400 bg-cyan-50/50 dark:bg-cyan-950/20",
];

function ParsedPrompt({ text }: { text: string }) {
  const lines = text.split("\n");
  const sections: Array<{ header: string | null; body: string[]; colorIdx: number }> = [];
  let currentSection: { header: string | null; body: string[]; colorIdx: number } = {
    header: null, body: [], colorIdx: 0,
  };
  let colorIdx = 0;

  for (const line of lines) {
    const boldHeaderMatch = line.match(/^\*\*(.+?)\*\*/);
    if (boldHeaderMatch && line.trim().startsWith("**")) {
      if (currentSection.body.length > 0 || currentSection.header) {
        sections.push(currentSection);
        colorIdx = (colorIdx + 1) % SECTION_COLORS.length;
      }
      currentSection = { header: boldHeaderMatch[1], body: [], colorIdx };
    } else {
      currentSection.body.push(line);
    }
  }
  if (currentSection.body.length > 0 || currentSection.header) {
    sections.push(currentSection);
  }

  if (sections.length <= 1) {
    return (
      <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5">
        {text}
      </pre>
    );
  }

  return (
    <div className="p-4 space-y-3 max-h-[520px] overflow-y-auto">
      {sections.map((sec, i) => (
        <div
          key={i}
          className={cn(
            "rounded-xl border-l-4 px-4 py-3",
            SECTION_COLORS[sec.colorIdx]
          )}
        >
          {sec.header && (
            <p className="text-xs font-bold text-foreground/90 mb-1.5 uppercase tracking-wide">
              {sec.header}
            </p>
          )}
          <pre className="text-xs text-foreground/75 whitespace-pre-wrap font-sans leading-relaxed">
            {sec.body.join("\n").trim()}
          </pre>
        </div>
      ))}
    </div>
  );
}

// ─── Progress Stepper ─────────────────────────────────────────────────────────
function StepIndicator({
  step,
  currentStep,
  label,
}: {
  step: number;
  currentStep: number;
  label: string;
}) {
  const done = currentStep > step;
  const active = currentStep === step;
  return (
    <div className="flex items-center gap-2">
      <div className={cn(
        "w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-all",
        done ? "bg-violet-600 text-white" :
        active ? "bg-white text-violet-700 ring-2 ring-violet-400" :
        "bg-white/20 text-white/50"
      )}>
        {done ? "✓" : step}
      </div>
      <span className={cn(
        "text-xs font-medium hidden sm:block",
        done ? "text-white/90" : active ? "text-white font-bold" : "text-white/40"
      )}>
        {label}
      </span>
    </div>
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
  const [industryOpen, setIndustryOpen] = useState(false);
  const [showRaw, setShowRaw] = useState(false);
  const { result: aiResult, phase: aiPhase, error: aiError, agentLabel, run: runAI, reset: resetAI } = useAIStream();

  const setSavedOutputs = useStudioStore(s => s.setSavedOutputs);
  const savedOutputs = useStudioStore(s => s.savedOutputs);
  const markComplete = useStudioStore(s => s.markToolComplete);

  const persona = julyciaPersonas.find(p => p.id === selectedPersonaId);
  const industry = julyciaIndustries.find(i => i.id === selectedIndustryId)!;

  const currentStep = !persona ? 1 : !prompt ? (industryOpen ? 2 : 3) : 4;

  const handleSelectPersona = (id: string) => {
    if (selectedPersonaId !== id) {
      setSelectedPersonaId(id);
      setFields({});
      setPrompt(null);
      setPersonaOpen(false);
      setIndustryOpen(true);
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
      setSavedOutputs("julycia-orkestrasi", [{ text: p, timestamp: Date.now() }, ...prev].slice(0, 3));
      markComplete("julycia-orkestrasi");
    }, 180);
  };

  const handleCopy = async () => {
    if (!prompt) return;
    await navigator.clipboard.writeText(prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setPrompt(null);
    setPersonaOpen(true);
    setIndustryOpen(false);
  };

  return (
    <div className="space-y-5">
      {/* ── Header ── */}
      <div className="rounded-2xl overflow-hidden border border-violet-200/60 dark:border-violet-800/40">
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-0.5">
                  Sistem Orkestrasi Akademik
                </p>
                <h2 className="text-xl font-bold text-white">Julycia AI</h2>
              </div>
            </div>
            {/* Progress stepper */}
            <div className="flex items-center gap-3 shrink-0">
              <StepIndicator step={1} currentStep={currentStep} label="Persona" />
              <div className="w-4 h-px bg-white/30" />
              <StepIndicator step={2} currentStep={currentStep} label="Industri" />
              <div className="w-4 h-px bg-white/30" />
              <StepIndicator step={3} currentStep={currentStep} label="Konfigurasi" />
              <div className="w-4 h-px bg-white/30" />
              <StepIndicator step={4} currentStep={currentStep} label="Hasil" />
            </div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            20 persona akademik spesialis × 11 industri. Pilih persona → pilih industri → isi parameter unik → generate prompt berkualitas reviewer nyata.
          </p>
        </div>

        {/* Status bar */}
        <div className="bg-white/5 dark:bg-black/10 border-t border-violet-200/30 dark:border-violet-800/30 px-6 py-3 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-medium text-muted-foreground">
            {persona
              ? <>
                  Julycia AI ·{" "}
                  <span className="text-violet-600 dark:text-violet-400 font-semibold">{persona.name}</span>
                  {" · "}
                  <span className="text-indigo-600 dark:text-indigo-400">{industry.icon} {industry.label}</span>
                  {prompt && <span className="text-emerald-600 dark:text-emerald-400"> · Prompt Siap ✓</span>}
                </>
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
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Langkah 1</p>
              <p className="text-sm font-semibold text-foreground">
                {persona
                  ? <span className="flex items-center gap-2">{persona.icon} {persona.name}<span className="text-xs font-normal text-muted-foreground">— {persona.tags[0]}</span></span>
                  : "Pilih Persona Spesialis"}
              </p>
            </div>
          </div>
          {personaOpen
            ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
            : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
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
              <div className="p-4 space-y-5">
                {julyciaPersonaGroups.map(group => {
                  const groupPersonas = group.ids.map(id => julyciaPersonas.find(p => p.id === id)).filter(Boolean) as typeof julyciaPersonas;
                  return (
                    <div key={group.id}>
                      <div className="flex items-center gap-2 mb-2 px-1">
                        <span className="text-sm">{group.icon}</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{group.label}</span>
                        <div className="flex-1 h-px bg-border/60" />
                        <span className="text-[9px] text-muted-foreground/60 font-medium">{groupPersonas.length} persona</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
                        {groupPersonas.map(p => (
                          <PersonaCard
                            key={p.id}
                            persona={p}
                            selected={selectedPersonaId === p.id}
                            onSelect={() => handleSelectPersona(p.id)}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Persona Profile Panel (shown when a persona is selected) ── */}
      <AnimatePresence mode="wait">
        {persona && !personaOpen && (
          <PersonaProfile key={persona.id} persona={persona} industry={industry} />
        )}
      </AnimatePresence>

      {/* ── Step 2: Industry ── */}
      <div className="rounded-2xl border border-border/60 overflow-hidden">
        <button
          onClick={() => setIndustryOpen(v => !v)}
          className="w-full flex items-center justify-between px-5 py-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <span className={cn(
              "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
              "bg-indigo-600 text-white"
            )}>
              {currentStep > 2 ? "✓" : "2"}
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Langkah 2</p>
              <p className="text-sm font-semibold text-foreground">
                Terapkan pada Industri:{" "}
                <span className="text-indigo-600 dark:text-indigo-400">{industry.icon} {industry.label}</span>
              </p>
            </div>
          </div>
          {industryOpen
            ? <ChevronUp className="w-4 h-4 text-muted-foreground" />
            : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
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
              <div className="px-4 pb-4 pt-1 flex flex-wrap gap-2">
                {julyciaIndustries.map(ind => (
                  <IndustryPill
                    key={ind.id}
                    industry={ind}
                    selected={selectedIndustryId === ind.id}
                    onSelect={() => {
                      setSelectedIndustryId(ind.id);
                      setIndustryOpen(false);
                      setPrompt(null);
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Step 3: Unique Config ── */}
      <AnimatePresence mode="wait">
        {persona && (
          <motion.div
            key={persona.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="rounded-2xl border border-border/60 overflow-hidden"
          >
            {/* Section header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-muted/30 border-b border-border/60">
              <span className="w-7 h-7 rounded-full bg-muted text-muted-foreground flex items-center justify-center text-xs font-bold shrink-0">
                {prompt ? "✓" : "3"}
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Langkah 3 — Konfigurasi Unik
                </p>
                <p className="text-sm font-semibold text-foreground">
                  Parameter Spesialis: {persona.icon} {persona.name}
                </p>
              </div>
              <div className="ml-auto flex items-center gap-2 shrink-0">
                <button
                  onClick={() => {
                    setFields(persona.exampleFields);
                    setPrompt(null);
                  }}
                  className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 hover:bg-violet-200 dark:hover:bg-violet-900/60 font-bold transition-colors border border-violet-200/60 dark:border-violet-700/40"
                  title="Isi otomatis dengan skenario contoh"
                >
                  <Zap className="w-3 h-3" />
                  Coba Contoh
                </button>
                <div className="flex flex-wrap justify-end gap-1 max-w-[200px] hidden lg:flex">
                  {persona.tags.map((tag, i) => (
                    <span key={tag} className={cn("text-[9px] font-semibold px-1.5 py-0.5 rounded-full", TAG_COLORS[i % TAG_COLORS.length])}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Inline tip */}
            <div className="mx-5 mt-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200/60 dark:border-amber-700/30 px-4 py-2.5 flex items-start gap-2">
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">{persona.tip}</p>
            </div>

            {/* Fields */}
            <div className="p-5 space-y-5">
              {persona.fields.map((field) => (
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

            {/* Output preview section list */}
            <div className="mx-5 mb-5 rounded-xl border border-border/50 bg-muted/20 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Info className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Prompt akan menghasilkan {persona.outputSections.length} seksi
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {persona.outputSections.map((section, i) => (
                  <span
                    key={section}
                    className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-lg bg-background border border-border/50 text-foreground/70 font-medium"
                  >
                    <span className="text-violet-500 font-bold">{i + 1}.</span>
                    {section}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Generate Button ── */}
      {persona && !prompt && (
        <button
          onClick={handleGenerate}
          disabled={generating}
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-4 rounded-2xl",
            "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700",
            "text-white font-bold text-base shadow-xl shadow-violet-500/20",
            "transition-all duration-200",
            generating && "opacity-70 cursor-wait"
          )}
        >
          <Sparkles className="w-5 h-5" />
          {generating
            ? "Mengorkestrasikan Julycia..."
            : `Mulai Orkestrasi — ${persona.icon} ${persona.shortName}`}
        </button>
      )}

      {/* ── Output ── */}
      <AnimatePresence>
        {prompt && persona && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-violet-200/60 dark:border-violet-800/40 overflow-hidden"
          >
            {/* Output header */}
            <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-2xl shrink-0">{persona.icon}</span>
                <div className="min-w-0">
                  <p className="text-[10px] text-white/60 font-semibold uppercase tracking-wider">Prompt Julycia AI — Siap Digunakan</p>
                  <p className="text-sm font-bold text-white truncate">{persona.name} · {industry.icon} {industry.label}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setShowRaw(v => !v)}
                  className="text-[10px] px-2 py-1 rounded-lg bg-white/10 text-white/70 hover:bg-white/20 transition-colors font-medium"
                >
                  {showRaw ? "Terformat" : "Raw Text"}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg bg-white/10 text-white/80 hover:bg-white/20 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" /> Ubah
                </button>
                <button
                  onClick={handleCopy}
                  className={cn(
                    "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg font-bold transition-all",
                    copied ? "bg-emerald-500 text-white" : "bg-white text-violet-700 hover:bg-white/90"
                  )}
                >
                  {copied
                    ? <><Check className="w-3.5 h-3.5" />Tersalin!</>
                    : <><Copy className="w-3.5 h-3.5" />Salin Prompt</>}
                </button>
              </div>
            </div>

            {/* Rendered / raw prompt */}
            <div className="bg-slate-950">
              {showRaw
                ? <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono leading-relaxed p-5 max-h-[520px] overflow-y-auto">{prompt}</pre>
                : <ParsedPrompt text={prompt} />
              }
            </div>

            {/* Section summary strip */}
            <div className="px-5 py-3 bg-slate-900/80 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
              {persona.outputSections.map((sec, i) => (
                <span key={sec} className="flex items-center gap-1 text-[10px] whitespace-nowrap text-slate-400 font-medium">
                  <span className="text-violet-400 font-bold">{i + 1}.</span>
                  {sec}
                  {i < persona.outputSections.length - 1 && <span className="ml-1 text-slate-600">·</span>}
                </span>
              ))}
            </div>

            {/* AI links + Run button */}
            <div className="px-5 py-3 bg-muted/30 border-t border-border/60 flex items-center gap-2 flex-wrap">
              <button
                onClick={() => prompt && runAI(prompt)}
                disabled={aiPhase === 'creating' || aiPhase === 'streaming'}
                className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
              >
                <Zap className="w-3 h-3" />
                {aiPhase === 'creating' || aiPhase === 'streaming' ? 'Berjalan…' : 'Jalankan dengan AI'}
              </button>
              <span className="text-xs text-muted-foreground">atau tempel di:</span>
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

      {/* AI Result Panel */}
      {aiPhase !== 'idle' && (
        <AIResultPanel
          result={aiResult}
          phase={aiPhase}
          error={aiError}
          agentLabel={agentLabel}
          onReset={resetAI}
          toolTitle="Julycia Orkestrasi"
        />
      )}

      {/* ── Empty state ── */}
      {!persona && (
        <div className="rounded-2xl border border-dashed border-violet-300/40 dark:border-violet-700/30 py-10 text-center">
          <p className="text-4xl mb-3">🎓</p>
          <p className="text-sm font-semibold text-muted-foreground">Pilih salah satu dari 20 persona spesialis di atas</p>
          <p className="text-xs text-muted-foreground/70 mt-1">Setiap persona menghasilkan prompt berbeda yang disesuaikan dengan industri Anda</p>
        </div>
      )}
    </div>
  );
}
