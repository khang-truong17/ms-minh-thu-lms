export type ScheduleItemType = "class" | "exam" | "coaching";
export type ScheduleItemStatus = "upcoming" | "live" | "completed" | "cancelled";

export interface ScheduleItem {
  id: string;
  title: string;
  type: ScheduleItemType;
  dateLabel: string;
  timeRange: string;
  status: ScheduleItemStatus;
  teacherName?: string;
  roomLabel?: string;
  meeting_url?: string;
}

export interface ProjectedScheduleItem {
  id: string;
  title: string;
  typeLabel: string;
  dateLabel: string;
  timeRange: string;
  status: ScheduleItemStatus;
  statusLabel: string;
  teacherName?: string;
  roomLabel?: string;
  /** Strictly undefined when parentReadOnly is true. */
  meetingUrl?: string;
}

const TYPE_LABELS: Record<ScheduleItemType, string> = {
  class: "Buổi học",
  exam: "Kiểm tra",
  coaching: "Kèm 1–1",
};

const STATUS_LABELS: Record<ScheduleItemStatus, string> = {
  upcoming: "Sắp diễn ra",
  live: "Đang diễn ra",
  completed: "Đã hoàn thành",
  cancelled: "Đã hủy",
};

/**
 * Projects raw schedule items for rendering.
 * When `parentReadOnly` is true, `meeting_url` is stripped so Parent (S04-B) never sees or renders it.
 */
export function projectScheduleItems(
  items: readonly ScheduleItem[],
  parentReadOnly: boolean,
): ProjectedScheduleItem[] {
  return items.map((item) => ({
    id: item.id,
    title: item.title,
    typeLabel: TYPE_LABELS[item.type],
    dateLabel: item.dateLabel,
    timeRange: item.timeRange,
    status: item.status,
    statusLabel: STATUS_LABELS[item.status],
    teacherName: item.teacherName,
    roomLabel: item.roomLabel,
    meetingUrl: parentReadOnly ? undefined : item.meeting_url,
  }));
}
