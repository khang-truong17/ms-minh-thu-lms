/**
 * Calendar model for /classes/schedule (T-072). Pure functions, no React, no Date-in-local-time:
 * every date is an ISO "YYYY-MM-DD" string and arithmetic runs in UTC, so the server, the browser
 * and the tests agree whatever the machine's time zone. Classes run in Asia/Ho_Chi_Minh (UTC+7, no DST).
 */
import type { ClassFormat, ClassItem, ClassSession, ProgramSlug } from "../mock.ts";

export type IsoDate = string;
export type DayCode = ClassSession["day"];
export type CalendarView = "day" | "3day" | "week" | "month" | "agenda";

export interface SessionEvent {
  kind: "session";
  id: string;
  classId: string;
  slug: string;
  title: string;
  format: ClassFormat;
  program: ProgramSlug;
  date: IsoDate;
  start: string;
  end: string;
  /** first lesson of the class */
  isOpening: boolean;
}

export interface OpeningEvent {
  kind: "opening";
  id: string;
  classId: string;
  slug: string;
  title: string;
  format: ClassFormat;
  program: ProgramSlug;
  date: IsoDate;
}

export type CalendarEvent = SessionEvent | OpeningEvent;

/* ---------- dates ---------- */

const MS_DAY = 86_400_000;

export function parseIso(d: IsoDate): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
  if (!m) throw new Error(`Bad ISO date: ${d}`);
  return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
}

export function toIso(ms: number): IsoDate {
  return new Date(ms).toISOString().slice(0, 10);
}

export function addDays(d: IsoDate, n: number): IsoDate {
  return toIso(parseIso(d) + n * MS_DAY);
}

export function addMonths(d: IsoDate, n: number): IsoDate {
  const x = new Date(parseIso(d));
  const day = x.getUTCDate();
  x.setUTCDate(1);
  x.setUTCMonth(x.getUTCMonth() + n);
  const last = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0)).getUTCDate();
  x.setUTCDate(Math.min(day, last));
  return toIso(x.getTime());
}

/** 2 = Monday … 7 = Saturday, 8 = Sunday (Vietnamese "Thứ 2 … Chủ nhật") */
export function dayCode(d: IsoDate): DayCode {
  const js = new Date(parseIso(d)).getUTCDay();
  return (js === 0 ? 8 : js + 1) as DayCode;
}

/** Weeks start on Monday, as in Vietnam. */
export function startOfWeek(d: IsoDate): IsoDate {
  return addDays(d, -(dayCode(d) - 2));
}

export function startOfMonth(d: IsoDate): IsoDate {
  return `${d.slice(0, 7)}-01`;
}

/** The 6 × 7 month grid (Monday first) that contains the month of `d`. */
export function monthGrid(d: IsoDate): IsoDate[][] {
  const first = startOfWeek(startOfMonth(d));
  return Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(first, w * 7 + i)));
}

/** Inclusive date range shown by a view, anchored on `d`. */
export function viewRange(view: CalendarView, d: IsoDate): { from: IsoDate; to: IsoDate } {
  switch (view) {
    case "day":
      return { from: d, to: d };
    case "3day":
      return { from: d, to: addDays(d, 2) };
    case "week":
      return { from: startOfWeek(d), to: addDays(startOfWeek(d), 6) };
    case "month": {
      const g = monthGrid(d);
      return { from: g[0][0], to: g[5][6] };
    }
    case "agenda":
      return { from: d, to: addDays(d, 27) };
  }
}

/** Where "next"/"previous" moves the anchor date. */
export function stepAnchor(view: CalendarView, d: IsoDate, dir: 1 | -1): IsoDate {
  switch (view) {
    case "day":
      return addDays(d, dir);
    case "3day":
      return addDays(d, 3 * dir);
    case "week":
      return addDays(d, 7 * dir);
    case "month":
      return addMonths(d, dir);
    case "agenda":
      return addDays(d, 28 * dir);
  }
}

export function minutes(hhmm: string): number {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) throw new Error(`Bad time: ${hhmm}`);
  return Number(m[1]) * 60 + Number(m[2]);
}

/* ---------- events ---------- */

/**
 * Weekly lessons from each class's first lesson onward, plus one "khai giảng" marker per class.
 * shortcut: classes have no end date yet, so lessons repeat forever; add `endsOn` when cô Thư sets term lengths (D-06).
 */
