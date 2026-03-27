import { useState } from "react";
import { CheckSquare, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PromptOutput } from "../PromptOutput";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const ASPEK_OPTIONS = [
  { value: "komprehensif", label: "Komprehensif (Semua Aspek)" },
  { value: "logika_alur", label: "Logika & Alur Argumen" },
  { value: "gaya_bahasa", label: "Gaya Bahasa Akademis" },
  { value: "sitasi_referensi", label: "Penggunaan Referensi/Literatur" },
  { value: "metodologi", label: "Ketepatan Metodologi" },
  { value: "kontribusi", label: "Kontribusi & Novelty" },
];

const RUBRIC_SCALE = [
  { score: 1, label: "Buruk", color: "bg-red-500", desc: "Perlu pengerjaan ulang total" },
  { score: 4, label: "Dasar", color: "bg-orange-400", desc: "Perlu perbaikan signifikan" },
  { score: 7, label: "Mahir", color: "bg-yellow-400", desc: "Cukup baik, ada ruang perbaikan" },
  { score: 9, label: "Teladan", color: "bg-emerald-500", desc: "Hampir sempurna" },
  { score: 10, label: "Luar Biasa", color: "bg-blue-500", desc: "Standar publikasi terbaik" },
];

interface EvaluasiRubrikProps {
  toolId: string;
  nextStep?: { title: string; href: string };
}

export function EvaluasiRubrik({ toolId, nextStep }: EvaluasiRubrikProps) {
  const [teks, setTeks] = useState("");
  const [aspek, setAspek] = useState("komprehensif");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const wordCount = teks.trim().split(/\s+/).filter(Boolean).length;

  const handleGenerate = () => {
    const aspekLabel = ASPEK_OPTIONS.find(a => a.value === aspek)?.label ?? aspek;
    const prompt = buildPrompt({
      role: "Anda adalah dosen penguji dan academic peer reviewer berpengalaman dengan standar publikasi internasional.",
      taskDescription: `Evaluasi kutipan teks akademis/draf berikut secara objektif dan berikan kritik yang sangat konstruktif.
Aspek utama yang difokuskan: ${aspekLabel.toUpperCase()}

[KUTIPAN TEKS YANG DIEVALUASI]
"${teks}"

Gunakan rubrik berikut untuk menentukan skor:
- Skor 1  (Buruk)        : Perlu pengerjaan ulang total
- Skor 4  (Dasar)        : Ada substansi tetapi perlu perbaikan signifikan
- Skor 7  (Mahir)        : Cukup baik, ada ruang perbaikan minor
- Skor 9  (Teladan)      : Hampir sempurna, minor polishing saja
- Skor 10 (Luar Biasa)   : Standar publikasi jurnal Scopus Q1/Q2`,
      outputFormat: `Berikan evaluasi terstruktur dengan format berikut:

═══ SKOR KESELURUHAN ═══
• Skor: [angka]/10 — [label: Buruk/Dasar/Mahir/Teladan/Luar Biasa]
• Alasan singkat skor ini: [1 kalimat]

═══ ANALISIS KEKUATAN ═══
[Sebutkan 2–3 poin kuat spesifik dari teks ini dengan sitasi kalimat yang dimaksud]

═══ KELEMAHAN KRITIS ═══
[Sebutkan 2–3 masalah utama: logika, bukti, bahasa, atau metodologi — dengan contoh spesifik dari teks]

═══ REVISI YANG DISARANKAN ═══
[Tulis ulang 1–2 kalimat/paragraf terlemah dalam versi yang sudah diperbaiki]

═══ CHECKLIST FINAL ═══
• [ ] Klaim utama didukung bukti empiris?
• [ ] Terminologi konsisten?
• [ ] Alur argumen logis dan runtut?
• [ ] Bahasa formal dan akademis?
• [ ] Referensi memadai dan relevan?`
    });
    setGeneratedPrompt(prompt);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-xl">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Evaluasi & Review Teks</h2>
            <p className="text-muted-foreground text-sm">Dapatkan feedback objektif seperti dari dosen penguji atau peer reviewer jurnal.</p>
          </div>
        </div>

        {/* Rubric scale display */}
        <div className="mb-6 p-4 bg-muted/30 rounded-xl border border-border">
          <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Skala Penilaian</p>
          <div className="flex flex-wrap gap-2">
            {RUBRIC_SCALE.map((r) => (
              <div key={r.score} className="flex items-center gap-1.5 text-xs">
                <div className={cn("w-4 h-4 rounded-full shrink-0", r.color)} />
                <span className="font-bold text-foreground">{r.score}</span>
                <span className="text-muted-foreground">{r.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {/* Aspek */}
          <div className="space-y-2">
            <Label className="font-semibold">Aspek Evaluasi</Label>
            <div className="flex flex-wrap gap-2">
              {ASPEK_OPTIONS.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setAspek(opt.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                    aspek === opt.value
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-muted/40 text-muted-foreground border-border hover:border-indigo-300"
                  )}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Text input */}
          <div className="space-y-2">
            <Label className="flex justify-between items-center font-semibold">
              <span>Paste Teks / Draf Anda</span>
              <span className={cn(
                "text-xs font-normal",
                wordCount > 800 ? "text-amber-500" : "text-muted-foreground"
              )}>
                {wordCount} kata {wordCount > 800 && "— disarankan maks 800"}
              </span>
            </Label>
            <Textarea
              placeholder="Paste paragraf latar belakang, tinjauan pustaka, metodologi, atau pembahasan di sini..."
              value={teks}
              onChange={e => setTeks(e.target.value)}
              className="min-h-[200px] bg-muted/30 focus:bg-background resize-y leading-relaxed"
            />
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex justify-between items-center">
          <div className="flex items-center text-amber-600 text-xs bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 px-3 py-1.5 rounded-lg gap-2">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>Reviewer AI bertindak sangat kritis — persis seperti penguji sidang.</span>
          </div>
          <Button
            onClick={handleGenerate}
            disabled={teks.length < 50}
            className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 font-semibold"
          >
            <CheckSquare className="w-4 h-4 mr-2" /> Minta Review AI
          </Button>
        </div>
      </div>

      <PromptOutput
        prompt={generatedPrompt}
        toolId={toolId}
        toolTitle="Evaluasi & Review Teks"
        nextStep={nextStep}
        onComplete={() => toggleToolCompletion(toolId, true)}
      />
    </div>
  );
}
