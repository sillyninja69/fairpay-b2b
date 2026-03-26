"use client";

import { useEffect, useState } from "react";

type KeyItem = {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
  lastUsedAt: string | null;
  requestsCount: number;
};

export default function ApiKeysPanel() {
  const [keys, setKeys] = useState<KeyItem[]>([]);
  const [revealed, setRevealed] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function loadKeys() {
    setError(null);
    const res = await fetch("/api/keys", { cache: "no-store" });
    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Failed to load keys");
      return;
    }
    setKeys(json.keys || []);
  }

  useEffect(() => {
    loadKeys();
  }, []);

  async function generateKey() {
    setLoading(true);
    setError(null);
    const name = prompt("API key name") || "Generated key";

    const res = await fetch("/api/keys", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    const json = await res.json();
    if (!res.ok) {
      setError(json.error || "Failed to create key");
      setLoading(false);
      return;
    }

    setRevealed(json.plainKey || null);
    await loadKeys();
    setLoading(false);
  }

  async function revoke(id: string) {
    setError(null);
    const res = await fetch(`/api/keys/${id}`, { method: "DELETE" });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(json.error || "Failed to revoke key");
      return;
    }
    await loadKeys();
  }

  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">API Keys</h1>
        <button
          type="button"
          onClick={generateKey}
          disabled={loading}
          className="rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60"
        >
          {loading ? "Generating..." : "Generate Key"}
        </button>
      </div>

      {revealed && (
        <div className="rounded-xl border border-emerald-300/30 bg-emerald-500/10 p-4 text-sm text-emerald-100">
          <div className="font-semibold">New key (shown once)</div>
          <div className="mt-2 break-all font-mono">{revealed}</div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-300/30 bg-red-500/10 p-4 text-sm text-red-100">{error}</div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-slate-900/80">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 text-slate-300">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Prefix</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3">Requests</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <tr key={k.id} className="border-b border-white/5 text-slate-100">
                <td className="px-4 py-3">{k.name}</td>
                <td className="px-4 py-3 font-mono text-xs">{k.keyPrefix}...</td>
                <td className="px-4 py-3">{new Date(k.createdAt).toLocaleString()}</td>
                <td className="px-4 py-3">{k.requestsCount}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => revoke(k.id)}
                    className="rounded-md border border-red-300/40 px-3 py-1 text-red-200"
                  >
                    Revoke
                  </button>
                </td>
              </tr>
            ))}
            {keys.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                  No keys yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
