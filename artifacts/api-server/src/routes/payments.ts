import { Router, type IRouter, type Request, type Response } from "express";
import { db, subscriptionsTable, usersTable, paymentRequestsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { isMayarEnabled, createMayarSinglePayment, PLAN_AMOUNTS, PLAN_LABELS } from "../lib/mayar.js";

const router: IRouter = Router();

function getOrigin(req: Request): string {
  const proto = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers["x-forwarded-host"] || req.headers["host"] || "localhost";
  return `${proto}://${host}`;
}

function getBasePath(req: Request): string {
  const referer = req.headers["referer"] as string | undefined;
  if (referer) {
    try {
      const url = new URL(referer);
      const parts = url.pathname.split("/").filter(Boolean);
      if (parts.length > 0 && !parts[0].startsWith("api")) {
        return `/${parts[0]}`;
      }
    } catch {
      // ignore
    }
  }
  return "";
}

export async function ensureTrialSubscription(userId: string): Promise<void> {
  const existing = await db
    .select()
    .from(subscriptionsTable)
    .where(eq(subscriptionsTable.userId, userId))
    .limit(1);

  if (existing.length === 0) {
    const trialEndsAt = new Date();
    trialEndsAt.setDate(trialEndsAt.getDate() + 7);

    await db.insert(subscriptionsTable).values({
      userId,
      plan: "trial",
      status: "trialing",
      trialEndsAt,
    });
  }
}

router.get("/subscription", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  await ensureTrialSubscription(req.user.id);

  const [sub] = await db
    .select()
    .from(subscriptionsTable)
    .where(eq(subscriptionsTable.userId, req.user.id))
    .limit(1);

  if (!sub) {
    res.status(404).json({ error: "Subscription not found" });
    return;
  }

  const now = new Date();
  let effectivePlan = sub.plan;
  let effectiveStatus = sub.status;

  if (sub.plan === "trial" && sub.trialEndsAt && sub.trialEndsAt < now) {
    effectivePlan = "trial";
    effectiveStatus = "inactive" as any;
  }

  res.json({
    plan: effectivePlan,
    status: effectiveStatus,
    planLabel: PLAN_LABELS[effectivePlan] ?? effectivePlan,
    trialEndsAt: sub.trialEndsAt?.toISOString() ?? null,
    currentPeriodEnd: sub.currentPeriodEnd?.toISOString() ?? null,
    cancelAtPeriodEnd: sub.cancelAtPeriodEnd,
    mayarEnabled: isMayarEnabled(),
    adminWhatsapp: process.env.ADMIN_WHATSAPP ?? null,
  });
});

router.post("/payments/create-payment", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (!isMayarEnabled()) {
    res.status(503).json({ error: "Payment gateway not configured" });
    return;
  }

  const { plan } = req.body as { plan?: string };
  if (!plan || !PLAN_AMOUNTS[plan]) {
    res.status(400).json({ error: `Plan tidak valid: ${plan}` });
    return;
  }

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, req.user.id))
    .limit(1);

  const origin = getOrigin(req);
  const basePath = getBasePath(req);
  const redirectUrl = `${origin}${basePath}/studio?payment=success&plan=${plan}`;

  try {
    const payment = await createMayarSinglePayment({
      name: [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.username || "Pengguna",
      email: user?.email ?? "",
      plan,
      redirectUrl,
    });

    await db.insert(paymentRequestsTable).values({
      userId: req.user.id,
      plan: plan as any,
      amount: PLAN_AMOUNTS[plan],
      status: "pending",
      mayarPaymentId: payment.id,
      mayarPaymentLink: payment.link,
    });

    res.json({ url: payment.link, paymentId: payment.id });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: `Gagal membuat link pembayaran: ${message}` });
  }
});

router.post("/payments/mayar-webhook", async (req: Request, res: Response) => {
  const body = req.body as {
    event?: string;
    data?: {
      id?: string;
      customerEmail?: string;
      amount?: number;
    };
  };

  const eventType = body?.event;
  const paymentId = body?.data?.id;

  if (!eventType || !paymentId) {
    res.status(400).json({ error: "Invalid webhook payload" });
    return;
  }

  if (eventType === "transaction.paid" || eventType === "single_payment.paid") {
    try {
      const [payReq] = await db
        .select()
        .from(paymentRequestsTable)
        .where(eq(paymentRequestsTable.mayarPaymentId, paymentId))
        .limit(1);

      if (!payReq) {
        res.status(200).json({ received: true, note: "Payment request not found" });
        return;
      }

      await db
        .update(paymentRequestsTable)
        .set({ status: "paid" })
        .where(eq(paymentRequestsTable.mayarPaymentId, paymentId));

      const now = new Date();
      const periodEnd = new Date(now);
      periodEnd.setMonth(periodEnd.getMonth() + 1);

      await db
        .update(subscriptionsTable)
        .set({
          plan: payReq.plan,
          status: "active",
          currentPeriodStart: now,
          currentPeriodEnd: periodEnd,
          cancelAtPeriodEnd: false,
        })
        .where(eq(subscriptionsTable.userId, payReq.userId));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(500).json({ error: `Webhook handler error: ${message}` });
      return;
    }
  }

  res.status(200).json({ received: true });
});

export { router as paymentsRouter };
