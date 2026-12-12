/**
 * "Thêm vào Google Calendar" links and .ics files for one class (T-072).
 * Times are wall-clock in Asia/Ho_Chi_Minh (UTC+7, no daylight saving), so the .ics carries a fixed VTIMEZONE.
 * Spec: RFC 5545 (VEVENT, RRULE FREQ=WEEKLY;BYDAY, TZID, line folding, text escaping).
 */
import type { ClassItem } from "../mock.ts";
import { addDays, dayCode, type DayCode } from "./calendarModel.ts";

export const TZID = "Asia/Ho_Chi_Minh";

const BYDAY: Readonly<Record<DayCode, string>> = { 2: "MO", 3: "TU", 4: "WE", 5: "TH", 6: "FR", 7: "SA", 8: "SU" };

/** One weekly series per distinct (start, end) time, since a series shares one time of day. */
export function weeklySeries(c: ClassItem): { start: string; end: string; days: DayCode[]; firstDate: string }[] {
  if (!c.startsOn || !c.sessions?.length) return [];
  const groups = new Map<string, DayCode[]>();
  for (const s of c.sessions) {
    const k = `${s.start}-${s.end}`;
    groups.set(k, [...(groups.get(k) ?? []), s.day]);
  }
  return [...groups].map(([k, days]) => {
    const [start, end] = k.split("-");
    // first date on/after startsOn that falls on one of these days
    let d = c.startsOn!;
    while (!days.includes(dayCode(d))) d = addDays(d, 1);
    return { start, end, days: [...days].sort((a, b) => a - b), firstDate: d };
  });
}

const stamp = (date: string, hhmm: string) => `${date.replaceAll("-", "")}T${hhmm.replace(":", "")}00`;

export function googleCalendarUrl(c: ClassItem, opts: { location: string; details: string }): string | undefined {
  const s = weeklySeries(c)[0];
  if (!s) return undefined;
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: c.name,
    dates: `${stamp(s.firstDate, s.start)}/${stamp(s.firstDate, s.end)}`,
    ctz: TZID,
    recur: `RRULE:FREQ=WEEKLY;BYDAY=${s.days.map((d) => BYDAY[d]).join(",")}`,
    location: opts.location,
    details: opts.details,
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

export function escapeIcsText(v: string): string {
  return v.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Fold content lines at 75 octets (UTF-8), continuation lines start with one space. */
export function foldLine(line: string): string {
  const enc = new TextEncoder();
  const parts: string[] = [];
  let cur = "";
  for (const ch of line) {
    const limit = parts.length === 0 ? 75 : 74;
    if (enc.encode(cur + ch).length > limit) {
      parts.push(cur);
      cur = ch;
    } else {
      cur += ch;
    }
  }
  parts.push(cur);
  return parts.join("\r\n ");
}

export function buildIcs(c: ClassItem, opts: { location: string; details: string; dtstamp: string; uidDomain?: string }): string | undefined {
  const series = weeklySeries(c);
  if (!series.length) return undefined;
  const domain = opts.uidDomain ?? "msminhthu.local";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MS MINH THU//E-LMS//VI",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    `TZID:${TZID}`,
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0700",
    "TZOFFSETTO:+0700",
    "TZNAME:ICT",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];
  for (const s of series) {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${c.id}-${s.start.replace(":", "")}@${domain}`,
      `DTSTAMP:${opts.dtstamp}`,
      `DTSTART;TZID=${TZID}:${stamp(s.firstDate, s.start)}`,
      `DTEND;TZID=${TZID}:${stamp(s.firstDate, s.end)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${s.days.map((d) => BYDAY[d]).join(",")}`,
      `SUMMARY:${escapeIcsText(c.name)}`,
      `LOCATION:${escapeIcsText(opts.location)}`,
      `DESCRIPTION:${escapeIcsText(opts.details)}`,
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  return lines.map(foldLine).join("\r\n") + "\r\n";
}
