// Run: node --test src/sites/student/adventure/dates.test.ts  (Node >= 23 strips TS types)
import assert from "node:assert/strict";
import { test } from "node:test";
import { countdownLabel, daysUntil, formatShortDate, formatViDate } from "./dates.ts";

test("daysUntil counts calendar days across month and year", () => {
  assert.equal(daysUntil("2026-12-08", "2026-12-18"), 10);
  assert.equal(daysUntil("2026-12-08", "2027-01-15"), 38);
  assert.equal(daysUntil("2026-12-18", "2026-12-18"), 0);
  assert.equal(daysUntil("2026-12-19", "2026-12-18"), -1);
});

test("Vietnamese date formats", () => {
  assert.equal(formatViDate("2026-12-18"), "Thứ Sáu, 18/12/2026");
  assert.equal(formatViDate("2027-01-15"), "Thứ Sáu, 15/01/2027");
  assert.equal(formatShortDate("2027-01-15"), "15/01");
});

test("countdown wording", () => {
  assert.equal(countdownLabel(10), "Còn 10 ngày");
  assert.equal(countdownLabel(1), "Ngày mai");
  assert.equal(countdownLabel(0), "Hôm nay");
  assert.equal(countdownLabel(-3), "Đã diễn ra");
});
