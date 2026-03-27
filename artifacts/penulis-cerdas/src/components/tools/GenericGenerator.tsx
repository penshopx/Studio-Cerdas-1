import { useState } from "react";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PromptOutput } from "../PromptOutput";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";

interface GenericGeneratorProps {
  toolId: string;
  title: string;
  description: string;
  fields: { id: string; label: string; placeholder: string; isTextarea?: boolean }[];
  taskTemplate: (inputs: Record<string, string>) => string;
  outputFormat?: string;
}

export function GenericGenerator({ toolId, title, description, fields, taskTemplate, outputFormat }: GenericGeneratorProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const handleGenerate = () => {
    const prompt = buildPrompt({
      taskDescription: taskTemplate(inputs),
      outputFormat: outputFormat
    });
    setGeneratedPrompt(prompt);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8">
        <h2 className="text-2xl font-display font-bold text-foreground mb-2">{title}</h2>
        <p className="text-muted-foreground mb-8">{description}</p>

        <div className="space-y-6">
          {fields.map(field => (
            <div key={field.id} className="space-y-2">
              <Label className="text-base font-medium">{field.label}</Label>
              {field.isTextarea ? (
                <Textarea
                  placeholder={field.placeholder}
                  value={inputs[field.id] || ''}
                  onChange={e => setInputs({...inputs, [field.id]: e.target.value})}
                  className="min-h-[100px] bg-muted/30 focus:bg-background resize-y"
                />
              ) : (
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={inputs[field.id] || ''}
                  onChange={e => setInputs({...inputs, [field.id]: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-border flex justify-end">
          <Button 
            onClick={handleGenerate} 
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all"
          >
            <Wand2 className="w-5 h-5 mr-2" /> Racik Prompt
          </Button>
        </div>
      </div>

      <PromptOutput prompt={generatedPrompt} onComplete={() => toggleToolCompletion(toolId, true)} />
    </div>
  );
}
