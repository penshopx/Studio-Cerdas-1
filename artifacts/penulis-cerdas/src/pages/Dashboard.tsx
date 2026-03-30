import { useRoute, Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { useStudioStore } from "@/lib/store";
import { getToolDetails, getModesForTrack } from "@/lib/navigation";
import { renderTool } from "@/components/tools/ToolRegistry";
import { WawasanAhli } from "@/components/WawasanAhli";
import { KonsultasiKilat } from "@/components/KonsultasiKilat";
import { expertContent } from "@/lib/expert-content";
import { faqContent } from "@/lib/faq-content";
import { ChevronRight, ArrowRight, PartyPopper, GraduationCap, BookOpen, Briefcase, BookMarked, Zap, Lock, TrendingUp, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";

export function Dashboard() {
  const [match, params] = useRoute("/studio/:track/:preset/:toolId");
  const setStudioTrack = useStudioStore((s) => s.setStudioTrack);
  const setPresetAkademik = useStudioStore((s) => s.setPresetAkademik);
  const completedTools = useStudioStore((s) => s.completedTools);
  const { toast } = useToast();

  const urlTrack = params?.track ?? "";
  const urlPreset = params?.preset ?? "";
  const toolId = params?.toolId ?? "";

  const syncedRef = useRef(false);
  const prevCompletedRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    if (!match || syncedRef.current) return;
    syncedRef.current = true;
    if (urlTrack === "akademik" || urlTrack === "fiksi" || urlTrack === "profesional" || urlTrack === "buku") {
      setStudioTrack(urlTrack as any);
    }
    if (urlPreset && urlPreset !== "fiksi" && urlPreset !== "profesional" && urlPreset !== "buku") {
      setPresetAkademik(urlPreset as any);
    }
  }, [match, urlTrack, urlPreset, setStudioTrack, setPresetAkademik]);

  // Detect mode completion celebration
  useEffect(() => {
    if (!match) return;
    const modes = getModesForTrack(urlTrack, urlPreset);
    const prev = prevCompletedRef.current;
    const curr = completedTools;

    for (const mode of modes) {
      const allDone = mode.tools.every(t => curr[t.id]);
      const wasDone = mode.tools.every(t => prev[t.id]);
      if (allDone && !wasDone && mode.tools.some(t => curr[t.id] && !prev[t.id])) {
        toast({
          title: `🎉 Modul "${mode.title}" Selesai!`,
          description: "Kerja bagus! Lanjut ke modul berikutnya untuk terus maju.",
        });
        break;
      }
    }
    prevCompletedRef.current = { ...curr };
  }, [completedTools, match, urlTrack, urlPreset, toast]);

  if (!match) {
    return (
      <AppLayout>
        <WelcomeScreen />
      </AppLayout>
    );
  }

  const toolInfo = getToolDetails(urlTrack, urlPreset, toolId);
  const modes = getModesForTrack(urlTrack, urlPreset);

  // Find mode for this tool
  let modeTitle = "";
  let modeId = "";
  let modeIndex = -1;
  let toolIndex = -1;
  for (let mi = 0; mi < modes.length; mi++) {
    const m = modes[mi];
    const ti = m.tools.findIndex((t) => t.id === toolId);
    if (ti !== -1) {
      modeTitle = m.title;
      modeId = m.id;
      modeIndex = mi;
      toolIndex = ti;
      break;
    }
  }

  // Compute next tool suggestion
  const currentMode = modes[modeIndex];
  let nextStep: { title: string; href: string } | undefined;
  if (currentMode) {
    const basePath = urlTrack === 'fiksi' ? `/studio/fiksi/fiksi`
      : urlTrack === 'profesional' ? `/studio/profesional/profesional`
      : urlTrack === 'buku' ? `/studio/buku/buku`
      : `/studio/akademik/${urlPreset}`;
    if (toolIndex < currentMode.tools.length - 1) {
      const nt = currentMode.tools[toolIndex + 1];
      nextStep = { title: nt.title, href: `${basePath}/${nt.id}` };
    } else if (modeIndex < modes.length - 1) {
      const nm = modes[modeIndex + 1];
      const nt = nm.tools[0];
      if (nt) nextStep = { title: `${nm.title} → ${nt.title}`, href: `${basePath}/${nt.id}` };
    }
  }

  // Expert & FAQ content for the current mode
  const expert = modeId ? expertContent[modeId] : undefined;
  const faqs = modeId ? (faqContent[modeId] || []) : [];

  if (!toolInfo) {
    return (
      <AppLayout>
        <div className="p-8 text-center text-muted-foreground">Tool tidak ditemukan.</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-0">
        {/* Breadcrumb */}
        <div className="flex items-center text-xs text-muted-foreground mb-5 font-medium gap-1 flex-wrap">
          <span className="uppercase tracking-wider text-muted-foreground/60">{urlTrack}</span>
          <ChevronRight className="w-3 h-3 opacity-40" />
          {urlTrack !== 'profesional' && urlTrack !== 'buku' && (
            <>
              <span className="capitalize">{urlPreset !== urlTrack ? urlPreset : 'Fiksi'}</span>
              <ChevronRight className="w-3 h-3 opacity-40" />
            </>
          )}
          <span className="text-primary font-semibold">{modeTitle}</span>
          {expert?.stageLabel && (
            <>
              <ChevronRight className="w-3 h-3 opacity-40" />
              <span className="text-muted-foreground/60 italic">{expert.stageLabel}</span>
            </>
          )}
        </div>

        {/* Wawasan Ahli (auto-open on first tool in mode) */}
        {expert && (
          <WawasanAhli
            content={expert}
            defaultOpen={toolIndex === 0}
          />
        )}

        {/* The actual tool */}
        {renderTool(toolId, nextStep)}

        {/* FAQ section — shown below the tool output */}
        {faqs.length > 0 && (
          <div className="mt-6">
            <KonsultasiKilat items={faqs} modeTitle={modeTitle} />
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function WelcomeScreen() {
  const completedTools = useStudioStore((s) => s.completedTools);
  const lockedDecisions = useStudioStore((s) => s.lockedDecisions);

  const totalCompleted = Object.values(completedTools).filter(Boolean).length;
  const totalLocked = Object.keys(lockedDecisions).length;

  const tracks = [
    {
      id: "akademik",
      label: "Akademik",
      emoji: "🎓",
      icon: GraduationCap,
      color: "from-blue-500/10 to-indigo-500/10 border-blue-200 dark:border-blue-900/50",
      iconColor: "text-blue-600 dark:text-blue-400",
      badgeColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
      desc: "Skripsi, Jurnal, Tesis, Proposal & Dosen",
      presets: [
        { label: "Skripsi", href: "/studio/akademik/skripsi/brain-dump" },
        { label: "Jurnal", href: "/studio/akademik/jurnal/jurnal-topik" },
        { label: "Dosen", href: "/studio/akademik/dosen/proposal-hibah" },
      ],
      toolCount: "60+ tool",
    },
    {
      id: "fiksi",
      label: "Fiksi",
      emoji: "✨",
      icon: BookOpen,
      color: "from-violet-500/10 to-purple-500/10 border-violet-200 dark:border-violet-900/50",
      iconColor: "text-violet-600 dark:text-violet-400",
      badgeColor: "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
      desc: "Novel, cerpen, genre, world-building & karakter",
      presets: [
        { label: "Mulai Menulis", href: "/studio/fiksi/fiksi/generator-premis" },
        { label: "Karakter", href: "/studio/fiksi/fiksi/profil-tokoh" },
        { label: "Outline", href: "/studio/fiksi/fiksi/struktur-3babak" },
      ],
      toolCount: "20+ tool",
    },
    {
      id: "profesional",
      label: "Profesional",
      emoji: "💼",
      icon: Briefcase,
      color: "from-emerald-500/10 to-teal-500/10 border-emerald-200 dark:border-emerald-900/50",
      iconColor: "text-emerald-600 dark:text-emerald-400",
      badgeColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
      desc: "Asisten profesional, konten & kreator digital",
      presets: [
        { label: "Kreator & Trainer", href: "/studio/profesional/profesional/ebook-populer" },
        { label: "Asisten Profesional", href: "/studio/profesional/profesional/asisten-profesional" },
        { label: "Dosen & Pengampu", href: "/studio/profesional/profesional/rps-silabus" },
      ],
      toolCount: "15+ tool",
    },
    {
      id: "buku",
      label: "Buku",
      emoji: "📚",
      icon: BookMarked,
      color: "from-amber-500/10 to-orange-500/10 border-amber-200 dark:border-amber-900/50",
      iconColor: "text-amber-600 dark:text-amber-400",
      badgeColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
      desc: "Buku non-fiksi, memoir, panduan & penerbitan",
      presets: [
        { label: "Konsep Buku", href: "/studio/buku/buku/konsep-buku" },
        { label: "Outline Buku", href: "/studio/buku/buku/outline-buku" },
        { label: "Draf Bab", href: "/studio/buku/buku/draft-bab-lengkap" },
      ],
      toolCount: "15+ tool",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-2 py-4 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3 pt-2">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
          <Zap className="w-3 h-3" /> Studio AI Penulisan Terlengkap
        </div>
        <h1 className="text-3xl font-bold text-foreground">Selamat Datang di Penulis Cerdas</h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
          Pilih track di bawah untuk mulai, atau klik langsung ke modul yang Anda butuhkan.
        </p>
      </div>

      {/* Stats Row */}
      {(totalCompleted > 0 || totalLocked > 0) && (
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-border bg-card p-3 text-center">
            <p className="text-2xl font-bold text-primary">{totalCompleted}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Tool Selesai</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 text-center">
            <p className="text-2xl font-bold text-amber-500">{totalLocked}</p>
            <p className="text-xs text-muted-foreground mt-0.5">Keputusan Dikunci</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 text-center">
            <p className="text-2xl font-bold text-emerald-500">90+</p>
            <p className="text-xs text-muted-foreground mt-0.5">Tool Tersedia</p>
          </div>
        </div>
      )}

      {/* Track Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tracks.map((track) => {
          const Icon = track.icon;
          return (
            <div
              key={track.id}
              className={`rounded-2xl border bg-gradient-to-br ${track.color} p-5 space-y-4 hover:shadow-md transition-all`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl bg-white/80 dark:bg-black/20 flex items-center justify-center shadow-sm`}>
                    <Icon className={`w-5 h-5 ${track.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-base">{track.emoji} {track.label}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">{track.desc}</p>
                  </div>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${track.badgeColor}`}>
                  {track.toolCount}
                </span>
              </div>

              {/* Quick Links */}
              <div className="flex flex-wrap gap-2">
                {track.presets.map((p) => (
                  <a
                    key={p.label}
                    href={p.href}
                    className="text-xs px-3 py-1.5 rounded-lg bg-white/70 dark:bg-black/20 border border-white/50 dark:border-white/10 text-foreground font-medium hover:bg-white dark:hover:bg-black/40 transition-all shadow-sm"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tips Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-card/50 p-4 flex gap-3">
          <Lock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Kunci Keputusan</p>
            <p className="text-xs text-muted-foreground mt-0.5">Lock topik, RQ, atau metodologi agar konteks terbawa otomatis ke tool berikutnya.</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card/50 p-4 flex gap-3">
          <TrendingUp className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Alur Kerja Cerdas</p>
            <p className="text-xs text-muted-foreground mt-0.5">Setiap tool punya rekomendasi "Langkah Selanjutnya" yang memandu Anda dari awal hingga selesai.</p>
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card/50 p-4 flex gap-3">
          <Star className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">Bank Prompt 474+</p>
            <p className="text-xs text-muted-foreground mt-0.5">Simpan dan akses kembali semua prompt yang pernah Anda hasilkan dari Bank Prompt.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
