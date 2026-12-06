/** Canonical participant names (display form). */
export const PARTICIPANTS = [
  "Armelle",
  "Olivier",
  "Ilan",
  "Lenny",
  "Rodolph",
  "Jérémy",
  "Laurine",
  "Ruben",
  "Yvann",
] as const;

export type Participant = (typeof PARTICIPANTS)[number];

/**
 * Forbidden directed edges: neither person may draw the other.
 * Stored as ordered pairs for both directions.
 */
export const FORBIDDEN_PAIRS: ReadonlyArray<readonly [Participant, Participant]> =
  [
    ["Armelle", "Olivier"],
    ["Olivier", "Armelle"],
    ["Jérémy", "Laurine"],
    ["Laurine", "Jérémy"],
  ];
