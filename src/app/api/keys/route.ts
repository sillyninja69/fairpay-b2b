import { NextRequest, NextResponse } from "next/server";
import { createKey, listKeys } from "@/lib/server/keyStore";

export async function GET() {
  try {
    const keys = await listKeys();
    return NextResponse.json({ keys });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to list API keys";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body?.name || "Generated key").trim() || "Generated key";
    const data = await createKey(name);
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create API key";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
