import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Wand2, User, Database, AlertCircle, TrendingDown, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { PromptOutput } from "../PromptOutput";
import { PromptBankWidget } from "../PromptBankWidget";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    title: "Minat & Bidang",
    desc: "Topik besar yang paling Anda minati atau kuasai",
    icon: Sparkles,
    color: "blue",
    placeholder: "Contoh: Saya tertarik pada digital marketing, perilaku konsumen Gen-Z, dan media sosial sebagai platform bisnis."
  },
  {
    id: 2,
    title: "Akses Data",
    desc: "Data atau narasumber yang paling mudah Anda dapatkan",
    icon: Database,
    color: "emerald",
    placeholder: "Contoh: Saya punya kenalan di agensi digital, atau bisa menyebar kuesioner ke mahasiswa di kampus saya."
  },
  {
    id: 3,
    title: "Masalah Nyata",
    desc: "Fenomena atau masalah yang Anda lihat di lapangan",
    icon: AlertCircle,
    color: "orange",
    placeholder: "Contoh: Banyak brand yang punya konten viral di TikTok, tapi angka penjualan tidak naik signifikan."
  },
  {
    id: 4,
    title: "Variabel X (Penyebab)",
    desc: "Faktor yang diduga mempengaruhi atau menyebabkan masalah",
    icon: TrendingDown,
    color: "violet",
    placeholder: "Contoh: Kualitas Konten, Intensitas Iklan, Kredibilitas Influencer"
  },
  {
    id: 5,
    title: "Variabel Y (Dampak)",
    desc: "Dampak atau hal yang ingin Anda ukur/teliti",
    icon: TrendingUp,
    color: "pink",
    placeholder: "Contoh: Keputusan Pembelian, Brand Awareness, Customer Loyalty"
  }
];

const STEP_COLORS: Record<string, string> = {
  blue: "text-blue-500",
  emerald: "text-emerald-500",
  orange: "text-orange-500",
  violet: "text-violet-500",
  pink: "text-pink-500",
};

const STEP_BG: Record<string, string> = {
  blue: "bg-blue-500",
  emerald: "bg-emerald-500",
  orange: "bg-orange-500",
  violet: "bg-violet-500",
  pink: "bg-pink-500",
};

interface WizardIdeProps {
  toolId: string;
  nextStep?: { title: string; href: string };
}

