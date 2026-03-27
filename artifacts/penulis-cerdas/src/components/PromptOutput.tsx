import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

interface PromptOutputProps {
  prompt: string;
  onComplete?: () => void;
}

export function PromptOutput({ prompt, onComplete }: PromptOutputProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    if (!prompt) return;
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      if (onComplete) onComplete();
      
      toast({
        title: "Prompt Disalin!",
        description: "Silakan paste di ChatGPT, Gemini, atau Claude.",
        variant: "default",
      });

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Gagal menyalin",
        description: "Silakan seleksi teks secara manual.",
        variant: "destructive",
      });
    }
  };

  if (!prompt) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-display font-semibold text-foreground">Prompt Siap Pakai</h3>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            className="text-xs gap-1.5 border-primary/20 hover:bg-primary/5 text-primary"
            onClick={() => window.open("https://chat.openai.com", "_blank")}
          >
            <ExternalLink className="w-3.5 h-3.5" /> ChatGPT
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            className="text-xs gap-1.5 border-blue-500/20 hover:bg-blue-500/5 text-blue-600"
            onClick={() => window.open("https://gemini.google.com", "_blank")}
          >
            <ExternalLink className="w-3.5 h-3.5" /> Gemini
          </Button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-2xl blur-xl transition-all duration-300 group-hover:blur-2xl opacity-50" />
        <div className="relative bg-card border border-border/50 rounded-2xl p-4 sm:p-6 shadow-sm">
          <textarea
            readOnly
            value={prompt}
            className="w-full h-64 sm:h-80 bg-transparent resize-none focus:outline-none prompt-textarea text-foreground/80 custom-scrollbar"
            spellCheck={false}
          />
          
          <div className="absolute bottom-4 right-4 flex items-center gap-3">
            <span className="text-xs text-muted-foreground font-medium bg-background/80 px-2 py-1 rounded-md backdrop-blur-sm">
              {prompt.length} chars
            </span>
            <Button 
              onClick={handleCopy}
              className={`gap-2 transition-all duration-300 ${copied ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-primary hover:bg-primary/90'} shadow-lg`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Tersalin!" : "Copy Prompt"}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
