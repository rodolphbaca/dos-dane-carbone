/**
 * Verifies draw invariants for several seeds without printing any mapping.
 * Run: npx tsx scripts/verify-draw.ts
 */

import { generateDraw, isValidAssignment } from "../src/lib/draw";
import { FORBIDDEN_PAIRS, PARTICIPANTS } from "../src/lib/participants";
import { findParticipant, normalizeName } from "../src/lib/normalize";

const forbidden = new Set(FORBIDDEN_PAIRS.map(([a, b]) => `${a}\0${b}`));

function assertInvariants(seed: string) {
  const map = generateDraw(seed);
  const givers = PARTICIPANTS as unknown as string[];
  const recipients = givers.map((g) => map[g]);

  if (!isValidAssignment(givers, recipients)) {
    throw new Error(`Invalid assignment for seed length ${seed.length}`);
  }

  if (new Set(recipients).size !== PARTICIPANTS.length) {
    throw new Error("Not a bijection");
  }

  for (const [giver, recipient] of Object.entries(map)) {
    if (giver === recipient) throw new Error("Self-assignment");
    if (forbidden.has(`${giver}\0${recipient}`)) {
      throw new Error("Forbidden pair present");
    }
  }
  // Intentionally do not print the mapping.
}

function assertDeterministic(seed: string) {
  const a = generateDraw(seed);
  const b = generateDraw(seed);
  for (const p of PARTICIPANTS) {
    if (a[p] !== b[p]) throw new Error("Non-deterministic draw");
  }
}

function assertNormalize() {
  if (normalizeName("  JÉRÉMY ") !== "jeremy") {
    throw new Error("normalizeName failed");
  }
  if (findParticipant("jeremy", PARTICIPANTS) !== "Jérémy") {
    throw new Error("findParticipant accent/case failed");
  }
  if (findParticipant("armelle", PARTICIPANTS) !== "Armelle") {
    throw new Error("findParticipant case failed");
  }
  if (findParticipant("yvann", PARTICIPANTS) !== "Yvann") {
    throw new Error("findParticipant Ruben/Yvann failed");
  }
  if (findParticipant("ruben", PARTICIPANTS) !== "Ruben") {
    throw new Error("findParticipant Ruben failed");
  }
  if (findParticipant("Inconnu", PARTICIPANTS) !== undefined) {
    throw new Error("findParticipant should miss unknown");
  }
}

const seeds = [
  "alpha",
  "beta-gamma",
  "local-dev-seed-do-not-use-in-production-2026",
  "x".repeat(64),
  "Noël-2026-famille",
];

assertNormalize();

for (const seed of seeds) {
  assertDeterministic(seed);
  assertInvariants(seed);
}

console.log(`OK — ${seeds.length} seeds validated (mappings not printed).`);
