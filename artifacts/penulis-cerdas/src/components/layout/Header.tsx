import { Menu, Settings, Crown } from "lucide-react";
import { useStudioStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { getModesForTrack } from "@/lib/navigation";
import { useLocation } from "wouter";
import { useAuth, useSubscription } from "@workspace/replit-auth-web";
import { Link } from "wouter";

interface HeaderProps {
  onMenuClick: () => void;
  onSettingsClick: () => void;
}

function TrialBadge() {
  const { isAuthenticated } = useAuth();
  const { subscription, isLoading, isTrialExpired } = useSubscription();

  if (!isAuthenticated || isLoading || !subscription) return null;

  const plan = subscription.plan;
  const isPaid = ["mahasiswa", "pro", "advance", "corporate"].includes(plan);

  if (isPaid) {
    const colorMap: Record<string, string> = {
      mahasiswa: "bg-blue-100 text-blue-700 border-blue-200",
      pro: "bg-teal-100 text-teal-700 border-teal-200",
      advance: "bg-violet-100 text-violet-700 border-violet-200",
      corporate: "bg-amber-100 text-amber-700 border-amber-200",
    };
    return (
      <span className={`hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full border uppercase tracking-wide ${colorMap[plan] ?? "bg-gray-100 text-gray-600 border-gray-200"}`}>
        <Crown className="w-2.5 h-2.5" />
        {subscription.planLabel}
      </span>
    );
  }

  if (plan === "trial") {
    if (isTrialExpired) {
      return (
        <Link href="/#harga">
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full border bg-red-100 text-red-700 border-red-200 cursor-pointer hover:bg-red-200 transition-colors uppercase tracking-wide">
            Trial Habis · Upgrade
          </span>
        </Link>
      );
    }

    const trialEndsAt = subscription.trialEndsAt ? new Date(subscription.trialEndsAt) : null;
    if (trialEndsAt) {
      const daysLeft = Math.max(0, Math.ceil((trialEndsAt.getTime() - Date.now()) / (1000 * 60 * 60 * 24)));
      return (
        <Link href="/#harga">
          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold rounded-full border bg-amber-100 text-amber-700 border-amber-200 cursor-pointer hover:bg-amber-200 transition-colors uppercase tracking-wide">
            Trial · {daysLeft} hari lagi
          </span>
        </Link>
      );
    }
  }

  return null;
}

export function Header({ onMenuClick, onSettingsClick }: HeaderProps) {
  const { studioTrack, presetAkademik, setStudioTrack, setPresetAkademik } = useStudioStore();
  const [location] = useLocation();

  const navigateTo = (track: string, preset: string) => {
    const modes = getModesForTrack(track, preset);
    const first = modes[0]?.tools[0];
    let base = `/studio/akademik/${preset}`;
    if (track === 'fiksi') base = `/studio/fiksi/fiksi`;
    if (track === 'profesional') base = `/studio/profesional/profesional`;
    if (track === 'buku') base = `/studio/buku/buku`;
    window.location.href = first ? `${base}/${first.id}` : '/';
  };

  const pathParts = location.split('/');
  const _currentToolId = pathParts[pathParts.length - 1];

  return (
    <header className="h-14 bg-background/95 backdrop-blur-sm border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0 sticky top-0 z-30">
      {/* Left: Menu + Track switcher */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="lg:hidden w-9 h-9" onClick={onMenuClick}>
          <Menu className="w-4 h-4" />
        </Button>

        <div className="hidden md:flex items-center bg-muted/60 p-1 rounded-lg border border-border/50 gap-0.5">
          <button
            onClick={() => { setStudioTrack('akademik'); navigateTo('akademik', presetAkademik); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${studioTrack === 'akademik' ? 'bg-background text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            🎓 Akademik
          </button>
          <button
            onClick={() => { setStudioTrack('fiksi'); navigateTo('fiksi', ''); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${studioTrack === 'fiksi' ? 'bg-background text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            ✍️ Fiksi
          </button>
          <button
            onClick={() => { setStudioTrack('profesional'); navigateTo('profesional', ''); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${studioTrack === 'profesional' ? 'bg-background text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            💼 Profesional
          </button>
          <button
            onClick={() => { setStudioTrack('buku' as any); navigateTo('buku', ''); }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${studioTrack === 'buku' ? 'bg-background text-foreground shadow-sm border border-border/50' : 'text-muted-foreground hover:text-foreground'}`}
          >
            📚 Buku
          </button>
        </div>

        {studioTrack === 'akademik' && (
          <div className="hidden lg:flex items-center gap-1 ml-1 border-l border-border/50 pl-3">
            {(['skripsi', 'jurnal', 'proposal', 'tesis', 'dosen'] as const).map(preset => (
              <button
                key={preset}
                onClick={() => { setPresetAkademik(preset); navigateTo('akademik', preset); }}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-full uppercase tracking-wider transition-all ${presetAkademik === preset ? 'bg-primary/15 text-primary border border-primary/30' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}
              >
                {preset === 'dosen' ? '👨‍🏫 Dosen' : preset}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Plan Badge + Settings */}
      <div className="flex items-center gap-2">
        <TrialBadge />
        <Button variant="outline" size="sm" onClick={onSettingsClick} className="gap-1.5 h-8 text-xs">
          <Settings className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Pengaturan Proyek</span>
        </Button>
      </div>
    </header>
  );
}
