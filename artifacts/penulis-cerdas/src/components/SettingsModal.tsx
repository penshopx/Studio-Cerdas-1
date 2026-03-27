import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useStudioStore, CitationStyle, OutputLanguage } from "@/lib/store";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export function SettingsModal({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { 
    projectContext, 
    updateProjectContext, 
    outputLanguage, 
    setOutputLanguage,
    citationStyle,
    setCitationStyle
  } = useStudioStore();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <DialogHeader>
          <DialogTitle className="text-2xl text-primary font-display">Project Context Settings</DialogTitle>
          <DialogDescription>
            Informasi ini akan disematkan secara otomatis ke setiap prompt yang Anda buat, sehingga AI memiliki konteks yang konsisten.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Nama Penulis</Label>
              <Input 
                value={projectContext.nama} 
                onChange={(e) => updateProjectContext({ nama: e.target.value })} 
                placeholder="John Doe" 
              />
            </div>
            <div className="space-y-2">
              <Label>Program Studi / Bidang</Label>
              <Input 
                value={projectContext.prodi} 
                onChange={(e) => updateProjectContext({ prodi: e.target.value })} 
                placeholder="Ilmu Komunikasi" 
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Bahasa Output AI</Label>
              <Select value={outputLanguage} onValueChange={(v) => setOutputLanguage(v as OutputLanguage)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="id">Bahasa Indonesia (Formal)</SelectItem>
                  <SelectItem value="en">English (Academic)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Gaya Sitasi</Label>
              <Select value={citationStyle} onValueChange={(v) => setCitationStyle(v as CitationStyle)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="APA">APA 7th Edition</SelectItem>
                  <SelectItem value="IEEE">IEEE</SelectItem>
                  <SelectItem value="Chicago">Chicago</SelectItem>
                  <SelectItem value="Vancouver">Vancouver</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Judul Penelitian / Judul Kerja</Label>
            <Input 
              value={projectContext.judul} 
              onChange={(e) => updateProjectContext({ judul: e.target.value })} 
              placeholder="Pengaruh Media Sosial terhadap..." 
            />
          </div>

          <div className="space-y-2">
            <Label>Objek Penelitian</Label>
            <Input 
              value={projectContext.objek} 
              onChange={(e) => updateProjectContext({ objek: e.target.value })} 
              placeholder="Remaja usia 15-18 tahun di Jakarta" 
            />
          </div>

          <div className="space-y-2">
            <Label>Masalah Utama (Problem Statement / Premis)</Label>
            <Textarea 
              value={projectContext.problemStatement} 
              onChange={(e) => updateProjectContext({ problemStatement: e.target.value })} 
              placeholder="Terdapat gap antara..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Metodologi Direncanakan</Label>
              <Input 
                value={projectContext.metode} 
                onChange={(e) => updateProjectContext({ metode: e.target.value })} 
                placeholder="Kuantitatif Survei / Kualitatif Studi Kasus" 
              />
            </div>
            <div className="space-y-2">
              <Label>Variabel (Opsional)</Label>
              <Input 
                value={projectContext.variabel} 
                onChange={(e) => updateProjectContext({ variabel: e.target.value })} 
                placeholder="X: Intensitas Penggunaan, Y: Prestasi Belajar" 
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border">
          <Button onClick={() => onOpenChange(false)} className="w-full sm:w-auto">Simpan Konteks</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
