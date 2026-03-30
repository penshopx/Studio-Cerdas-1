import { useState } from "react";
import { Wand2, Info, ChevronDown, ChevronUp, UserCircle2, Sliders, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PromptOutput } from "../PromptOutput";
import { PromptBankWidget } from "../PromptBankWidget";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { PERSONA_GROUPS, DEPTH_LABELS } from "@/lib/personas";

interface FieldDef {
  id: string;
  label: string;
  placeholder: string;
  isTextarea?: boolean;
  type?: 'text' | 'textarea' | 'select' | 'radio';
  options?: { value: string; label: string }[];
  hint?: string;
  required?: boolean;
}

interface GenericGeneratorProps {
  toolId: string;
  title: string;
  description: string;
  fields: FieldDef[];
  taskTemplate: (inputs: Record<string, string>) => string;
  outputFormat?: string;
  role?: string;
  tips?: string[];
  badge?: string;
  nextStep?: { title: string; href: string };
}

const DEPTH_COLORS = ['bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500'];

function DepthSlider({
  label, sublabel, value, onChange, leftLabel, rightLabel
}: {
  label: string; sublabel: string; value: number; onChange: (v: number) => void;
  leftLabel: string; rightLabel: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-semibold text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground ml-2">{sublabel}</span>
        </div>
        <span className={cn(
          "text-xs font-bold px-2 py-0.5 rounded-full text-white",
          DEPTH_COLORS[value - 1]
        )}>{value}/5</span>
      </div>
      <div className="flex gap-1.5 items-center">
        <span className="text-xs text-muted-foreground w-28 text-right shrink-0">{leftLabel}</span>
        <input
          type="range" min={1} max={5} step={1} value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="flex-1 accent-primary h-2 cursor-pointer"
        />
        <span className="text-xs text-muted-foreground w-28 shrink-0">{rightLabel}</span>
      </div>
      <div className="flex justify-between px-[7.5rem]">
        {[1,2,3,4,5].map(v => (
          <button key={v} type="button" onClick={() => onChange(v)}
            className={cn(
              "w-6 h-6 rounded-full text-xs font-bold border transition-all",
              value === v
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50"
            )}>{v}</button>
        ))}
      </div>
    </div>
  );
}

