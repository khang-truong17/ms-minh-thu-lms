// T-084: class lifecycle and the "class 360" facts, computed from the studio mock so the UI never invents a number.
// Stages STARTING_SOON and GRADUATING are derived from dates/lesson counts, not stored: the DB keeps classes.status
// (PLANNED, OPEN, RUNNING, FINISHED, CANCELLED; DATA_MODEL.md §4.7). Thresholds wait for the owner (D-58).
import type {
  AttendanceRosterItem,
  GradingSubmission,
  StudioClass,
  StudioSession,
  StudioStudent,
  TuitionObligation,
} from "../mock";

export type LifecycleStage =
  | "PLANNED"
  | "ENROLLING"
  | "STARTING_SOON"
  | "RUNNING"
  | "GRADUATING"
  | "FINISHED"
  | "CANCELLED";

/** Left-to-right order of the lifecycle board; CANCELLED sits outside the flow. */
export const STAGE_ORDER: readonly LifecycleStage[] = ["PLANNED", "ENROLLING", "STARTING_SOON", "RUNNING", "GRADUATING", "FINISHED"];

export const STAGE_LABEL: Readonly<Record<LifecycleStage, string>> = {
  PLANNED: "Dự kiến",
  ENROLLING: "Đang tuyển sinh",
  STARTING_SOON: "Sắp khai giảng",
  RUNNING: "Đang học",
  GRADUATING: "Chuẩn bị tốt nghiệp",
  FINISHED: "Đã kết thúc",
  CANCELLED: "Đã hủy",
};

/** shortcut: proposed thresholds until the owner answers D-58 */
export const STARTING_SOON_DAYS = 14;
export const GRADUATING_LESSONS_LEFT = 4;
/** DATA_MODEL.md: a GROUP class needs capacity 2–10, so 2 learners is the smallest class that can open */
export const MIN_GROUP_SIZE = 2;

const DAY_MS = 86_400_000;
const daysBetween = (fromIso: string, toIso: string) => Math.round((Date.parse(toIso) - Date.parse(fromIso)) / DAY_MS);

export function lifecycleStage(
  // CANCELLED is in the DB enum (DATA_MODEL.md) but not yet in the studio mock type
  cls: Pick<StudioClass, "startsOn" | "sessionsPlanned" | "sessionsDone"> & { status: StudioClass["status"] | "CANCELLED" },
  today: string,
): LifecycleStage {
  switch (cls.status) {
    case "PLANNED":
      return "PLANNED";
    case "OPEN":
      return cls.startsOn && daysBetween(today, cls.startsOn) <= STARTING_SOON_DAYS ? "STARTING_SOON" : "ENROLLING";
    case "RUNNING": {
      const left = lessonsLeft(cls);
      return left !== null && left <= GRADUATING_LESSONS_LEFT ? "GRADUATING" : "RUNNING";
    }
    case "FINISHED":
      return "FINISHED";
    default:
      return "CANCELLED";
  }
}

export function lessonsLeft(cls: Pick<StudioClass, "sessionsPlanned" | "sessionsDone">): number | null {
  if (cls.sessionsPlanned === undefined || cls.sessionsDone === undefined) return null;
  return Math.max(0, cls.sessionsPlanned - cls.sessionsDone);
}

/** "KIDS-02 · Starters" → "KIDS-02": students, submissions and tuition rows name their class this way */
export const classCodeOf = (className: string) => className.split(" · ")[0].trim();

export interface ClassData {
  sessions: readonly StudioSession[];
  attendanceBySession: Readonly<Record<string, readonly AttendanceRosterItem[]>>;
  students: readonly StudioStudent[];
  submissions: readonly GradingSubmission[];
  obligations: readonly TuitionObligation[];
}

export interface ClassFacts {
  sessions: StudioSession[];
  /** sessions on `today`, the ones the attendance board opens */
  todaySessions: StudioSession[];
  nextSession: StudioSession | null;
  students: StudioStudent[];
  /** share of PRESENT + LATE over all recorded marks, 0–1; null when nothing is recorded */
  attendanceRate: number | null;
  pendingGrading: number;
  unpaidObligations: number;
}

export function classFacts(cls: Pick<StudioClass, "id" | "code">, data: ClassData, today: string): ClassFacts {
  const sessions = data.sessions.filter((s) => s.classId === cls.id).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
  const marks = sessions.flatMap((s) => data.attendanceBySession[s.id] ?? []);
  const attended = marks.filter((m) => m.status === "PRESENT" || m.status === "LATE").length;
  const own = (row: { className: string }) => classCodeOf(row.className) === cls.code;
  return {
    sessions,
    todaySessions: sessions.filter((s) => s.date === today && s.status !== "CANCELLED"),
    nextSession: sessions.find((s) => s.date >= today && s.status === "SCHEDULED") ?? null,
    students: data.students.filter(own),
    attendanceRate: marks.length ? attended / marks.length : null,
    pendingGrading: data.submissions.filter((x) => own(x) && x.status === "PENDING").length,
    unpaidObligations: data.obligations.filter((x) => own(x) && x.status !== "PAID").length,
  };
}

export interface ChecklistItem {
  label: string;
  /** true/false when the data can tell; null = the teacher ticks it by hand (not stored yet) */
  done: boolean | null;
}

/** What has to be true before the class can move on. Items with done=null are a proposal until the owner confirms (D-58). */
export function stageChecklist(stage: LifecycleStage, cls: StudioClass, facts: ClassFacts): ChecklistItem[] {
  const minSize = cls.type === "ONE_ON_ONE" ? 1 : MIN_GROUP_SIZE;
  switch (stage) {
    case "PLANNED":
    case "ENROLLING":
      return [
        { label: "Có ngày khai giảng", done: Boolean(cls.startsOn) },
        { label: "Có phòng học hoặc đường dẫn lớp", done: cls.roomOrUrl.trim().length > 0 },
        { label: `Đủ sĩ số tối thiểu (${minSize})`, done: cls.enrolled >= minSize },
        { label: "Hiện trên trang Lịch khai giảng", done: cls.type === "ONE_ON_ONE" ? null : cls.listedPublicly },
      ];
    case "STARTING_SOON":
      return [
        { label: "Tài khoản học viên đã kích hoạt", done: facts.students.length > 0 && facts.students.every((s) => s.accountStatus === "ACTIVE") },
        { label: "Đã gửi lịch học và đường dẫn cho phụ huynh", done: null },
        { label: "Học phí kỳ đầu đã đóng", done: facts.unpaidObligations === 0 },
      ];
    case "RUNNING":
      return [
        { label: "Đã điểm danh buổi hôm nay", done: facts.todaySessions.length === 0 ? null : facts.todaySessions.every((s) => s.status === "DONE") },
        { label: "Không còn bài chờ chấm", done: facts.pendingGrading === 0 },
        { label: "Không còn khoản học phí chưa đóng", done: facts.unpaidObligations === 0 },
      ];
    case "GRADUATING":
      return [
        { label: "Đã lên lịch kiểm tra cuối khóa", done: null },
        { label: "Không còn bài chờ chấm", done: facts.pendingGrading === 0 },
        { label: "Đã gửi nhận xét cuối khóa cho phụ huynh", done: null },
        { label: "Đã tư vấn lớp tiếp theo cho từng học viên", done: null },
      ];
    case "FINISHED":
      return [
        { label: "Đã ẩn khỏi trang Lịch khai giảng", done: !cls.listedPublicly },
        { label: "Không còn khoản học phí chưa đóng", done: facts.unpaidObligations === 0 },
      ];
    default:
      return [];
  }
}
