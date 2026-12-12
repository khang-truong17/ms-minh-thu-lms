// Business & learning metrics for the Studio dashboard charts.
// SAMPLE DATA ONLY (shown with SampleDataBadge). Real sources are not wired yet:
// visits / landing views need an analytics tool, followers need the social channels (D-59);
// revenue = VERIFIED transactions, enrolments / completions = class records.
import { SAMPLE_TODAY } from "../../../shared/time/sampleClock.ts";
import type { StudioClass } from "../mock";

/** The 12 full months before `today` ("YYYY-MM-DD"), oldest first; the current month is not complete. */
export function lastFullMonths(today: string, n = 12): string[] {
  const [y, m] = today.split("-").map(Number);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 - n + i, 1));
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  });
}

export const MONTHS = lastFullMonths(SAMPLE_TODAY);

export const SAMPLE_METRICS = {
  websiteVisits: [820, 760, 940, 1010, 980, 1120, 1340, 1490, 1610, 1380, 1450, 1580],
  landingVisits: [310, 280, 360, 420, 390, 520, 610, 700, 820, 640, 690, 760],
  newFollowers: [42, 35, 51, 60, 48, 72, 95, 110, 128, 90, 97, 104],
  revenueVnd: [
    38_500_000, 36_000_000, 41_200_000, 44_800_000, 43_500_000, 47_000_000,
    52_600_000, 58_400_000, 61_300_000, 55_200_000, 57_800_000, 60_500_000,
  ],
  completions: [0, 4, 0, 0, 6, 3, 0, 9, 5, 0, 2, 7],
  formSubmissions: [14, 11, 16, 19, 17, 24, 30, 35, 41, 28, 31, 34],
  trialLessons: [9, 7, 10, 12, 11, 15, 19, 22, 26, 18, 20, 22],
  enrolments: [6, 5, 7, 8, 7, 10, 13, 15, 17, 12, 13, 15],
  /** % of marked attendance that was PRESENT or LATE (sample; real = attendance records) */
  attendancePct: [91, 89, 92, 93, 90, 94, 92, 95, 93, 91, 94, 95],
} as const;

/** "2026-03" -> "3/26": short and locale-neutral for axis ticks. */
export function monthLabel(ym: string): string {
  const [y, m] = ym.split("-");
  return `${Number(m)}/${y.slice(2)}`;
}

/** Axis top and ticks: 4 even steps of 1, 2, 2.5 or 5 × 10^k that cover max. */
export function niceTicks(max: number, steps = 4): number[] {
  if (max <= 0) return [0, 1];
  const raw = max / steps;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((f) => f * pow).find((s) => s >= raw) ?? 10 * pow;
  return Array.from({ length: steps + 1 }, (_, i) => Math.round(i * step * 1e6) / 1e6);
}

/** Percent change from prev to cur, or null when there is no base to compare with. */
export function pctChange(cur: number, prev: number): number | null {
  if (!prev) return null;
  return Math.round(((cur - prev) / prev) * 1000) / 10;
}

export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/** Learners in classes that have started and not finished, grouped by program. */
export function learnersByProgram(classes: readonly StudioClass[]): Record<StudioClass["program"], number> {
  const out = { KIDS: 0, SECONDARY: 0, IELTS: 0 };
  for (const c of classes) if (c.status === "RUNNING") out[c.program] += c.enrolled;
  return out;
}

/** Side-panel numbers for the main chart: total, monthly average, best month index. */
export function seriesSummary(values: readonly number[]): { total: number; avg: number; best: number } {
  const total = sum(values);
  let best = 0;
  values.forEach((v, i) => {
    if (v > values[best]) best = i;
  });
  return { total, avg: values.length ? total / values.length : 0, best };
}

/** Donut arcs as [offset, length] fractions of the circle, with a fixed gap between slices. */
export function donutSegments(values: readonly number[], gap = 0.01): { offset: number; length: number }[] {
  const total = sum(values);
  if (!total) return values.map(() => ({ offset: 0, length: 0 }));
  const shown = values.filter((v) => v > 0).length;
  const g = shown > 1 ? gap : 0;
  let at = 0;
  return values.map((v) => {
    const frac = v / total;
    const seg = { offset: at, length: v > 0 ? Math.max(frac - g, 0.002) : 0 };
    at += frac;
    return seg;
  });
}
