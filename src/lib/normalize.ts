/**
 * Normalize a name for comparison: lowercase, strip diacritics, trim, collapse spaces.
 */
export function normalizeName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

/**
 * Find the canonical participant name matching an input (accent/case insensitive).
 */
export function findParticipant(
  input: string,
  participants: readonly string[],
): string | undefined {
  const needle = normalizeName(input);
  if (!needle) return undefined;
  return participants.find((p) => normalizeName(p) === needle);
}
