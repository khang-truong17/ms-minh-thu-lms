// T-078: FAQ search that ignores Vietnamese tone marks, so "hoc phi" finds "Học phí".

export interface Searchable {
  question: string;
  answer: string;
}

/** "Học phí đóng" → "hoc phi dong": no marks, đ → d, lower case, single spaces. */
export function foldVi(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Items whose question or answer (as shown, so pass `t` on the EN site) contains every word of the query.
 * An empty query returns every item. Question matches come before answer-only matches.
 */
export function searchFaqs<F extends Searchable>(items: readonly F[], query: string, show: (s: string) => string = (s) => s): F[] {
  const words = foldVi(query).split(" ").filter(Boolean);
  if (words.length === 0) return [...items];
  const scored = items.flatMap((item) => {
    const q = foldVi(show(item.question));
    const all = `${q} ${foldVi(show(item.answer))}`;
    if (!words.every((w) => all.includes(w))) return [];
    return [{ item, inQuestion: words.every((w) => q.includes(w)) }];
  });
  return scored.sort((a, b) => Number(b.inQuestion) - Number(a.inQuestion)).map((s) => s.item);
}
