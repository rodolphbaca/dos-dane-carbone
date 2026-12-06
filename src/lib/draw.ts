import {
  FORBIDDEN_PAIRS,
  PARTICIPANTS,
  type Participant,
} from "./participants";
import { findParticipant } from "./normalize";
import { createRng, hashSeed, seededShuffle } from "./seeded-rng";

export type DrawMap = Readonly<Record<string, string>>;

const forbiddenSet = new Set(
  FORBIDDEN_PAIRS.map(([a, b]) => `${a}\0${b}`),
);

function isForbidden(giver: string, recipient: string): boolean {
  return forbiddenSet.has(`${giver}\0${recipient}`);
}

/**
 * A valid assignment is a derangement that also avoids forbidden pairs.
 */
export function isValidAssignment(
  givers: readonly string[],
  recipients: readonly string[],
): boolean {
  if (givers.length !== recipients.length) return false;

  const seen = new Set<string>();
  for (let i = 0; i < givers.length; i++) {
    const giver = givers[i];
    const recipient = recipients[i];
    if (giver === recipient) return false;
    if (isForbidden(giver, recipient)) return false;
    if (seen.has(recipient)) return false;
    seen.add(recipient);
  }
  return seen.size === recipients.length;
}

/**
 * Deterministically compute a full Secret Santa mapping from SECRET_SEED.
 * The mapping is never logged by callers — only looked up per-name.
 */
export function generateDraw(seed: string): DrawMap {
  if (!seed) {
    throw new Error("SECRET_SEED is required");
  }

  const givers = [...PARTICIPANTS] as Participant[];
  const rng = createRng(hashSeed(seed));

  // With n≥7 and sparse forbidden pairs, valid derangements exist; retry until one is found.
  // Cap retries generously — failure would indicate a bug or impossible constraints.
  const maxAttempts = 10_000;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const recipients = seededShuffle(givers, rng);
    if (isValidAssignment(givers, recipients)) {
      const map: Record<string, string> = {};
      for (let i = 0; i < givers.length; i++) {
        map[givers[i]] = recipients[i];
      }
      return map;
    }
  }

  throw new Error("Unable to find a valid draw for the given seed");
}

/** Resolve a giver's recipient without exposing other assignments. */
export function lookupRecipient(
  seed: string,
  name: string,
): { recipient: string } | { error: "unknown" | "misconfigured" } {
  try {
    const giver = findParticipant(name, PARTICIPANTS);
    if (!giver) {
      return { error: "unknown" };
    }
    const map = generateDraw(seed);
    const recipient = map[giver];
    if (!recipient) {
      return { error: "misconfigured" };
    }
    return { recipient };
  } catch {
    return { error: "misconfigured" };
  }
}
