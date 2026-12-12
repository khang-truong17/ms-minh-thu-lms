import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleExams, sampleProgressRecords } from "../mock.ts";
import {
  canReviewAnswers,
  canStartExam,
  findUnsyncedQuestionOrders,
  formatExamClock,
  getExamDraftStorageKey,
  getRemainingSeconds,
  reviewAnswers,
} from "./examsLogic.ts";

test("canStartExam enforces opensAt..dueAt window and attemptLimit", () => {
  const openExam = sampleExams[0];
  const upcomingExam = sampleExams[2];
  const completedExam = sampleExams[3];

  assert.equal(canStartExam(openExam, "2026-12-08T10:00:00+07:00"), true);
  assert.equal(canStartExam(upcomingExam, "2026-12-08T10:00:00+07:00"), false);
  assert.equal(canStartExam(completedExam, "2026-11-15T10:00:00+07:00"), false);
});

test("Exam timer calculations and draft storage key", () => {
  assert.equal(getRemainingSeconds(100_000, 39_500), 61);
  assert.equal(getRemainingSeconds(100_000, 120_000), 0);
  assert.equal(formatExamClock(65), "01:05");
  assert.equal(formatExamClock(0), "00:00");
  assert.equal(getExamDraftStorageKey("att-123"), "lms_exam_draft_att-123");
});

test("findUnsyncedQuestionOrders detects questions not yet synced to server", () => {
  const questions = [
    { id: "q1", order: 1 },
    { id: "q2", order: 2 },
    { id: "q3", order: 3 },
  ];
  const unsynced = findUnsyncedQuestionOrders(
    questions,
    { q1: "a", q2: "b", q3: "c" },
    { q1: "a", q2: "a" },
  );
  assert.deepEqual(unsynced, [2, 3]);
});

test("review_policy enforces AFTER_SUBMIT, AFTER_PUBLISH, and NEVER", () => {
  assert.equal(canReviewAnswers("AFTER_SUBMIT", "SUBMITTED", "DRAFT"), true);
  assert.equal(canReviewAnswers("AFTER_PUBLISH", "SUBMITTED", "DRAFT"), false);
  assert.equal(canReviewAnswers("AFTER_PUBLISH", "GRADED", "PUBLISHED"), true);
  assert.equal(canReviewAnswers("NEVER", "GRADED", "PUBLISHED"), false);

  const afterPublish = sampleProgressRecords[0];
  const afterSubmit = sampleProgressRecords[1];
  const never = sampleProgressRecords[2];

  assert.notEqual(reviewAnswers(afterPublish), null);
  assert.notEqual(reviewAnswers(afterSubmit), null);
  assert.equal(reviewAnswers(never), null);
});
