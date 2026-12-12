/**
 * Admission request ("phiếu đăng ký") — one field list shared by the landing LS-13 form, the /admissions pages
 * and the studio Excel export. Maps to `admission_requests` (DATA_MODEL §4.2) and the P-ADM / P-MARKET
 * consent rules (Privacy_Consent_Design). Data minimisation: birth year only, no address, no school records.
 * Field list awaits owner sign-off (D-50).
 */

export type RequestType = "CONSULTATION" | "TRIAL" | "PLACEMENT" | "ENROLLMENT";
export type Relationship = "MOTHER" | "FATHER" | "GRANDPARENT" | "GUARDIAN" | "SELF";
export type ContactChannel = "PHONE" | "ZALO" | "EMAIL";
export type ContactTime = "MORNING" | "AFTERNOON" | "EVENING" | "ANY";
export type Program = "KIDS" | "SECONDARY" | "IELTS" | "UNSURE";
export type Level = "NEW" | "BASIC" | "INTERMEDIATE" | "ADVANCED" | "UNKNOWN";
export type Goal = "COMMUNICATION" | "SCHOOL" | "EXAM" | "CERTIFICATE" | "CONFIDENCE";
export type StudyFormat = "OFFLINE" | "ONLINE" | "ANY";
export type Slot = "WEEKDAY_AFTERNOON" | "WEEKDAY_EVENING" | "SATURDAY" | "SUNDAY";
export type HeardFrom = "FACEBOOK" | "ZALO" | "FRIEND" | "SEARCH" | "FLYER" | "OTHER";

export type Option<V extends string> = { value: V; label: string };

export const REQUEST_TYPES: Option<RequestType>[] = [
  { value: "CONSULTATION", label: "Tư vấn lộ trình" },
  { value: "TRIAL", label: "Học thử" },
  { value: "PLACEMENT", label: "Kiểm tra đầu vào" },
  { value: "ENROLLMENT", label: "Ghi danh lớp" },
];
export const RELATIONSHIPS: Option<Relationship>[] = [
  { value: "MOTHER", label: "Mẹ" },
  { value: "FATHER", label: "Bố" },
  { value: "GRANDPARENT", label: "Ông / Bà" },
  { value: "GUARDIAN", label: "Người giám hộ khác" },
  { value: "SELF", label: "Học viên tự đăng ký" },
];
export const CONTACT_CHANNELS: Option<ContactChannel>[] = [
  { value: "PHONE", label: "Gọi điện" },
  { value: "ZALO", label: "Zalo" },
  { value: "EMAIL", label: "Email" },
];
export const CONTACT_TIMES: Option<ContactTime>[] = [
  { value: "ANY", label: "Giờ nào cũng được" },
  { value: "MORNING", label: "Buổi sáng" },
  { value: "AFTERNOON", label: "Buổi chiều" },
  { value: "EVENING", label: "Buổi tối" },
];
export const GRADES: Option<string>[] = [
  { value: "K", label: "Mầm non" },
  ...Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: `Lớp ${i + 1}` })),
  { value: "OTHER", label: "Đã tốt nghiệp / người lớn" },
];
export const PROGRAMS: Option<Program>[] = [
  { value: "KIDS", label: "Tiếng Anh Thiếu nhi" },
  { value: "SECONDARY", label: "Tiếng Anh THCS (Lớp 6–9)" },
  { value: "IELTS", label: "Luyện thi IELTS" },
  { value: "UNSURE", label: "Chưa rõ, cần cô tư vấn" },
];
export const LEVELS: Option<Level>[] = [
  { value: "NEW", label: "Mới bắt đầu" },
  { value: "BASIC", label: "Biết cơ bản" },
  { value: "INTERMEDIATE", label: "Khá" },
  { value: "ADVANCED", label: "Tốt" },
  { value: "UNKNOWN", label: "Chưa rõ" },
];
export const GOALS: Option<Goal>[] = [
  { value: "COMMUNICATION", label: "Giao tiếp tự tin" },
  { value: "SCHOOL", label: "Học tốt môn Anh ở trường" },
  { value: "EXAM", label: "Ôn thi chuyển cấp" },
  { value: "CERTIFICATE", label: "Lấy chứng chỉ (Cambridge, IELTS)" },
  { value: "CONFIDENCE", label: "Yêu thích, bớt sợ tiếng Anh" },
];
export const FORMATS: Option<StudyFormat>[] = [
  { value: "OFFLINE", label: "Học tại lớp" },
  { value: "ONLINE", label: "Học trực tuyến" },
  { value: "ANY", label: "Hình thức nào cũng được" },
];
export const SLOTS: Option<Slot>[] = [
  { value: "WEEKDAY_AFTERNOON", label: "Chiều trong tuần (17:00–19:00)" },
  { value: "WEEKDAY_EVENING", label: "Tối trong tuần (19:00–21:00)" },
  { value: "SATURDAY", label: "Thứ Bảy" },
  { value: "SUNDAY", label: "Chủ nhật" },
];
export const HEARD_FROM: Option<HeardFrom>[] = [
  { value: "FRIEND", label: "Người quen giới thiệu" },
  { value: "FACEBOOK", label: "Facebook" },
  { value: "ZALO", label: "Zalo" },
  { value: "SEARCH", label: "Tìm trên Google" },
  { value: "FLYER", label: "Tờ rơi, băng rôn" },
  { value: "OTHER", label: "Khác" },
];

