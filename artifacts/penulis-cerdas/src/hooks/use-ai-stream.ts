import { useState, useRef, useCallback } from "react";

export type AIStreamPhase = 'idle' | 'creating' | 'streaming' | 'done' | 'error';

interface UseAIStreamReturn {
  result: string;
  phase: AIStreamPhase;
  error: string | null;
  agentLabel: string;
  run: (prompt: string, model?: string) => Promise<void>;
  reset: () => void;
}

export function useAIStream(): UseAIStreamReturn {
  const [result, setResult] = useState("");
  const [phase, setPhase] = useState<AIStreamPhase>('idle');
  const [error, setError] = useState<string | null>(null);
  const [agentLabel, setAgentLabel] = useState("Chaesa AI");
  const abortRef = useRef<AbortController | null>(null);

  const run = useCallback(async (prompt: string, model = "claude-sonnet-4-6") => {
    if (phase === 'streaming' || phase === 'creating') return;

    abortRef.current?.abort();
    setResult("");
    setError(null);
    setAgentLabel("Chaesa AI");
    setPhase('creating');

    const abort = new AbortController();
    abortRef.current = abort;

    try {
      const convRes = await fetch("/api/anthropic/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Tool Run", model }),
        signal: abort.signal,
      });
      if (!convRes.ok) throw new Error("Gagal membuat sesi AI. Pastikan server berjalan.");
      const conv = await convRes.json() as { id: number };

      setPhase('streaming');

      const msgRes = await fetch(`/api/anthropic/conversations/${conv.id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: prompt }),
        signal: abort.signal,
      });
      if (!msgRes.ok || !msgRes.body) throw new Error("Gagal memulai streaming AI.");

      const reader = msgRes.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let isDone = false;

      while (!isDone) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (isDone) break;
          if (!line.startsWith("data:")) continue;
          try {
            const event = JSON.parse(line.slice(5).trim()) as Record<string, unknown>;
            if (event.type === "orchestrator") {
              const label = event.agentLabel as string;
              if (label) setAgentLabel(label);
            } else if (event.type === "content") {
              setResult(prev => prev + (event.content as string));
            } else if (event.type === "done") {
              setPhase('done');
              isDone = true;
            } else if (event.type === "error") {
              throw new Error((event.message as string) || "Terjadi kesalahan pada AI.");
            }
          } catch (parseErr) {
            if ((parseErr as Error).message && !(parseErr as Error).message.includes("JSON")) {
              throw parseErr;
            }
          }
        }
      }

      if (!isDone) setPhase('done');
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        setPhase('idle');
        return;
      }
      setError((err as Error).message || "Terjadi kesalahan koneksi.");
      setPhase('error');
    }
  }, [phase]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    setResult("");
    setPhase('idle');
    setError(null);
    setAgentLabel("Chaesa AI");
  }, []);

  return { result, phase, error, agentLabel, run, reset };
}
