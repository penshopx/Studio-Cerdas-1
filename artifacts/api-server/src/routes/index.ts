import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import { anthropicRouter } from "./anthropic/index.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/anthropic", anthropicRouter);

export default router;
