import crypto from "crypto";
import { promises as fs } from "fs";
import path from "path";

export type ApiKeyRecord = {
  id: string;
  name: string;
  keyPrefix: string;
  keyHash: string;
  revoked: boolean;
  requestsCount: number;
  createdAt: string;
  lastUsedAt: string | null;
};

export type ApiUsageRecord = {
  id: string;
  endpoint: string;
  keyId: string;
  timestamp: string;
};

type KeyDb = {
  keys: ApiKeyRecord[];
  usage: ApiUsageRecord[];
};

const STORE_FILE = path.join(process.cwd(), "data", "keys.json");

async function ensureStore() {
  await fs.mkdir(path.dirname(STORE_FILE), { recursive: true });
  try {
    await fs.access(STORE_FILE);
  } catch {
    const seed: KeyDb = { keys: [], usage: [] };
    await fs.writeFile(STORE_FILE, JSON.stringify(seed, null, 2), "utf8");
  }
}

async function readStore(): Promise<KeyDb> {
  await ensureStore();
  const raw = await fs.readFile(STORE_FILE, "utf8");
  const parsed = JSON.parse(raw) as Partial<KeyDb>;
  return {
    keys: parsed.keys || [],
    usage: parsed.usage || [],
  };
}

async function writeStore(db: KeyDb) {
  await fs.writeFile(STORE_FILE, JSON.stringify(db, null, 2), "utf8");
}

export function newPlainApiKey(prefix = "fp_live") {
  const token = crypto.randomBytes(24).toString("hex");
  return `${prefix}_${token}`;
}

export function hashApiKey(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function listKeys() {
  const db = await readStore();
  return db.keys
    .filter((k) => !k.revoked)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function createKey(name: string) {
  const db = await readStore();
  const plainKey = newPlainApiKey();
  const record: ApiKeyRecord = {
    id: crypto.randomUUID(),
    name,
    keyPrefix: plainKey.slice(0, 18),
    keyHash: hashApiKey(plainKey),
    revoked: false,
    requestsCount: 0,
    createdAt: new Date().toISOString(),
    lastUsedAt: null,
  };

  db.keys.push(record);
  await writeStore(db);

  return { key: record, plainKey };
}

export async function revokeKey(id: string) {
  const db = await readStore();
  const target = db.keys.find((k) => k.id === id && !k.revoked);
  if (!target) return false;
  target.revoked = true;
  await writeStore(db);
  return true;
}

export async function findActiveKeyByPlainValue(plainKey: string) {
  const db = await readStore();
  const targetHash = hashApiKey(plainKey);
  return db.keys.find((k) => !k.revoked && k.keyHash === targetHash) || null;
}

export async function recordApiUsage(keyId: string, endpoint: string) {
  const db = await readStore();
  db.usage.push({
    id: crypto.randomUUID(),
    keyId,
    endpoint,
    timestamp: new Date().toISOString(),
  });

  const key = db.keys.find((k) => k.id === keyId);
  if (key) {
    key.requestsCount += 1;
    key.lastUsedAt = new Date().toISOString();
  }

  await writeStore(db);
}

export async function getUsageSummary() {
  const db = await readStore();
  return {
    totalRequests: db.usage.length,
    thisMonthRequests: db.usage.filter((u) => {
      const now = new Date();
      const t = new Date(u.timestamp);
      return t.getUTCFullYear() === now.getUTCFullYear() && t.getUTCMonth() === now.getUTCMonth();
    }).length,
  };
}
