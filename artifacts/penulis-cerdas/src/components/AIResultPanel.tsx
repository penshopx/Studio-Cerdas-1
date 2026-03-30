import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Copy, Check, Download, RotateCcw, Square,
  Loader2, AlertCircle, Bot, FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import type { AIStreamPhase } from "@/hooks/use-ai-stream";
import {
  Document, Paragraph, TextRun, HeadingLevel, Packer, AlignmentType
} from "docx";

function renderMarkdown(raw: string): string {
  const lines = raw.split("\n");
  const out: string[] = [];
  let i = 0;
  let inUl = false;
  let inOl = false;

  const closeList = () => {
    if (inUl) { out.push("</ul>"); inUl = false; }
    if (inOl) { out.push("</ol>"); inOl = false; }
  };

  const inlineStyle = (s: string): string =>
    s
      .replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/`([^`]+)`/g, '<code class="bg-primary/10 px-1.5 rounded text-primary text-xs border border-primary/20 font-mono">$1</code>')
      .replace(/~~(.+?)~~/g, "<del>$1</del>");

  const isTableRow = (line: string) => line.trim().startsWith("|") && line.trim().endsWith("|");
  const isSeparatorRow = (line: string) => /^\|[\s\-:|]+\|$/.test(line.trim());

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("```")) {
      closeList();
      const lang = trimmed.slice(3).trim();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      out.push(
        `<div class="my-3 rounded-xl overflow-hidden border border-border">` +
        (lang ? `<div class="bg-muted px-3 py-1.5 text-xs text-muted-foreground font-mono border-b border-border">${lang}</div>` : "") +
        `<pre class="bg-muted/50 p-4 overflow-x-auto text-xs font-mono text-foreground whitespace-pre leading-relaxed">${codeLines.map(l => l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")).join("\n")}</pre></div>`
      );
      i++;
      continue;
    }

    if (isTableRow(trimmed)) {
      closeList();
      const headerCells = trimmed.slice(1, -1).split("|").map(c => c.trim());
      i++;
      if (i < lines.length && isSeparatorRow(lines[i].trim())) i++;
      const rows: string[][] = [];
      while (i < lines.length && isTableRow(lines[i].trim())) {
        rows.push(lines[i].trim().slice(1, -1).split("|").map(c => c.trim()));
        i++;
      }
      const th = headerCells.map(c =>
        `<th class="px-3 py-2 text-left text-xs font-semibold text-foreground bg-muted/60 border border-border">${inlineStyle(c)}</th>`
      ).join("");
      const trs = rows.map(cells => {
        const tds = cells.map((c, ci) =>
          `<td class="px-3 py-2 text-xs text-foreground/80 border border-border">${inlineStyle(cells[ci] ?? "")}</td>`
        ).join("");
        return `<tr class="even:bg-muted/20 hover:bg-primary/5 transition-colors">${tds}</tr>`;
      }).join("");
      out.push(
        `<div class="my-3 overflow-x-auto rounded-xl border border-border shadow-sm">` +
        `<table class="w-full border-collapse text-xs">` +
        `<thead><tr>${th}</tr></thead>` +
        `<tbody>${trs}</tbody>` +
        `</table></div>`
      );
      continue;
    }

    const h4 = trimmed.match(/^#{3,}\s+(.+)$/);
    const h3 = trimmed.match(/^#{2}\s+(.+)$/);
    const h2 = trimmed.match(/^#{1}\s+(.+)$/);
    if (h4) { closeList(); out.push(`<p class="font-semibold text-foreground mt-4 mb-1 text-sm">${inlineStyle(h4[1])}</p>`); i++; continue; }
    if (h3) { closeList(); out.push(`<h3 class="font-bold text-foreground mt-5 mb-1.5 text-base border-b border-border pb-1">${inlineStyle(h3[1])}</h3>`); i++; continue; }
    if (h2) { closeList(); out.push(`<h2 class="font-bold text-foreground mt-6 mb-2 text-lg">${inlineStyle(h2[1])}</h2>`); i++; continue; }

    const ulMatch = trimmed.match(/^[-*+]\s+(.+)$/);
    if (ulMatch) {
      if (inOl) { out.push("</ol>"); inOl = false; }
      if (!inUl) { out.push('<ul class="mt-2 mb-2 space-y-1 pl-1">'); inUl = true; }
      out.push(`<li class="flex gap-2 text-foreground/80 text-sm"><span class="text-primary mt-1 shrink-0">•</span><span>${inlineStyle(ulMatch[1])}</span></li>`);
      i++; continue;
    }

    const olMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (olMatch) {
      if (inUl) { out.push("</ul>"); inUl = false; }
      if (!inOl) { out.push('<ol class="mt-2 mb-2 space-y-1 pl-1 counter-reset-list">'); inOl = true; }
      out.push(`<li class="flex gap-2 text-foreground/80 text-sm"><span class="text-primary font-semibold shrink-0 min-w-[1.5rem]">${olMatch[1]}.</span><span>${inlineStyle(olMatch[2])}</span></li>`);
      i++; continue;
    }

    if (/^[-*_]{3,}$/.test(trimmed)) {
      closeList();
      out.push('<hr class="my-4 border-border" />');
      i++; continue;
    }

    if (trimmed === "") {
      closeList();
      out.push('<div class="h-2"></div>');
      i++; continue;
    }

    closeList();
    out.push(`<p class="text-foreground/80 leading-relaxed text-sm">${inlineStyle(trimmed)}</p>`);
    i++;
  }

  closeList();
  return out.join("");
}

function wordCount(text: string) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function parseInlineRuns(text: string): TextRun[] {
  const runs: TextRun[] = [];
  const re = /(\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*|`([^`]+)`|(.+?)(?=\*\*\*|\*\*|\*|`|$))/g;
  let m: RegExpExecArray | null;
  let lastIndex = 0;
  while ((m = re.exec(text)) !== null) {
    if (m[2]) runs.push(new TextRun({ text: m[2], bold: true, italics: true }));
    else if (m[3]) runs.push(new TextRun({ text: m[3], bold: true }));
    else if (m[4]) runs.push(new TextRun({ text: m[4], italics: true }));
    else if (m[5]) runs.push(new TextRun({ text: m[5], font: "Courier New", size: 18 }));
    else if (m[6]) runs.push(new TextRun({ text: m[6] }));
    lastIndex = re.lastIndex;
  }
  const remainder = text.slice(lastIndex);
  if (remainder) runs.push(new TextRun({ text: remainder }));
  if (runs.length === 0) runs.push(new TextRun({ text }));
  return runs;
}

