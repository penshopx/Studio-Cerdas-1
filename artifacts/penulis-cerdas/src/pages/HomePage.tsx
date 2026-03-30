import { Link, useSearch } from "wouter";
import { useStudioStore } from "@/lib/store";
import { getModesForTrack } from "@/lib/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { stageMap } from "@/lib/expert-content";
import { ArrowRight, CheckCircle2, TrendingUp, BookOpen, Zap, Target, Crown, Sparkles, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { OrchestratorPanel } from "@/components/OrchestratorPanel";
import { useSubscription } from "@workspace/replit-auth-web";
import { useState, useEffect } from "react";

const STAGE_COLORS: Record<string, { bg: string; border: string; ring: string; text: string; icon: string }> = {
  inkubator: { bg: "bg-blue-50 dark:bg-blue-950/30",    border: "border-blue-200 dark:border-blue-800/50",   ring: "bg-blue-500",    text: "text-blue-700 dark:text-blue-300",   icon: "💡" },
  laboratorium: { bg: "bg-emerald-50 dark:bg-emerald-950/30", border: "border-emerald-200 dark:border-emerald-800/50", ring: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-300", icon: "🔬" },
  studio:      { bg: "bg-violet-50 dark:bg-violet-950/30",   border: "border-violet-200 dark:border-violet-800/50",  ring: "bg-violet-500",  text: "text-violet-700 dark:text-violet-300",  icon: "✍️" },
  arena:       { bg: "bg-amber-50 dark:bg-amber-950/30",    border: "border-amber-200 dark:border-amber-800/50",   ring: "bg-amber-500",   text: "text-amber-700 dark:text-amber-300",   icon: "🎓" },
};

const TRACK_QUICK_TIPS: Record<string, { icon: string; tip: string }[]> = {
  skripsi: [
    { icon: "📌", tip: "Mulai dari Wizard Ide — isi 5 pertanyaan untuk temukan topik." },
    { icon: "📚", tip: "Bab 2 lebih mudah jika outline sudah selesai dulu." },
    { icon: "🔁", tip: "Gunakan Evaluasi Rubrik sebelum kirim ke dosen pembimbing." },
  ],
  jurnal: [
    { icon: "🎯", tip: "Tentukan jurnal target dulu, baru susun artikel sesuai scope." },
    { icon: "📐", tip: "Tulis Methods dulu — bagian yang paling jelas dan definitif." },
    { icon: "📬", tip: "Cover letter yang kuat meningkatkan peluang lolos desk review." },
  ],
  proposal: [
    { icon: "💰", tip: "Baca call-for-proposal funder sebelum mulai menulis apapun." },
    { icon: "📊", tip: "Reviewer ingin tahu: relevance + feasibility + significance." },
    { icon: "✅", tip: "Submit sehari sebelum deadline — jangan menit-menit terakhir." },
  ],
  tesis: [
    { icon: "🔬", tip: "SLR berbasis PRISMA wajib untuk tesis S2 — mulai dari PICO Framework." },
    { icon: "📊", tip: "Novelty statement harus bisa dijelaskan dalam 2 kalimat yang kuat." },
    { icon: "🧪", tip: "Kunci Keputusan topik & metode agar konteks terbawa ke semua tool." },
  ],
  dosen: [
    { icon: "📝", tip: "Baca TOR skema hibah sebelum menulis — kata kunci funder harus ada di proposal." },
    { icon: "🎓", tip: "Track record tim (SINTA, h-index) adalah faktor kunci lolosnya proposal hibah." },
    { icon: "📋", tip: "Kunci Judul Hibah setelah proposal dibuat — otomatis terisi di justifikasi & laporan." },
  ],
  fiksi: [
    { icon: "🎭", tip: "Premis kuat = built-in conflict. Tanpa stakes, tidak ada ketegangan." },
    { icon: "🧠", tip: "Karakter dengan wound + want + need + flaw lebih berkesan." },
    { icon: "🗺️", tip: "Outline cukup longgar agar kejutan organik bisa tetap muncul." },
  ],
  profesional: [
    { icon: "🎯", tip: "Validasi pasar dulu: pre-order atau waitlist sebelum buat ebook/kelas penuh." },
    { icon: "💡", tip: "Ebook terlaris bukan yang paling tebal — tapi yang paling SPESIFIK." },
    { icon: "📣", tip: "80% sukses produk digital ada di copywriting & marketing, bukan kualitas konten." },
  ],
  buku: [
    { icon: "📖", tip: "Tentukan target pembaca spesifik sebelum menulis — satu orang konkret, bukan segmen." },
    { icon: "🗂️", tip: "Kunci Outline Buku setelah selesai — semua tool penulisan bab akan mengikutinya." },
    { icon: "📬", tip: "Blurb back cover adalah sales copy — tulis terakhir setelah naskah selesai." },
  ],
};

export function HomePage() {
  const { studioTrack, presetAkademik, completedTools, projectContext } = useStudioStore();
  const search = useSearch();
  const { subscription, refetch: refetchSub } = useSubscription();
  const [showPaymentSuccess, setShowPaymentSuccess] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(search);
    if (params.get("payment") === "success") {
      setShowPaymentSuccess(true);
      refetchSub();
      window.history.replaceState({}, "", window.location.pathname);
      const t = setTimeout(() => setShowPaymentSuccess(false), 8000);
      return () => clearTimeout(t);
    }
  }, [search, refetchSub]);

  const activePreset = studioTrack === 'fiksi' ? 'fiksi'
    : studioTrack === 'profesional' ? 'profesional'
    : studioTrack === 'buku' ? 'buku'
    : presetAkademik;
  const modes = getModesForTrack(studioTrack, activePreset);

  // Total progress
  let totalTools = 0;
  let doneTools = 0;
  modes.forEach(m => m.tools.forEach(t => {
    totalTools++;
    if (completedTools[t.id]) doneTools++;
  }));
  const progress = totalTools > 0 ? Math.round((doneTools / totalTools) * 100) : 0;

  // First tool path
  const getBasePath = () =>
    studioTrack === 'fiksi' ? `/studio/fiksi/fiksi`
    : studioTrack === 'profesional' ? `/studio/profesional/profesional`
    : studioTrack === 'buku' ? `/studio/buku/buku`
    : `/studio/akademik/${presetAkademik}`;
  const firstTool = modes[0]?.tools[0];
  const firstToolPath = firstTool ? `${getBasePath()}/${firstTool.id}` : '/';

  // Find resume tool (first incomplete tool)
  let resumePath = firstToolPath;
  let resumeTitle = firstTool?.title || "Mulai";
  outer: for (const m of modes) {
    for (const t of m.tools) {
      if (!completedTools[t.id]) {
        resumePath = `${getBasePath()}/${t.id}`;
        resumeTitle = t.title;
        break outer;
      }
    }
  }

  // Per-stage stats for the current track
  const stageStats = stageMap.map(stage => {
    const relevantModes = modes.filter(m => stage.modeIds.includes(m.id));
    let stageDone = 0;
    let stageTotal = 0;
    relevantModes.forEach(m => m.tools.forEach(t => {
      stageTotal++;
      if (completedTools[t.id]) stageDone++;
    }));
    return { ...stage, stageDone, stageTotal, pct: stageTotal > 0 ? Math.round((stageDone / stageTotal) * 100) : 0 };
  });

  const quickTips = TRACK_QUICK_TIPS[activePreset] || TRACK_QUICK_TIPS['skripsi'];
  const hasContext = projectContext.judul || projectContext.nama;

  return (
    <AppLayout>
      <div className="space-y-8 pb-8">

        {/* Payment success banner */}
        <AnimatePresence>
          {showPaymentSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="mx-1 mt-4 flex items-center gap-3 rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4 shadow-sm"
            >
              <PartyPopper className="w-5 h-5 text-teal-600 shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-teal-800">Pembayaran berhasil!</p>
                <p className="text-xs text-teal-600">Paket <strong>{subscription?.planLabel ?? "baru"}</strong> kamu sudah aktif. Selamat menggunakan semua fitur!</p>
              </div>
              <button onClick={() => setShowPaymentSuccess(false)} className="text-teal-400 hover:text-teal-600 text-lg leading-none">&times;</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero welcome */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-primary/5 to-blue-500/5 p-7"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/8 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <div className="relative">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-primary/60 mb-1">
                  Studio {
                    studioTrack === 'fiksi' ? 'Fiksi'
                    : studioTrack === 'profesional' ? 'Profesional'
                    : studioTrack === 'buku' ? 'Buku'
                    : `Akademik — ${presetAkademik.charAt(0).toUpperCase() + presetAkademik.slice(1)}`
                  }
                </p>
                <h1 className="text-2xl font-bold text-foreground">
                  {hasContext && projectContext.nama
                    ? `Selamat datang, ${projectContext.nama.split(' ')[0]}! ✍️`
                    : "Studio Penulis Cerdas ✍️"}
                </h1>
                {hasContext && projectContext.judul && (
                  <p className="text-sm text-muted-foreground mt-1 max-w-lg line-clamp-1">
                    📄 {projectContext.judul}
                  </p>
                )}
                {!hasContext && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Masukkan konteks proyek di Pengaturan untuk pengalaman yang lebih personal.
                  </p>
                )}
              </div>
              <div className="text-right">
                <p className="text-3xl font-black text-primary">{progress}%</p>
                <p className="text-xs text-muted-foreground">{doneTools}/{totalTools} tools selesai</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-5 h-2 w-full bg-background/50 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-primary rounded-full"
              />
            </div>

            <div className="mt-5 flex gap-3 flex-wrap">
              <Link href={resumePath}>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5">
                  {doneTools > 0 ? "Lanjutkan" : "Mulai Sekarang"}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              {doneTools > 0 && (
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground self-center">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  Lanjutkan: <span className="font-medium text-foreground">{resumeTitle}</span>
                </p>
              )}
            </div>
          </div>
        </motion.div>

        {/* Orchestrator Panel — Komandan Proyek */}
        {studioTrack !== 'profesional' && <OrchestratorPanel />}

        {/* Journey map */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
            <Target className="w-4 h-4 text-primary" /> Peta Perjalanan
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stageStats.map((stage, i) => {
              const colors = STAGE_COLORS[stage.id];
              const relevantModes = modes.filter(m => stage.modeIds.includes(m.id));
              if (relevantModes.length === 0) return null;
              const isLocked = i > 0 && stageStats[i-1].pct < 50;
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className={cn(
                    "relative rounded-2xl border p-4 transition-all duration-200",
                    colors.bg, colors.border,
                    !isLocked && "hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
                    isLocked && "opacity-50"
                  )}
                  onClick={() => {
                    if (isLocked) return;
                    const firstMode = relevantModes[0];
                    const firstTool = firstMode?.tools[0];
                    if (firstTool) window.location.href = `${getBasePath()}/${firstTool.id}`;
                  }}
                >
                  <div className="text-2xl mb-2">{colors.icon}</div>
                  <p className={cn("text-xs font-bold uppercase tracking-wider mb-0.5", colors.text)}>
                    Tahap {i + 1}
                  </p>
                  <p className="text-sm font-bold text-foreground leading-tight mb-2">{stage.title}</p>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed line-clamp-2">{stage.description}</p>
                  {/* Mini progress */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                      <span>{stage.stageDone}/{stage.stageTotal} tools</span>
                      <span className="font-bold">{stage.pct}%</span>
                    </div>
                    <div className="h-1 w-full bg-background/60 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full transition-all duration-500", colors.ring)}
                        style={{ width: `${stage.pct}%` }}
                      />
                    </div>
                  </div>
                  {stage.pct === 100 && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mode cards */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" /> Semua Modul
          </h2>
          <div className="grid gap-2">
            {modes.map((mode, mi) => {
              const ModeIcon = mode.icon;
              const doneCt = mode.tools.filter(t => completedTools[t.id]).length;
              const modePct = Math.round((doneCt / mode.tools.length) * 100);
              const firstToolPath = `${getBasePath()}/${mode.tools[0].id}`;
              return (
                <motion.div
                  key={mode.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: mi * 0.05 }}
                >
                  <Link href={firstToolPath}>
                    <div className="group flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/40 transition-all duration-200 cursor-pointer">
                      <div className="w-10 h-10 rounded-xl bg-muted/60 group-hover:bg-primary/10 flex items-center justify-center shrink-0 transition-colors">
                        <ModeIcon className="w-4.5 h-4.5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-sm font-semibold text-foreground">
                            {mi + 1}. {mode.title}
                          </p>
                          {doneCt === mode.tools.length && doneCt > 0 && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1 bg-muted/60 rounded-full overflow-hidden max-w-[120px]">
                            <div
                              className="h-full bg-primary/60 rounded-full transition-all"
                              style={{ width: `${modePct}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-muted-foreground shrink-0">{doneCt}/{mode.tools.length} tools</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="flex gap-1">
                          {mode.tools.slice(0, 5).map(t => (
                            <div key={t.id} className={cn(
                              "w-2 h-2 rounded-full",
                              completedTools[t.id] ? "bg-emerald-400" : "bg-muted-foreground/20"
                            )} />
                          ))}
                          {mode.tools.length > 5 && (
                            <span className="text-[10px] text-muted-foreground">+{mode.tools.length - 5}</span>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Beta info nudge */}
        <div className="relative rounded-2xl overflow-hidden border border-teal-200/60 bg-gradient-to-r from-teal-50 via-emerald-50 to-teal-50 p-5">
          <div className="absolute top-0 right-0 w-40 h-40 bg-teal-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between gap-4 flex-wrap relative">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center shadow-md shrink-0">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-teal-900 text-sm">Kamu sedang menikmati Akses Beta Gratis ✨</p>
                <p className="text-teal-700/80 text-xs mt-0.5">Semua track & tools terbuka penuh. Paket berbayar tersedia untuk dukungan & fitur eksklusif.</p>
              </div>
            </div>
            <Link href="/#harga">
              <button className="shrink-0 flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-sm font-semibold hover:from-teal-600 hover:to-emerald-600 transition-all shadow-md shadow-teal-200">
                <Crown className="w-3.5 h-3.5" />
                Lihat Paket
              </button>
            </Link>
          </div>
        </div>

        {/* Quick tips */}
        <div>
          <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" /> Tips Cepat
          </h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {quickTips.map((tip, i) => (
              <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-muted/30 border border-border">
                <span className="text-xl shrink-0">{tip.icon}</span>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.tip}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
