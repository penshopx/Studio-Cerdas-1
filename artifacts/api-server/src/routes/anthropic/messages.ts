import { Router } from "express";
import { db } from "@workspace/db";
import { conversations, messages } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { anthropic } from "@workspace/integrations-anthropic-ai";
import { ai as geminiAi } from "@workspace/integrations-gemini-ai";
import { openrouter } from "@workspace/integrations-openrouter-ai";
import {
  ORCHESTRATOR_SYSTEM_PROMPT,
  getSpecialistSystemPrompt,
  APP_KNOWLEDGE,
} from "./system-knowledge.js";
import { getAgentSystemPrompt } from "./agent-prompts.js";

const router = Router({ mergeParams: true });

const CHAESA_DIRECT_SYSTEM = `Kamu adalah Chaesa, AI helpdesk untuk Studio Penulis Cerdas — platform penulisan akademik dan fiksi untuk mahasiswa dan penulis Indonesia.

${APP_KNOWLEDGE}

Panduan menjawab:
- Selalu gunakan bahasa Indonesia yang natural dan ramah
- Berikan jawaban yang konkret, terstruktur, dan langsung berguna
- Jika user bertanya tentang tool/fitur, jelaskan cara pakainya step-by-step
- Gunakan bullet points dan heading untuk jawaban panjang
- Rekomendasikan tool yang tepat untuk kebutuhan user
- Sarankan langkah selanjutnya yang relevan`;

router.get("/", async (req, res) => {
  const id = parseInt((req.params as { id: string }).id);
  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);
  res.json(msgs);
});

router.post("/", async (req, res) => {
  const id = parseInt((req.params as { id: string }).id);
  const content = req.body?.content as string | undefined;
  if (!content || typeof content !== "string") {
    res.status(400).json({ error: "content required" });
    return;
  }

  const [conv] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Conversation not found" });
    return;
  }

  const model = conv.model ?? "claude-sonnet-4-6";

  await db.insert(messages).values({ conversationId: id, role: "user", content });

  const history = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);

  const chatHistory = history.slice(0, -1).map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.flushHeaders();

  const sendEvent = (data: object) => {
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  };

  try {
    if (conv.agentId) {
      await handleAgentDirect(conv.agentId, model, chatHistory, content, id, sendEvent, res);
    } else if (model.startsWith("claude-")) {
      await handleAnthropic(model, chatHistory, content, id, sendEvent, res);
    } else if (model.startsWith("gemini-")) {
      await handleGemini(model, chatHistory, content, id, sendEvent, res);
    } else {
      await handleOpenRouter(model, chatHistory, content, id, sendEvent, res);
    }
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "Unknown error";
    const isRateLimit = errMsg.toLowerCase().includes("rate limit") || errMsg.includes("429");
    sendEvent({ type: "error", message: errMsg, isRateLimit });
    res.end();
  }
});

