import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Lock, LockOpen, ChevronRight, Zap, CheckCircle2,
  Target, FlaskConical, LayoutList, PenTool, Brain, X
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

// ── Decision definitions ────────────────────────────────────────────────────

interface DecisionDef {
  key: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bg: string;
  border: string;
  emptyHint: string;
  toolId: string;
  toolTitle: string;
  toolPath: (preset: string) => string;
}

const AKADEMIK_DECISIONS: DecisionDef[] = [
  {
    key: 'topik', label: 'Topik', icon: Target,
    color: 'text-blue-700 dark:text-blue-300',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-800/40',
    emptyHint: 'Belum ada topik dikunci',
    toolId: 'wizard-ide', toolTitle: 'Wizard Ide',
    toolPath: (preset) => `/studio/akademik/${preset}/wizard-ide`,
  },
  {
    key: 'gap', label: 'Gap & Masalah', icon: Brain,
    color: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    border: 'border-violet-200 dark:border-violet-800/40',
    emptyHint: 'Belum ada gap dikunci',
    toolId: 'gap-analysis', toolTitle: 'Gap Analysis',
    toolPath: (preset) => `/studio/akademik/${preset}/gap-analysis`,
  },
  {
    key: 'rq', label: 'Research Question', icon: Brain,
    color: 'text-emerald-700 dark:text-emerald-300',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-800/40',
    emptyHint: 'RQ & tujuan belum dikunci',
    toolId: 'rq-builder', toolTitle: 'RQ Builder',
    toolPath: (preset) => `/studio/akademik/${preset}/rq-builder`,
  },
  {
    key: 'metode', label: 'Metodologi', icon: FlaskConical,
    color: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800/40',
    emptyHint: 'Metodologi belum dikunci',
    toolId: 'rancang-metode', toolTitle: 'Rancang Metode',
    toolPath: (preset) => `/studio/akademik/${preset}/rancang-metode`,
  },
  {
    key: 'outline', label: 'Outline', icon: LayoutList,
    color: 'text-rose-700 dark:text-rose-300',
    bg: 'bg-rose-50 dark:bg-rose-950/30',
    border: 'border-rose-200 dark:border-rose-800/40',
    emptyHint: 'Outline skripsi belum dikunci',
    toolId: 'outline-bab1-5', toolTitle: 'Outline Bab 1–5',
    toolPath: (preset) => `/studio/akademik/${preset}/outline-bab1-5`,
  },
];

const FIKSI_DECISIONS: DecisionDef[] = [
  {
    key: 'premis', label: 'Premis & Logline', icon: Target,
    color: 'text-violet-700 dark:text-violet-300',
    bg: 'bg-violet-50 dark:bg-violet-950/30',
    border: 'border-violet-200 dark:border-violet-800/40',
    emptyHint: 'Premis cerita belum dikunci',
    toolId: 'generator-premis', toolTitle: 'Generator Premis',
    toolPath: () => `/studio/fiksi/fiksi/generator-premis`,
  },
  {
    key: 'karakter', label: 'Profil Tokoh', icon: Brain,
    color: 'text-pink-700 dark:text-pink-300',
    bg: 'bg-pink-50 dark:bg-pink-950/30',
    border: 'border-pink-200 dark:border-pink-800/40',
    emptyHint: 'Profil tokoh utama belum dikunci',
    toolId: 'profil-tokoh', toolTitle: 'Profil Tokoh',
    toolPath: () => `/studio/fiksi/fiksi/profil-tokoh`,
  },
  {
    key: 'outline', label: 'Struktur Cerita', icon: LayoutList,
    color: 'text-amber-700 dark:text-amber-300',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800/40',
    emptyHint: 'Struktur 3 babak belum dikunci',
    toolId: 'struktur-3babak', toolTitle: 'Struktur 3 Babak',
    toolPath: () => `/studio/fiksi/fiksi/struktur-3babak`,
  },
];

// ── State machine recommender ────────────────────────────────────────────────

interface Recommendation {
  icon: string;
  title: string;
  subtitle: string;
  href: string;
  priority: 'high' | 'medium' | 'low';
}

