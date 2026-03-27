import { useState } from "react";
import { BookOpen, ChevronDown, Lightbulb, CheckSquare, Wrench } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ExpertContent } from "@/lib/expert-content";

interface WawasanAhliProps {
  content: ExpertContent;
  defaultOpen?: boolean;
}

export function WawasanAhli({ content, defaultOpen = false }: WawasanAhliProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border border-blue-200/60 dark:border-blue-800/40 bg-blue-50/70 dark:bg-blue-950/20 overflow-hidden mb-6">
      {/* Header */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-blue-100/50 dark:hover:bg-blue-900/20 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-blue-500/70 dark:text-blue-400/70">
              {content.stageLabel || "Wawasan Ahli"}
            </p>
            <p className="text-sm font-semibold text-blue-800 dark:text-blue-200 leading-tight">
              Tips & Panduan Mode Ini
            </p>
          </div>
        </div>
        <ChevronDown className={cn(
          "w-4 h-4 text-blue-500 transition-transform duration-200",
          open && "rotate-180"
        )} />
      </button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-5 border-t border-blue-200/50 dark:border-blue-800/30 pt-4">
              {/* Insight */}
              <div>
                <p className="text-sm text-blue-800/80 dark:text-blue-200/80 leading-relaxed italic">
                  "{content.insight}"
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {/* Key Points */}
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700/70 dark:text-blue-300/70">
                      Poin Kunci
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {content.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-blue-800/70 dark:text-blue-200/70">
                        <span className="text-blue-400 font-bold shrink-0 mt-0.5">→</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Items */}
                <div>
                  <div className="flex items-center gap-2 mb-2.5">
                    <CheckSquare className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700/70 dark:text-blue-300/70">
                      Action Items
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {content.actionItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-blue-800/70 dark:text-blue-200/70">
                        <span className="w-4 h-4 rounded border border-blue-300 dark:border-blue-600 shrink-0 mt-0.5 flex items-center justify-center text-[9px] text-blue-400 font-bold">
                          {i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Tools */}
              {content.tools && content.tools.length > 0 && (
                <div className="pt-2 border-t border-blue-200/40 dark:border-blue-800/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Wrench className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700/70 dark:text-blue-300/70">
                      Tools Pendukung
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {content.tools.map((tool) => (
                      <span key={tool} className="text-[11px] px-2 py-1 rounded-md bg-blue-100/80 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200/60 dark:border-blue-700/40">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
