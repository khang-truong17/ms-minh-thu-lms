import type { HomeworkItem, HomeworkStatus, PictureMatchPair, QuickQuizQuestion } from "../mock.ts";

export function filterHomeworkByStatus(
  items: readonly HomeworkItem[],
  status: HomeworkStatus,
): HomeworkItem[] {
  return items
    .filter((item) => item.status === status)
    .sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt));
}

export function getHomeworkDraftKey(assignmentId: string): string {
  return `lms_student_hw_draft_${assignmentId}`;
}

export interface HomeworkSubmissionDraft {
  text: string;
  answers: Record<string, string>;
  hasAudio: boolean;
  fileNames: string[];
}

export function hasHomeworkContent(draft: HomeworkSubmissionDraft): boolean {
  if (draft.text.trim().length > 0) return true;
  if (Object.values(draft.answers).some((v) => v.trim().length > 0)) return true;
  if (draft.hasAudio) return true;
  if (draft.fileNames.length > 0) return true;
  return false;
}

export function nextCardIndex(current: number, total: number, delta: -1 | 1): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total - 1, current + delta));
}

export function isPictureMatchSolved(
  pairs: readonly PictureMatchPair[],
  matchedIds: readonly string[],
): boolean {
  return pairs.length > 0 && pairs.every((p) => matchedIds.includes(p.id));
}

export function scoreQuickQuiz(
  questions: readonly QuickQuizQuestion[],
  selected: Record<string, number>,
): { correct: number; total: number } {
  let correct = 0;
  for (const q of questions) {
    if (selected[q.id] === q.correctIndex) {
      correct += 1;
    }
  }
  return { correct, total: questions.length };
}

export function joinSentenceWords(words: readonly string[]): string {
  return words.join(" ").trim();
}