async function markdownToDocx(markdown: string, title?: string): Promise<Blob> {
  const lines = markdown.split("\n");
  const children: (Paragraph | Table)[] = [];

  if (title) {
    children.push(new Paragraph({
      text: title,
      heading: HeadingLevel.TITLE,
      spacing: { after: 240 },
    }));
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith("# ")) {
      children.push(new Paragraph({ text: trimmed.slice(2), heading: HeadingLevel.HEADING_1, spacing: { before: 320, after: 120 } }));
    } else if (trimmed.startsWith("## ")) {
      children.push(new Paragraph({ text: trimmed.slice(3), heading: HeadingLevel.HEADING_2, spacing: { before: 280, after: 100 } }));
    } else if (trimmed.startsWith("### ")) {
      children.push(new Paragraph({ text: trimmed.slice(4), heading: HeadingLevel.HEADING_3, spacing: { before: 200, after: 80 } }));
    } else if (trimmed.startsWith("#### ")) {
      children.push(new Paragraph({ children: [new TextRun({ text: trimmed.slice(5), bold: true })], spacing: { before: 160, after: 60 } }));
    } else if (trimmed.match(/^[-*+]\s+/)) {
      children.push(new Paragraph({
        children: parseInlineRuns(trimmed.replace(/^[-*+]\s+/, "")),
        bullet: { level: 0 },
        spacing: { after: 60 },
      }));
    } else if (trimmed.match(/^\d+[.)]\s+/)) {
      children.push(new Paragraph({
        children: parseInlineRuns(trimmed.replace(/^\d+[.)]\s+/, "")),
        numbering: { reference: "default-numbering", level: 0 },
        spacing: { after: 60 },
      }));
    } else if (trimmed === "" || /^[-*_]{3,}$/.test(trimmed)) {
      children.push(new Paragraph({ text: "", spacing: { after: 120 } }));
    } else {
      children.push(new Paragraph({
        children: parseInlineRuns(trimmed),
        spacing: { after: 100 },
      }));
    }
    i++;
  }

  const doc = new Document({
    numbering: {
      config: [{
        reference: "default-numbering",
        levels: [{ level: 0, format: "decimal", text: "%1.", alignment: AlignmentType.LEFT }],
      }],
    },
    sections: [{ children }],
  });

  return await Packer.toBlob(doc);
}

