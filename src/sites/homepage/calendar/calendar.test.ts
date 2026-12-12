import assert from "node:assert/strict";
import test from "node:test";
import { CLASSES } from "../mock.ts";
import { buildIcs, escapeIcsText, foldLine, googleCalendarUrl, weeklySeries } from "./calendarExport.ts";
import {
  addMonths,
  dayCode,
  expandEvents,
  layoutDay,
  monthGrid,
  nextOpening,
  recurrenceText,
  startOfWeek,
  stepAnchor,
  todayInVietnam,
  viewRange,
  type SessionEvent,
} from "./calendarModel.ts";

test("day codes and Monday-first weeks", () => {
  assert.equal(dayCode("2027-01-01"), 6); // Friday
  assert.equal(dayCode("2027-01-03"), 8); // Sunday
  assert.equal(startOfWeek("2027-01-03"), "2026-12-28");
  assert.equal(startOfWeek("2027-01-04"), "2027-01-04");
});

test("month grid is 6 × 7, Monday first, contains the 1st", () => {
  const g = monthGrid("2027-02-15");
  assert.equal(g.length, 6);
  assert.ok(g.every((w) => w.length === 7 && dayCode(w[0]) === 2));
  assert.ok(g.flat().includes("2027-02-01"));
});

test("month stepping clamps to the last day", () => {
  assert.equal(addMonths("2027-01-31", 1), "2027-02-28");
  assert.equal(stepAnchor("month", "2027-03-31", -1), "2027-02-28");
  assert.equal(stepAnchor("week", "2027-01-19", 1), "2027-01-26");
});

test("sample classes start on one of their own lesson days", () => {
  for (const c of CLASSES) {
    if (!c.startsOn) continue;
    assert.ok(c.sessions?.some((s) => s.day === dayCode(c.startsOn!)), c.id);
    assert.ok(c.startDate.includes(`${c.startsOn.slice(8, 10)}/${c.startsOn.slice(5, 7)}`), c.id);
  }
});

test("events: nothing before the first lesson, weekly after, one opening marker", () => {
  const kids = CLASSES.find((c) => c.id === "cls-kids-a")!;
  const ev = expandEvents([kids], "2027-01-11", "2027-01-31");
  const sessions = ev.filter((e) => e.kind === "session");
  assert.equal(sessions[0].date, "2027-01-19");
  assert.deepEqual(sessions.map((e) => e.date), ["2027-01-19", "2027-01-21", "2027-01-26", "2027-01-28"]);
  assert.equal(ev.filter((e) => e.kind === "opening").length, 1);
  assert.ok((sessions[0] as SessionEvent).isOpening);
  // flexible 1–1 class has no events
  assert.equal(expandEvents(CLASSES.filter((c) => c.format === "1-1"), "2027-01-01", "2027-03-01").length, 0);
});

test("week view range and next opening", () => {
  assert.deepEqual(viewRange("week", "2027-01-21"), { from: "2027-01-18", to: "2027-01-24" });
  assert.equal(nextOpening(CLASSES, "2026-12-10")?.date, "2027-01-19");
});

test("overlapping lessons share the column; separate ones take full width", () => {
  const mk = (id: string, start: string, end: string): SessionEvent => ({
    kind: "session", id, classId: id, slug: id, title: id, format: "Offline", program: "kids", date: "2027-01-19", start, end, isOpening: false,
  });
  const placed = layoutDay([mk("a", "08:00", "09:30"), mk("b", "09:00", "10:00"), mk("c", "11:00", "12:00")], 7 * 60);
  const by = Object.fromEntries(placed.map((p) => [p.event.id, p]));
  assert.equal(by.a.lanes, 2);
  assert.equal(by.b.lanes, 2);
  assert.notEqual(by.a.lane, by.b.lane);
  assert.equal(by.c.lanes, 1);
  assert.equal(by.a.top, 60);
  assert.equal(by.a.height, 90);
});

test("recurrence text and Vietnam today", () => {
  assert.equal(recurrenceText(CLASSES[0]), "Hằng tuần vào Thứ 3, Thứ 5");
  assert.equal(todayInVietnam(new Date("2026-12-10T18:30:00Z")), "2026-12-11");
});

test("Google Calendar link: weekly rule, local wall-clock time, Vietnam zone", () => {
  const url = new URL(googleCalendarUrl(CLASSES[0], { location: "Xã An Phước, Đồng Nai", details: "x" })!);
  assert.equal(url.searchParams.get("dates"), "20270119T080000/20270119T093000");
  assert.equal(url.searchParams.get("ctz"), "Asia/Ho_Chi_Minh");
  assert.equal(url.searchParams.get("recur"), "RRULE:FREQ=WEEKLY;BYDAY=TU,TH");
});

test(".ics: valid structure, escaping and folding", () => {
  const ics = buildIcs(CLASSES[0], { location: "Xã An Phước, Đồng Nai", details: "Lớp; mẫu", dtstamp: "20261210T000000Z" })!;
  assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
  assert.match(ics, /DTSTART;TZID=Asia\/Ho_Chi_Minh:20270119T080000/);
  assert.match(ics, /RRULE:FREQ=WEEKLY;BYDAY=TU,TH/);
  assert.match(ics, /LOCATION:Xã An Phước\\, Đồng Nai/);
  assert.equal(escapeIcsText("a;b,c\nd"), "a\\;b\\,c\\nd");
  const long = foldLine("DESCRIPTION:" + "ư".repeat(60));
  for (const l of long.split("\r\n")) assert.ok(new TextEncoder().encode(l).length <= 75);
  assert.equal(weeklySeries(CLASSES.find((c) => c.format === "1-1")!).length, 0);
});
