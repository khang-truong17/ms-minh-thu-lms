// Ctrl/⌘+K quick search over Studio pages, students and classes (pattern from admin templates such as Sneat).

export type SearchKind = "PAGE" | "STUDENT" | "CLASS";

export interface SearchEntry {
  kind: SearchKind;
  label: string;
  sub?: string;
  href: string;
}

/** Lowercase, no Vietnamese tone marks, đ→d: "Trần Đức" and "tran duc" compare equal. */
export function fold(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

/** Every word of the query must appear; labels that start with the query rank first. */
export function searchEntries(entries: readonly SearchEntry[], query: string, limit = 8): SearchEntry[] {
  const q = fold(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  const hits: { e: SearchEntry; score: number }[] = [];
  for (const e of entries) {
    const label = fold(e.label);
    const hay = `${label} ${fold(e.sub ?? "")}`;
    if (!words.every((w) => hay.includes(w))) continue;
    hits.push({ e, score: label.startsWith(q) ? 0 : label.includes(q) ? 1 : 2 });
  }
  return hits
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((h) => h.e);
}
