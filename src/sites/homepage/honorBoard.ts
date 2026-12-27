export type HonorProgram = "kids" | "thcs" | "ielts";

export interface HonorStudent {
  id: string;
  name: string;
  avatarUrl?: string;
  program: HonorProgram;
}

export interface HonorScore {
  studentId: string;
  score: number;
}

export type HonorCategoryIcon =
  | "ear"
  | "mic"
  | "book"
  | "pen"
  | "cards"
  | "game"
  | "homework"
  | "badge"
  | "streak";

export type HonorUnit = "điểm" | "huy hiệu" | "tuần";

export type HonorEmphasis = "feature" | "tall" | "standard";

export interface HonorCategory {
  id: string;
  title: string;
  unit: HonorUnit;
  icon: HonorCategoryIcon;
  emphasis?: HonorEmphasis;
  scores: HonorScore[];
}

export interface HonorSnapshot {
  weekLabel: string;
  updatedAt: string;
  totals: {
    submissions: number;
    badges: number;
    streakKeepers: number;
  };
  students: HonorStudent[];
  categories: HonorCategory[];
}

export interface HonorRow {
  student: HonorStudent;
  score: number;
  /** 1-based competition place for internal highlight logic only (never rendered as a rank number). */
  place: number;
  /** True when another valid student in this category has the exact same score. */
  tied: boolean;
}

export interface TopScorersResult {
  rows: HonorRow[];
  moreCount: number;
}

/**
 * Computes the top scorers for a category:
 * - Drops non-finite or <= 0 scores and unknown studentIds
 * - Keeps the highest valid score if a student appears more than once
 * - Sorts by score descending, then Vietnamese name ascending
 * - Computes internal `place` and `tied` flags without exposing rank numbers in UI
 */
export function topScorers(
  category: HonorCategory,
  students: readonly HonorStudent[],
  limit = 5,
): TopScorersResult {
  const byId = new Map<string, HonorStudent>();
  for (const s of students) {
    byId.set(s.id, s);
  }

  const bestByStudent = new Map<string, number>();
  for (const entry of category.scores) {
    if (!Number.isFinite(entry.score) || entry.score <= 0) continue;
    if (!byId.has(entry.studentId)) continue;
    const prev = bestByStudent.get(entry.studentId);
    if (prev === undefined || entry.score > prev) {
      bestByStudent.set(entry.studentId, entry.score);
    }
  }

  const sorted = Array.from(bestByStudent.entries())
    .map(([studentId, score]) => ({
      student: byId.get(studentId)!,
      score,
    }))
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return a.student.name.localeCompare(b.student.name, "vi");
    });

  const scoreCounts = new Map<number, number>();
  for (const item of sorted) {
    scoreCounts.set(item.score, (scoreCounts.get(item.score) ?? 0) + 1);
  }

  const ranked: HonorRow[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const item = sorted[i];
    const prev = ranked[i - 1];
    const place = prev && prev.score === item.score ? prev.place : i + 1;
    ranked.push({
      student: item.student,
      score: item.score,
      place,
      tied: (scoreCounts.get(item.score) ?? 0) > 1,
    });
  }

  const safeLimit = Math.max(0, Math.floor(limit));
  const rows = ranked.slice(0, safeLimit);
  return {
    rows,
    moreCount: Math.max(0, ranked.length - rows.length),
  };
}

/**
 * Splits ranked rows into the #1 spotlight leaders (`place === 1`, capped at `maxLeaders` = 3)
 * and the remaining rows below them.
 */
export function leaders(
  rows: readonly HonorRow[],
  maxLeaders = 3,
): { lead: HonorRow[]; rest: HonorRow[] } {
  const safeMax = Math.max(1, Math.floor(maxLeaders));
  const firstPlace = rows.filter((r) => r.place === 1);
  const lead = firstPlace.slice(0, safeMax);
  const leadIds = new Set(lead.map((r) => r.student.id));
  const rest = rows.filter((r) => !leadIds.has(r.student.id));
  return { lead, rest };
}

export type HonorSlotKind = "feature" | "tall" | "wide" | "standard" | "mini";

export interface HonorLayoutItem {
  category: HonorCategory;
  slot: HonorSlotKind;
  /** Desktop 12-column span (every row sums to 12). */
  span: number;
  /** Tablet 6-column span (every row sums to 6). */
  tabletSpan: number;
}

function packRowSpans<T extends { slot: HonorSlotKind }>(
  items: readonly T[],
  baseSpan: (item: T) => number,
  cols: number,
): number[] {
  const spans = items.map(baseSpan);
  let idx = 0;
  while (idx < items.length) {
    // When a mini card sits alone or at the end, give it a full row so no tall empty gap appears beside it
    if (items[idx].slot === "mini" && idx === items.length - 1) {
      spans[idx] = cols;
      idx++;
      continue;
    }
    let rowSum = 0;
    const rowIndices: number[] = [];
    while (idx < items.length && rowSum + spans[idx] <= cols) {
      if (items[idx].slot === "mini" && idx === items.length - 1 && rowIndices.length > 0) {
        break;
      }
      rowIndices.push(idx);
      rowSum += spans[idx];
      idx++;
    }
    // Safety if a single item exceeds cols
    if (rowIndices.length === 0) {
      spans[idx] = cols;
      idx++;
      continue;
    }
    const rem = cols - rowSum;
    if (rem > 0) {
      const expandIdx =
        [...rowIndices].reverse().find((i) => items[i].slot === "standard") ??
        [...rowIndices].reverse().find((i) => items[i].slot !== "mini") ??
        rowIndices[rowIndices.length - 1];
      spans[expandIdx] += rem;
    }
  }
  return spans;
}

