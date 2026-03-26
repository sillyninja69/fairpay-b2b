import { NextRequest, NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/server/apiKeyAuth";
import { createEscrow, listEscrows } from "@/lib/server/escrowStore";

export async function GET(request: NextRequest) {
  const auth = await authenticateApiKey(request, "/api/v1/escrows");
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: 401 });

  const escrows = await listEscrows();
  return NextResponse.json({ escrows });
}

export async function POST(request: NextRequest) {
  const auth = await authenticateApiKey(request, "/api/v1/escrows");
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const clientWallet = String(body.clientWallet || "").trim();
  const freelancerWallet = String(body.freelancerWallet || "").trim();
  const amountSol = Number(body.amountSol || 0);

  if (!clientWallet || !freelancerWallet || !amountSol) {
    return NextResponse.json({ error: "clientWallet, freelancerWallet and amountSol are required" }, { status: 400 });
  }

  const escrow = await createEscrow({ clientWallet, freelancerWallet, amountSol });
  return NextResponse.json({ escrow }, { status: 201 });
}
