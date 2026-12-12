import type { GradeStatus, ReviewPolicy, StudentExamSummary, StudentProgressRecord } from "../mock.ts";

export function canStartExam(exam: StudentExamSummary, nowIso: string): boolean {
  if (exam.attemptsUsed >= exam.attemptLimit) return false;
  const now = Date.parse(nowIso);
  const opens = Date.parse(exam.opensAt);
  const due = Date.parse(exam.dueAt);
  if (Number.isNaN(now) || Number.isNaN(opens) || Number.isNaN(due)) return false;
  return now >= opens && now <= due;
}

export function getRemainingSeconds(deadlineAtMs: number, nowMs: number): number {
  return Math.max(0, Math.ceil((deadlineAtMs - nowMs) / 1000));
}

export function formatExamClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function getExamDraftStorageKey(attemptId: string): string {
  return `lms_exam_draft_${attemptId}`;
}

export function findUnsyncedQuestionOrders(
  questions: readonly { id: string; order: number }[],
  localAnswers: Record<string, string>,
  syncedAnswers: Record<string, string>,
): number[] {
  const unsynced: number[] = [];
  for (const q of questions) {
    const localVal = localAnswers[q.id];
    if (localVal !== undefined && localVal !== syncedAnswers[q.id]) {
      unsynced.push(q.order);
    }
  }
  return unsynced;
}

/**
 * Evaluates answer review eligibility strictly from the attempt's pinned assessment_version_id policy.
 */
export function canReviewAnswers(
  policy: ReviewPolicy,
  attemptStatus: "SUBMITTED" | "GRADED",
  gradeStatus: GradeStatus,
): boolean {
  if (policy === "NEVER") return false;
  if (policy === "AFTER_SUBMIT") {
    return attemptStatus === "SUBMITTED" || attemptStatus === "GRADED";
  }
  // AFTER_PUBLISH
  return gradeStatus === "PUBLISHED";
}

/**
 * Simulates server-side app.review_answers RPC: returns null when policy forbids viewing.
 */
export function reviewAnswers(record: StudentProgressRecord) {
  if (!canReviewAnswers(record.reviewPolicy, record.attemptStatus, record.gradeStatus)) {
    return null;
  }
  return record.reviewAnswersPayload;
}
