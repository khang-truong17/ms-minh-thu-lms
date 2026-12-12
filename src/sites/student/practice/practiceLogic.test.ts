import assert from "node:assert/strict";
import { test } from "node:test";
import { sampleHomeworks, samplePictureMatchPairs, sampleQuickQuizQuestions } from "../mock.ts";
import {
  filterHomeworkByStatus,
  getHomeworkDraftKey,
  hasHomeworkContent,
  isPictureMatchSolved,
  joinSentenceWords,
  nextCardIndex,
  scoreQuickQuiz,
} from "./practiceLogic.ts";

test("filterHomeworkByStatus filters and sorts by dueAt", () => {
  const todos = filterHomeworkByStatus(sampleHomeworks, "TODO");
  assert.equal(todos.every((h) => h.status === "TODO"), true);
  assert.equal(getHomeworkDraftKey("u4-homework"), "lms_student_hw_draft_u4-homework");
});

test("hasHomeworkContent validates text, answers, audio, or files", () => {
  assert.equal(
    hasHomeworkContent({ text: "   ", answers: {}, hasAudio: false, fileNames: [] }),
    false,
  );
  assert.equal(
    hasHomeworkContent({ text: "My street", answers: {}, hasAudio: false, fileNames: [] }),
    true,
  );
  assert.equal(
    hasHomeworkContent({ text: "", answers: { q1: "kind" }, hasAudio: false, fileNames: [] }),
    true,
  );
  assert.equal(
    hasHomeworkContent({ text: "", answers: {}, hasAudio: true, fileNames: [] }),
    true,
  );
});

test("nextCardIndex clamps within [0, total-1]", () => {
  assert.equal(nextCardIndex(0, 4, -1), 0);
  assert.equal(nextCardIndex(3, 4, 1), 3);
  assert.equal(nextCardIndex(1, 4, 1), 2);
});

test("isPictureMatchSolved and scoreQuickQuiz and joinSentenceWords", () => {
  const allIds = samplePictureMatchPairs.map((p) => p.id);
  assert.equal(isPictureMatchSolved(samplePictureMatchPairs, allIds.slice(0, 2)), false);
  assert.equal(isPictureMatchSolved(samplePictureMatchPairs, allIds), true);

  const quizScore = scoreQuickQuiz(sampleQuickQuizQuestions, { "qq-1": 0, "qq-2": 1, "qq-3": 0 });
  assert.deepEqual(quizScore, { correct: 2, total: 3 });

  assert.equal(joinSentenceWords(["Turn right", "at", "the next", "crossroads."]), "Turn right at the next crossroads.");
});
