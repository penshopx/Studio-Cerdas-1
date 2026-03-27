import { Router } from "express";
import { conversationsRouter } from "./conversations.js";
import { messagesRouter } from "./messages.js";

const router = Router();

router.use("/conversations", conversationsRouter);
router.use("/conversations/:id/messages", messagesRouter);

export { router as anthropicRouter };
