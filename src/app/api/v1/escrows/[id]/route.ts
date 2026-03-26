import { NextRequest, NextResponse } from "next/server";
import { authenticateApiKey } from "@/lib/server/apiKeyAuth";
import { getEscrowByExternalId } from "@/lib/server/escrowStore";

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const auth = await authenticateApiKey(request, "/api/v1/escrows/:id");
  if ("error" in auth) return NextResponse.json({ error: auth.error }, { status: 401 });

  const { id } = await context.params;
  const escrow = await getEscrowByExternalId(id);
  if (!escrow) return NextResponse.json({ error: "Escrow not found" }, { status: 404 });

  return NextResponse.json({ escrow });
}