/**
 * Assigns data-driven bento slot types and packs rows into 12 desktop columns
 * (and 6 tablet columns) with zero holes while preserving exact DOM = visual order.
 */
export function layoutSlots(
  categories: readonly HonorCategory[],
  students: readonly HonorStudent[],
): HonorLayoutItem[] {
  if (categories.length === 0) return [];

  const classified = categories.map((category) => {
    const { rows } = topScorers(category, students, 5);
    const { lead } = leaders(rows, 3);
    let slot: HonorSlotKind;
    if (rows.length === 0) {
      slot = "mini";
    } else if (lead.length > 1) {
      slot = "wide";
    } else if (category.emphasis === "feature") {
      slot = "feature";
    } else if (category.emphasis === "tall") {
      slot = "tall";
    } else {
      slot = "standard";
    }
    return { category, slot };
  });

  const desktopBase: Record<HonorSlotKind, number> = {
    feature: 7,
    tall: 5,
    wide: 6,
    standard: 4,
    mini: 3,
  };
  const tabletBase: Record<HonorSlotKind, number> = {
    feature: 6,
    tall: 6,
    wide: 6,
    standard: 3,
    mini: 3,
  };

  const desktopSpans = packRowSpans(classified, (c) => desktopBase[c.slot], 12);
  const tabletSpans = packRowSpans(classified, (c) => tabletBase[c.slot], 6);

  return classified.map((item, i) => ({
    category: item.category,
    slot: item.slot,
    span: desktopSpans[i],
    tabletSpan: tabletSpans[i],
  }));
}

/**
 * Extracts 1–2 uppercase Vietnamese initials, stripping the "(mẫu)" suffix.
 * Example: "Nguyễn Gia Hân (mẫu)" -> "GH", "An (mẫu)" -> "A".
 */
export function initials(name: string): string {
  const cleaned = name
    .replace(/\(mẫu\)/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (cleaned.length === 0) return "?";
  const firstChar = (word: string) => Array.from(word)[0] ?? "";
  if (cleaned.length === 1) {
    return firstChar(cleaned[0]).toLocaleUpperCase("vi-VN");
  }
  const secondLast = firstChar(cleaned[cleaned.length - 2]);
  const last = firstChar(cleaned[cleaned.length - 1]);
  return `${secondLast}${last}`.toLocaleUpperCase("vi-VN");
}

/** Formats an ISO timestamp into "HH:mm" in Vietnam time (+07:00) deterministically. */
export function formatUpdatedTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "--:--";
  const parts = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(d);
  const hh = parts.find((p) => p.type === "hour")?.value ?? "00";
  const mm = parts.find((p) => p.type === "minute")?.value ?? "00";
  return `${hh}:${mm}`;
}

export function isHonorEmpty(snapshot: HonorSnapshot): boolean {
  const hasTotals =
    snapshot.totals.submissions > 0 ||
    snapshot.totals.badges > 0 ||
    snapshot.totals.streakKeepers > 0;
  if (hasTotals) return false;
  const studentIds = new Set(snapshot.students.map((s) => s.id));
  return !snapshot.categories.some((cat) =>
    cat.scores.some((s) => Number.isFinite(s.score) && s.score > 0 && studentIds.has(s.studentId)),
  );
}

/** Returns the default selected category id (first category in order), or null when empty. */
export function defaultHonorCategoryId(categories: readonly HonorCategory[]): string | null {
  return categories[0]?.id ?? null;
}

/** Resolves the next roving-tab index for ArrowLeft / ArrowRight / Home / End. */
export function nextHonorTabIndex(
  currentIndex: number,
  key: string,
  total: number,
): number | null {
  if (total <= 0) return null;
  const clamped = Math.max(0, Math.min(total - 1, currentIndex));
  switch (key) {
    case "ArrowRight":
      return (clamped + 1) % total;
    case "ArrowLeft":
      return (clamped - 1 + total) % total;
    case "Home":
      return 0;
    case "End":
      return total - 1;
    default:
      return null;
  }
}

