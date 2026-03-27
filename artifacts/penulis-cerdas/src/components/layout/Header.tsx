import { Menu, Settings, Moon, Sun } from "lucide-react";
import { useStudioStore } from "@/lib/store";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMenuClick: () => void;
  onSettingsClick: () => void;
}

export function Header({ onMenuClick, onSettingsClick }: HeaderProps) {
  const { studioTrack, presetAkademik, setStudioTrack, setPresetAkademik } = useStudioStore();

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-4 lg:px-8 shrink-0 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
          <Menu className="w-5 h-5" />
        </Button>
        
        <div className="hidden md:flex items-center bg-muted p-1 rounded-lg">
          <button
            onClick={() => setStudioTrack('akademik')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              studioTrack === 'akademik' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Akademik
          </button>
          <button
            onClick={() => setStudioTrack('fiksi')}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              studioTrack === 'fiksi' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Fiksi
          </button>
        </div>

        {studioTrack === 'akademik' && (
          <div className="hidden lg:flex items-center gap-2 ml-4 border-l border-border pl-4">
            {(['skripsi', 'jurnal', 'proposal'] as const).map(preset => (
              <button
                key={preset}
                onClick={() => setPresetAkademik(preset)}
                className={`px-3 py-1 text-xs font-medium rounded-full uppercase tracking-wider transition-all ${
                  presetAkademik === preset 
                    ? 'bg-primary/10 text-primary border border-primary/20' 
                    : 'text-muted-foreground hover:bg-muted'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={onSettingsClick} className="gap-2">
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">Project Settings</span>
        </Button>
      </div>
    </header>
  );
}
