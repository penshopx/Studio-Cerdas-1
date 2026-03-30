import { Router, type IRouter, type Request, type Response } from "express";
import { db, subscriptionsTable, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getStripe, isStripeEnabled, PLAN_PRICE_IDS, PLAN_LABELS } from "../lib/stripe.js";
import type Stripe from "stripe";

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
    effectiveStatus = "inactive";
  }

  res.json({
    plan: effectivePlan,
    status: effectiveStatus,
    planLabel: PLAN_LABELS[effectivePlan] ?? effectivePlan,
    trialEndsAt: sub.trialEndsAt?.toISOString() ?? null,
    currentPeriodEnd: sub.currentPeriodEnd?.toISOString() ?? null,
    cancelAtPeriodEnd: sub.cancelAtPeriodEnd,
    stripeEnabled: isStripeEnabled(),
  });
});

router.post("/payments/create-checkout-session", async (req: Request, res: Response) => {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (!isStripeEnabled()) {
    res.status(503).json({ error: "Payment gateway not configured. Please contact support." });
    return;
  }

  const { plan } = req.body as { plan?: string };
  if (!plan || !PLAN_PRICE_IDS[plan]) {
    res.status(400).json({ error: `Invalid plan or price not configured for: ${plan}` });
    return;
  }

  const priceId = PLAN_PRICE_IDS[plan];
  if (!priceId) {
    res.status(400).json({ error: `Stripe price ID not set for plan: ${plan}` });
    return;
  }

  const stripe = getStripe();
  const origin = getOrigin(req);
  const basePath = getBasePath(req);

  try {
    const [sub] = await db
      .select()
      .from(subscriptionsTable)
      .where(eq(subscriptionsTable.userId, req.user.id))
      .limit(1);

    let customerId = sub?.stripeCustomerId ?? undefined;

    if (!customerId) {
      const [user] = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, req.user.id))
        .limit(1);

      const customer = await stripe.customers.create({
        email: user?.email ?? undefined,
        name: [user?.firstName, user?.lastName].filter(Boolean).join(" ") || undefined,
        metadata: { userId: req.user.id },
      });
      customerId = customer.id;

      if (sub) {
        await db
          .update(subscriptionsTable)
          .set({ stripeCustomerId: customerId })
          .where(eq(subscriptionsTable.userId, req.user.id));
      }
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      success_url: `${origin}${basePath}/studio?payment=success&plan=${plan}`,
      cancel_url: `${origin}${basePath}/?payment=cancelled`,
      metadata: { userId: req.user.id, plan },
      subscription_data: {
        metadata: { userId: req.user.id, plan },
      },
    });

    res.json({ url: session.url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: `Failed to create checkout session: ${message}` });
  }
});

router.post(
  "/payments/webhook",
  async (req: Request, res: Response) => {
    const sig = req.headers["stripe-signature"] as string;
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      res.status(400).json({ error: "Webhook secret not configured" });
      return;
    }

    let event: Stripe.Event;
    try {
      const stripe = getStripe();
      event = stripe.webhooks.constructEvent(req.body as Buffer, sig, webhookSecret);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(400).json({ error: `Webhook signature verification failed: ${message}` });
      return;
    }

    try {
      await handleStripeEvent(event);
      res.json({ received: true });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      res.status(500).json({ error: `Webhook handler error: ${message}` });
    }
  },
);

async function handleStripeEvent(event: Stripe.Event): Promise<void> {
  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.metadata?.userId;
      const plan = session.metadata?.plan;

      if (!userId || !plan) return;

      const stripeSubscriptionId =
        typeof session.subscription === "string"
          ? session.subscription
          : session.subscription?.id;

      if (!stripeSubscriptionId) return;

      const stripe = getStripe();
      const stripeSub = await stripe.subscriptions.retrieve(stripeSubscriptionId);

      await db
        .update(subscriptionsTable)
        .set({
          plan: plan as any,
          status: "active",
          stripeSubscriptionId,
          stripePriceId: stripeSub.items.data[0]?.price.id ?? null,
          stripeCustomerId:
            typeof session.customer === "string" ? session.customer : session.customer?.id ?? null,
          currentPeriodStart: new Date(stripeSub.current_period_start * 1000),
          currentPeriodEnd: new Date(stripeSub.current_period_end * 1000),
          cancelAtPeriodEnd: stripeSub.cancel_at_period_end,
        })
        .where(eq(subscriptionsTable.userId, userId));
      break;
    }

    case "customer.subscription.updated": {
      const stripeSub = event.data.object as Stripe.Subscription;
      const userId = stripeSub.metadata?.userId;
      if (!userId) return;

      const plan = (stripeSub.metadata?.plan as any) ?? "pro";
      const statusMap: Record<string, string> = {
        active: "active",
        past_due: "past_due",
        canceled: "cancelled",
        incomplete: "incomplete",
        trialing: "active",
        incomplete_expired: "cancelled",
        unpaid: "past_due",
        paused: "inactive",
      };

      await db
        .update(subscriptionsTable)
        .set({
          plan,
          status: (statusMap[stripeSub.status] ?? "active") as any,
          currentPeriodStart: new Date(stripeSub.current_period_start * 1000),
          currentPeriodEnd: new Date(stripeSub.current_period_end * 1000),
          cancelAtPeriodEnd: stripeSub.cancel_at_period_end,
        })
        .where(eq(subscriptionsTable.userId, userId));
      break;
    }

    case "customer.subscription.deleted": {
      const stripeSub = event.data.object as Stripe.Subscription;
      const userId = stripeSub.metadata?.userId;
      if (!userId) return;

      await db
        .update(subscriptionsTable)
        .set({ plan: "trial", status: "cancelled", stripeSubscriptionId: null, cancelAtPeriodEnd: false })
        .where(eq(subscriptionsTable.userId, userId));
      break;
    }

    case "invoice.payment_failed": {
      const invoice = event.data.object as Stripe.Invoice;
      const subscriptionId =
        typeof invoice.subscription === "string"
          ? invoice.subscription
          : invoice.subscription?.id;

      if (!subscriptionId) return;

      await db
        .update(subscriptionsTable)
        .set({ status: "past_due" })
        .where(eq(subscriptionsTable.stripeSubscriptionId, subscriptionId));
      break;
    }

    default:
      break;
  }
}

export { router as paymentsRouter };
