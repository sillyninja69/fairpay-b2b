import { NextRequest, NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/server/apiKeyAuth";
import { getEscrowByExternalId, updateEscrow } from "@/lib/server/escrowStore";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await authenticateApiKey(request, "/api/v1/escrows/:id/dispute");
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const reason = String(body.reason || "No reason provided");

  const { id } = await context.params;
  const escrow = await getEscrowByExternalId(id);
  if (!escrow) return NextResponse.json({ error: "Escrow not found" }, { status: 404 });

  const updated = await updateEscrow(id, {
    status: "DISPUTED",
    disputeReason: reason,
    aiVerdict: "Pending AI review",
  });

  return NextResponse.json({ escrow: updated });
}
