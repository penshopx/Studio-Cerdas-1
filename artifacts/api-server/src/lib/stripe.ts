import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not configured. Connect Stripe to enable payments.");
    }
    _stripe = new Stripe(key, { apiVersion: "2025-04-30.basil" });
  }
  return _stripe;
}

export function isStripeEnabled(): boolean {
  return !!process.env.STRIPE_SECRET_KEY;
}

export const PLAN_PRICE_IDS: Record<string, string | undefined> = {
  mahasiswa: process.env.STRIPE_PRICE_MAHASISWA,
  pro: process.env.STRIPE_PRICE_PRO,
  advance: process.env.STRIPE_PRICE_ADVANCE,
  corporate: process.env.STRIPE_PRICE_CORPORATE,
};

export const PLAN_LABELS: Record<string, string> = {
  trial: "Trial (7 Hari)",
  mahasiswa: "Mahasiswa",
  pro: "Pro",
  advance: "Advance",
  corporate: "Corporate",
};

export const PAID_PLANS = ["mahasiswa", "pro", "advance", "corporate"] as const;
