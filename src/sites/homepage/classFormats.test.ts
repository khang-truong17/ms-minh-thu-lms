import assert from "node:assert/strict";
import test from "node:test";
import { buildWeek, displayTime, FORMAT_GUIDES } from "./classFormats.ts";
import { CLASSES } from "./mock.ts";

test("one guide per class format, with distinct tones", () => {
  assert.deepEqual(FORMAT_GUIDES.map((g) => g.id), ["Offline", "Online", "1-1"]);
  assert.equal(new Set(FORMAT_GUIDES.map((g) => g.tone)).size, 3);
});

test("every class format has a guide", () => {
  const ids = new Set(FORMAT_GUIDES.map((g) => g.id));
  for (const c of CLASSES) assert.ok(ids.has(c.format), c.id);
});

test("timetable sessions agree with the written schedule", () => {
  for (const c of CLASSES) {
    for (const s of c.sessions ?? []) {
      assert.ok(c.schedule.includes(displayTime(s.start)) && c.schedule.includes(displayTime(s.end)), `${c.id} ${s.start}-${s.end}`);
      assert.ok(s.start < s.end, c.id);
    }
  }
});

test("week groups sessions by day and sorts by start", () => {
  const week = buildWeek(CLASSES);
  const tue = week.get(3)!.map((x) => x.start);
  assert.deepEqual(tue, [...tue].sort());
  assert.equal([...week.values()].flat().length, CLASSES.reduce((n, c) => n + (c.sessions?.length ?? 0), 0));
});