function getRecommendations(
  locked: Record<string, any>,
  completedTools: Record<string, boolean>,
  preset: string,
  track: string
): Recommendation[] {
  const recs: Recommendation[] = [];
  const base = track === 'fiksi' ? '/studio/fiksi/fiksi' : `/studio/akademik/${preset}`;

  if (track === 'fiksi') {
    if (!locked['premis']) {
      recs.push({ icon: '💡', title: 'Temukan premis cerita', subtitle: 'Generator Premis', href: `${base}/generator-premis`, priority: 'high' });
    }
    if (locked['premis'] && !locked['karakter']) {
      recs.push({ icon: '👤', title: 'Bangun profil tokoh utama', subtitle: 'Profil Tokoh', href: `${base}/profil-tokoh`, priority: 'high' });
    }
    if (locked['premis'] && locked['karakter'] && !locked['outline']) {
      recs.push({ icon: '📋', title: 'Susun struktur 3 babak', subtitle: 'Struktur 3 Babak', href: `${base}/struktur-3babak`, priority: 'high' });
    }
    if (locked['outline']) {
      recs.push({ icon: '✍️', title: 'Tulis opening scene', subtitle: 'Opening Scene', href: `${base}/opening-scene`, priority: 'high' });
      recs.push({ icon: '💬', title: 'Workshop dialog', subtitle: 'Dialogue Workshop', href: `${base}/dialogue-workshop`, priority: 'medium' });
    }
    return recs.slice(0, 3);
  }

  // Akademik state machine
  if (!locked['topik']) {
    recs.push({ icon: '💡', title: 'Mulai dari Wizard Ide', subtitle: 'Temukan topik & latar belakang', href: `${base}/wizard-ide`, priority: 'high' });
  }
  if (!locked['gap']) {
    recs.push({ icon: '🔍', title: 'Analisis problem & gap', subtitle: 'Rancang rumusan masalah', href: `${base}/gap-analysis`, priority: locked['topik'] ? 'high' : 'medium' });
  }
  if (!locked['rq'] && (locked['topik'] || locked['gap'])) {
    recs.push({ icon: '❓', title: 'Susun Research Question', subtitle: 'RQ + tujuan penelitian', href: `${base}/rq-builder`, priority: 'high' });
  }
  if (!locked['metode'] && locked['rq']) {
    recs.push({ icon: '⚗️', title: 'Rancang metodologi', subtitle: 'Kualitatif / Kuantitatif / Mixed', href: `${base}/rancang-metode`, priority: 'high' });
  }
  if (!locked['outline'] && locked['metode']) {
    recs.push({ icon: '📋', title: 'Buat outline skripsi', subtitle: 'Kerangka Bab 1–5', href: `${base}/outline-bab1-5`, priority: 'high' });
  }
  if (locked['outline'] && !completedTools['draft-bab1']) {
    recs.push({ icon: '✍️', title: 'Draft Bab 1 — Pendahuluan', subtitle: 'Mulai menulis dengan konteks terkunci', href: `${base}/draft-bab1`, priority: 'high' });
  }
  if (locked['outline'] && completedTools['draft-bab1'] && !completedTools['draft-bab3']) {
    recs.push({ icon: '⚗️', title: 'Draft Bab 3 — Metodologi', subtitle: 'Berdasarkan metode yang dikunci', href: `${base}/draft-bab3`, priority: 'high' });
  }
  if (completedTools['draft-bab1'] && completedTools['draft-bab3']) {
    recs.push({ icon: '🎓', title: 'Audit Naskah Akademik', subtitle: 'Review 10 dimensi + skor', href: `${base}/audit-naskah-akademik`, priority: 'high' });
  }

  return recs.slice(0, 3);
}

// ── Manual Lock Modal ────────────────────────────────────────────────────────