/** Version of the admission data notice the parent agreed to; stored with each consent (Privacy_Consent_Design §ConsentEvent). */
export const ADMISSION_NOTICE_VERSION = "P-ADM-2026-12-draft";
export const MESSAGE_MAX = 500;

/** What the parent types. */
export interface AdmissionInput {
  requestType: RequestType;
  contactName: string;
  relationship: Relationship | "";
  phone: string;
  zaloSamePhone: boolean;
  email: string;
  preferredContact: ContactChannel;
  contactTime: ContactTime;
  studentName: string;
  birthYear: string;
  grade: string;
  program: Program | "";
  targetBand: string;
  level: Level | "";
  goals: Goal[];
  format: StudyFormat | "";
  slots: Slot[];
  classId: string;
  heardFrom: HeardFrom | "";
  message: string;
  consentAdmission: boolean;
  consentMarketing: boolean;
}

/** What gets stored (and exported): the input, cleaned, plus system fields. */
export interface AdmissionRecord extends Omit<AdmissionInput, "phone" | "birthYear"> {
  id: string;
  referenceCode: string;
  createdAt: string;
  status: "NEW";
  sourceSite: "S01" | "S02" | "STUDIO";
  sourceSection: string;
  /** E.164, e.g. +84903112456 */
  phone: string;
  birthYear: number;
  noticeVersion: string;
  consentAt: string;
  idempotencyKey: string;
}

export function emptyAdmission(requestType: RequestType = "CONSULTATION"): AdmissionInput {
  return {
    requestType,
    contactName: "",
    relationship: "",
    phone: "",
    zaloSamePhone: true,
    email: "",
    preferredContact: "ZALO",
    contactTime: "ANY",
    studentName: "",
    birthYear: "",
    grade: "",
    program: "",
    targetBand: "",
    level: "",
    goals: [],
    format: "",
    slots: [],
    classId: "",
    heardFrom: "",
    message: "",
    consentAdmission: false,
    consentMarketing: false,
  };
}

