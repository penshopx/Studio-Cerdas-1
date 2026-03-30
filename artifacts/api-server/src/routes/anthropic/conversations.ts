import { Router } from "express";
import { db } from "@workspace/db";
import { conversations, messages } from "@workspace/db/schema";
import { eq, desc } from "drizzle-orm";

const router = Router();

router.get("/", async (_req, res) => {
  const rows = await db
    .select()
    .from(conversations)
    .orderBy(desc(conversations.createdAt));
  res.json(rows);
});

router.post("/", async (req, res) => {
  const title = req.body?.title as string | undefined;
  const model = (req.body?.model as string | undefined) ?? "meta-llama/llama-3.3-70b-instruct:free";
  const agentId = (req.body?.agentId as string | undefined) ?? null;
  if (!title || typeof title !== "string") {
    res.status(400).json({ error: "title required" });
    return;
  }
  const [row] = await db
    .insert(conversations)
    .values({ title, model, agentId })
    .returning();
  res.status(201).json(row);
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [conv] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, id));
  if (!conv) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  const msgs = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, id))
    .orderBy(messages.createdAt);
  res.json({ ...conv, messages: msgs });
});

router.delete("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const result = await db
    .delete(conversations)
    .where(eq(conversations.id, id))
    .returning();
  if (!result.length) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.status(204).end();
});

export { router as conversationsRouter };
