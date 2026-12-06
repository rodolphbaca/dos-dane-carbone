import { NextResponse } from "next/server";
import { lookupRecipient } from "@/lib/draw";

export const runtime = "nodejs";

type DrawBody = {
  name?: unknown;
};

/**
 * POST /api/draw
 * Body: { name: string }
 * Success: { recipient: string }
 * Error: { error: string } with 4xx/5xx
 *
 * Never returns or logs the full assignment map.
 */
export async function POST(request: Request) {
  let body: DrawBody;

  try {
    body = (await request.json()) as DrawBody;
  } catch {
    return NextResponse.json(
      { error: "Requête invalide." },
      { status: 400 },
    );
  }

  if (typeof body.name !== "string") {
    return NextResponse.json(
      { error: "Indique ton prénom." },
      { status: 400 },
    );
  }

  const name = body.name.trim();
  if (!name) {
    return NextResponse.json(
      { error: "Indique ton prénom." },
      { status: 400 },
    );
  }

  const seed = process.env.SECRET_SEED;
  if (!seed) {
    return NextResponse.json(
      { error: "Le tirage n’est pas encore configuré." },
      { status: 503 },
    );
  }

  const result = lookupRecipient(seed, name);

  if ("error" in result) {
    if (result.error === "unknown") {
      return NextResponse.json(
        { error: "Ce prénom ne fait pas partie du tirage." },
        { status: 404 },
      );
    }
    return NextResponse.json(
      { error: "Le tirage n’est pas disponible pour le moment." },
      { status: 503 },
    );
  }

  return NextResponse.json({ recipient: result.recipient });
}
