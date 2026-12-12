/**
 * The three class formats (T-070). One source for /classes and /classes/schedule so both pages
 * name, colour and describe each format the same way. Facts come from cô Thư's posters (2026-12-10),
 * CONTACT_INFO and the tuition plans; anything not yet confirmed says so (D-06).
 */
import type { ClassFormat, ClassItem, ClassSession } from "./mock.ts";

export type FormatTone = "pink" | "sky" | "mint";

export interface FormatGuide {
  id: ClassFormat;
  /** anchor id on /classes */
  anchor: string;
  name: string;
  short: string;
  tagline: string;
  tone: FormatTone;
  facts: Readonly<Record<FactKey, string>>;
  /** comparison table: the phrase to scan for, plus a quieter note; pending = not yet confirmed by cô Thư (D-06) */
  compare: Readonly<Record<Exclude<FactKey, "parents">, CompareCell>>;
  goodFor: readonly string[];
  /** what the family needs at home; only where it really applies */
  needs?: readonly string[];
}

export type FactKey = "where" | "size" | "when" | "parents";

export interface CompareCell {
  key: string;
  note?: string;
  pending?: boolean;
}

export const FACT_LABELS: Readonly<Record<FactKey, string>> = {
  where: "Học ở đâu",
  size: "Sĩ số",
  when: "Lịch học",
  parents: "Phụ huynh theo dõi",
};

export const FORMAT_GUIDES: readonly FormatGuide[] = [
  {
    id: "Offline",
    anchor: "offline",
    name: "Học trực tiếp tại lớp",
    short: "Offline",
    tagline: "Cô và các bạn học cùng nhau trong một phòng học.",
    tone: "pink",
    facts: {
      where: "Lớp học tại Xã An Phước, Đồng Nai",
      size: "10–15 học sinh/lớp",
      when: "Buổi sáng 8:00 – 9:30 hoặc 9:30 – 11:00",
      parents: "Tiến độ cập nhật qua chế độ Phụ huynh trên LMS",
    },
    compare: {
      where: { key: "Tại lớp", note: "Xã An Phước, Đồng Nai" },
      size: { key: "10–15 học sinh", note: "Mỗi lớp" },
      when: { key: "Buổi sáng", note: "8:00 – 9:30 hoặc 9:30 – 11:00" },
    },
    goodFor: [
      "Bé cần môi trường lớp học và bạn bè cùng học",
      "Sửa phát âm và luyện phản xạ nói trực tiếp với cô",
    ],
  },
  {
    id: "Online",
    anchor: "online",
    name: "Học trực tuyến",
    short: "Online",
    tagline: "Học tại nhà qua phòng học trực tuyến, vẫn có cô và các bạn.",
    tone: "sky",
    facts: {
      where: "Tại nhà, qua máy tính hoặc máy tính bảng",
      size: "Nhóm nhỏ (sĩ số chờ cô Thư xác nhận)",
      when: "Theo lịch từng lớp trong bảng Lịch khai giảng",
      parents: "Tiến độ cập nhật qua chế độ Phụ huynh trên LMS",
    },
    compare: {
      where: { key: "Tại nhà", note: "Qua máy tính hoặc máy tính bảng" },
      size: { key: "Nhóm nhỏ", note: "Sĩ số chờ cô Thư xác nhận", pending: true },
      when: { key: "Theo lịch từng lớp", note: "Xem bảng Lịch khai giảng" },
    },
    goodFor: [
      "Gia đình ở xa hoặc muốn tiết kiệm thời gian di chuyển",
      "Kết hợp bài tập và trò chơi tương tác trên LMS",
    ],
    needs: ["Máy tính hoặc máy tính bảng có camera", "Tai nghe có micro", "Mạng internet ổn định"],
  },
  {
    id: "1-1",
    anchor: "kem-1-1",
    name: "Kèm riêng 1–1",
    short: "Kèm 1–1",
    tagline: "Một cô, một học viên, giáo án thiết kế riêng theo mục tiêu.",
    tone: "mint",
    facts: {
      where: "Tại lớp hoặc trực tuyến (chờ cô Thư xác nhận)",
      size: "1 học viên",
      when: "Linh hoạt theo lịch học viên và cô Thư",
      parents: "Tiến độ cập nhật qua chế độ Phụ huynh trên LMS",
    },
    compare: {
      where: { key: "Tại lớp hoặc trực tuyến", note: "Chờ cô Thư xác nhận", pending: true },
      size: { key: "1 học viên" },
      when: { key: "Linh hoạt", note: "Theo lịch học viên và cô Thư" },
    },
    goodFor: [
      "Cần lộ trình riêng hoặc luyện thi theo mục tiêu",
      "Muốn cô theo sát từng buổi học",
    ],
  },
];

export function getFormatGuide(id: ClassFormat): FormatGuide {
  const g = FORMAT_GUIDES.find((x) => x.id === id);
  if (!g) throw new Error(`Unknown class format: ${id}`);
  return g;
}

export const WEEK_DAYS: readonly { day: ClassSession["day"]; label: string; short: string }[] = [
  { day: 2, label: "Thứ 2", short: "T2" },
  { day: 3, label: "Thứ 3", short: "T3" },
  { day: 4, label: "Thứ 4", short: "T4" },
  { day: 5, label: "Thứ 5", short: "T5" },
  { day: 6, label: "Thứ 6", short: "T6" },
  { day: 7, label: "Thứ 7", short: "T7" },
  { day: 8, label: "Chủ nhật", short: "CN" },
];

export interface WeekSlot {
  cls: ClassItem;
  start: string;
  end: string;
}

/** Sessions grouped by weekday, sorted by start time; classes without sessions (1–1) are left out. */
export function buildWeek(classes: readonly ClassItem[]): Map<ClassSession["day"], WeekSlot[]> {
  const week = new Map<ClassSession["day"], WeekSlot[]>(WEEK_DAYS.map((d) => [d.day, []]));
  for (const cls of classes) {
    for (const s of cls.sessions ?? []) week.get(s.day)?.push({ cls, start: s.start, end: s.end });
  }
  for (const slots of week.values()) slots.sort((a, b) => a.start.localeCompare(b.start));
  return week;
}

/** "08:00" -> "8:00", the way the posters write times */
export function displayTime(hhmm: string): string {
  return hhmm.replace(/^0/, "");
}
