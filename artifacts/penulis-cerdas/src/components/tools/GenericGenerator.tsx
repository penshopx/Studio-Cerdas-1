import { useState } from "react";
import { Wand2, Info, ChevronDown, ChevronUp, UserCircle2, Sliders, X, Clock, HelpCircle, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PromptOutput } from "../PromptOutput";
import { PromptBankWidget } from "../PromptBankWidget";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  PERSONA_GROUPS, DEPTH_LABELS, DEPTH_PRESETS,
  PERSONA_TAGLINE_MAP, COMPLEXITY_DESCS, PRAGMATISM_DESCS, INTUITION_DESCS,
} from "@/lib/personas";
import { lookupFieldGuide, type FieldGuide } from "@/lib/field-guides";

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

const DEPTH_DOT_COLORS = ['bg-blue-500', 'bg-indigo-500', 'bg-violet-500', 'bg-purple-500', 'bg-fuchsia-500'];

function FieldGuidePanel({ guide }: { guide: FieldGuide }) {
  return (
    <div className="mt-2 mb-3 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/30 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-amber-200 dark:border-amber-800/40">
        <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
        <span className="text-xs font-semibold text-amber-800 dark:text-amber-300">{guide.title}</span>
      </div>
      <div className="px-3 py-2.5 space-y-2.5">
        <p className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">{guide.content}</p>
        {guide.tips.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">Tips:</p>
            <ul className="space-y-0.5">
              {guide.tips.map((tip, i) => (
                <li key={i} className="text-xs text-amber-800 dark:text-amber-200 flex gap-1.5">
                  <span className="text-amber-500 shrink-0 mt-0.5">→</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {guide.examples.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300">Contoh:</p>
            {guide.examples.map((ex, i) => (
              <div key={i} className="text-xs text-amber-700 dark:text-amber-300 bg-amber-100/60 dark:bg-amber-900/30 rounded-lg px-2.5 py-2 leading-relaxed whitespace-pre-line border border-amber-200/60 dark:border-amber-800/40">
                {ex}
              </div>
            ))}
          </div>
        )}
        {guide.warning && (
          <p className="text-xs text-red-600 dark:text-red-400 font-medium">⚠️ {guide.warning}</p>
        )}
      </div>
    </div>
  );
}

const GROUP_COLORS: Record<string, string> = {
  akademik:   'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/40 border-blue-200 dark:border-blue-800/60',
  dosen:      'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60',
  fiksi:      'text-violet-700 dark:text-violet-300 bg-violet-50 dark:bg-violet-950/40 border-violet-200 dark:border-violet-800/60',
  profesional:'text-orange-700 dark:text-orange-300 bg-orange-50 dark:bg-orange-950/40 border-orange-200 dark:border-orange-800/60',
  institusi:  'text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800/60',
};

function DepthSlider({
  label, sublabel, value, onChange, leftLabel, rightLabel, descMap,
}: {
  label: string; sublabel: string; value: number; onChange: (v: number) => void;
  leftLabel: string; rightLabel: string; descMap: Record<number, string>;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">{sublabel}</span>
        </div>
        <span className={cn(
          "text-xs font-bold px-2 py-0.5 rounded-full text-white",
          DEPTH_DOT_COLORS[value - 1]
        )}>Level {value}</span>
      </div>

      {/* Pip buttons */}
      <div className="flex gap-2">
        {[1,2,3,4,5].map(v => (
          <button key={v} type="button" onClick={() => onChange(v)}
            className={cn(
              "flex-1 h-8 rounded-lg text-xs font-bold border transition-all",
              value === v
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50 hover:bg-primary/5"
            )}>{v}</button>
        ))}
      </div>

      {/* Axis labels */}
      <div className="flex justify-between">
        <span className="text-xs text-muted-foreground">{leftLabel}</span>
        <span className="text-xs text-muted-foreground">{rightLabel}</span>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground bg-muted/30 rounded-lg px-3 py-2 leading-relaxed">
        {descMap[value]}
      </p>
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
  const [openGuides, setOpenGuides] = useState<Record<string, boolean>>({});

  const toggleGuide = (id: string) => setOpenGuides(prev => ({ ...prev, [id]: !prev[id] }));

  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);
  const activePersona    = useStudioStore(s => s.activePersona);
  const setActivePersona = useStudioStore(s => s.setActivePersona);
  const recentPersonas   = useStudioStore(s => s.recentPersonas);
  const personaDepth     = useStudioStore(s => s.personaDepth);
  const setPersonaDepth  = useStudioStore(s => s.setPersonaDepth);
  const studioTrack      = useStudioStore(s => s.studioTrack);

  const setField = (id: string, val: string) => setInputs(prev => ({ ...prev, [id]: val }));

  const handleGenerate = () => {
    const prompt = buildPrompt({ role, taskDescription: taskTemplate(inputs), outputFormat });
    setGeneratedPrompt(prompt);
  };

  const hasNonDefaultDepth = personaDepth.complexity !== 3 || personaDepth.pragmatism !== 3 || personaDepth.intuition !== 3;

  const activePreset = DEPTH_PRESETS.find(p =>
    p.depth.complexity === personaDepth.complexity &&
    p.depth.pragmatism === personaDepth.pragmatism &&
    p.depth.intuition  === personaDepth.intuition
  );

  const pickPersona = (name: string) => {
    setActivePersona(name);
    setPersonaOpen(false);
    setPersonaSearch('');
    setExpandedGroup(null);
  };

  const searchTrimmed = personaSearch.trim().toLowerCase();

  const filteredGroups = PERSONA_GROUPS.map(group => ({
    ...group,
    filteredPersonas: searchTrimmed
      ? group.personas.filter(p => p.name.toLowerCase().includes(searchTrimmed))
      : group.personas,
  })).filter(g => !searchTrimmed || g.filteredPersonas.length > 0);

  const sortedGroups = filteredGroups.slice().sort((a, b) => {
    const trackMap: Record<string, string> = { akademik: 'akademik', dosen: 'akademik', fiksi: 'fiksi', profesional: 'profesional' };
    const aMatch = a.track && trackMap[a.id] === studioTrack;
    const bMatch = b.track && trackMap[b.id] === studioTrack;
    return (bMatch ? 1 : 0) - (aMatch ? 1 : 0);
  });

  // Depth combo preview
  const cLabel = personaDepth.complexity <= 2 ? 'Sederhana' : personaDepth.complexity >= 4 ? 'Kompleks' : 'Seimbang';
  const pLabel = personaDepth.pragmatism <= 2 ? 'Intelektual' : personaDepth.pragmatism >= 4 ? 'Pragmatis' : 'Seimbang';
  const iLabel = personaDepth.intuition  <= 2 ? 'Metodologis' : personaDepth.intuition  >= 4 ? 'Berbasis intuisi' : 'Seimbang';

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
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <UserCircle2 className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm font-semibold text-foreground shrink-0">Spesialis AI</span>
              {activePersona ? (
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium truncate max-w-[160px]">
                    {activePersona}
                  </span>
                  {PERSONA_TAGLINE_MAP[activePersona] && (
                    <span className="text-xs text-muted-foreground truncate hidden sm:block">
                      — {PERSONA_TAGLINE_MAP[activePersona]}
                    </span>
                  )}
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">Mode Generik (default)</span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {activePersona && (
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); setActivePersona(''); }}
                  className="p-1 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                  title="Reset ke Mode Generik"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              {personaOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </div>
          </button>

          {personaOpen && (
            <div className="p-4 space-y-3 bg-muted/10 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Pilih spesialis untuk membentuk sudut pandang, nalar, dan diksi AI. Pilihan tersimpan otomatis antar tool.
              </p>

              {/* Recent personas */}
              {recentPersonas.length > 0 && !searchTrimmed && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>Terakhir digunakan</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentPersonas.map(name => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => pickPersona(name)}
                        title={PERSONA_TAGLINE_MAP[name]}
                        className={cn(
                          "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                          activePersona === name
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "bg-background/80 text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                        )}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                  <div className="border-t border-border pt-1" />
                </div>
              )}

              {/* Search */}
              <input
                type="text"
                placeholder="Cari dari 100 spesialis…"
                value={personaSearch}
                onChange={e => setPersonaSearch(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-muted/40 border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />

              {/* Groups */}
              <div className="space-y-2 max-h-80 overflow-y-auto pr-0.5">
                {sortedGroups.map(group => {
                  const isExpanded = expandedGroup === group.id || !!searchTrimmed;
                  return (
                    <div key={group.id} className={cn("rounded-xl border overflow-hidden", GROUP_COLORS[group.id])}>
                      {!searchTrimmed && (
                        <button
                          type="button"
                          onClick={() => setExpandedGroup(isExpanded && expandedGroup === group.id ? null : group.id)}
                          className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold"
                        >
                          <span>{group.label}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs opacity-70 font-normal">{group.personas.length} spesialis</span>
                            {isExpanded ? <ChevronUp className="w-3.5 h-3.5 opacity-70" /> : <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                          </div>
                        </button>
                      )}
                      {isExpanded && (
                        <div className={cn("px-3 pb-3 bg-background/40", !searchTrimmed && "pt-1")}>
                          {searchTrimmed && (
                            <p className="text-xs font-semibold py-2 opacity-70">{group.label}</p>
                          )}
                          <div className="flex flex-wrap gap-1.5">
                            {group.filteredPersonas.map(persona => (
                              <button
                                key={persona.name}
                                type="button"
                                onClick={() => pickPersona(persona.name)}
                                title={persona.tagline}
                                className={cn(
                                  "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all text-left",
                                  activePersona === persona.name
                                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                    : "bg-background/80 text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                                )}
                              >
                                {persona.name}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                {sortedGroups.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-4">
                    Tidak ada spesialis yang cocok dengan pencarian ini.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Fields */}
        <div className="space-y-5">
          {fields.map(field => {
            const guide = lookupFieldGuide(field.label);
            const guideOpen = !!openGuides[field.id];
            return (
            <div key={field.id} className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Label className="text-sm font-semibold text-foreground">{field.label}</Label>
                {guide && (
                  <button
                    type="button"
                    onClick={() => toggleGuide(field.id)}
                    title="Lihat panduan pengisian"
                    className={cn(
                      "flex items-center gap-1 px-1.5 py-0.5 rounded-md text-xs font-medium border transition-all",
                      guideOpen
                        ? "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-700"
                        : "bg-muted/40 text-muted-foreground border-border hover:border-amber-300 hover:text-amber-700 dark:hover:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30"
                    )}
                  >
                    <HelpCircle className="w-3 h-3" />
                    <span>{guideOpen ? 'Tutup' : 'Panduan'}</span>
                  </button>
                )}
              </div>
              {field.hint && <p className="text-xs text-muted-foreground">{field.hint}</p>}
              {guide && guideOpen && <FieldGuidePanel guide={guide} />}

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
            );
          })}
        </div>

        {/* ── Depth Sliders ─────────────────────────────────────────────────── */}
        <div className="mt-6 rounded-xl border border-border overflow-hidden">
          <button
            type="button"
            onClick={() => setDepthOpen(o => !o)}
            className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
          >
            <div className="flex items-center gap-2 min-w-0">
              <Sliders className="w-4 h-4 text-primary shrink-0" />
              <span className="text-sm font-semibold text-foreground shrink-0">Kedalaman Penulisan</span>
              {activePreset ? (
                <span className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border font-medium">
                  {activePreset.icon} {activePreset.label}
                </span>
              ) : (
                <span className="text-xs px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-700/50 font-medium">
                  Kustom {personaDepth.complexity}/{personaDepth.pragmatism}/{personaDepth.intuition}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {hasNonDefaultDepth && (
                <button
                  type="button"
                  onClick={e => { e.stopPropagation(); setPersonaDepth({ complexity: 3, pragmatism: 3, intuition: 3 }); }}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors px-1"
                >
                  Reset
                </button>
              )}
              {depthOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </div>
          </button>

          {depthOpen && (
            <div className="p-5 space-y-5 bg-muted/10 border-t border-border">
              <p className="text-xs text-muted-foreground -mt-1">
                Instruksi kedalaman ini disuntikkan ke setiap prompt. Pilih preset atau atur manual.
              </p>

              {/* Preset quick-pick */}
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-foreground">Preset Cepat</p>
                <div className="flex flex-wrap gap-2">
                  {DEPTH_PRESETS.map(preset => {
                    const isActive = activePreset?.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        title={preset.desc}
                        onClick={() => setPersonaDepth(preset.depth)}
                        className={cn(
                          "px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5",
                          isActive
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "bg-muted/40 text-foreground border-border hover:border-primary/50 hover:bg-primary/5"
                        )}
                      >
                        <span>{preset.icon}</span>
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-border" />

              {/* Sliders */}
              <DepthSlider
                label="Lapisan Makna" sublabel="Complexity"
                value={personaDepth.complexity}
                onChange={v => setPersonaDepth({ complexity: v })}
                leftLabel={DEPTH_LABELS.complexity.left}
                rightLabel={DEPTH_LABELS.complexity.right}
                descMap={COMPLEXITY_DESCS}
              />
              <div className="border-t border-border" />
              <DepthSlider
                label="Bobot Nalar" sublabel="Pragmatism"
                value={personaDepth.pragmatism}
                onChange={v => setPersonaDepth({ pragmatism: v })}
                leftLabel={DEPTH_LABELS.pragmatism.left}
                rightLabel={DEPTH_LABELS.pragmatism.right}
                descMap={PRAGMATISM_DESCS}
              />
              <div className="border-t border-border" />
              <DepthSlider
                label="Alur Argumen" sublabel="Intuition"
                value={personaDepth.intuition}
                onChange={v => setPersonaDepth({ intuition: v })}
                leftLabel={DEPTH_LABELS.intuition.left}
                rightLabel={DEPTH_LABELS.intuition.right}
                descMap={INTUITION_DESCS}
              />

              {/* Combo preview */}
              <div className="mt-1 p-3 bg-muted/30 rounded-xl border border-border/50">
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-foreground">Kombinasi aktif: </span>
                  Teks akan ditulis dengan gaya <span className="text-primary font-medium">{cLabel}</span>,{' '}
                  bernalar <span className="text-primary font-medium">{pLabel}</span>,{' '}
                  dengan alur <span className="text-primary font-medium">{iLabel}</span>.
                </p>
              </div>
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