/** Vietnamese mobile number → E.164 (+84…), or null. Accepts 0903 112 456, +84 903112456, 84903112456. */
export function normalizePhoneVN(raw: string): string | null {
  let d = raw.replace(/[\s.\-()]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (!/^\d+$/.test(d)) return null;
  if (d.startsWith("84")) d = d.slice(2);
  else if (d.startsWith("0")) d = d.slice(1);
  return /^[35789]\d{8}$/.test(d) ? `+84${d}` : null;
}

export type AdmissionField = keyof AdmissionInput;
export type AdmissionErrors = Partial<Record<AdmissionField, string>>;

/** The wizard's steps and the fields each one owns, so a step can be checked alone. */
export const STEP_FIELDS: AdmissionField[][] = [
  ["contactName", "relationship", "phone", "email", "preferredContact"],
  ["studentName", "birthYear", "grade", "program", "targetBand", "level", "goals"],
  ["format", "slots", "classId", "heardFrom", "message", "consentAdmission"],
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns Vietnamese error messages (dictionary keys) per field; empty object = valid. */
export function validateAdmission(v: AdmissionInput, opts: { now?: Date; needsClass?: boolean } = {}): AdmissionErrors {
  const e: AdmissionErrors = {};
  const year = (opts.now ?? new Date()).getFullYear();
  if (v.contactName.trim().length < 2) e.contactName = "Vui lòng nhập họ tên người liên hệ.";
  if (!v.relationship) e.relationship = "Vui lòng chọn quan hệ với học viên.";
  if (!normalizePhoneVN(v.phone)) e.phone = "Số di động chưa đúng, ví dụ 0903 112 456.";
  if (v.email.trim() && !EMAIL.test(v.email.trim())) e.email = "Email chưa đúng định dạng.";
  if (v.preferredContact === "EMAIL" && !v.email.trim()) e.email = "Cô sẽ liên hệ qua email, vui lòng nhập email.";
  if (v.relationship !== "SELF" && v.studentName.trim().length < 2) e.studentName = "Vui lòng nhập tên học viên.";
  const by = Number(v.birthYear);
  if (!/^\d{4}$/.test(v.birthYear.trim()) || by < year - 70 || by > year - 3) e.birthYear = "Năm sinh chưa đúng, ví dụ 2017.";
  if (!v.grade) e.grade = "Vui lòng chọn lớp đang học.";
  if (!v.program) e.program = "Vui lòng chọn chương trình.";
  if (v.program === "IELTS" && v.targetBand.trim() && !/^(?:[1-8](?:\.[05])?|9(?:\.0)?)$/.test(v.targetBand.trim()))
    e.targetBand = "Band mục tiêu từ 1.0 đến 9.0, ví dụ 6.5.";
  if (!v.level) e.level = "Vui lòng chọn trình độ hiện tại.";
  if (!v.format) e.format = "Vui lòng chọn hình thức học.";
  if ((v.requestType === "TRIAL" || v.requestType === "PLACEMENT") && v.slots.length === 0)
    e.slots = "Chọn ít nhất một khung giờ để cô xếp lịch.";
  if (v.requestType === "ENROLLMENT" && opts.needsClass && !v.classId) e.classId = "Vui lòng chọn lớp muốn ghi danh.";
  if (v.message.length > MESSAGE_MAX) e.message = "Lời nhắn tối đa 500 ký tự.";
  if (!v.consentAdmission) e.consentAdmission = "Cần đồng ý để cô liên hệ và xử lý phiếu đăng ký.";
  return e;
}

/** Cleans a valid input into a record. Call only after validateAdmission returned no errors. */
export function toRecord(
  v: AdmissionInput,
  source: { site: AdmissionRecord["sourceSite"]; section: string },
  now = new Date(),
): AdmissionRecord {
  const stamp = now.toISOString();
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const ref = `${source.site}-${v.requestType.slice(0, 3)}-${formatVnTime(stamp).slice(2, 10).replace(/-/g, "")}-${rand.slice(0, 4)}`;
  return {
    ...v,
    contactName: v.contactName.trim(),
    studentName: v.relationship === "SELF" && !v.studentName.trim() ? v.contactName.trim() : v.studentName.trim(),
    email: v.email.trim().toLowerCase(),
    targetBand: v.program === "IELTS" ? v.targetBand.trim() : "",
    classId: v.requestType === "ENROLLMENT" ? v.classId : "",
    message: v.message.trim(),
    phone: normalizePhoneVN(v.phone) ?? v.phone,
    birthYear: Number(v.birthYear),
    id: `adm-${rand.toLowerCase()}`,
    referenceCode: ref,
    createdAt: stamp,
    status: "NEW",
    sourceSite: source.site,
    sourceSection: source.section,
    noticeVersion: ADMISSION_NOTICE_VERSION,
    consentAt: stamp,
    idempotencyKey: `${source.site}:${normalizePhoneVN(v.phone)}:${v.requestType}:${stamp.slice(0, 10)}`,
  };
}

// ---------- Excel export ----------

type Translate = (s: string, vars?: Record<string, string | number>) => string;
const same: Translate = (s) => s;

function label<V extends string>(opts: Option<V>[], v: string | undefined, t: Translate) {
  const hit = opts.find((o) => o.value === v);
  return hit ? t(hit.label) : (v ?? "");
}
const labels = <V extends string>(opts: Option<V>[], vs: string[] | undefined, t: Translate) =>
  (vs ?? []).map((v) => label(opts, v, t)).join("; ");
const yesNo = (b: boolean | undefined, t: Translate) => (b === undefined ? "" : b ? t("Có") : t("Không"));

/** "2026-12-09T07:30:00.000Z" → "2026-12-09 14:30" in Vietnam time (fixed UTC+7, no DST). Other text passes through. */
export function formatVnTime(iso: string | undefined) {
  if (!iso) return "";
  const d = new Date(Date.parse(iso) + 7 * 3600_000);
  return Number.isNaN(d.getTime()) ? iso : d.toISOString().slice(0, 16).replace("T", " ");
}

/** Older or partial records (e.g. studio sample rows) export with the missing columns left blank. */
type Row = Partial<AdmissionRecord>;

export interface ExportColumn {
  header: string;
  width: number;
  value: (r: Row, t: Translate) => string | number;
}

export const EXPORT_COLUMNS: ExportColumn[] = [
  { header: "Mã phiếu", width: 24, value: (r) => r.referenceCode ?? r.id ?? "" },
  { header: "Ngày gửi", width: 17, value: (r) => formatVnTime(r.createdAt) },
  { header: "Loại yêu cầu", width: 18, value: (r, t) => label(REQUEST_TYPES, r.requestType, t) },
  { header: "Trạng thái", width: 12, value: (r) => r.status ?? "" },
  { header: "Người liên hệ", width: 24, value: (r) => r.contactName ?? "" },
  { header: "Quan hệ", width: 16, value: (r, t) => label(RELATIONSHIPS, r.relationship, t) },
  { header: "Số điện thoại", width: 16, value: (r) => r.phone ?? "" },
  { header: "Zalo cùng số", width: 12, value: (r, t) => yesNo(r.zaloSamePhone, t) },
  { header: "Email", width: 26, value: (r) => r.email ?? "" },
  { header: "Liên hệ qua", width: 12, value: (r, t) => label(CONTACT_CHANNELS, r.preferredContact, t) },
  { header: "Giờ liên hệ", width: 16, value: (r, t) => label(CONTACT_TIMES, r.contactTime, t) },
  { header: "Học viên", width: 24, value: (r) => r.studentName ?? "" },
  { header: "Năm sinh", width: 10, value: (r) => r.birthYear ?? "" },
  { header: "Lớp đang học", width: 14, value: (r, t) => label(GRADES, r.grade, t) },
  { header: "Chương trình", width: 24, value: (r, t) => label(PROGRAMS, r.program, t) },
  { header: "Band IELTS mục tiêu", width: 12, value: (r) => r.targetBand ?? "" },
  { header: "Trình độ", width: 14, value: (r, t) => label(LEVELS, r.level, t) },
  { header: "Mục tiêu", width: 36, value: (r, t) => labels(GOALS, r.goals, t) },
  { header: "Hình thức", width: 18, value: (r, t) => label(FORMATS, r.format, t) },
  { header: "Khung giờ", width: 36, value: (r, t) => labels(SLOTS, r.slots, t) },
  { header: "Lớp ghi danh", width: 16, value: (r) => r.classId ?? "" },
  { header: "Biết đến lớp qua", width: 20, value: (r, t) => label(HEARD_FROM, r.heardFrom, t) },
  { header: "Lời nhắn", width: 48, value: (r) => r.message ?? "" },
  { header: "Đồng ý xử lý dữ liệu tuyển sinh", width: 14, value: (r, t) => yesNo(r.consentAdmission, t) },
  { header: "Đồng ý nhận tin", width: 12, value: (r, t) => yesNo(r.consentMarketing, t) },
  { header: "Phiên bản thông báo", width: 22, value: (r) => r.noticeVersion ?? "" },
  { header: "Thời điểm đồng ý", width: 17, value: (r) => formatVnTime(r.consentAt) },
  { header: "Nguồn", width: 14, value: (r) => [r.sourceSite, r.sourceSection].filter(Boolean).join(" · ") },
];

/** Header row + one row per record, labels translated for the current language. */
export function toExportRows(records: Row[], t: Translate = same): (string | number)[][] {
  return [EXPORT_COLUMNS.map((c) => t(c.header)), ...records.map((r) => EXPORT_COLUMNS.map((c) => c.value(r, t)))];
}

// ---------- demo storage (until the backend API exists) ----------

const STORE = "elms-demo-admissions";

/** shortcut: demo records live in this browser tab's sessionStorage only; replace with POST /admissions when Codex ships the API. */
export function saveDemoAdmission(r: AdmissionRecord) {
  try {
    sessionStorage.setItem(STORE, JSON.stringify([r, ...loadDemoAdmissions()]));
  } catch {
    /* storage full or blocked: the confirmation still shows */
  }
}

export function loadDemoAdmissions(): AdmissionRecord[] {
  try {
    const raw = sessionStorage.getItem(STORE);
    return raw ? (JSON.parse(raw) as AdmissionRecord[]) : [];
  } catch {
    return [];
  }
}
