const MAYAR_API_BASE = process.env.MAYAR_API_URL ?? "https://api.mayar.id/hl/v1";

export function isMayarEnabled(): boolean {
  return !!process.env.MAYAR_API_KEY;
}

export const PLAN_AMOUNTS: Record<string, number> = {
  mahasiswa: 49000,
  pro: 99000,
  advance: 199000,
  corporate: 299000,
};

export const PLAN_LABELS: Record<string, string> = {
  trial: "Trial (7 Hari)",
  mahasiswa: "Mahasiswa",
  pro: "Pro",
  advance: "Advance",
  corporate: "Corporate",
};

export interface MayarPaymentResult {
  id: string;
  link: string;
}

export async function createMayarSinglePayment(params: {
  name: string;
  email: string;
  plan: string;
  redirectUrl: string;
}): Promise<MayarPaymentResult> {
  const key = process.env.MAYAR_API_KEY;
  if (!key) throw new Error("MAYAR_API_KEY is not configured");

  const amount = PLAN_AMOUNTS[params.plan];
  if (!amount) throw new Error(`Unknown plan: ${params.plan}`);

  const res = await fetch(`${MAYAR_API_BASE}/single-payment`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: params.name,
      email: params.email,
      amount,
      description: `Penulis Cerdas — Paket ${PLAN_LABELS[params.plan] ?? params.plan}`,
      redirectUrl: params.redirectUrl,
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Mayar API error ${res.status}: ${text}`);
  }

  const data = await res.json() as { data: { id: string; link: string } };
  return { id: data.data.id, link: data.data.link };
}
