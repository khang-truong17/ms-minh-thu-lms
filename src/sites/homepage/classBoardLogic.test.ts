import assert from "node:assert/strict";
import test from "node:test";
import { daysUntil, nextToOpen, progressPct, seatInfo } from "./classBoardLogic.ts";
import { CLASSES, RUNNING_CLASSES } from "./mock.ts";

test("seat state comes from the real counts", () => {
  assert.deepEqual(seatInfo(7, 15), { left: 8, pct: 47, state: "open" });
  assert.deepEqual(seatInfo(7, 8), { left: 1, pct: 88, state: "few" });
  assert.equal(seatInfo(3, 15, true).state, "few");
  assert.deepEqual(seatInfo(12, 12), { left: 0, pct: 100, state: "full" });
  assert.equal(seatInfo(20, 12).left, 0);
  assert.equal(seatInfo(0, 0).pct, 0);
});

test("countdown and next opening", () => {
  assert.equal(daysUntil("2027-01-19", "2026-12-13"), 37);
  assert.equal(daysUntil("2026-12-13", "2026-12-13"), 0);
  assert.equal(daysUntil(undefined, "2026-12-13"), null);
  assert.equal(daysUntil("2027-01-19", null), null);
  assert.equal(daysUntil("bad", "2026-12-13"), null);
  assert.equal(nextToOpen(CLASSES, "2026-12-13")?.startsOn, "2027-01-19");
  assert.equal(nextToOpen(CLASSES, "2027-01-20")?.startsOn, "2027-01-21");
  assert.equal(nextToOpen(CLASSES, "2030-01-01"), null);
});

test("running classes: sample data with sane progress", () => {
  assert.equal(progressPct(18, 32), 56);
  assert.equal(progressPct(5, 0), 0);
  assert.equal(progressPct(40, 32), 100);
  for (const c of RUNNING_CLASSES) {
    assert.ok(c.sessionsDone <= c.sessionsTotal && c.seatsTaken <= c.seatsTotal, c.id);
    assert.match(c.startedOn, /^\d{4}-\d{2}-\d{2}$/);
  }
});
