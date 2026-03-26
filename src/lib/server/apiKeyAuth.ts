import { NextRequest } from "next/server";
import { findActiveKeyByPlainValue, recordApiUsage } from "@/lib/server/keyStore";

export async function authenticateApiKey(request: NextRequest, endpoint: string) {
  const key = request.headers.get("x-api-key") || "";
  if (!key) {
    return { error: "Missing x-api-key header" } as const;
  }

  const match = await findActiveKeyByPlainValue(key);
  if (!match) {
    return { error: "Invalid API key" } as const;
  }

  await recordApiUsage(match.id, endpoint);
  return { key: match } as const;
}
