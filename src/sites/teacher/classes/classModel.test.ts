import assert from "node:assert/strict";
import test from "node:test";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_CLASSES,
  MOCK_OBLIGATIONS,
  MOCK_SESSIONS,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  SAMPLE_TODAY,
} from "../mock.ts";
import { classCodeOf, classFacts, lessonsLeft, lifecycleStage, stageChecklist, STAGE_ORDER } from "./classModel.ts";

const data = {
  sessions: MOCK_SESSIONS,
  attendanceBySession: MOCK_ATTENDANCE_BY_SESSION,
  students: MOCK_STUDENTS,
  submissions: MOCK_SUBMISSIONS,
  obligations: MOCK_OBLIGATIONS,
};

test("lifecycleStage derives the two in-between stages from dates and lessons", () => {
  const base = { sessionsPlanned: 48, sessionsDone: 0 };
  assert.equal(lifecycleStage({ ...base, status: "OPEN", startsOn: "2026-12-22" }, "2026-12-08"), "STARTING_SOON");
  assert.equal(lifecycleStage({ ...base, status: "OPEN", startsOn: "2026-12-23" }, "2026-12-08"), "ENROLLING");
  assert.equal(lifecycleStage({ ...base, status: "OPEN" }, "2026-12-08"), "ENROLLING");
  assert.equal(lifecycleStage({ status: "RUNNING", sessionsPlanned: 48, sessionsDone: 44 }, "2026-12-08"), "GRADUATING");
  assert.equal(lifecycleStage({ status: "RUNNING", sessionsPlanned: 48, sessionsDone: 43 }, "2026-12-08"), "RUNNING");
  assert.equal(lifecycleStage({ status: "RUNNING" }, "2026-12-08"), "RUNNING");
  assert.equal(lifecycleStage({ status: "CANCELLED" }, "2026-12-08"), "CANCELLED");
  assert.equal(lessonsLeft({ sessionsPlanned: 10, sessionsDone: 12 }), 0);
});

test("sample classes cover every stage of the board", () => {
  const stages = new Set(MOCK_CLASSES.map((c) => lifecycleStage(c, SAMPLE_TODAY)));
  for (const s of STAGE_ORDER) assert.ok(stages.has(s), s);
});

test("classFacts joins by classId and by class code", () => {
  assert.equal(classCodeOf("KIDS-02 · Starters"), "KIDS-02");
  const kids = MOCK_CLASSES.find((c) => c.code === "KIDS-02")!;
  const f = classFacts(kids, data, SAMPLE_TODAY);
  assert.ok(f.sessions.every((s) => s.classId === kids.id));
  assert.ok(f.students.every((s) => classCodeOf(s.className) === "KIDS-02"));
  assert.ok(f.attendanceRate === null || (f.attendanceRate >= 0 && f.attendanceRate <= 1));
});

test("checklist items are either derived or explicitly manual", () => {
  for (const c of MOCK_CLASSES) {
    const stage = lifecycleStage(c, SAMPLE_TODAY);
    for (const item of stageChecklist(stage, c, classFacts(c, data, SAMPLE_TODAY))) {
      assert.ok(item.done === null || typeof item.done === "boolean");
      assert.ok(item.label.length > 0);
    }
  }
});
