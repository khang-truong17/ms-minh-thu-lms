import assert from "node:assert/strict";
import test from "node:test";
import { minutesUntil, sessionPhases } from "./today.ts";

const day = [
  { startTime: "18:00", endTime: "19:30" },
  { startTime: "19:45", endTime: "21:15" },
];

test("first session is NEXT before anything starts", () => {
  assert.deepEqual(sessionPhases(day, 9 * 60), ["NEXT", "LATER"]);
  assert.equal(minutesUntil("18:00", 16 * 60 + 40), 80);
});

test("a running session is LIVE and nothing else is flagged", () => {
  assert.deepEqual(sessionPhases(day, 18 * 60 + 10), ["LIVE", "LATER"]);
});

test("between and after sessions", () => {
  assert.deepEqual(sessionPhases(day, 19 * 60 + 35), ["DONE", "NEXT"]);
  assert.deepEqual(sessionPhases(day, 22 * 60), ["DONE", "DONE"]);
  assert.equal(minutesUntil("18:00", 22 * 60), 0);
});