export function WizardIde({ toolId, nextStep }: WizardIdeProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    minat: "",
    akses: "",
    masalah: "",
    varX: "",
    varY: ""
  });
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [showBlueprint, setShowBlueprint] = useState(false);
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const getFieldValue = (step: number) => {
    const keys = ['minat', 'akses', 'masalah', 'varX', 'varY'] as const;
    return formData[keys[step - 1]];
  };
  const setFieldValue = (step: number, val: string) => {
    const keys = ['minat', 'akses', 'masalah', 'varX', 'varY'] as const;
    setFormData(prev => ({ ...prev, [keys[step - 1]]: val }));
  };

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(c => c + 1);
  };
  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleGenerate = () => {
    const prompt = buildPrompt({
      role: "Anda adalah konsultan riset akademik berpengalaman yang membantu mahasiswa menemukan topik skripsi yang kuat, spesifik, dan layak teliti.",
      taskDescription: `Saya ingin menemukan topik skripsi berdasarkan bahan dasar berikut:

■ Bidang Minat: ${formData.minat}
■ Akses & Sumber Data: ${formData.akses}
■ Fenomena/Masalah di Lapangan: ${formData.masalah}
■ Variabel Independen (X / Penyebab): ${formData.varX}
■ Variabel Dependen (Y / Dampak): ${formData.varY}`,
      outputFormat: `Berikan 5 alternatif JUDUL PENELITIAN yang kuat, inovatif, dan realistis berdasarkan data di atas.

Untuk setiap alternatif, gunakan format:

═══════════════════════════════
ALTERNATIF [nomor]: [JUDUL PENELITIAN]
═══════════════════════════════
✦ Kekuatan Judul  : [mengapa judul ini kuat secara akademis]
✦ Rumusan Masalah : "Bagaimana pengaruh [X] terhadap [Y] pada [objek/populasi]?"
✦ Hipotesis Awal  : [H1 yang bisa diuji]
✦ Desain Riset    : [kuantitatif / kualitatif / mixed, dan alasan singkat]
✦ Potensi Novelty : [apa yang membedakan dari riset sejenis]

═══════════════════════════════

Setelah 5 alternatif, tambahkan:
★ REKOMENDASI TERBAIK: [judul nomor berapa dan alasannya]
★ CATATAN STRATEGI: [satu saran konkret untuk memperkuat topik pilihan]`
    });
    setGeneratedPrompt(prompt);
    setShowBlueprint(true);
  };

  const blueprintFields = [
    { icon: Sparkles, color: "blue", label: "Bidang Minat", value: formData.minat },
    { icon: Database, color: "emerald", label: "Sumber Data", value: formData.akses },
    { icon: AlertCircle, color: "orange", label: "Masalah Utama", value: formData.masalah },
    { icon: TrendingDown, color: "violet", label: "Variabel X (Bebas)", value: formData.varX },
    { icon: TrendingUp, color: "pink", label: "Variabel Y (Terikat)", value: formData.varY },
  ];

  return (
    <div className="space-y-6">
      {/* Title area */}
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">Wizard Ide Penelitian</h2>
          <p className="text-muted-foreground mt-1 text-sm">
            Jawab 5 pertanyaan untuk menemukan topik skripsi yang tepat dan layak teliti.
          </p>
        </div>

        {/* Bank Prompt Widget */}
        <div className="mb-6">
          <PromptBankWidget toolId={toolId} defaultCollapsed={true} />
        </div>

        {/* Progress Stepper */}
        <div className="relative mb-8">
          <div className="absolute top-4 left-4 right-4 h-0.5 bg-muted z-0" />
          <div
            className="absolute top-4 left-4 h-0.5 bg-primary z-0 transition-all duration-500"
            style={{ width: `calc(${((currentStep - 1) / 4) * 100}% - ${currentStep === 1 ? 0 : 8}px)` }}
          />
          <div className="relative z-10 flex justify-between">
            {steps.map(step => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.id;
              const isDone = currentStep > step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => setCurrentStep(step.id)}
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all duration-300",
                    isDone ? "bg-primary border-primary text-primary-foreground shadow-md shadow-primary/30"
                      : isActive ? cn("bg-white dark:bg-card border-primary text-primary shadow-lg shadow-primary/20", "ring-4 ring-primary/10")
                      : "bg-background border-muted text-muted-foreground"
                  )}>
                    {isDone ? "✓" : step.id}
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium hidden sm:block text-center w-16 transition-colors leading-tight",
                    isActive ? "text-primary font-bold" : "text-muted-foreground"
                  )}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Area */}
        <div className="min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              {(() => {
                const step = steps[currentStep - 1];
                const StepIcon = step.icon;
                return (
                  <div className="max-w-xl mx-auto">
                    <div className="flex items-center gap-3 mb-5">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", `bg-${step.color}-100 dark:bg-${step.color}-900/30`)}>
                        <StepIcon className={cn("w-5 h-5", STEP_COLORS[step.color])} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                        <p className="text-sm text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>

                    {currentStep <= 3 ? (
                      <Textarea
                        autoFocus
                        placeholder={step.placeholder}
                        className="min-h-[120px] bg-muted/40 focus:bg-background resize-none text-sm leading-relaxed"
                        value={getFieldValue(currentStep)}
                        onChange={e => setFieldValue(currentStep, e.target.value)}
                      />
                    ) : (
                      <div className="space-y-3">
                        <Input
                          autoFocus
                          placeholder={step.placeholder}
                          className="py-3 bg-muted/40 focus:bg-background text-sm"
                          value={getFieldValue(currentStep)}
                          onChange={e => setFieldValue(currentStep, e.target.value)}
                        />
                        <p className="text-xs text-muted-foreground">
                          💡 Boleh isi lebih dari satu variabel, pisahkan dengan koma.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-6 pt-6 border-t border-border max-w-xl mx-auto">
          <Button
            variant="ghost"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="text-muted-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>

          {currentStep < 5 ? (
            <Button
              onClick={handleNext}
              disabled={!getFieldValue(currentStep).trim()}
              className="bg-foreground text-background hover:bg-foreground/90 px-6 disabled:opacity-40"
            >
              Lanjut <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button
              onClick={handleGenerate}
              disabled={!getFieldValue(5).trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 shadow-lg shadow-primary/25 disabled:opacity-40"
            >
              <Wand2 className="w-4 h-4 mr-2" /> Racik Prompt
            </Button>
          )}
        </div>
      </div>

      {/* Research Blueprint */}
      <AnimatePresence>
        {showBlueprint && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-blue-500/5 overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-primary/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-primary/15 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-primary" />
                </div>
                <h3 className="text-sm font-bold text-foreground">Blueprint Penelitian</h3>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60 bg-primary/10 px-2 py-1 rounded-full">
                Profil Anda
              </span>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-3">
              {blueprintFields.map((field, i) => {
                const FieldIcon = field.icon;
                if (!field.value) return null;
                return (
                  <div key={i} className={cn(
                    "flex items-start gap-3 p-3 rounded-xl bg-background/60 border border-border/50",
                    i === 2 && "sm:col-span-2"
                  )}>
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5",
                      `bg-${field.color}-50 dark:bg-${field.color}-950/40`
                    )}>
                      <FieldIcon className={cn("w-4 h-4", STEP_COLORS[field.color])} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70 mb-0.5">{field.label}</p>
                      <p className="text-sm text-foreground leading-relaxed line-clamp-3">{field.value}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Prompt Output */}
      <PromptOutput
        prompt={generatedPrompt}
        toolId={toolId}
        toolTitle="Wizard Ide Penelitian"
        nextStep={nextStep}
        onComplete={() => toggleToolCompletion(toolId, true)}
      />
    </div>
  );
}
