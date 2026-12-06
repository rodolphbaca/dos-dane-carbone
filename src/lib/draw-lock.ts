import { createHmac, timingSafeEqual } from "node:crypto";

export const DRAW_LOCK_COOKIE = "ss_draw";

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 60; // 60 days

function sign(giver: string, secret: string): string {
  return createHmac("sha256", secret).update(`draw-lock:${giver}`).digest("base64url");
}

/** Create a tamper-resistant cookie value for the locked giver. */
export function createDrawLockToken(giver: string, secret: string): string {
  return `${encodeURIComponent(giver)}.${sign(giver, secret)}`;
}

/** Read the locked giver from a cookie value, or null if invalid. */
export function readDrawLockToken(
  token: string | undefined,
  secret: string,
): string | null {
  if (!token) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;

  const encoded = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  let giver: string;
  try {
    giver = decodeURIComponent(encoded);
  } catch {
    return null;
  }
  if (!giver || !signature) return null;

  const expected = sign(giver, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return null;
  }
  return giver;
}

export function drawLockCookieOptions(secure: boolean) {
  return {
    httpOnly: true,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  };
}

/** Parse Cookie header for a single name. */
export function getCookieValue(
  cookieHeader: string | null,
  name: string,
): string | undefined {
  if (!cookieHeader) return undefined;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const [rawKey, ...rest] = part.trim().split("=");
    if (rawKey === name) {
      return rest.join("=");
    }
  }
  return undefined;
}
