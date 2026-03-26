import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";

export type EscrowStatus = "CREATED" | "RELEASED" | "DISPUTED" | "RESOLVED";

export type EscrowRecord = {
  id: string;
  externalEscrowId: string;
  clientWallet: string;
  freelancerWallet: string;
  amountSol: number;
  status: EscrowStatus;
  disputeReason: string | null;
  aiVerdict: string | null;
  createdAt: string;
  updatedAt: string;
};

type EscrowDb = {
  escrows: EscrowRecord[];
};

const STORE_FILE = path.join(process.cwd(), "data", "escrows.json");

async function ensureStore() {
  await fs.mkdir(path.dirname(STORE_FILE), { recursive: true });
  try {
    await fs.access(STORE_FILE);
  } catch {
    await fs.writeFile(STORE_FILE, JSON.stringify({ escrows: [] }, null, 2), "utf8");
  }
}

async function readStore(): Promise<EscrowDb> {
  await ensureStore();
  const raw = await fs.readFile(STORE_FILE, "utf8");
  const parsed = JSON.parse(raw) as Partial<EscrowDb>;
  return { escrows: parsed.escrows || [] };
}

async function writeStore(db: EscrowDb) {
  await fs.writeFile(STORE_FILE, JSON.stringify(db, null, 2), "utf8");
}

export async function listEscrows() {
  const db = await readStore();
  return db.escrows.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function createEscrow(input: {
  clientWallet: string;
  freelancerWallet: string;
  amountSol: number;
}) {
  const db = await readStore();
  const now = new Date().toISOString();
  const item: EscrowRecord = {
    id: crypto.randomUUID(),
    externalEscrowId: `esc_${crypto.randomBytes(4).toString("hex")}`,
    clientWallet: input.clientWallet,
    freelancerWallet: input.freelancerWallet,
    amountSol: input.amountSol,
    status: "CREATED",
    disputeReason: null,
    aiVerdict: null,
    createdAt: now,
    updatedAt: now,
  };
  db.escrows.push(item);
  await writeStore(db);
  return item;
}

export async function getEscrowByExternalId(externalEscrowId: string) {
  const db = await readStore();
  return db.escrows.find((e) => e.externalEscrowId === externalEscrowId) || null;
}

export async function updateEscrow(externalEscrowId: string, patch: Partial<EscrowRecord>) {
  const db = await readStore();
  const idx = db.escrows.findIndex((e) => e.externalEscrowId === externalEscrowId);
  if (idx < 0) return null;
  db.escrows[idx] = {
    ...db.escrows[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  await writeStore(db);
  return db.escrows[idx];
}
