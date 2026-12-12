import assert from "node:assert/strict";
import test from "node:test";
import { MONTHS, SAMPLE_METRICS, lastFullMonths, learnersByProgram, monthLabel, niceTicks, pctChange } from "./metrics.ts";

test("niceTicks covers the max with round steps", () => {
  assert.deepEqual(niceTicks(1610), [0, 500, 1000, 1500, 2000]);
  assert.deepEqual(niceTicks(9), [0, 2.5, 5, 7.5, 10]);
  assert.deepEqual(niceTicks(61_300_000), [0, 20_000_000, 40_000_000, 60_000_000, 80_000_000]);
  assert.deepEqual(niceTicks(0), [0, 1]);
  for (const max of [3, 17, 128, 820]) assert.ok(niceTicks(max).at(-1)! >= max);
});

test("pctChange and monthLabel", () => {
  assert.equal(pctChange(1580, 1450), 9);
  assert.equal(pctChange(90, 128), -29.7);
  assert.equal(pctChange(5, 0), null);
  assert.equal(monthLabel("2025-12"), "12/25");
  assert.equal(monthLabel("2026-03"), "3/26");
});

test("every sample series has one value per month; funnel narrows", () => {
  for (const series of Object.values(SAMPLE_METRICS)) assert.equal(series.length, MONTHS.length);
  const m = SAMPLE_METRICS;
  m.landingVisits.forEach((v, i) => {
    assert.ok(v >= m.formSubmissions[i] && m.formSubmissions[i] >= m.trialLessons[i] && m.trialLessons[i] >= m.enrolments[i]);
  });
});

test("learnersByProgram counts only running classes", () => {
  const base = { startsOn: undefined } as const;
  const r = learnersByProgram([
    { ...base, program: "KIDS", status: "RUNNING", enrolled: 6 },
    { ...base, program: "KIDS", status: "PLANNED", enrolled: 2 },
    { ...base, program: "IELTS", status: "RUNNING", enrolled: 1 },
  ] as never);
  assert.deepEqual(r, { KIDS: 6, SECONDARY: 0, IELTS: 1 });
});

test("lastFullMonths ends at the previous month and crosses years", () => {
  const m = lastFullMonths("2027-02-10");
  assert.equal(m.length, 12);
  assert.equal(m[0], "2026-02");
  assert.equal(m[11], "2027-01");
});

test("seriesSummary and donutSegments", async () => {
  const { seriesSummary, donutSegments } = await import("./metrics.ts");
  assert.deepEqual(seriesSummary([2, 6, 4]), { total: 12, avg: 4, best: 1 });
  const segs = donutSegments([1, 1, 2], 0.01);
  assert.equal(segs[1].offset, 0.25);
  assert.equal(segs[2].offset, 0.5);
  assert.ok(Math.abs(segs[2].length - 0.49) < 1e-9);
  assert.deepEqual(donutSegments([0, 5]).map((s) => s.length), [0, 1]);
});
