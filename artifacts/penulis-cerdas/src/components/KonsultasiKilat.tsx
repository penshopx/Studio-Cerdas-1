import { useState } from "react";
import { MessageCircle, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/lib/faq-content";

interface KonsultasiKilatProps {
  items: FaqItem[];
  modeTitle?: string;
}

export function KonsultasiKilat({ items, modeTitle }: KonsultasiKilatProps) {
  const [panelOpen, setPanelOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!items || items.length === 0) return null;

  return (
    <div className="rounded-2xl border border-amber-200/60 dark:border-amber-800/40 bg-amber-50/70 dark:bg-amber-950/20 overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setPanelOpen(!panelOpen)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-amber-100/50 dark:hover:bg-amber-900/20 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center shrink-0">
            <MessageCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-amber-500/70 dark:text-amber-400/70">
              Pertanyaan Umum
            </p>
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-200 leading-tight">
              {modeTitle ? `FAQ — ${modeTitle}` : "Konsultasi Kilat"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-amber-600/70 bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 rounded-full font-medium">
            {items.length} Q&A
          </span>
          <ChevronDown className={cn(
            "w-4 h-4 text-amber-500 transition-transform duration-200",
            panelOpen && "rotate-180"
          )} />
        </div>
      </button>

      {/* Body */}
      <AnimatePresence initial={false}>
        {panelOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 space-y-2 border-t border-amber-200/50 dark:border-amber-800/30 pt-4">
              {items.map((item, i) => (
                <div key={i} className="rounded-xl border border-amber-200/60 dark:border-amber-800/40 overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-amber-100/50 dark:hover:bg-amber-900/20 transition-colors"
                  >
                    <span className="text-sm font-medium text-amber-800 dark:text-amber-200 leading-snug">
                      {item.q}
                    </span>
                    {openIndex === i
                      ? <ChevronUp className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      : <ChevronDown className="w-3.5 h-3.5 text-amber-500/60 shrink-0" />
                    }
                  </button>
                  <AnimatePresence initial={false}>
                    {openIndex === i && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-4 pt-1 text-sm text-amber-800/80 dark:text-amber-200/70 leading-relaxed border-t border-amber-200/40 dark:border-amber-800/30 mt-0 bg-amber-50/50 dark:bg-amber-950/20">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
