import { Link, useLocation } from "wouter";
import { useStudioStore } from "@/lib/store";
import { getModesForTrack } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { Feather, CheckCircle2, Circle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import logoImg from "@assets/logo.png"; // We will use generic icon as fallback

export function Sidebar({ isMobileOpen, setMobileOpen }: { isMobileOpen: boolean, setMobileOpen: (v: boolean) => void }) {
  const [location] = useLocation();
  const { studioTrack, presetAkademik, completedTools } = useStudioStore();
  const modes = getModesForTrack(studioTrack, presetAkademik);
  
  // Base path calculation
  const basePath = `/studio/${studioTrack}${studioTrack === 'akademik' ? `/${presetAkademik}` : ''}`;

  const [expandedMode, setExpandedMode] = useState<string | null>(modes[0]?.id || null);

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

  const sidebarContent = (
    <div className="h-full flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border w-72">
      {/* Brand */}
      <div className="p-6 border-b border-sidebar-border/50 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Feather className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight tracking-tight text-white">Penulis Cerdas</h1>
          <p className="text-xs text-sidebar-foreground/60">Studio {studioTrack === 'akademik' ? 'Akademik' : 'Fiksi'}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="px-6 py-4 border-b border-sidebar-border/50">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/50">Progress Project</span>
          <span className="text-xs font-bold text-primary">{progress}%</span>
        </div>
        <div className="h-2 w-full bg-sidebar-accent rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        {modes.map((mode) => {
          const isExpanded = expandedMode === mode.id;
          const ModeIcon = mode.icon;
          
          return (
            <div key={mode.id} className="mb-2">
              <button
                onClick={() => setExpandedMode(isExpanded ? null : mode.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                  isExpanded ? "bg-sidebar-accent text-white" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white"
                )}
              >
                <ModeIcon className="w-4 h-4" />
                <span className="flex-1 text-left">{mode.title}</span>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 pr-2 py-1 mt-1 space-y-1 border-l-2 border-sidebar-border/50 ml-5">
                      {mode.tools.map((tool) => {
                        const isCompleted = completedTools[tool.id];
                        const toolPath = `${basePath}/${tool.id}`;
                        const isActive = location === toolPath;

                        return (
                          <Link key={tool.id} href={toolPath} onClick={() => setMobileOpen(false)}>
                            <div className={cn(
                              "group flex items-start gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 cursor-pointer",
                              isActive 
                                ? "bg-primary/10 text-primary font-medium" 
                                : "text-sidebar-foreground/60 hover:text-white hover:bg-sidebar-accent/50"
                            )}>
                              <div className="mt-0.5 shrink-0">
                                {isCompleted ? (
                                  <CheckCircle2 className={cn("w-3.5 h-3.5", isActive ? "text-primary" : "text-emerald-500")} />
                                ) : (
                                  <Circle className="w-3.5 h-3.5 opacity-30 group-hover:opacity-50" />
                                )}
                              </div>
                              <span className="leading-tight">{tool.title}</span>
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
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:block",
        isMobileOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        {sidebarContent}
      </div>
    </>
  );
}
