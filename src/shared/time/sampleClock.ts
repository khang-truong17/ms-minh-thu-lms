// One clock for the whole app (owner, 2026-12-11: "mọi thời gian lấy thời gian hiện hành").
// The centre is in Vietnam, so "today" is the date in Asia/Ho_Chi_Minh on both server and browser.
// Sample (mock) data was written around SAMPLE_ANCHOR; reanchorInPlace() moves every ISO date in it
// by the same number of days, so "today's lessons" stay today and "yesterday's form" stays yesterday.
// Real content dates (blog posts, testimonials, legal pages) never go through this.

export const TIME_ZONE = "Asia/Ho_Chi_Minh";
export const SAMPLE_ANCHOR = "2026-12-08";

const DAY_MS = 86_400_000;

/** "YYYY-MM-DD" of `d` in Vietnam time. */
export function todayVN(d: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** Minutes since midnight of `d` in Vietnam time. */
export function minutesOfDayVN(d: Date = new Date()): number {
  const [h, m] = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
    .format(d)
    .split(":")
    .map(Number);
  return h * 60 + m;
}

/** "YYYY-MM-DD HH:mm" of `d` in Vietnam time (the format sample records use). */
export function nowVN(d: Date = new Date()): string {
  const mins = minutesOfDayVN(d);
  return `${todayVN(d)} ${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
}

/** Whole days from date a to date b (both "YYYY-MM-DD"). */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY_MS);
}

export function addDays(isoDate: string, days: number): string {
  return new Date(Date.parse(`${isoDate}T00:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
}

const ISO_PREFIX = /^(\d{4}-\d{2}-\d{2})(?=$|[ T])/;

/** Shift the date part of every string that starts with "YYYY-MM-DD" (keeps any time / offset after it). */
export function reanchorInPlace(value: unknown, days: number): void {
  if (days === 0 || value === null || typeof value !== "object") return;
  const node = value as Record<string, unknown>;
  for (const key of Object.keys(node)) {
    const v = node[key];
    if (typeof v === "string") {
      const m = ISO_PREFIX.exec(v);
      if (m) node[key] = addDays(m[1], days) + v.slice(m[1].length);
    } else if (v && typeof v === "object") {
      reanchorInPlace(v, days);
    }
  }
}

// shortcut: computed once per module load; a server process running past midnight keeps
// yesterday's shift until it restarts. Fine for sample data; real records carry real dates.
export const SAMPLE_TODAY = todayVN();
export const SAMPLE_SHIFT_DAYS = daysBetween(SAMPLE_ANCHOR, SAMPLE_TODAY);
