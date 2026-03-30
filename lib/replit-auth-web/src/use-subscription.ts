import { useState, useEffect, useCallback } from "react";

export interface SubscriptionInfo {
  plan: string;
  status: string;
  planLabel: string;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  mayarEnabled: boolean;
  adminWhatsapp: string | null;
}

interface SubscriptionState {
  subscription: SubscriptionInfo | null;
  isLoading: boolean;
  refetch: () => void;
  isTrialExpired: boolean;
  isActive: boolean;
  isPaid: boolean;
}

const PAID_PLANS = ["mahasiswa", "pro", "advance", "corporate"];

export function useSubscription(): SubscriptionState {
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    fetch("/api/subscription", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<SubscriptionInfo>;
      })
      .then((data) => {
        if (!cancelled) {
          setSubscription(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSubscription(null);
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [tick]);

  const isTrialExpired =
    subscription?.plan === "trial" &&
    !!subscription.trialEndsAt &&
    new Date(subscription.trialEndsAt) < new Date();

  const isActive = subscription?.status === "active" || subscription?.status === "trialing";
  const isPaid = PAID_PLANS.includes(subscription?.plan ?? "");

  return { subscription, isLoading, refetch, isTrialExpired, isActive, isPaid };
}

export async function createMayarPayment(plan: string): Promise<{ url: string } | { error: string }> {
  try {
    const res = await fetch("/api/payments/create-payment", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    return res.json() as Promise<{ url: string } | { error: string }>;
  } catch {
    return { error: "Network error" };
  }
}
