import { Link, useLocation } from "wouter";
import { useStudioStore } from "@/lib/store";
import { getModesForTrack } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Feather, CheckCircle2, Circle, Settings, ChevronDown, Home, FileText, Lock, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { SettingsModal } from "../SettingsModal";

export function Sidebar({ isMobileOpen, setMobileOpen }: { isMobileOpen: boolean; setMobileOpen: (v: boolean) => void }) {
  const [location] = useLocation();
  const { studioTrack, presetAkademik, completedTools, setStudioTrack, setPresetAkademik, projectContext, lockedDecisions } = useStudioStore();
  const lockedCount = Object.keys(lockedDecisions).length;
  const modes = getModesForTrack(studioTrack, presetAkademik);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [expandedMode, setExpandedMode] = useState<string | null>(modes[0]?.id || null);

  const getBasePath = (track: string, preset: string) => {
    if (track === 'fiksi') return `/studio/fiksi/fiksi`;
    if (track === 'profesional') return `/studio/profesional/profesional`;
    if (track === 'buku') return `/studio/buku/buku`;
    return `/studio/akademik/${preset}`;
  };

  const calculateProgress = () => {
    let total = 0;
    let done = 0;
    modes.forEach(m => m.tools.forEach(t => {
      total++;
      if (completedTools[t.id]) done++;
    }));
    return total === 0 ? 0 : Math.round((done / total) * 100);
  };

  const progress = calculateProgress();
  const basePath = getBasePath(studioTrack, presetAkademik);
  const isHome = location === '/';

  const handleTrackSwitch = (track: 'akademik' | 'fiksi' | 'profesional' | 'buku') => {
    setStudioTrack(track as any);
    if (track === 'fiksi') {
      const modes = getModesForTrack('fiksi', '');
      const first = modes[0]?.tools[0];
      if (first) window.location.href = `/studio/fiksi/fiksi/${first.id}`;
    } else if (track === 'profesional') {
      const modes = getModesForTrack('profesional', '');
      const first = modes[0]?.tools[0];
      if (first) window.location.href = `/studio/profesional/profesional/${first.id}`;
    } else if (track === 'buku') {
      const modes = getModesForTrack('buku', '');
      const first = modes[0]?.tools[0];
      if (first) window.location.href = `/studio/buku/buku/${first.id}`;
    } else {
      const modes = getModesForTrack('akademik', presetAkademik);
      const first = modes[0]?.tools[0];
      if (first) window.location.href = `/studio/akademik/${presetAkademik}/${first.id}`;
    }
    setMobileOpen(false);
  };

  const handlePresetSwitch = (preset: 'skripsi' | 'jurnal' | 'proposal' | 'tesis' | 'dosen') => {
    setPresetAkademik(preset);
    const modes = getModesForTrack('akademik', preset);
    const first = modes[0]?.tools[0];
    if (first) window.location.href = `/studio/akademik/${preset}/${first.id}`;
    setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border w-72">
      {/* Brand */}
      <div className="p-5 border-b border-sidebar-border/50">
        <Link href="/studio" onClick={() => setMobileOpen(false)}>
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30 shrink-0 group-hover:shadow-primary/50 transition-shadow">
              <Feather className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-bold text-base leading-tight text-sidebar-foreground group-hover:text-primary transition-colors">Penulis Cerdas</h1>
              <p className="text-xs text-sidebar-foreground/50">Smart Writing Studio</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Project context mini-card */}
      {(projectContext.judul || projectContext.prodi) && (
        <div className="mx-3 mt-3 px-3 py-2.5 rounded-xl bg-primary/8 border border-primary/15">
          {projectContext.prodi && (
            <p className="text-[10px] font-bold uppercase tracking-wider text-primary/60 mb-0.5">{projectContext.prodi}</p>
          )}
          {projectContext.judul && (
            <p className="text-xs text-sidebar-foreground/80 font-medium leading-snug line-clamp-2 flex items-start gap-1.5">
              <FileText className="w-3 h-3 shrink-0 mt-0.5 text-primary/60" />
              {projectContext.judul}
            </p>
          )}
        </div>
      )}

      {/* Locked Decisions Mini Badge */}
      {lockedCount > 0 && studioTrack !== 'profesional' && (
        <div className="mx-3 mb-1 px-3 py-2 rounded-xl bg-amber-500/8 border border-amber-300/30">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Lock className="w-3 h-3 text-amber-600 dark:text-amber-400" />
            <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400">
              {lockedCount} Keputusan Dikunci
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {Object.values(lockedDecisions).slice(0, 5).map(d => (
              <span
                key={d.key}
                className="text-[9px] px-1.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 font-semibold"
              >
                🔒 {d.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Studio Track Switcher */}
      <div className="px-4 pt-3 pb-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40 mb-2 px-1">Studio</p>
        <div className="flex flex-col rounded-xl bg-sidebar-accent/50 p-1 gap-1">
          <div className="flex gap-1">
            {(['akademik', 'fiksi'] as const).map(track => (
              <button
                key={track}
                onClick={() => handleTrackSwitch(track)}
                className={cn(
                  "flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all duration-200 capitalize",
                  studioTrack === track
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
                )}
              >
                {track === 'akademik' ? '🎓 Akademik' : '✍️ Fiksi'}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => handleTrackSwitch('profesional')}
              className={cn(
                "flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all duration-200",
                studioTrack === 'profesional'
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
              )}
            >
              💼 Profesional
            </button>
            <button
              onClick={() => handleTrackSwitch('buku')}
              className={cn(
                "flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all duration-200",
                studioTrack === 'buku'
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
              )}
            >
              📚 Buku
            </button>
          </div>
        </div>
      </div>

      {/* Preset tabs (only for Akademik) */}
      {studioTrack === 'akademik' && (
        <div className="px-4 pb-3">
          <p className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40 mb-2 px-1 mt-1">Preset</p>
          <div className="flex gap-1.5">
            {(['skripsi', 'jurnal', 'proposal', 'tesis', 'dosen'] as const).map(preset => (
              <button
                key={preset}
                onClick={() => handlePresetSwitch(preset)}
                className={cn(
                  "flex-1 py-1.5 rounded-lg text-[10px] font-semibold transition-all duration-200 capitalize border",
                  presetAkademik === preset
                    ? "bg-primary/15 text-primary border-primary/30"
                    : "text-sidebar-foreground/50 border-sidebar-border/40 hover:text-sidebar-foreground hover:border-sidebar-border",
                  preset === 'tesis' ? "relative" : ""
                )}
              >
                {preset === 'dosen' ? '👨‍🏫 Dosen' : preset}
                {preset === 'tesis' && (
                  <span className="absolute -top-1.5 -right-1 text-[8px] bg-amber-500 text-white rounded-full px-1 leading-none py-0.5 font-bold">S2/S3</span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Progress */}
      <div className="px-5 py-2.5 border-t border-sidebar-border/30">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-sidebar-foreground/40">Progress</span>
          <span className="text-xs font-bold text-primary">{progress}%</span>
        </div>
        <div className="h-1.5 w-full bg-sidebar-accent rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-1.5 px-3 space-y-0.5">
        {/* Home link */}
        <Link href="/studio" onClick={() => setMobileOpen(false)}>
          <div className={cn(
            "flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium transition-all",
            isHome
              ? "bg-primary/15 text-primary"
              : "text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent/40"
          )}>
            <Home className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </div>
        </Link>

        {/* Bank Prompt link */}
        <Link href="/prompt-bank" onClick={() => setMobileOpen(false)}>
          <div className={cn(
            "flex items-center gap-2.5 px-3 py-2 rounded-xl text-[12.5px] font-medium transition-all mb-1",
            location === '/prompt-bank'
              ? "bg-primary/15 text-primary"
              : "text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent/40"
          )}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>Bank Prompt</span>
            <span className="ml-auto text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary/10 text-primary/80">474+</span>
          </div>
        </Link>

        {modes.map((mode, modeIndex) => {
          const isExpanded = expandedMode === mode.id;
          const ModeIcon = mode.icon;
          const doneInMode = mode.tools.filter(t => completedTools[t.id]).length;
          const modePct = Math.round((doneInMode / mode.tools.length) * 100);

          return (
            <div key={mode.id}>
              <button
                onClick={() => setExpandedMode(isExpanded ? null : mode.id)}
                className={cn(
                  "w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                  isExpanded
                    ? "bg-sidebar-accent/80 text-sidebar-foreground"
                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground"
                )}
              >
                <ModeIcon className="w-4 h-4 shrink-0 opacity-70" />
                <span className="flex-1 text-left text-[13px]">
                  {modeIndex + 1}. {mode.title}
                </span>
                <div className="flex items-center gap-2">
                  {/* Mini dot progress */}
                  <div className="flex gap-0.5">
                    {mode.tools.slice(0, 4).map(t => (
                      <div
                        key={t.id}
                        className={cn(
                          "w-1.5 h-1.5 rounded-full transition-colors",
                          completedTools[t.id] ? "bg-emerald-400" : "bg-sidebar-foreground/15"
                        )}
                      />
                    ))}
                  </div>
                  {doneInMode > 0 && (
                    <span className="text-[10px] text-emerald-400 font-bold">{doneInMode}/{mode.tools.length}</span>
                  )}
                  <ChevronDown className={cn(
                    "w-3.5 h-3.5 opacity-40 transition-transform duration-200",
                    isExpanded && "rotate-180"
                  )} />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-3 pr-1 py-1 mt-0.5 space-y-0.5 border-l-2 border-sidebar-border/40 ml-5">
                      {mode.tools.map(tool => {
                        const isCompleted = completedTools[tool.id];
                        const toolPath = `${basePath}/${tool.id}`;
                        const isActive = location === toolPath;

                        return (
                          <Link key={tool.id} href={toolPath} onClick={() => setMobileOpen(false)}>
                            <div className={cn(
                              "group flex items-start gap-2 px-2.5 py-2 rounded-lg text-[12.5px] transition-all duration-150 cursor-pointer",
                              isActive
                                ? "bg-primary/15 text-primary font-medium"
                                : "text-sidebar-foreground/55 hover:text-sidebar-foreground hover:bg-sidebar-accent/40"
                            )}>
                              <div className="mt-0.5 shrink-0">
                                {isCompleted
                                  ? <CheckCircle2 className={cn("w-3 h-3", isActive ? "text-primary" : "text-emerald-400")} />
                                  : <Circle className="w-3 h-3 opacity-25 group-hover:opacity-50" />
                                }
                              </div>
                              <span className="leading-snug flex-1">{tool.title}</span>
                              {tool.badge && !isActive && (
                                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary/10 text-primary/80 shrink-0">
                                  {tool.badge}
                                </span>
                              )}
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Settings Footer */}
      <div className="p-3 border-t border-sidebar-border/30">
        <button
          onClick={() => setSettingsOpen(true)}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[12.5px] text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/40 transition-all duration-150"
        >
          <Settings className="w-4 h-4" />
          <span>Project Settings & Konteks</span>
        </button>
      </div>

      <SettingsModal open={settingsOpen} onOpenChange={setSettingsOpen} />
    </div>
  );

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:block",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {sidebarContent}
      </div>
    </>
  );
}
