import assert from "node:assert/strict";
import test from "node:test";
import { PROGRAMS } from "../mock.ts";
import { ROADMAPS, ROADMAP_SOURCES, estimateMonths, stepForEntry } from "./programRoadmap.ts";

test("every programme has a roadmap whose links all resolve", () => {
  for (const p of PROGRAMS) {
    const r = ROADMAPS[p.slug];
    assert.equal(r.slug, p.slug);
    assert.ok(r.steps.length >= 3, `${p.slug} needs at least 3 steps`);
    const ids = new Set(r.steps.map((s) => s.id));
    assert.equal(ids.size, r.steps.length, `${p.slug} step ids must be unique`);
    for (const o of r.entryOptions) assert.ok(ids.has(o.stepId), `${p.slug} entry "${o.label}" -> ${o.stepId}`);
    for (const s of r.steps) {
      assert.ok(s.canDo.length > 0 && s.focus.length > 0, `${s.id} needs canDo and focus`);
      assert.ok(s.hours[0] > 0 && s.hours[0] <= s.hours[1], `${s.id} hours range`);
      assert.ok(s.sources.length > 0, `${s.id} must cite a source`);
      for (const src of s.sources) assert.ok(ROADMAP_SOURCES[src], `${s.id} unknown source ${src}`);
    }
    if (r.next) assert.ok(PROGRAMS.some((x) => x.slug === r.next?.slug));
  }
});

test("estimateMonths converts hours at the weekly rhythm", () => {
  assert.deepEqual(estimateMonths([100, 100], 3), [8, 8]);
  assert.deepEqual(estimateMonths([100, 200], 3), [8, 15]);
  assert.deepEqual(estimateMonths([2, 2], 3), [1, 1]);
  assert.throws(() => estimateMonths([10, 10], 0), RangeError);
});

test("stepForEntry maps a picker answer to its step and falls back to the first", () => {
  assert.equal(stepForEntry(ROADMAPS.secondary, "Lớp 8").id, "sec-8");
  assert.equal(stepForEntry(ROADMAPS.kids, "không có").id, "kids-starters");
});
