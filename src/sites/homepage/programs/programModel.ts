// T-080: facts for the program pages, computed from CLASSES / TUITION_PLANS so the page never states a number the data does not hold.
// External frameworks are quoted with their source; they describe school/exam standards, not promises about this class.
import type { ClassFormat, ClassItem, ProgramSlug } from "../mock";

export interface ProgramFacts {
  openClasses: number;
  formats: ClassFormat[];
  /** distinct "sessions per week" values over classes with a fixed timetable, ascending (e.g. [2]) */
  sessionsPerWeek: number[];
  /** distinct lesson lengths in minutes, ascending (e.g. [90]) */
  minutesPerSession: number[];
  /** earliest first lesson among classes of this program, ISO; null when none is fixed */
  nextStart: string | null;
}

const toMin = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const uniqSorted = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b);

export function programFacts(slug: ProgramSlug, classes: readonly ClassItem[]): ProgramFacts {
  const own = classes.filter((c) => c.programSlug === slug);
  const timed = own.filter((c) => c.sessions && c.sessions.length > 0);
  const starts = own.map((c) => c.startsOn).filter((d): d is string => Boolean(d)).sort();
  return {
    openClasses: own.length,
    formats: [...new Set(own.map((c) => c.format))],
    sessionsPerWeek: uniqSorted(timed.map((c) => c.sessions!.length)),
    minutesPerSession: uniqSorted(timed.flatMap((c) => c.sessions!.map((s) => toMin(s.end) - toMin(s.start)))),
    nextStart: starts[0] ?? null,
  };
}

/** [2] → "2", [2, 3] → "2–3"; empty → null */
export function rangeText(xs: readonly number[]): string | null {
  if (xs.length === 0) return null;
  return xs.length === 1 ? String(xs[0]) : `${xs[0]}–${xs[xs.length - 1]}`;
}

/** Weekly guided hours from programFacts (sessions × minutes / 60), falling back to 3 h/week. */
export function hoursPerWeek(facts: ProgramFacts): number {
  const sessions = facts.sessionsPerWeek[0];
  const minutes = facts.minutesPerSession[0];
  if (!sessions || !minutes) return 3;
  return (sessions * minutes) / 60;
}

export type ProgramTone = "pink" | "mint" | "sky";

export function programTone(slug: ProgramSlug): ProgramTone {
  if (slug === "kids") return "pink";
  if (slug === "secondary") return "mint";
  return "sky";
}

/** The grade picker on /programs. Grade 1–5 → kids, 6–9 → secondary, 10+ or adult → ielts (from each program's ageRange). */
export type GradeChoice = "primary" | "lower-secondary" | "upper-secondary-adult";
export const GRADE_TO_PROGRAM: Readonly<Record<GradeChoice, ProgramSlug>> = {
  primary: "kids",
  "lower-secondary": "secondary",
  "upper-secondary-adult": "ielts",
};
export const GRADE_LABEL: Readonly<Record<GradeChoice, string>> = {
  primary: "Tiểu học (lớp 1 – 5)",
  "lower-secondary": "THCS (lớp 6 – 9)",
  "upper-secondary-adult": "Lớp 10 trở lên / người đi làm",
};

/**
 * Official standards, shown as context ("what school/the exam expects"), each with its source.
 * GDPT 2018 (Thông tư 32/2018/TT-BGDĐT): end of primary = Bậc 1, end of lower secondary = Bậc 2,
 * on Vietnam's 6-level framework (Thông tư 01/2014/TT-BGDĐT, aligned to CEFR A1/A2).
 */
export const SCHOOL_TARGET: Readonly<Partial<Record<ProgramSlug, { level: string; cefr: string; note: string; source: string }>>> = {
  kids: {
    level: "Bậc 1",
    cefr: "A1",
    note: "Chương trình tiếng Anh phổ thông 2018 đặt mục tiêu hết lớp 5 đạt Bậc 1 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam.",
    source: "Thông tư 32/2018/TT-BGDĐT",
  },
  secondary: {
    level: "Bậc 2",
    cefr: "A2",
    note: "Chương trình tiếng Anh phổ thông 2018 đặt mục tiêu hết lớp 9 đạt Bậc 2 theo Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam.",
    source: "Thông tư 32/2018/TT-BGDĐT",
  },
};

/** IELTS test format as published by ielts.org (Academic and General Training share Listening and Speaking). */
export const IELTS_SECTIONS: readonly { skill: string; minutes: string; what: string }[] = [
  { skill: "Nghe", minutes: "khoảng 30 phút", what: "4 phần ghi âm, trả lời câu hỏi trong khi nghe." },
  { skill: "Đọc", minutes: "60 phút", what: "3 bài đọc dài với nhiều dạng câu hỏi." },
  { skill: "Viết", minutes: "60 phút", what: "2 bài: Task 1 và Task 2 (bài luận)." },
  { skill: "Nói", minutes: "11 – 14 phút", what: "Trò chuyện trực tiếp với giám khảo, gồm 3 phần." },
];
export const IELTS_SOURCE = "https://ielts.org/take-a-test/test-types/ielts-academic-test";
