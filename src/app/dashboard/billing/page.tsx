"use client";

import { useState } from "react";

const plans = [
  { id: "STARTER", name: "Starter", price: "$99/mo", quota: "100 escrows" },
  { id: "GROWTH", name: "Growth", price: "$499/mo", quota: "1000 escrows" },
  { id: "ENTERPRISE", name: "Enterprise", price: "$1999/mo", quota: "Unlimited" },
];

export default function BillingPage() {
  const [status, setStatus] = useState<string>("");

  async function choosePlan(plan: string) {
    setStatus("Loading checkout...");
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan }),
    });
    const json = await res.json();
    if (!res.ok) {
      setStatus(json.error || "Checkout failed");
      return;
    }
    setStatus(json.message || `Plan selected: ${plan}`);
  }

  return (
    <main className="space-y-6 text-white">
      <h1 className="text-2xl font-bold">Billing</h1>
      <p className="text-sm text-slate-300">Stripe-ready billing scaffold. Enable live checkout by setting STRIPE_SECRET_KEY.</p>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.id} className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-2xl font-bold">{plan.price}</p>
            <p className="mt-1 text-sm text-slate-300">{plan.quota}</p>
            <button
              type="button"
              onClick={() => choosePlan(plan.id)}
              className="mt-4 rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950"
            >
              Choose {plan.name}
            </button>
          </article>
        ))}
      </div>

      {status && <div className="rounded-lg border border-cyan-300/40 bg-cyan-500/10 p-3 text-cyan-100">{status}</div>}
    </main>
  );
}
