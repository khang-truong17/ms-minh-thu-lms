import type { StudentClassItem, StudentLesson } from "../mock.ts";

export interface BandValidationResult {
  valid: boolean;
  value?: number;
  error?: string;
}

/**
 * Validates IELTS target band: must be between 4.0 and 9.0 in 0.5 increments.
 */
export function validateIeltsTargetBand(raw: string): BandValidationResult {
  const trimmed = raw.trim().replace(",", ".");
  if (!trimmed) {
    return { valid: false, error: "Vui lòng nhập band mục tiêu từ 4.0 đến 9.0." };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return { valid: false, error: "Band mục tiêu phải là số hợp lệ (ví dụ: 6.5)." };
  }
  if (parsed < 4.0 || parsed > 9.0) {
    return { valid: false, error: "Band mục tiêu phải nằm trong khoảng 4.0 – 9.0." };
  }
  if (Math.round(parsed * 2) !== parsed * 2) {
    return { valid: false, error: "Band mục tiêu chỉ nhận bước 0.5 (ví dụ: 6.0, 6.5, 7.0)." };
  }
  return { valid: true, value: parsed };
}

export function filterClassesByTab(
  classes: readonly StudentClassItem[],
  tab: "active" | "completed",
): StudentClassItem[] {
  if (tab === "active") {
    return classes.filter((c) => c.status === "ACTIVE");
  }
  return classes.filter((c) => c.status === "COMPLETED" || c.status === "PAUSED");
}

export function filterLessonsByClass(
  lessons: readonly StudentLesson[],
  classId: string,
): StudentLesson[] {
  if (!classId || classId === "all") {
    return [...lessons];
  }
  return lessons.filter((lesson) => lesson.classId === classId);
}
