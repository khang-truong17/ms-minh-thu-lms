import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleClasses, sampleLessons } from "../mock.ts";
import { filterClassesByTab, filterLessonsByClass, validateIeltsTargetBand } from "./coreLogic.ts";

test("validateIeltsTargetBand enforces 4.0-9.0 in 0.5 steps", () => {
  assert.deepEqual(validateIeltsTargetBand("6.5"), { valid: true, value: 6.5 });
  assert.deepEqual(validateIeltsTargetBand("7,0"), { valid: true, value: 7 });
  assert.equal(validateIeltsTargetBand("3.5").valid, false);
  assert.equal(validateIeltsTargetBand("9.5").valid, false);
  assert.equal(validateIeltsTargetBand("6.3").valid, false);
  assert.equal(validateIeltsTargetBand("").valid, false);
});

test("filterClassesByTab separates ACTIVE from COMPLETED/PAUSED", () => {
  const active = filterClassesByTab(sampleClasses, "active");
  const completed = filterClassesByTab(sampleClasses, "completed");
  assert.equal(active.every((c) => c.status === "ACTIVE"), true);
  assert.equal(completed.every((c) => c.status !== "ACTIVE"), true);
  assert.equal(active.length + completed.length, sampleClasses.length);
});

test("filterLessonsByClass returns matching class lessons or all", () => {
  const all = filterLessonsByClass(sampleLessons, "all");
  assert.equal(all.length, sampleLessons.length);
  const ielts = filterLessonsByClass(sampleLessons, "cls-ielts-found");
  assert.equal(ielts.every((l) => l.classId === "cls-ielts-found"), true);
});