export function expandEvents(classes: readonly ClassItem[], from: IsoDate, to: IsoDate): CalendarEvent[] {
  const out: CalendarEvent[] = [];
  for (const c of classes) {
    if (!c.startsOn || !c.sessions?.length) continue;
    const base = { classId: c.id, slug: c.slug, title: c.name, format: c.format, program: c.programSlug };
    if (c.startsOn >= from && c.startsOn <= to) {
      out.push({ kind: "opening", id: `${c.id}@open`, date: c.startsOn, ...base });
    }
    const first = c.startsOn > from ? c.startsOn : from;
    for (let d = first; d <= to; d = addDays(d, 1)) {
      for (const s of c.sessions) {
        if (s.day !== dayCode(d)) continue;
        out.push({ kind: "session", id: `${c.id}@${d}T${s.start}`, date: d, start: s.start, end: s.end, isOpening: d === c.startsOn, ...base });
      }
    }
  }
  return out.sort(compareEvents);
}

export function compareEvents(a: CalendarEvent, b: CalendarEvent): number {
  if (a.date !== b.date) return a.date < b.date ? -1 : 1;
  const sa = a.kind === "opening" ? "" : a.start;
  const sb = b.kind === "opening" ? "" : b.start;
  if (sa !== sb) return sa < sb ? -1 : 1;
  return a.title.localeCompare(b.title);
}

export function eventsOn(events: readonly CalendarEvent[], d: IsoDate): CalendarEvent[] {
  return events.filter((e) => e.date === d);
}

/** First "khai giảng" on or after `d`, to offer a jump when the visible range is empty. */
export function nextOpening(classes: readonly ClassItem[], d: IsoDate): { date: IsoDate; classId: string } | undefined {
  return classes
    .filter((c) => c.startsOn && c.startsOn >= d)
    .map((c) => ({ date: c.startsOn!, classId: c.id }))
    .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))[0];
}

/* ---------- time-grid layout ---------- */

export interface PlacedEvent {
  event: SessionEvent;
  /** 0-based column among overlapping events */
  lane: number;
  /** how many columns the overlap cluster needs */
  lanes: number;
  /** offset and height in minutes from `dayStartMin` */
  top: number;
  height: number;
}

/**
 * Side-by-side placement for one day's timed events (Google-Calendar style):
 * overlapping events split the column width; a cluster ends when nothing overlaps it any more.
 */
export function layoutDay(events: readonly SessionEvent[], dayStartMin: number): PlacedEvent[] {
  const sorted = [...events].sort((a, b) => minutes(a.start) - minutes(b.start) || minutes(b.end) - minutes(a.end));
  const placed: PlacedEvent[] = [];
  let cluster: PlacedEvent[] = [];
  let laneEnds: number[] = [];
  let clusterEnd = -1;

  const closeCluster = () => {
    for (const p of cluster) p.lanes = laneEnds.length;
    placed.push(...cluster);
    cluster = [];
    laneEnds = [];
  };

  for (const e of sorted) {
    const s = minutes(e.start);
    const end = minutes(e.end);
    if (cluster.length && s >= clusterEnd) closeCluster();
    let lane = laneEnds.findIndex((le) => le <= s);
    if (lane === -1) {
      lane = laneEnds.length;
      laneEnds.push(end);
    } else {
      laneEnds[lane] = end;
    }
    clusterEnd = Math.max(clusterEnd, end);
    if (cluster.length === 0) clusterEnd = end;
    cluster.push({ event: e, lane, lanes: 1, top: s - dayStartMin, height: end - s });
  }
  if (cluster.length) closeCluster();
  return placed;
}

/** Hours the time grid must show: 7:00 to 22:00, widened if a lesson falls outside. */
export function gridHours(events: readonly CalendarEvent[]): { startHour: number; endHour: number } {
  let startHour = 7;
  let endHour = 22;
  for (const e of events) {
    if (e.kind !== "session") continue;
    startHour = Math.min(startHour, Math.floor(minutes(e.start) / 60));
    endHour = Math.max(endHour, Math.ceil(minutes(e.end) / 60));
  }
  return { startHour, endHour };
}

/* ---------- labels (Vietnamese; the UI passes them through t()) ---------- */

export const DAY_NAMES: Readonly<Record<DayCode, string>> = {
  2: "Thứ 2",
  3: "Thứ 3",
  4: "Thứ 4",
  5: "Thứ 5",
  6: "Thứ 6",
  7: "Thứ 7",
  8: "Chủ nhật",
};

export function dayMonth(d: IsoDate): string {
  return `${d.slice(8, 10)}/${d.slice(5, 7)}`;
}

/** "Hằng tuần vào Thứ 3, Thứ 5" */
export function recurrenceText(c: Pick<ClassItem, "sessions">): string {
  const days = [...new Set((c.sessions ?? []).map((s) => s.day))].sort((a, b) => a - b);
  return days.length ? `Hằng tuần vào ${days.map((d) => DAY_NAMES[d]).join(", ")}` : "Lịch linh hoạt";
}

/** Today in Vietnam, whatever the visitor's own time zone. */
export function todayInVietnam(now: Date = new Date()): IsoDate {
  return toIso(now.getTime() + 7 * 3_600_000);
}
