import assert from "node:assert/strict";
import test from "node:test";
import { addDays, daysBetween, minutesOfDayVN, nowVN, reanchorInPlace, todayVN } from "./sampleClock.ts";

test("Vietnam date and time regardless of the machine time zone", () => {
  // 2026-12-10 18:30 UTC is 2026-12-11 01:30 in Vietnam (UTC+7)
  const d = new Date("2026-12-10T18:30:00Z");
  assert.equal(todayVN(d), "2026-12-11");
  assert.equal(minutesOfDayVN(d), 90);
  assert.equal(nowVN(d), "2026-12-11 01:30");
});

test("day arithmetic across month and year ends", () => {
  assert.equal(daysBetween("2026-12-08", "2026-12-11"), 3);
  assert.equal(addDays("2026-12-30", 3), "2027-01-02");
  assert.equal(addDays("2026-03-01", -1), "2026-02-28");
});

test("reanchorInPlace shifts only ISO dates, keeping times and offsets", () => {
  const data = {
    a: [{ date: "2026-12-08", at: "2026-12-07 17:00", due: "2026-12-11T21:00:00+07:00" }],
    keep: { id: "obl-2026-12", month: "2026-12", note: "Lớp 2026-12-08", n: 3 },
  };
  reanchorInPlace(data, 3);
  assert.deepEqual(data.a[0], { date: "2026-12-11", at: "2026-12-10 17:00", due: "2026-12-14T21:00:00+07:00" });
  assert.deepEqual(data.keep, { id: "obl-2026-12", month: "2026-12", note: "Lớp 2026-12-08", n: 3 });
});
