import { TESTIMONIALS } from "../homepage/testimonials.ts";
/**
 * LS-16 credentials and LS-17 student/parent feedback.
 * Nothing here may be invented: both lists start EMPTY and are filled only with real material
 * (D-31: teacher certificates checked against the original; ADR-005 / BR-PRO-005: publishing consent).
 */

export type MediaImage = { src: string; width: number; height: number; alt: string };

export type Credential = {
  id: string;
  /** short tab label */
  tab: string;
  /** the certificate name as printed (Vietnamese side when bilingual) */
  title: string;
  issuer: string;
  /** MM/YYYY as printed */
  issued?: string;
  /** printed facts worth reading at a glance: grade, scores, course dates */
  facts?: readonly { label: string; value: string }[];
  /** status the document itself states, e.g. a completion letter awaiting the certificate */
  note?: string;
  image: MediaImage;
  /** date cô Thư (via the owner) sent the scan; required to publish */
  providedOn?: string;
  /** what was covered on the scan before publishing; must be set (may be empty) to publish */
  covered?: readonly string[];
  /** set only after the project team compared the scan with the original (D-31) */
  verifiedOn?: string;
  /** issuer's public verification page + code printed on the certificate (e.g. Cambridge/British Council/ETS lookup) */
  verify?: { url: string; code?: string };
};

export type FeedbackItem = {
  id: string;
  role: "student" | "parent";
  /** never a full name: e.g. "Phụ huynh học sinh lớp 4", "Học sinh IELTS" */
  authorLabel: string;
  program?: "kids" | "secondary" | "ielts";
  /** photo/screenshot of the real feedback; names, avatars and phone numbers must be covered */
  image?: MediaImage;
  /** optional short typed excerpt of the same feedback, word for word */
  quote?: string;
  /** personal data on the image has been covered (names, faces, avatars, phone numbers) */
  redacted: boolean;
  consent: {
    /** P-PUBLIC consent of the parent/guardian */
    guardian: boolean;
    /** consent of the child when the student is 7 or older (ADR-005) */
    child: boolean | "not-required";
    recordedOn?: string;
  };
};

