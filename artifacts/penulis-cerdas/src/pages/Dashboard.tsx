import { useRoute } from "wouter";
import { AppLayout } from "@/components/layout/AppLayout";
import { useStudioStore } from "@/lib/store";
import { getToolDetails, akademikSkripsiModes } from "@/lib/navigation";
import { renderTool } from "@/components/tools/ToolRegistry";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";

export function Dashboard() {
  const [match, params] = useRoute("/studio/:track/:preset/:toolId");
  const setStudioTrack = useStudioStore((s) => s.setStudioTrack);
  const setPresetAkademik = useStudioStore((s) => s.setPresetAkademik);

  const urlTrack = params?.track ?? "";
  const urlPreset = params?.preset ?? "";

  const syncedRef = useRef(false);

  useEffect(() => {
    if (!match || syncedRef.current) return;
    syncedRef.current = true;
    if (urlTrack === "akademik" || urlTrack === "fiksi") {
      setStudioTrack(urlTrack as any);
    }
    if (urlPreset) {
      setPresetAkademik(urlPreset as any);
    }
  }, [match, urlTrack, urlPreset, setStudioTrack, setPresetAkademik]);

  if (!match) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl text-muted-foreground/50">✍️</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Selamat Datang di Studio</h2>
          <p className="text-muted-foreground max-w-md">
            Pilih modul dari menu di sebelah kiri untuk mulai menghasilkan prompt berkualitas tinggi untuk penelitian atau cerita Anda.
          </p>
        </div>
      </AppLayout>
    );
  }

  const toolId = params?.toolId ?? "";
  const toolInfo = getToolDetails(urlTrack, urlPreset, toolId);

  let modeTitle = "";
  const modes = urlTrack === "fiksi" ? [] : akademikSkripsiModes;
  for (const m of modes) {
    if (m.tools.find((t) => t.id === toolId)) {
      modeTitle = m.title;
      break;
    }
  }

  if (!toolInfo) {
    return (
      <AppLayout>
        <div className="p-8 text-center text-muted-foreground">Tool tidak ditemukan.</div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-8">
        <div className="flex items-center text-sm text-muted-foreground mb-3 font-medium">
          <span className="uppercase tracking-wider">{urlTrack}</span>
          <ChevronRight className="w-4 h-4 mx-1 opacity-50" />
          <span className="capitalize">{urlPreset}</span>
          <ChevronRight className="w-4 h-4 mx-1 opacity-50" />
          <span className="text-primary">{modeTitle}</span>
        </div>
        <div className="mt-4">
          {renderTool(toolId)}
        </div>
      </div>
    </AppLayout>
  );
}
