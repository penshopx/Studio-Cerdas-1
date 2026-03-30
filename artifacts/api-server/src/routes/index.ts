import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import { anthropicRouter } from "./anthropic/index.js";
import { authRouter } from "./auth.js";
import { paymentsRouter } from "./payments.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/anthropic", anthropicRouter);
router.use(authRouter);
router.use(paymentsRouter);

export default router;