function readingTime(words: number) {
  const mins = Math.ceil(words / 200);
  return mins <= 1 ? "< 1 menit" : `~${mins} menit`;
}

interface AIResultPanelProps {
  result: string;
  phase: AIStreamPhase;
  error: string | null;
  agentLabel: string;
  onReset: () => void;
  onStop?: () => void;
  toolTitle?: string;
}

export function AIResultPanel({
  result, phase, error, agentLabel, onReset, onStop, toolTitle
}: AIResultPanelProps) {
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const isLoading = phase === 'creating' || phase === 'streaming';
  const isDone = phase === 'done';
  const isError = phase === 'error';
  const hasContent = result.length > 0;

  const words = wordCount(result);

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch { /* ignore */ }
  };

  const handleDownload = async () => {
    if (!result) return;
    const slug = toolTitle
      ? toolTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
      : "hasil-ai";
    try {
      const blob = await markdownToDocx(result, toolTitle);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug}.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      const blob = new Blob([result], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${slug}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  if (phase === 'idle') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35 }}
        className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-border bg-muted/30">
          <div className="flex items-center gap-2.5">
            <div className={cn(
              "w-7 h-7 rounded-lg flex items-center justify-center text-white shrink-0",
              isLoading ? "bg-primary animate-pulse" : isDone ? "bg-emerald-500" : "bg-destructive"
            )}>
              {isLoading
                ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                : isDone
                  ? <Bot className="w-3.5 h-3.5" />
                  : <AlertCircle className="w-3.5 h-3.5" />
              }
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">
                {isLoading
                  ? (phase === 'creating' ? "Memulai sesi AI…" : `${agentLabel} sedang menulis…`)
                  : isDone
                    ? `Selesai · ${agentLabel}`
                    : "Terjadi Kesalahan"
                }
              </p>
              {isDone && hasContent && (
                <p className="text-[10px] text-muted-foreground">
                  {words.toLocaleString('id-ID')} kata · Baca {readingTime(words)}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {isLoading && onStop && (
              <Button
                variant="ghost" size="sm"
                className="h-7 text-xs gap-1.5 text-muted-foreground hover:text-destructive"
                onClick={onStop}
              >
                <Square className="w-3 h-3 fill-current" /> Stop
              </Button>
            )}
            {(isDone || isError) && (
              <Button
                variant="ghost" size="sm"
                className="h-7 text-xs gap-1.5 text-muted-foreground"
                onClick={onReset}
              >
                <RotateCcw className="w-3 h-3" /> Ulang
              </Button>
            )}
            {isDone && hasContent && (
              <>
                <Button
                  variant="ghost" size="sm"
                  className="h-7 text-xs gap-1.5 text-muted-foreground hover:text-foreground"
                  onClick={handleDownload}
                >
                  <FileText className="w-3 h-3" /> Unduh .docx
                </Button>
                <Button
                  size="sm"
                  className={cn(
                    "h-7 text-xs gap-1.5 transition-all duration-300",
                    copied
                      ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                      : "bg-primary hover:bg-primary/90 text-primary-foreground"
                  )}
                  onClick={handleCopy}
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? "Tersalin!" : "Copy"}
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 min-h-[80px]" ref={resultRef}>
          {isError && (
            <div className="flex items-start gap-3 text-destructive">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">Gagal menjalankan AI</p>
                <p className="text-xs text-muted-foreground mt-0.5">{error}</p>
              </div>
            </div>
          )}

          {!isError && !hasContent && isLoading && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm py-2">
              <div className="flex gap-1">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-primary"
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.1, 0.8] }}
                    transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
              <span className="text-xs">AI sedang menyusun jawaban…</span>
            </div>
          )}

          {hasContent && (
            <div
              className="prose-sm max-w-none"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(result) }}
            />
          )}

          {phase === 'streaming' && hasContent && (
            <span className="inline-block w-0.5 h-4 bg-primary animate-pulse ml-0.5 align-middle" />
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
