import { NextRequest, NextResponse } from "next/server";

const PLAN_PRICES: Record<string, number> = {
  STARTER: 9900,
  GROWTH: 49900,
  ENTERPRISE: 199900,
};

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const plan = String(body.plan || "STARTER").toUpperCase();

  if (!PLAN_PRICES[plan]) {
    return NextResponse.json({ error: "Unsupported plan" }, { status: 400 });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      {
        mode: "stub",
        message: "Set STRIPE_SECRET_KEY to enable live Stripe checkout.",
        plan,
        amountCents: PLAN_PRICES[plan],
      },
      { status: 200 },
    );
  }

  return NextResponse.json({ mode: "stub", message: "Stripe integration scaffolded", plan, amountCents: PLAN_PRICES[plan] });
}
