import {
  projectScheduleItems,
  type ProjectedScheduleItem,
  type ScheduleItem,
} from "../../shared/components/schedule/scheduleListLogic.ts";
import type {
  AttendanceRecord,
  AttendanceStatus,
  HomeworkTabKey,
  ParentGradeRecord,
  ParentHomeworkItem,
  PeriodicReport,
  ReportKind,
  TeacherFeedback,
} from "./mock";

export type ParentViewState = "success" | "loading" | "empty" | "error" | "forbidden";

export function resolveViewState(raw: string | null | undefined): ParentViewState {
  if (raw === "loading" || raw === "empty" || raw === "error" || raw === "forbidden") {
    return raw;
  }
  return "success";
}

export function summarizeAttendance(records: readonly AttendanceRecord[]): Record<AttendanceStatus, number> {
  const counts: Record<AttendanceStatus, number> = {
    PRESENT: 0,
    LATE: 0,
    ABSENT: 0,
    EXCUSED: 0,
  };
  for (const record of records) {
    counts[record.status] += 1;
  }
  return counts;
}

export function filterHomeworkByTab(
  items: readonly ParentHomeworkItem[],
  tab: HomeworkTabKey,
): ParentHomeworkItem[] {
  return items.filter((item) => item.tab === tab);
}

/** R-S04B-05 AC: Only show PUBLISHED grades to parents. */
export function filterPublishedGrades(grades: readonly ParentGradeRecord[]): ParentGradeRecord[] {
  return grades.filter((g) => g.status === "PUBLISHED");
}

/** R-S04B-05 AC: Only show feedback with visible_to_parent = true. */
export function filterParentFeedback(feedbacks: readonly TeacherFeedback[]): TeacherFeedback[] {
  return feedbacks.filter((f) => f.visible_to_parent);
}

/** R-S04B-07 AC: Only show SENT reports (never DRAFT). */
export function filterSentReports(
  reports: readonly PeriodicReport[],
  kind: "ALL" | ReportKind = "ALL",
): PeriodicReport[] {
  return reports.filter((r) => r.status === "SENT" && (kind === "ALL" || r.kind === kind));
}

/** D-38: Parent Mode never exposes meeting_url. */
export function projectParentSchedule(items: readonly ScheduleItem[]): ProjectedScheduleItem[] {
  return projectScheduleItems(items, true);
}
