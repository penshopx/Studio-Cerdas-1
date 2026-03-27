import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { PromptOutput } from "../PromptOutput";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";

const steps = [
  { id: 1, title: "Minat / Bidang", desc: "Apa topik besar yang Anda sukai?" },
  { id: 2, title: "Akses Data", desc: "Data apa yang mudah Anda dapatkan?" },
  { id: 3, title: "Masalah", desc: "Masalah nyata apa yang terjadi di lapangan?" },
  { id: 4, title: "Variabel X", desc: "Apa faktor penyebabnya?" },
  { id: 5, title: "Variabel Y", desc: "Apa dampak atau hal yang dipengaruhi?" }
];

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
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(c => c + 1);
  };
  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  const handleGenerate = () => {
    const prompt = buildPrompt({
      taskDescription: `Saya ingin mencari ide judul skripsi yang spesifik dan layak teliti. Berikut adalah bahan dasar saya:
- Bidang minat: ${formData.minat}
- Akses data termudah: ${formData.akses}
- Fenomena/masalah yang saya lihat: ${formData.masalah}
- Faktor penyebab yang diduga (Variabel Independen): ${formData.varX}
- Dampak yang diamati (Variabel Dependen): ${formData.varY}

Tolong berikan 5 alternatif JUDUL PENELITIAN yang kuat, inovatif, namun realistis berdasarkan data di atas.`,
      outputFormat: `Untuk setiap alternatif judul, berikan format berikut:
1. [Judul Alternatif]
- Alasan mengapa ini kuat: ...
- Rumusan masalah utama: ...
- Pendekatan metode yang disarankan: ...`
    });
    setGeneratedPrompt(prompt);
  };

  return (
    <div className="space-y-8">
      {/* Progress Stepper */}
      <div className="relative">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 z-0" />
        <div 
          className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 z-0 transition-all duration-500"
          style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
        />
        <div className="relative z-10 flex justify-between">
          {steps.map(step => (
            <div key={step.id} className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors duration-300 ${
                currentStep >= step.id ? 'bg-primary border-primary text-white shadow-md shadow-primary/30' : 'bg-white border-muted text-muted-foreground'
              }`}>
                {step.id}
              </div>
              <span className="text-[10px] sm:text-xs font-medium mt-2 text-center w-16 sm:w-20 text-muted-foreground hidden sm:block">
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Area */}
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8 min-h-[300px] flex flex-col justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full space-y-6"
          >
            <div className="text-center space-y-2 mb-8">
              <h3 className="text-2xl font-display font-bold text-foreground">{steps[currentStep-1].title}</h3>
              <p className="text-muted-foreground">{steps[currentStep-1].desc}</p>
            </div>

            <div className="max-w-xl mx-auto w-full">
              {currentStep === 1 && (
                <Textarea 
                  autoFocus
                  placeholder="Contoh: Saya suka digital marketing, psikologi konsumen, dan media sosial."
                  className="min-h-[120px] text-lg p-4 bg-muted/50 border-muted-foreground/20 focus:bg-background"
                  value={formData.minat}
                  onChange={e => setFormData({...formData, minat: e.target.value})}
                />
              )}
              {currentStep === 2 && (
                <Textarea 
                  autoFocus
                  placeholder="Contoh: Saya punya kenalan di agensi iklan, atau saya bisa menyebar kuesioner ke mahasiswa."
                  className="min-h-[120px] text-lg p-4 bg-muted/50 border-muted-foreground/20 focus:bg-background"
                  value={formData.akses}
                  onChange={e => setFormData({...formData, akses: e.target.value})}
                />
              )}
              {currentStep === 3 && (
                <Textarea 
                  autoFocus
                  placeholder="Contoh: Banyak brand yang bikin iklan viral tapi salesnya tidak naik."
                  className="min-h-[120px] text-lg p-4 bg-muted/50 border-muted-foreground/20 focus:bg-background"
                  value={formData.masalah}
                  onChange={e => setFormData({...formData, masalah: e.target.value})}
                />
              )}
              {currentStep === 4 && (
                <Input 
                  autoFocus
                  placeholder="Contoh: Kualitas Konten Viral"
                  className="text-lg py-6 bg-muted/50 border-muted-foreground/20 focus:bg-background"
                  value={formData.varX}
                  onChange={e => setFormData({...formData, varX: e.target.value})}
                />
              )}
              {currentStep === 5 && (
                <Input 
                  autoFocus
                  placeholder="Contoh: Keputusan Pembelian"
                  className="text-lg py-6 bg-muted/50 border-muted-foreground/20 focus:bg-background"
                  value={formData.varY}
                  onChange={e => setFormData({...formData, varY: e.target.value})}
                />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center mt-12 max-w-xl mx-auto w-full">
          <Button 
            variant="ghost" 
            onClick={handlePrev} 
            disabled={currentStep === 1}
            className="text-muted-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Kembali
          </Button>
          
          {currentStep < 5 ? (
            <Button onClick={handleNext} className="bg-foreground text-background hover:bg-foreground/90 px-8">
              Lanjut <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleGenerate} className="bg-primary hover:bg-primary/90 text-white px-8 shadow-lg shadow-primary/25">
              <Wand2 className="w-4 h-4 mr-2" /> Generate Prompt
            </Button>
          )}
        </div>
      </div>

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