// LS-16 / D-31: scans sent by the owner 2026-12-13. Facts below are copied from the scans, nothing added.
// Covered before publishing (public repo + public page): date/place of birth, national ID, candidate photo,
// serial/register numbers, IELTS candidate & TRF numbers. Originals are kept outside the repo.
const SCAN = "2026-12-13";
const DOB = "ngày sinh";
export const CREDENTIALS: readonly Credential[] = [
  {
    id: "ielts", tab: "IELTS 7.0", title: "IELTS Academic, Overall Band 7.0 (CEFR C1)",
    issuer: "IDP Education Việt Nam (British Council, IDP, Cambridge English)", issued: "08/2024",
    facts: [
      { label: "Listening", value: "7.0" }, { label: "Reading", value: "7.5" }, { label: "Writing", value: "6.5" },
      { label: "Speaking", value: "6.0" }, { label: "Overall", value: "7.0" },
    ],
    image: { src: "/images/credentials/ielts-academic-trf.webp", width: 1318, height: 1800,
      alt: "Phiếu điểm IELTS Academic của Huỳnh Quốc Minh Thư, thi ngày 18/08/2024: Nghe 7.0, Đọc 7.5, Viết 6.5, Nói 6.0, tổng 7.0, CEFR C1. Số định danh, ngày sinh, ảnh thẻ, số báo danh và số phiếu điểm đã được che." },
    providedOn: SCAN, covered: ["số định danh", DOB, "ảnh thẻ", "số báo danh", "số phiếu điểm"],
  },
  {
    id: "cu-nhan", tab: "Cử nhân Ngôn ngữ Anh", title: "Bằng Cử nhân Ngôn ngữ Anh",
    issuer: "Trường Đại học Kinh tế – Tài chính TP.HCM (UEF)", issued: "07/2022",
    facts: [{ label: "Hạng tốt nghiệp", value: "Xuất sắc" }],
    image: { src: "/images/credentials/bang-cu-nhan-ngon-ngu-anh.webp", width: 1800, height: 1304,
      alt: "Bằng Cử nhân Ngôn ngữ Anh, Trường Đại học Kinh tế – Tài chính TP.HCM cấp cho Huỳnh Quốc Minh Thư ngày 30/07/2022, hạng tốt nghiệp Xuất sắc. Ngày sinh, số hiệu và số vào sổ đã được che." },
    providedOn: SCAN, covered: [DOB, "số hiệu", "số vào sổ"],
  },
  {
    id: "tesol", tab: "TESOL", title: "Chứng chỉ TESOL – Phương pháp giảng dạy tiếng Anh (Module 2)",
    issuer: "Trường ĐH Khoa học Xã hội và Nhân văn, ĐHQG TP.HCM", issued: "03/2023",
    facts: [{ label: "Xếp loại", value: "Giỏi" }],
    image: { src: "/images/credentials/tesol-module-2.webp", width: 1800, height: 1272,
      alt: "Chứng chỉ TESOL Module 2, Trường Đại học Khoa học Xã hội và Nhân văn cấp cho Huỳnh Quốc Minh Thư ngày 09/03/2023, xếp loại Giỏi. Ngày sinh, nơi sinh và số vào sổ đã được che." },
    providedOn: SCAN, covered: [DOB, "nơi sinh", "số vào sổ"],
  },
  {
    id: "nvsp", tab: "Nghiệp vụ sư phạm", title: "Chứng chỉ Bồi dưỡng nghiệp vụ sư phạm cho giáo viên Tiếng Anh cấp THCS",
    issuer: "Trường Đại học Sư phạm Hà Nội 2", issued: "12/2025",
    facts: [{ label: "Thời gian học", value: "11/2024 – 12/2025" }, { label: "Xếp loại", value: "Giỏi" }],
    image: { src: "/images/credentials/boi-duong-nghiep-vu-su-pham.webp", width: 1800, height: 1220,
      alt: "Chứng chỉ Bồi dưỡng nghiệp vụ sư phạm cho giáo viên Tiếng Anh cấp Trung học cơ sở, Trường Đại học Sư phạm Hà Nội 2 cấp cho Huỳnh Quốc Minh Thư ngày 11/12/2025, xếp loại Giỏi. Ngày sinh, nơi sinh, số hiệu và số vào sổ đã được che." },
    providedOn: SCAN, covered: [DOB, "nơi sinh", "số hiệu", "số vào sổ"],
  },
  {
    id: "itm", tab: "Phương pháp dạy IELTS", title: "Xác nhận hoàn thành khóa Methods of Teaching IELTS (ITM 40)",
    issuer: "TESOL Simple Education", issued: "06/2026",
    facts: [{ label: "Thời gian học", value: "04/2026 – 06/2026" }],
    note: "Giấy xác nhận hoàn thành khóa học. Chứng chỉ từ ALAP đang chờ cấp.",
    image: { src: "/images/credentials/methods-of-teaching-ielts-itm.webp", width: 1644, height: 1800,
      alt: "Giấy xác nhận Huỳnh Quốc Minh Thư đã hoàn thành khóa Methods of Teaching IELTS (ITM 40) từ 18/04/2026 đến 06/06/2026 tại TESOL Simple Education, đang chờ chứng chỉ từ ALAP. Ngày sinh đã được che." },
    providedOn: SCAN, covered: [DOB],
  },
];
// LS-17: full chat screenshots sent by the owner (2026-12-10), owner asked for the whole conversation (2026-12-10).
// Covered: chat-title and reply-quote names, avatars, the child's nickname, a sticker made from a real face photo;
// cut off: notification banners (names, links), input bar, keyboard. Owner confirmed consent to publish
// with names hidden. alt = the verbatim text (shared with the homepage HS-06 quotes) so screen readers get the message.
const FB_CONSENT = { guardian: true, child: true, recordedOn: "2026-12-10" } as const;
const verbatim = (id: string) => TESTIMONIALS.find((t) => t.id === id)?.quote ?? "";
const chat = (text: string) => (text ? `Ảnh chụp đoạn tin nhắn gửi cô Thư, tên và ảnh đại diện đã được che. Lời nhắn: ${text}` : "");
export const FEEDBACK: readonly FeedbackItem[] = [
  { id: "fb-2-nam", role: "student", authorLabel: "Học sinh học cùng cô 2 năm", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-2-nam-chat.webp", width: 1054, height: 1670, alt: chat(verbatim("fb-2-nam")) } },
  { id: "fb-phu-huynh", role: "parent", authorLabel: "Phụ huynh học sinh", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/phu-huynh-chat.webp", width: 1082, height: 1890, alt: chat(verbatim("fb-phu-huynh")) } },
  { id: "fb-nhieu-nam", role: "student", authorLabel: "Học sinh học cùng cô nhiều năm", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-nhieu-nam-chat.webp", width: 1056, height: 1670, alt: chat(verbatim("fb-nhieu-nam")) } },
  { id: "fb-ielts", role: "student", authorLabel: "Học viên lớp IELTS", program: "ielts", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-ielts-chat.webp", width: 945, height: 1070, alt: chat(verbatim("fb-ielts")) } },
  { id: "fb-genz", role: "student", authorLabel: "Học sinh", redacted: true, consent: FB_CONSENT,
    image: { src: "/feedback/hoc-vien-genz-chat.webp", width: 1056, height: 1840, alt: chat(verbatim("fb-genz")) } },
];

/** shortcut: draft site shows labelled empty frames so the layout can be reviewed; set false before launch (then empty sections are hidden, like LS-11). */
export const DRAFT_SHOW_EMPTY_FRAMES = true;

/** only https links to the issuer are rendered; anything else is dropped */
export function safeVerifyUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

/** D-31: shown once cô Thư sent the scan and its personal data was covered; verifiedOn only adds the "checked against original" badge. */
export function getPublishableCredentials(items: readonly Credential[]): Credential[] {
  return items.filter((c) => Boolean(c.providedOn) && Array.isArray(c.covered) && Boolean(c.image?.src));
}

/** ADR-005 / BR-PRO-005: guardian consent always; child consent unless not required; images must be redacted. */
export function isFeedbackPublishable(item: FeedbackItem): boolean {
  if (!item.consent.guardian) return false;
  if (item.role === "student" && item.consent.child !== true && item.consent.child !== "not-required") return false;
  if (item.image && !item.redacted) return false;
  return Boolean(item.image || item.quote);
}

export function getPublishableFeedback(items: readonly FeedbackItem[], role: "all" | FeedbackItem["role"] = "all"): FeedbackItem[] {
  return items.filter((f) => isFeedbackPublishable(f) && (role === "all" || f.role === role));
}