async function handleAgentDirect(
  agentId: string,
  model: string,
  chatHistory: { role: "user" | "assistant"; content: string }[],
  userContent: string,
  convId: number,
  sendEvent: (data: object) => void,
  res: import("express").Response
) {
  const systemPrompt = getAgentSystemPrompt(agentId);
  const PAKAR_STUB = { type: "orchestrator", agent: "pakar", agentLabel: "Pakar", suggestedOptions: [], targetPath: null, targetTool: null, needsClarification: false, clarificationQuestion: null };

  if (model.startsWith("claude-")) {
    sendEvent(PAKAR_STUB);
    let fullResponse = "";
    const stream = anthropic.messages.stream({
      model,
      max_tokens: 8192,
      system: systemPrompt,
      messages: [...chatHistory, { role: "user" as const, content: userContent }],
    });
    for await (const event of stream) {
      if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
        fullResponse += event.delta.text;
        sendEvent({ type: "content", content: event.delta.text });
      }
    }
    await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });
    sendEvent({ type: "done", agent: "pakar", agentLabel: "Pakar", suggestedOptions: [], targetPath: null });
    res.end();
  } else if (model.startsWith("gemini-")) {
    const geminiMessages = [
      ...chatHistory.map((m) => ({
        role: m.role === "assistant" ? ("model" as const) : ("user" as const),
        parts: [{ text: m.content }],
      })),
      { role: "user" as const, parts: [{ text: userContent }] },
    ];
    let fullResponse = "";
    let sent = false;
    const stream = await geminiAi.models.generateContentStream({
      model,
      contents: geminiMessages,
      config: { systemInstruction: systemPrompt, maxOutputTokens: 8192 },
    });
    for await (const chunk of stream) {
      const text = chunk.text;
      if (text) {
        if (!sent) { sent = true; sendEvent(PAKAR_STUB); }
        fullResponse += text;
        sendEvent({ type: "content", content: text });
      }
    }
    if (!sent) sendEvent(PAKAR_STUB);
    await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });
    sendEvent({ type: "done", agent: "pakar", agentLabel: "Pakar", suggestedOptions: [], targetPath: null });
    res.end();
  } else {
    const orMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
      { role: "system", content: systemPrompt },
      ...chatHistory,
      { role: "user", content: userContent },
    ];
    let fullResponse = "";
    let sent = false;
    const runStream = async (attempt: number): Promise<void> => {
      let stream;
      try {
        stream = await openrouter.chat.completions.create({ model, max_tokens: 8192, messages: orMessages, stream: true });
      } catch (err: unknown) {
        const status = (err as { status?: number })?.status ?? (err as { code?: number })?.code;
        if (status === 429 && attempt < 2) { await new Promise((r) => setTimeout(r, 5000)); return runStream(attempt + 1); }
        if (status === 429) throw new Error("Batas permintaan model gratis tercapai (rate limit). Tunggu 1-2 menit lalu coba lagi, atau ganti ke model lain.");
        throw err;
      }
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content;
        if (text) {
          if (!sent) { sent = true; sendEvent(PAKAR_STUB); }
          fullResponse += text;
          sendEvent({ type: "content", content: text });
        }
      }
    };
    await runStream(1);
    if (!sent) sendEvent(PAKAR_STUB);
    await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });
    sendEvent({ type: "done", agent: "pakar", agentLabel: "Pakar", suggestedOptions: [], targetPath: null });
    res.end();
  }
}

async function handleAnthropic(
  model: string,
  chatHistory: { role: "user" | "assistant"; content: string }[],
  userContent: string,
  convId: number,
  sendEvent: (data: object) => void,
  res: import("express").Response
) {
  sendEvent({ type: "status", phase: "orchestrating" });

  const orchestratorMsg = await anthropic.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 512,
    system: ORCHESTRATOR_SYSTEM_PROMPT,
    messages: [...chatHistory, { role: "user", content: userContent }],
  });

  const orchestratorText =
    orchestratorMsg.content[0].type === "text" ? orchestratorMsg.content[0].text : "{}";

  let orchestratorResult = {
    agent: "help",
    agentLabel: "Agen Bantuan",
    needsClarification: false,
    clarificationQuestion: null as string | null,
    suggestedOptions: [] as string[],
    userIntent: userContent,
    targetTool: null as string | null,
    targetPath: null as string | null,
  };

  try {
    const jsonMatch = orchestratorText.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      orchestratorResult = { ...orchestratorResult, ...JSON.parse(jsonMatch[0]) };
    }
  } catch {}

  sendEvent({
    type: "orchestrator",
    agent: orchestratorResult.agent,
    agentLabel: orchestratorResult.agentLabel,
    suggestedOptions: orchestratorResult.suggestedOptions,
    targetPath: orchestratorResult.targetPath,
    targetTool: orchestratorResult.targetTool,
    needsClarification: orchestratorResult.needsClarification,
    clarificationQuestion: orchestratorResult.clarificationQuestion,
  });

  const specialistSystemPrompt = getSpecialistSystemPrompt(
    orchestratorResult.agent,
    orchestratorResult.userIntent
  );

  let fullResponse = "";
  const stream = anthropic.messages.stream({
    model,
    max_tokens: 8192,
    system: specialistSystemPrompt,
    messages: [...chatHistory, { role: "user" as const, content: userContent }],
  });

  for await (const event of stream) {
    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
      fullResponse += event.delta.text;
      sendEvent({ type: "content", content: event.delta.text });
    }
  }

  await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });

  sendEvent({
    type: "done",
    agent: orchestratorResult.agent,
    agentLabel: orchestratorResult.agentLabel,
    suggestedOptions: orchestratorResult.suggestedOptions,
    targetPath: orchestratorResult.targetPath,
  });
  res.end();
}

