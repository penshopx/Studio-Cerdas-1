import { useState } from "react";
import { CheckSquare, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PromptOutput } from "../PromptOutput";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";

export function EvaluasiRubrik({ toolId }: { toolId: string }) {
  const [teks, setTeks] = useState("");
  const [aspek, setAspek] = useState("komprehensif");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const handleGenerate = () => {
    const prompt = buildPrompt({
      taskDescription: `Tolong evaluasi kutipan teks akademis/draf berikut secara objektif dan berikan kritik yang membangun.
Aspek yang difokuskan: ${aspek.toUpperCase()}

[KUTIPAN TEKS]
"${teks}"
`,
      outputFormat: `Berikan evaluasi dengan format berikut:
1. SKOR (1-10): [Angka]
2. KEKUATAN: Sebutkan 2-3 poin kuat dari teks ini.
3. KELEMAHAN: Sebutkan area yang tidak jelas, tidak logis, atau kurang referensi.
4. REVISI SUGGESTION: Berikan paragraf alternatif yang sudah diperbaiki agar lebih tajam dan akademis.`
    });
    setGeneratedPrompt(prompt);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border-2 border-indigo-100 dark:border-indigo-900/50 shadow-md rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground">Evaluasi & Review Teks</h2>
            <p className="text-muted-foreground">Dapatkan feedback objektif seperti dari dosen penguji.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Aspek Evaluasi</Label>
            <Select value={aspek} onValueChange={setAspek}>
              <SelectTrigger className="w-full bg-background">
                <SelectValue placeholder="Pilih Aspek" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="komprehensif">Komprehensif (Semua Aspek)</SelectItem>
                <SelectItem value="logika_alur">Logika & Alur Argumen</SelectItem>
                <SelectItem value="gaya_bahasa">Gaya Bahasa Akademis</SelectItem>
                <SelectItem value="sitasi_referensi">Penggunaan Referensi/Literatur</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="flex justify-between items-center">
              <span>Paste Teks / Draf Anda</span>
              <span className="text-xs text-muted-foreground font-normal">Max 1000 kata disarankan</span>
            </Label>
            <Textarea
              placeholder="Paste paragraf latar belakang, tinjauan pustaka, atau pembahasan di sini..."
              value={teks}
              onChange={e => setTeks(e.target.value)}
              className="min-h-[200px] bg-muted/30 focus:bg-background resize-y font-serif text-base"
            />
          </div>
        </div>

        <div className="mt-8 flex justify-between items-center">
          <div className="flex items-center text-amber-600 text-sm bg-amber-50 px-3 py-1.5 rounded-md">
            <AlertCircle className="w-4 h-4 mr-2" /> Reviewer AI bertindak sangat kritis.
          </div>
          <Button 
            onClick={handleGenerate} 
            disabled={teks.length < 50}
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20"
          >
            Minta Review AI
          </Button>
        </div>
      </div>

      <PromptOutput prompt={generatedPrompt} onComplete={() => toggleToolCompletion(toolId, true)} />
    </div>
  );
}
