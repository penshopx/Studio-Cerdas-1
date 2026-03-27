import { useState } from "react";
import { Wand2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PromptOutput } from "../PromptOutput";
import { buildPrompt } from "@/lib/prompt-engine";
import { useStudioStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface FieldDef {
  id: string;
  label: string;
  placeholder: string;
  isTextarea?: boolean;
  type?: 'text' | 'textarea' | 'select' | 'radio';
  options?: { value: string; label: string }[];
  hint?: string;
  required?: boolean;
}

interface GenericGeneratorProps {
  toolId: string;
  title: string;
  description: string;
  fields: FieldDef[];
  taskTemplate: (inputs: Record<string, string>) => string;
  outputFormat?: string;
  role?: string;
  tips?: string[];
  badge?: string;
}

export function GenericGenerator({ toolId, title, description, fields, taskTemplate, outputFormat, role, tips, badge }: GenericGeneratorProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const toggleToolCompletion = useStudioStore(s => s.toggleToolCompletion);

  const setField = (id: string, val: string) => setInputs(prev => ({ ...prev, [id]: val }));

  const handleGenerate = () => {
    const prompt = buildPrompt({
      role,
      taskDescription: taskTemplate(inputs),
      outputFormat,
    });
    setGeneratedPrompt(prompt);
  };

  const hasRequiredEmpty = fields.filter(f => f.required !== false).some(f => !inputs[f.id]?.trim());

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{title}</h2>
              <p className="text-muted-foreground mt-1">{description}</p>
            </div>
            {badge && (
              <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                {badge}
              </span>
            )}
          </div>
        </div>

        {/* Tips */}
        {tips && tips.length > 0 && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-xl border border-blue-200 dark:border-blue-800/50">
            <div className="flex items-start gap-2">
              <Info className="w-4 h-4 text-blue-500 mt-0.5 shrink-0" />
              <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                {tips.map((tip, i) => <li key={i}>{tip}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Fields */}
        <div className="space-y-5">
          {fields.map(field => (
            <div key={field.id} className="space-y-2">
              <Label className="text-sm font-semibold text-foreground">
                {field.label}
              </Label>
              {field.hint && (
                <p className="text-xs text-muted-foreground">{field.hint}</p>
              )}

              {/* Radio */}
              {field.type === 'radio' && field.options && (
                <div className="flex flex-wrap gap-2 mt-1">
                  {field.options.map(opt => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setField(field.id, opt.value)}
                      className={cn(
                        "px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-150",
                        inputs[field.id] === opt.value
                          ? "bg-primary text-primary-foreground border-primary shadow-sm"
                          : "bg-muted/40 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Select */}
              {field.type === 'select' && field.options && (
                <select
                  value={inputs[field.id] || ''}
                  onChange={e => setField(field.id, e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-muted/30 border border-border text-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                >
                  <option value="">— Pilih —</option>
                  {field.options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              )}

              {/* Textarea */}
              {(field.type === 'textarea' || field.isTextarea) && field.type !== 'radio' && field.type !== 'select' && (
                <Textarea
                  placeholder={field.placeholder}
                  value={inputs[field.id] || ''}
                  onChange={e => setField(field.id, e.target.value)}
                  className="min-h-[110px] bg-muted/30 focus:bg-background resize-y"
                />
              )}

              {/* Text input */}
              {(!field.type || field.type === 'text') && (
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={inputs[field.id] || ''}
                  onChange={e => setField(field.id, e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-muted/30 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              )}
            </div>
          ))}
        </div>

        {/* Generate Button */}
        <div className="mt-8 pt-6 border-t border-border flex justify-end">
          <Button
            onClick={handleGenerate}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all"
          >
            <Wand2 className="w-5 h-5 mr-2" /> Racik Prompt
          </Button>
        </div>
      </div>

      <PromptOutput prompt={generatedPrompt} onComplete={() => toggleToolCompletion(toolId, true)} />
    </div>
  );
}
