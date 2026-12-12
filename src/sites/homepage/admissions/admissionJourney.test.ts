import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { JOURNEY_ENTRIES, JOURNEY_STEPS } from "./admissionJourney.ts";

test("journey steps have unique ids and every entry points at a real step", () => {
  const ids = JOURNEY_STEPS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const e of JOURNEY_ENTRIES) assert.ok(ids.includes(e.startsAt), e.id);
});

test("every action links to an existing homepage route", () => {
  for (const s of JOURNEY_STEPS) {
    for (const a of s.actions) {
      const dir = new URL(`../../../app/(homepage)${a.href}/page.tsx`, import.meta.url);
      assert.ok(existsSync(dir), `${s.id}: ${a.href}`);
    }
  }
});
