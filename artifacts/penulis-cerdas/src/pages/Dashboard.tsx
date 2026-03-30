import { useRoute, Link } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { useStudioStore } from "@/lib/store";
import { getToolDetails, getModesForTrack } from "@/lib/navigation";
import { renderTool } from "@/components/tools/ToolRegistry";
import { WawasanAhli } from "@/components/WawasanAhli";
import { KonsultasiKilat } from "@/components/KonsultasiKilat";
import { expertContent } from "@/lib/expert-content";
import { faqContent } from "@/lib/faq-content";
import { ChevronRight, ArrowRight, PartyPopper } from "lucide-react";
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
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
        <span className="text-4xl">✍️</span>
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">Selamat Datang di Penulis Cerdas</h2>
      <p className="text-muted-foreground max-w-md mb-6">
        Pilih modul dari menu di sebelah kiri untuk mulai menghasilkan prompt berkualitas tinggi.
      </p>
      <Link href="/studio">
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          Ke Dashboard <ArrowRight className="w-4 h-4" />
        </button>
      </Link>
    </div>
  );
}
