import Link from "next/link";

const features = [
  {
    title: "Escrow API",
    description: "Create and manage payment escrows with a single REST call.",
  },
  {
    title: "Dispute Automation",
    description: "Route disputes into AI-assisted resolution workflows.",
  },
  {
    title: "Platform Billing",
    description: "Track usage and move from starter to enterprise plans.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="text-lg font-semibold tracking-wide">FairPay B2B</div>
          <nav className="flex gap-4 text-sm text-slate-200">
            <Link href="/docs" className="hover:text-white">Docs</Link>
            <Link href="/dashboard/api-keys" className="hover:text-white">API Keys</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-20">
        <section className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              B2B Escrow Infrastructure
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl">
              Trust and payouts API for freelance marketplaces
            </h1>
            <p className="mt-4 max-w-xl text-slate-300">
              Issue API keys, create escrows, and automate dispute handling without changing your existing marketplace UX.
            </p>
            <div className="mt-8 flex gap-3">
              <Link href="/dashboard/api-keys" className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-slate-950">
                Generate API Key
              </Link>
              <Link href="/docs" className="rounded-lg border border-white/25 px-5 py-3 font-semibold text-white">
                Read Docs
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
            <div className="text-sm text-slate-400">Quickstart</div>
            <pre className="mt-3 overflow-x-auto rounded-xl bg-black/40 p-4 text-sm text-cyan-200">{`curl -X POST /api/keys
curl -H "x-api-key: fp_live_xxx" /api/v1/escrows`}</pre>
          </div>
        </section>

        <section className="mt-16 grid gap-4 md:grid-cols-3">
          {features.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
