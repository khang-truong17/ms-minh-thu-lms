/** HS-03 class board: pure helpers for seats, countdown and progress (no Date access here; callers pass today). */

export type SeatState = "full" | "few" | "open";

/** few = at most 2 seats left or the class is flagged almost_full; counts come straight from the class record (no invented urgency) */
export function seatInfo(taken: number, total: number, almostFull = false): { left: number; pct: number; state: SeatState } {
  const safeTotal = Math.max(0, total);
  const left = Math.max(0, safeTotal - Math.max(0, taken));
  const pct = safeTotal === 0 ? 0 : Math.round(((safeTotal - left) / safeTotal) * 100);
  const state: SeatState = left === 0 ? "full" : almostFull || left <= 2 ? "few" : "open";
  return { left, pct, state };
}

/** whole days from today to an ISO date (YYYY-MM-DD); null when either is missing or malformed */
export function daysUntil(startsOn: string | undefined, today: string | null): number | null {
  if (!startsOn || !today) return null;
  const a = Date.parse(`${today}T00:00:00Z`);
  const b = Date.parse(`${startsOn}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return null;
  return Math.round((b - a) / 86_400_000);
}

/** the soonest class that has not started yet */
export function nextToOpen<T extends { startsOn?: string }>(classes: readonly T[], today: string | null): T | null {
  let best: T | null = null;
  for (const c of classes) {
    const d = daysUntil(c.startsOn, today);
    if (d === null || d < 0) continue;
    if (!best || (c.startsOn ?? "") < (best.startsOn ?? "")) best = c;
  }
  return best;
}

export function progressPct(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(100, Math.max(0, Math.round((done / total) * 100)));
}
