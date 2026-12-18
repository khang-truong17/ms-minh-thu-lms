import assert from "node:assert/strict";
import test from "node:test";
import { CLASSES, PROGRAMS } from "../mock.ts";
import { GRADE_TO_PROGRAM, hoursPerWeek, programFacts, programTone, rangeText, SCHOOL_TARGET } from "./programModel.ts";

test("programFacts derives numbers from CLASSES only", () => {
  const kids = programFacts("kids", CLASSES);
  assert.equal(kids.openClasses, CLASSES.filter((c) => c.programSlug === "kids").length);
  assert.deepEqual(kids.sessionsPerWeek, [2]);
  assert.deepEqual(kids.minutesPerSession, [90]);
  assert.equal(kids.nextStart, "2027-01-19");
  // the 1-1 coaching class has no fixed timetable and must not skew the numbers
  assert.deepEqual(programFacts("ielts", CLASSES).sessionsPerWeek, [2]);
});

test("rangeText", () => {
  assert.equal(rangeText([]), null);
  assert.equal(rangeText([2]), "2");
  assert.equal(rangeText([2, 3]), "2–3");
});

test("grade picker covers every program; school targets cite a source", () => {
  const slugs = PROGRAMS.map((p) => p.slug).sort();
  assert.deepEqual([...new Set(Object.values(GRADE_TO_PROGRAM))].sort(), slugs);
  for (const t of Object.values(SCHOOL_TARGET)) assert.match(t?.source ?? "", /Thông tư/);
});

test("programTone maps each program slug to its distinct tone", () => {
  assert.equal(programTone("kids"), "pink");
  assert.equal(programTone("secondary"), "mint");
  assert.equal(programTone("ielts"), "sky");
});

test("hoursPerWeek derives weekly hours from programFacts with fallback", () => {
  const kidsFacts = programFacts("kids", CLASSES);
  assert.equal(hoursPerWeek(kidsFacts), 3);
  assert.equal(
    hoursPerWeek({ openClasses: 0, formats: [], sessionsPerWeek: [], minutesPerSession: [], nextStart: null }),
    3,
  );
});
