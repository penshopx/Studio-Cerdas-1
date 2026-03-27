import { Router } from "express";
import { db } from "@workspace/db";
import { conversations, messages } from "@workspace/db/schema";
import { eq } from "drizzle-orm";
import { anthropic } from "@workspace/integrations-anthropic-ai";
import {
  ORCHESTRATOR_SYSTEM_PROMPT,
  getSpecialistSystemPrompt,
} from "./system-knowledge.js";

const router = Router({ mergeParams: true });

router.get("/", async (req, res) => {
  const id = parseInt(req.params.id);
  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);
  res.json(msgs);
});

router.post("/", async (req, res) => {
  const id = parseInt(req.params.id);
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

  const userContent = content;

  await db.insert(messages).values({
    conversationId: id,
    role: "user",
    content: userContent,
  });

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
    sendEvent({ type: "status", phase: "orchestrating" });

    const orchestratorMsg = await anthropic.messages.create({
      model: "claude-haiku-4-5",
      max_tokens: 512,
      system: ORCHESTRATOR_SYSTEM_PROMPT,
      messages: [
        ...chatHistory,
        { role: "user", content: userContent },
      ],
    });

    const orchestratorText =
      orchestratorMsg.content[0].type === "text"
        ? orchestratorMsg.content[0].text
        : "{}";

    let orchestratorResult: {
      agent: string;
      agentLabel: string;
      needsClarification: boolean;
      clarificationQuestion: string | null;
      suggestedOptions: string[];
      userIntent: string;
      targetTool: string | null;
      targetPath: string | null;
    } = {
      agent: "help",
      agentLabel: "Agen Bantuan",
      needsClarification: false,
      clarificationQuestion: null,
      suggestedOptions: [],
      userIntent: userContent,
      targetTool: null,
      targetPath: null,
    };

    try {
      const jsonMatch = orchestratorText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        orchestratorResult = { ...orchestratorResult, ...JSON.parse(jsonMatch[0]) };
      }
    } catch {
    }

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

    const specialistMessages = [
      ...chatHistory,
      { role: "user" as const, content: userContent },
    ];

    let fullResponse = "";

    const stream = anthropic.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 8192,
      system: specialistSystemPrompt,
      messages: specialistMessages,
    });

    for await (const event of stream) {
      if (
        event.type === "content_block_delta" &&
        event.delta.type === "text_delta"
      ) {
        fullResponse += event.delta.text;
        sendEvent({ type: "content", content: event.delta.text });
      }
    }

    await db.insert(messages).values({
      conversationId: id,
      role: "assistant",
      content: fullResponse,
    });

    sendEvent({
      type: "done",
      agent: orchestratorResult.agent,
      agentLabel: orchestratorResult.agentLabel,
      suggestedOptions: orchestratorResult.suggestedOptions,
      targetPath: orchestratorResult.targetPath,
    });
    res.end();
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "Unknown error";
    sendEvent({ type: "error", message: errMsg });
    res.end();
  }
});

export { router as messagesRouter };
