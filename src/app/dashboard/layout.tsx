import Link from "next/link";
import { ReactNode } from "react";

const nav = [
  { href: "/dashboard/api-keys", label: "API Keys" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/docs", label: "Docs" },
  { href: "/", label: "Home" },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-6xl gap-6 px-4 py-8">
      <aside className="hidden w-56 shrink-0 rounded-2xl border border-white/10 bg-slate-900/80 p-4 md:block">
        <div className="mb-4 border-b border-white/10 pb-2 text-sm font-semibold text-slate-300">FairPay B2B</div>
        <nav className="space-y-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-sm text-slate-100 hover:bg-slate-800">
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