export function GenericGenerator({
  toolId, title, description, fields, taskTemplate,
  outputFormat, role, tips, badge, nextStep
}: GenericGeneratorProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [personaOpen, setPersonaOpen] = useState(false);
  const [depthOpen, setDepthOpen] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null);
  const [personaSearch, setPersonaSearch] = useState('');

  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);
  const activePersona = useStudioStore(s => s.activePersona);
  const setActivePersona = useStudioStore(s => s.setActivePersona);
  const personaDepth = useStudioStore(s => s.personaDepth);
  const setPersonaDepth = useStudioStore(s => s.setPersonaDepth);
  const studioTrack = useStudioStore(s => s.studioTrack);

  const setField = (id: string, val: string) => setInputs(prev => ({ ...prev, [id]: val }));

  const handleGenerate = () => {
    const prompt = buildPrompt({ role, taskDescription: taskTemplate(inputs), outputFormat });
    setGeneratedPrompt(prompt);
  };

  const hasNonDefaultDepth = personaDepth.complexity !== 3 || personaDepth.pragmatism !== 3 || personaDepth.intuition !== 3;

  const filteredGroups = PERSONA_GROUPS.map(group => ({
    ...group,
    filteredPersonas: personaSearch.trim()
      ? group.personas.filter(p => p.toLowerCase().includes(personaSearch.toLowerCase()))
      : group.personas,
  })).filter(g => !personaSearch.trim() || g.filteredPersonas.length > 0);

  const sortedGroups = filteredGroups.slice().sort((a, b) => {
    const aMatch = a.track === studioTrack || (studioTrack === 'akademik' && a.id === 'dosen');
    const bMatch = b.track === studioTrack || (studioTrack === 'akademik' && b.id === 'dosen');
    return (bMatch ? 1 : 0) - (aMatch ? 1 : 0);
  });

  const GROUP_COLORS: Record<string, string> = {
    akademik: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/50',
    dosen: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-800/50',
    fiksi: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/40 border-violet-200 dark:border-violet-800/50',
    profesional: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800/50',
    institusi: 'text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/50',
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            <p className="text-muted-foreground mt-1 text-sm">{description}</p>
          </div>
          {badge && (
            <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {badge}
            </span>
          )}
        </div>

        {/* Tips */}
        {tips && tips.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800/50">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                {tips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Bank Prompt Widget */}
        <PromptBankWidget toolId={toolId} defaultCollapsed={true} />

        {/* ── Persona Selector ─────────────────────────────────────────────── */}
        <div className="mb-5 rounded-xl border border-border overflow-hidden">
          <button
            type="button"
            onClick={() => setPersonaOpen(o => !o)}
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <UserCircle2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Spesialis AI</span>
              {activePersona ? (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
                  {activePersona}
                </span>
              ) : (
                <span className="text-xs text-muted-foreground">Mode Generik (default)</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {activePersona && (
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); setActivePersona(''); }}
                  className="p-0.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {personaOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </div>
          </button>

          {personaOpen && (
            <div className="p-4 space-y-3 bg-muted/10">
              <p className="text-xs text-muted-foreground">
                Pilih spesialis untuk membentuk sudut pandang, nalar, dan diksi AI dalam prompt yang dihasilkan.
              </p>
              {/* Search */}
              <input
                type="text"
                placeholder="Cari spesialis…"
                value={personaSearch}
                onChange={e => setPersonaSearch(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted/40 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
              {/* Groups */}
              <div className="space-y-2">
                {sortedGroups.map(group => {
                  const isExpanded = expandedGroup === group.id || !!personaSearch.trim();
                  return (
                    <div key={group.id} className={cn("rounded-xl border overflow-hidden", GROUP_COLORS[group.id])}>
                      {!personaSearch.trim() && (
                        <button
                          type="button"
                          onClick={() => setExpandedGroup(isExpanded ? null : group.id)}
                          className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold"
                        >
                          <span>{group.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs opacity-70 font-normal">{group.filteredPersonas.length} spesialis</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          </div>
                        </button>
                      )}
                      {(isExpanded) && (
                        <div className="px-3 pb-3 pt-1 bg-background/40 flex flex-wrap gap-1.5">
                          {group.filteredPersonas.map(persona => (
                            <button
                              key={persona}
                              type="button"
                              onClick={() => { setActivePersona(persona); setPersonaOpen(false); setPersonaSearch(''); }}
                              className={cn(
                                "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                                activePersona === persona
                                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                  : "bg-background/80 text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                              )}
                            >
                              {persona}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {fields.map(field => (
            <div key={field.id} className="space-y-2">
              <Label className="text-sm font-semibold text-foreground">{field.label}</Label>
              {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}

              {field.type === 'radio' && field.options && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {field.options.map(opt => (
                    <button key={opt.value} type="button" onClick={() => setField(field.id, opt.value)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-150",
                        inputs[field.id] === opt.value
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-muted/40 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                      )}>{opt.label}</button>
                  ))}
                </div>
              )}

              {field.type === 'select' && field.options && (
                <select value={inputs[field.id] || ''} onChange={e => setField(field.id, e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/30 border border-border text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all">
                  <option value="">— Pilih —</option>
                  {field.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              )}

              {(field.type === 'textarea' || field.isTextarea) && field.type !== 'radio' && field.type !== 'select' && (
                <Textarea placeholder={field.placeholder} value={inputs[field.id] || ''}
                  onChange={e => setField(field.id, e.target.value)}
                  className="min-h-[110px] bg-muted/30 focus:bg-background resize-y" />
              )}

              {(!field.type || field.type === 'text') && (
                <input type="text" placeholder={field.placeholder} value={inputs[field.id] || ''}
                  onChange={e => setField(field.id, e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all" />
              )}
            </div>
          ))}
        </div>

        {/* ── Depth Sliders ─────────────────────────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-border overflow-hidden">
          <button
            type="button"
            onClick={() => setDepthOpen(o => !o)}
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Konfigurasi Kedalaman</span>
              {hasNonDefaultDepth ? (
                <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-700/50 font-medium">
                  Kustom
                </span>
              ) : (
                <span className="text-xs text-muted-foreground">Seimbang (3/3/3)</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {hasNonDefaultDepth && (
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); setPersonaDepth({ complexity: 3, pragmatism: 3, intuition: 3 }); }}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Reset
                </button>
              )}
              {depthOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </div>
          </button>

          {depthOpen && (
            <div className="p-5 space-y-5 bg-muted/10">
              <p className="text-xs text-muted-foreground -mt-1">
                Sesuaikan dimensi gaya penulisan AI. Perubahan ini akan disuntikkan ke setiap prompt yang dihasilkan.
              </p>
              <DepthSlider
                label="Lapisan Makna"
                sublabel="Complexity"
                value={personaDepth.complexity}
                onChange={v => setPersonaDepth({ complexity: v })}
                leftLabel={DEPTH_LABELS.complexity.left}
                rightLabel={DEPTH_LABELS.complexity.right}
              />
              <div className="border-t border-border" />
              <DepthSlider
                label="Bobot Nalar"
                sublabel="Pragmatism"
                value={personaDepth.pragmatism}
                onChange={v => setPersonaDepth({ pragmatism: v })}
                leftLabel={DEPTH_LABELS.pragmatism.left}
                rightLabel={DEPTH_LABELS.pragmatism.right}
              />
              <div className="border-t border-border" />
              <DepthSlider
                label="Alur Argumen"
                sublabel="Intuition"
                value={personaDepth.intuition}
                onChange={v => setPersonaDepth({ intuition: v })}
                leftLabel={DEPTH_LABELS.intuition.left}
                rightLabel={DEPTH_LABELS.intuition.right}
              />
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-border flex justify-end">
          <Button onClick={handleGenerate} size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all">
            <Wand2 className="w-5 h-5 mr-2" /> Racik Prompt
          </Button>
        </div>
      </div>

      <PromptOutput
        prompt={generatedPrompt}
        toolId={toolId}
        toolTitle={title}
        nextStep={nextStep}
        onComplete={() => toggleToolCompletion(toolId, true)}
      />
    </div>
  );
}
