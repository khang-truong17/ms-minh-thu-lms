/**
 * LS-18 "Những con số": no invented numbers.
 * - PRODUCT_STATS are true by product design (programs, skills, mascots in this repo).
 * - ACHIEVEMENT_STATS only hold numbers cô Thư herself gave (D-01, D-31); never add one from memory.
 */

export type Stat = {
  id: string;
  value: number;
  /** e.g. "+" or ".0"; shown after the number */
  suffix?: string;
  label: string;
  /** achievements only: when the project team checked the figure */
  verifiedOn?: string;
};

export const PRODUCT_STATS: readonly Stat[] = [
  { id: "worlds", value: 3, label: "Thế giới học tập: Thiếu nhi, THCS, IELTS" },
  { id: "skills", value: 4, label: "Kỹ năng Nghe · Nói · Đọc · Viết" },
  { id: "mascots", value: 6, label: "Bạn nhỏ đồng hành cùng bé" },
];

// Stated by cô Thư on her tuyển sinh posters, sent by the owner 2026-12-10. Certificate scans still pending (D-31).
export const ACHIEVEMENT_STATS: readonly Stat[] = [
  { id: "years", value: 4, label: "Năm kinh nghiệm giảng dạy", verifiedOn: "2026-12-10" },
  { id: "ielts", value: 7, suffix: ".0", label: "Band IELTS của cô Thư", verifiedOn: "2026-12-10" },
];

/** draft-only placeholders naming the decision each number waits for */
export const PENDING_ACHIEVEMENTS: readonly { label: string; waitsFor: string }[] = [
  { label: "Học viên đang theo học", waitsFor: "D-01" },
];

export function getVerifiedAchievements(items: readonly Stat[]): Stat[] {
  return items.filter((s) => Boolean(s.verifiedOn) && Number.isFinite(s.value) && s.value >= 0);
}

/** Vietnamese grouping: 25856 -> "25.856" */
export function formatStat(value: number): string {
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 1 }).format(value);
}