const ORCHESTRATOR_STUB = { type: "orchestrator", agent: "help", agentLabel: "Agen Bantuan", suggestedOptions: [], targetPath: null, targetTool: null } as const;

async function handleGemini(
  model: string,
  chatHistory: { role: "user" | "assistant"; content: string }[],
  userContent: string,
  convId: number,
  sendEvent: (data: object) => void,
  res: import("express").Response
) {
  const geminiMessages = [
    ...chatHistory.map((m) => ({
      role: m.role === "assistant" ? ("model" as const) : ("user" as const),
      parts: [{ text: m.content }],
    })),
    { role: "user" as const, parts: [{ text: userContent }] },
  ];

  let fullResponse = "";
  let orchestratorSent = false;

  const stream = await geminiAi.models.generateContentStream({
    model,
    contents: geminiMessages,
    config: { systemInstruction: CHAESA_DIRECT_SYSTEM, maxOutputTokens: 8192 },
  });

  for await (const chunk of stream) {
    const text = chunk.text;
    if (text) {
      if (!orchestratorSent) {
        orchestratorSent = true;
        sendEvent(ORCHESTRATOR_STUB);
      }
      fullResponse += text;
      sendEvent({ type: "content", content: text });
    }
  }

  if (!orchestratorSent) sendEvent(ORCHESTRATOR_STUB);

  await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });
  sendEvent({ type: "done", agent: "help", agentLabel: "Agen Bantuan", suggestedOptions: [], targetPath: null });
  res.end();
}

async function handleOpenRouter(
  model: string,
  chatHistory: { role: "user" | "assistant"; content: string }[],
  userContent: string,
  convId: number,
  sendEvent: (data: object) => void,
  res: import("express").Response
) {
  const orMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
    { role: "system", content: CHAESA_DIRECT_SYSTEM },
    ...chatHistory,
    { role: "user", content: userContent },
  ];

  let fullResponse = "";
  let orchestratorSent = false;

  const runStream = async (attempt: number): Promise<void> => {
    let stream;
    try {
      stream = await openrouter.chat.completions.create({
        model,
        max_tokens: 8192,
        messages: orMessages,
        stream: true,
      });
    } catch (err: unknown) {
      const status = (err as { status?: number })?.status ?? (err as { code?: number })?.code;
      if (status === 429 && attempt < 2) {
        // Wait 5 seconds then retry once
        await new Promise((r) => setTimeout(r, 5000));
        return runStream(attempt + 1);
      }
      if (status === 429) {
        throw new Error(
          "Batas permintaan model gratis tercapai (rate limit). Tunggu 1-2 menit lalu coba lagi, atau ganti ke model lain di menu atas."
        );
      }
      throw err;
    }

    for await (const chunk of stream) {
      const text = chunk.choices[0]?.delta?.content;
      if (text) {
        if (!orchestratorSent) {
          orchestratorSent = true;
          sendEvent(ORCHESTRATOR_STUB);
        }
        fullResponse += text;
        sendEvent({ type: "content", content: text });
      }
    }
  };

  await runStream(1);

  if (!orchestratorSent) sendEvent(ORCHESTRATOR_STUB);

  await db.insert(messages).values({ conversationId: convId, role: "assistant", content: fullResponse });
  sendEvent({ type: "done", agent: "help", agentLabel: "Agen Bantuan", suggestedOptions: [], targetPath: null });
  res.end();
}

export { router as messagesRouter };
