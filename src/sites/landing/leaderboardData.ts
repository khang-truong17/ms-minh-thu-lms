import type { MascotId } from "./landingData";

/**
 * Weekly leaderboard (D-44, Human Owner 2026-12-08; supersedes the "no ranking" part of D-43).
 * Stars come from F-16.2 sources; the board resets every Monday.
 * Public landing shows SAMPLE names only. Real names/consent: D-45.
 */
export interface LeaderEntry {
  id: string;
  name: string;
  avatar: MascotId;
  stars: number;
}

export interface RankedEntry extends LeaderEntry {
  rank: number;
}

/** Most stars first; ties share a rank (1, 1, 3) and are listed by name. Bad star counts become 0. */
export function rankWeekly(entries: readonly LeaderEntry[]): RankedEntry[] {
  const clean = entries.map((e) => ({ ...e, stars: Number.isFinite(e.stars) && e.stars > 0 ? Math.floor(e.stars) : 0 }));
  clean.sort((a, b) => b.stars - a.stars || a.name.localeCompare(b.name, "vi"));
  let rank = 0;
  return clean.map((e, i) => {
    if (i === 0 || e.stars !== clean[i - 1].stars) rank = i + 1;
    return { ...e, rank };
  });
}

export const SAMPLE_WEEK_LABEL = "Tuần 2–8/12 (mẫu)";

export const SAMPLE_LEADERS: readonly LeaderEntry[] = [
  { id: "s1", name: "Bé An (mẫu)", avatar: "mimi", stars: 46 },
  { id: "s2", name: "Bé Bông (mẫu)", avatar: "lulu", stars: 52 },
  { id: "s3", name: "Bé Cún (mẫu)", avatar: "bobo", stars: 39 },
  { id: "s4", name: "Bé Dâu (mẫu)", avatar: "fifi", stars: 39 },
  { id: "s5", name: "Bé Gạo (mẫu)", avatar: "pipi", stars: 33 },
  { id: "s6", name: "Bé Hạt Tiêu (mẫu)", avatar: "coco", stars: 28 },
  { id: "s7", name: "Bé Kem (mẫu)", avatar: "mimi", stars: 24 },
  { id: "s8", name: "Bé Mít (mẫu)", avatar: "lulu", stars: 21 },
];

/** the visitor's own sample child on the landing demo: earns stars from the cheer moments and climbs the board */
export const TRY_ENTRY: LeaderEntry = { id: "you", name: "Bé nhà mình (bạn đang thử)", avatar: "coco", stars: 18 };

/** board with the visitor's sample child added at `tryStars` stars */
export function boardWithTry(leaders: readonly LeaderEntry[], tryStars: number): RankedEntry[] {
  return rankWeekly([...leaders, { ...TRY_ENTRY, stars: tryStars }]);
}