export const SAMPLE_STUDENTS: HonorStudent[] = [
  { id: "st-01", name: "Nguyễn Gia Hân (mẫu)", program: "kids", avatarUrl: "/images/avatars/sample/st-01.webp" },
  { id: "st-02", name: "Trần Bảo An (mẫu)", program: "kids", avatarUrl: "/images/avatars/sample/st-02.webp" },
  { id: "st-03", name: "Lê Minh Khang (mẫu)", program: "kids", avatarUrl: "/images/avatars/sample/st-03.webp" },
  { id: "st-04", name: "Phạm Thảo Vy (mẫu)", program: "kids", avatarUrl: "/images/avatars/sample/st-04.webp" },
  { id: "st-05", name: "Võ Hoàng Nam (mẫu)", program: "thcs", avatarUrl: "/images/avatars/sample/st-05.webp" },
  { id: "st-06", name: "Đặng Khánh Linh (mẫu)", program: "thcs", avatarUrl: "/images/avatars/sample/st-06.webp" },
  { id: "st-07", name: "Bùi Đức Anh (mẫu)", program: "thcs", avatarUrl: "/images/avatars/sample/st-07.webp" },
  { id: "st-08", name: "Hoàng Ngọc Diệp (mẫu)", program: "thcs", avatarUrl: "/images/avatars/sample/st-08.webp" },
  { id: "st-09", name: "Ngô Quang Huy (mẫu)", program: "ielts", avatarUrl: "/images/avatars/sample/st-09.webp" },
  { id: "st-10", name: "Đỗ Phương Nhi (mẫu)", program: "ielts", avatarUrl: "/images/avatars/sample/st-10.webp" },
  { id: "st-11", name: "Tạ Quốc Bảo (mẫu)", program: "ielts", avatarUrl: "/images/avatars/sample/st-11.webp" },
  { id: "st-12", name: "Phan Yến Trang (mẫu)", program: "kids", avatarUrl: "/images/avatars/sample/st-12.webp" },
];

export const SAMPLE_HONOR: HonorSnapshot = {
  weekLabel: "Tuần 14–20/12",
  updatedAt: "2026-12-17T08:15:00+07:00",
  totals: {
    submissions: 148,
    badges: 26,
    streakKeepers: 34,
  },
  students: SAMPLE_STUDENTS,
  categories: [
    {
      id: "weekly-badges",
      title: "Huy hiệu tuần",
      unit: "huy hiệu",
      icon: "badge",
      emphasis: "feature",
      scores: [
        { studentId: "st-01", score: 4 },
        { studentId: "st-02", score: 3 },
        { studentId: "st-06", score: 3 },
        { studentId: "st-09", score: 2 },
        { studentId: "st-12", score: 2 },
      ],
    },
    {
      id: "weekly-streak",
      title: "Chuỗi tuần",
      unit: "tuần",
      icon: "streak",
      emphasis: "tall",
      scores: [
        { studentId: "st-05", score: 12 },
        { studentId: "st-01", score: 10 },
        { studentId: "st-09", score: 9 },
        { studentId: "st-04", score: 8 },
        { studentId: "st-07", score: 6 },
      ],
    },
    {
      id: "listening",
      title: "Nghe",
      unit: "điểm",
      icon: "ear",
      scores: [
        { studentId: "st-01", score: 48 },
        { studentId: "st-05", score: 46 },
        { studentId: "st-09", score: 45 },
        { studentId: "st-02", score: 44 },
        { studentId: "st-06", score: 42 },
        { studentId: "st-10", score: 40 },
        { studentId: "st-03", score: 38 },
      ],
    },
    {
      id: "speaking",
      title: "Nói",
      unit: "điểm",
      icon: "mic",
      scores: [
        { studentId: "st-02", score: 47 },
        { studentId: "st-10", score: 47 }, // tied at the top
        { studentId: "st-01", score: 45 },
        { studentId: "st-07", score: 43 },
        { studentId: "st-04", score: 41 },
      ],
    },
    {
      id: "reading",
      title: "Đọc",
      unit: "điểm",
      icon: "book",
      scores: [
        { studentId: "st-09", score: 49 },
        { studentId: "st-06", score: 47 },
        { studentId: "st-11", score: 45 },
        { studentId: "st-08", score: 44 },
        { studentId: "st-03", score: 42 },
      ],
    },
    {
      id: "writing",
      title: "Viết",
      unit: "điểm",
      icon: "pen",
      scores: [
        { studentId: "st-10", score: 46 },
        { studentId: "st-08", score: 44 },
        { studentId: "st-05", score: 43 },
        { studentId: "st-11", score: 41 },
      ],
    },
    {
      id: "flashcard",
      title: "Từ vựng (Flashcard)",
      unit: "điểm",
      icon: "cards",
      scores: [
        { studentId: "st-03", score: 95 },
        { studentId: "st-01", score: 92 },
        { studentId: "st-12", score: 88 },
        { studentId: "st-04", score: 85 },
        { studentId: "st-07", score: 82 },
      ],
    },
    {
      id: "homework",
      title: "Bài tập về nhà",
      unit: "điểm",
      icon: "homework",
      scores: [
        { studentId: "st-06", score: 50 },
        { studentId: "st-02", score: 48 },
        { studentId: "st-05", score: 46 },
        { studentId: "st-12", score: 45 },
        { studentId: "st-09", score: 44 },
      ],
    },
    {
      id: "minigames",
      title: "Mini Games",
      unit: "điểm",
      icon: "game",
      scores: [],
    },
  ],
};