function ManualLockInput({
  decisionDef,
  onClose,
}: {
  decisionDef: DecisionDef;
  onClose: () => void;
}) {
  const [text, setText] = useState('');
  const { lockDecision } = useStudioStore();
  const { toast } = useToast();

  const handle = () => {
    if (!text.trim()) return;
    lockDecision(decisionDef.key, decisionDef.label, text.trim(), 'manual');
    toast({ title: `🔒 ${decisionDef.label} Dikunci!`, description: 'Akan digunakan di semua prompt berikutnya.' });
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="mt-2 p-3 bg-background border border-border rounded-xl space-y-2">
        <p className="text-[11px] text-muted-foreground font-medium">Paste output AI untuk "{decisionDef.label}":</p>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={`Paste hasil AI untuk ${decisionDef.label}...`}
          className="w-full h-24 text-xs bg-muted/30 border border-border rounded-lg px-3 py-2 resize-none focus:outline-none focus:border-primary transition-all"
        />
        <div className="flex gap-2 justify-end">
          <button onClick={onClose} className="text-xs text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg hover:bg-muted/40 transition-all">Batal</button>
          <button
            onClick={handle}
            disabled={!text.trim()}
            className="text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg disabled:opacity-40 transition-all flex items-center gap-1.5"
          >
            <Lock className="w-3 h-3" /> Kunci
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Main OrchestratorPanel ───────────────────────────────────────────────────

export function OrchestratorPanel() {
  const { studioTrack, presetAkademik, lockedDecisions, unlockDecision, completedTools } = useStudioStore();
  const [manualLockFor, setManualLockFor] = useState<string | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const isProfesional = studioTrack === 'profesional';
  if (isProfesional) return null;

  const decisions = studioTrack === 'fiksi' ? FIKSI_DECISIONS : AKADEMIK_DECISIONS;
  const lockedCount = decisions.filter(d => lockedDecisions[d.key]).length;
  const recommendations = getRecommendations(lockedDecisions, completedTools, presetAkademik, studioTrack);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="w-full flex items-center justify-between p-4 sm:px-5 hover:bg-muted/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Brain className="w-4 h-4 text-primary" />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-foreground">Komandan Proyek</p>
            <p className="text-[11px] text-muted-foreground">
              {lockedCount}/{decisions.length} keputusan dikunci · {recommendations.length} rekomendasi aktif
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {lockedCount > 0 && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 flex items-center gap-1">
              <Lock className="w-2.5 h-2.5" /> {lockedCount} Dikunci
            </span>
          )}
          <ChevronRight className={cn("w-4 h-4 text-muted-foreground/50 transition-transform duration-200", !collapsed && "rotate-90")} />
        </div>
      </button>

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5 space-y-5 border-t border-border/50">

              {/* ── Decision Cards ───────────────────────────────────────── */}
              <div className="pt-4">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 mb-3">
                  Keputusan Inti Proyek
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {decisions.map(def => {
                    const DIcon = def.icon;
                    const locked = lockedDecisions[def.key];
                    const isManualOpen = manualLockFor === def.key;

                    return (
                      <div key={def.key}>
                        <div className={cn(
                          "rounded-xl border p-3 transition-all duration-200",
                          locked ? `${def.bg} ${def.border}` : "bg-muted/20 border-border/50"
                        )}>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 flex-1 min-w-0">
                              <div className={cn(
                                "w-6 h-6 rounded-lg flex items-center justify-center shrink-0",
                                locked ? def.bg : "bg-muted/50"
                              )}>
                                {locked
                                  ? <Lock className={cn("w-3 h-3", def.color)} />
                                  : <LockOpen className="w-3 h-3 text-muted-foreground/40" />
                                }
                              </div>
                              <div className="min-w-0">
                                <p className={cn(
                                  "text-xs font-bold leading-tight",
                                  locked ? def.color : "text-muted-foreground"
                                )}>
                                  {def.label}
                                </p>
                                {locked ? (
                                  <p className="text-[10px] text-muted-foreground mt-0.5 line-clamp-2 leading-relaxed">
                                    {locked.content.slice(0, 120)}…
                                  </p>
                                ) : (
                                  <p className="text-[10px] text-muted-foreground/50 mt-0.5">{def.emptyHint}</p>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-1 shrink-0">
                              {locked ? (
                                <button
                                  onClick={() => unlockDecision(def.key)}
                                  title="Lepas kunci"
                                  className="w-6 h-6 rounded-lg flex items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              ) : (
                                <>
                                  <Link href={def.toolPath(presetAkademik)}>
                                    <button
                                      title={`Buka ${def.toolTitle}`}
                                      className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-muted/50 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-all"
                                    >
                                      Buka Tool
                                    </button>
                                  </Link>
                                  <button
                                    onClick={() => setManualLockFor(isManualOpen ? null : def.key)}
                                    title="Kunci manual"
                                    className="w-6 h-6 rounded-lg flex items-center justify-center text-muted-foreground hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-950/30 transition-all"
                                  >
                                    <Lock className="w-3 h-3" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Manual lock input */}
                        <AnimatePresence>
                          {isManualOpen && !locked && (
                            <ManualLockInput
                              decisionDef={def}
                              onClose={() => setManualLockFor(null)}
                            />
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── Recommendations ──────────────────────────────────────── */}
              {recommendations.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50 mb-3 flex items-center gap-1.5">
                    <Zap className="w-3 h-3 text-amber-500" />
                    Rekomendasi Sesi Ini
                  </p>
                  <div className="space-y-2">
                    {recommendations.map((rec, i) => (
                      <Link key={i} href={rec.href}>
                        <motion.div
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className={cn(
                            "flex items-center gap-3 p-3 rounded-xl border transition-all duration-150 cursor-pointer group",
                            i === 0
                              ? "bg-primary/5 border-primary/20 hover:bg-primary/10"
                              : "bg-muted/20 border-border/50 hover:bg-muted/40"
                          )}
                        >
                          <span className="text-lg shrink-0">{rec.icon}</span>
                          <div className="flex-1 min-w-0">
                            <p className={cn(
                              "text-xs font-semibold leading-tight",
                              i === 0 ? "text-primary" : "text-foreground"
                            )}>
                              {rec.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{rec.subtitle}</p>
                          </div>
                          {i === 0 && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary text-primary-foreground shrink-0">
                              Selanjutnya
                            </span>
                          )}
                          <ChevronRight className="w-3.5 h-3.5 text-muted-foreground/40 group-hover:text-primary transition-colors shrink-0" />
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* All locked indicator */}
              {lockedCount === decisions.length && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2.5 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-xl"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Semua keputusan inti dikunci!</p>
                    <p className="text-[10px] text-emerald-600/70 dark:text-emerald-500/60">
                      Prompt drafting Anda sekarang sangat terkonteks. Lanjutkan ke tahap penulisan.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Info about locked decisions in prompts */}
              {lockedCount > 0 && (
                <div className="flex items-start gap-2 p-3 bg-muted/30 rounded-xl">
                  <PenTool className="w-3.5 h-3.5 text-muted-foreground/60 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-muted-foreground/70 leading-relaxed">
                    <strong className="text-muted-foreground">{lockedCount} keputusan</strong> di atas otomatis disertakan di setiap prompt yang Anda buat — seperti "memori bersama" antar agent.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
