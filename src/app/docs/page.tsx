import Link from "next/link";

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-12 text-white">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">FairPay B2B API Docs</h1>
        <Link href="/dashboard/api-keys" className="rounded-lg bg-cyan-400 px-4 py-2 font-semibold text-slate-950">
          Generate API Key
        </Link>
      </div>

      <div className="space-y-5">
        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold">Base URL</h2>
          <pre className="mt-2 rounded-lg bg-black/40 p-3 text-cyan-200">https://your-domain.com/api</pre>
        </section>

        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold">Create Key</h2>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 text-cyan-200">{`POST /api/keys\n{ "name": "Production" }`}</pre>
        </section>

        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold">Use Key</h2>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 text-cyan-200">{`curl -H "x-api-key: fp_live_xxx" https://your-domain.com/api/v1/escrows`}</pre>
        </section>

        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold">Create Escrow</h2>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 text-cyan-200">{`POST /api/v1/escrows
x-api-key: fp_live_xxx
{
  "clientWallet": "client_pubkey",
  "freelancerWallet": "freelancer_pubkey",
  "amountSol": 1.25
}`}</pre>
        </section>

        <section className="rounded-2xl border border-white/10 bg-slate-900/80 p-5">
          <h2 className="text-xl font-semibold">Release / Dispute</h2>
          <pre className="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 text-cyan-200">{`POST /api/v1/escrows/{id}/release
POST /api/v1/escrows/{id}/dispute`}</pre>
        </section>
      </div>
    </main>
  );
}
