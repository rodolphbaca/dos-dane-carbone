import { NextResponse } from "next/server";
import { lookupRecipient } from "@/lib/draw";
import { findParticipant, normalizeName } from "@/lib/normalize";
import { PARTICIPANTS } from "@/lib/participants";
import {
  DRAW_LOCK_COOKIE,
  createDrawLockToken,
  drawLockCookieOptions,
  getCookieValue,
  readDrawLockToken,
} from "@/lib/draw-lock";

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
 * After a successful reveal, a signed cookie locks this browser to that giver
 * so a second different first name cannot be queried on the same device.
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

  const existingLock = readDrawLockToken(
    getCookieValue(request.headers.get("cookie"), DRAW_LOCK_COOKIE),
    seed,
  );

  if (
    existingLock &&
    normalizeName(existingLock) !== normalizeName(name)
  ) {
    return NextResponse.json(
      {
        error:
          "Sur cet appareil, un destinataire a déjà été révélé. Tu ne peux pas tester un autre prénom.",
      },
      { status: 403 },
    );
  }

  const giver = findParticipant(name, PARTICIPANTS);
  if (!giver) {
    return NextResponse.json(
      { error: "Ce prénom ne fait pas partie du tirage." },
      { status: 404 },
    );
  }

  const result = lookupRecipient(seed, giver);

  if ("error" in result) {
    return NextResponse.json(
      { error: "Le tirage n’est pas disponible pour le moment." },
      { status: 503 },
    );
  }

  const response = NextResponse.json({ recipient: result.recipient });
  const secure =
    request.headers.get("x-forwarded-proto") === "https" ||
    new URL(request.url).protocol === "https:";

  response.cookies.set(
    DRAW_LOCK_COOKIE,
    createDrawLockToken(giver, seed),
    drawLockCookieOptions(secure),
  );

  return response;
}
