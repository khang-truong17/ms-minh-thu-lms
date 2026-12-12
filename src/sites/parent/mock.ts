/**
 * SAMPLE DATA ONLY (labelled "Dữ liệu mẫu" via SampleDataBadge on screen).
 * Not a real student or parent. Shapes mirror S04-B Parent Mode spec
 * (docs/UX-UI/S04_PARENT/README.md).
 */

import type { ThreadMessage } from "../../shared/components/comms/messageThreadLogic.ts";
import type { ChildProfile } from "../../shared/components/parent/childSelectorLogic.ts";
import type { ScheduleItem } from "../../shared/components/schedule/scheduleListLogic.ts";
import { SAMPLE_SHIFT_DAYS, reanchorInPlace } from "../../shared/time/sampleClock.ts";

export const mockChildren: ChildProfile[] = [
  {
    id: "stu-minh-an",
    displayName: "Nguyễn Minh An",
    programLabel: "Tiếng Anh 6 · Lớp Thứ Ba – Thứ Sáu",
  },
];

export interface ParentSummaryMetrics {
  attendancePercent: number;
  homeworkCompleted: number;
  homeworkTotal: number;
  averageScore: string;
  remainingSessions: number;
}

export const mockSummaryMetrics: ParentSummaryMetrics = {
  attendancePercent: 95,
  homeworkCompleted: 18,
  homeworkTotal: 20,
  averageScore: "8,5/10",
  remainingSessions: 4,
};

export interface ParentScheduleEntry extends ScheduleItem {
  rawStatus: "SCHEDULED" | "DONE" | "CANCELLED" | "MOVED";
  formatLabel: string;
}

export const mockScheduleItems: ParentScheduleEntry[] = [
  {
    id: "ses-101",
    title: "Unit 4 · My town (Ngữ pháp & Đọc hiểu)",
    type: "class",
    dateLabel: "Thứ Sáu, 11/12/2026",
    timeRange: "18:00 – 19:30",
    status: "upcoming",
    rawStatus: "SCHEDULED",
    formatLabel: "Trực tiếp tại lớp",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng Hoa Hồng",
    meeting_url: "https://meet.example.com/hidden-in-parent-mode",
  },
  {
    id: "ses-102",
    title: "Unit 5 · Around the city (Từ vựng & Nghe)",
    type: "class",
    dateLabel: "Thứ Ba, 15/12/2026",
    timeRange: "18:00 – 19:30",
    status: "upcoming",
    rawStatus: "SCHEDULED",
    formatLabel: "Học online",
    teacherName: "Cô Minh Thư",
    meeting_url: "https://meet.example.com/must-be-stripped",
  },
  {
    id: "ses-103",
    title: "Kiểm tra giữa kỳ · Tiếng Anh 6",
    type: "exam",
    dateLabel: "Thứ Sáu, 18/12/2026",
    timeRange: "18:00 – 19:15",
    status: "upcoming",
    rawStatus: "SCHEDULED",
    formatLabel: "Tại lớp",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng Hoa Hồng",
  },
  {
    id: "ses-100",
    title: "Unit 4 · My town (Từ vựng & Nghe)",
    type: "class",
    dateLabel: "Thứ Ba, 08/12/2026",
    timeRange: "18:00 – 19:30",
    status: "completed",
    rawStatus: "DONE",
    formatLabel: "Trực tiếp tại lớp",
    teacherName: "Cô Minh Thư",
    roomLabel: "Phòng Hoa Hồng",
  },
];

export type AttendanceStatus = "PRESENT" | "LATE" | "ABSENT" | "EXCUSED";

export interface AttendanceRecord {
  id: string;
  sessionDate: string;
  classTitle: string;
  status: AttendanceStatus;
  note: string;
}

export const mockAttendanceRecords: AttendanceRecord[] = [
  {
    id: "att-1",
    sessionDate: "08/12/2026",
    classTitle: "Unit 4 · My town (Buổi 12)",
    status: "PRESENT",
    note: "Minh An phát biểu tích cực, nhớ tốt từ vựng chủ đề địa điểm.",
  },
  {
    id: "att-2",
    sessionDate: "04/12/2026",
    classTitle: "Unit 3 · Friends (Ôn tập)",
    status: "PRESENT",
    note: "Hoàn thành bài nghe trên lớp đúng giờ.",
  },
  {
    id: "att-3",
    sessionDate: "01/12/2026",
    classTitle: "Unit 3 · Friends (Ngữ pháp)",
    status: "LATE",
    note: "Đến muộn 10 phút do kẹt xe, đã chép đủ bài.",
  },
  {
    id: "att-4",
    sessionDate: "27/11/2026",
    classTitle: "Unit 3 · Friends (Kỹ năng viết)",
    status: "EXCUSED",
    note: "Phụ huynh xin phép nghỉ trước do lịch khám răng của con.",
  },
  {
    id: "att-5",
    sessionDate: "24/11/2026",
    classTitle: "Unit 2 · My home (Kiểm tra ngắn)",
    status: "PRESENT",
    note: "Làm bài kiểm tra 15 phút đạt 9/10.",
  },
];

export type HomeworkTabKey = "todo" | "submitted" | "graded";
export type HomeworkStatus = "NOT_STARTED" | "OVERDUE" | "SUBMITTED" | "GRADED";

export interface ParentHomeworkItem {
  id: string;
  title: string;
  skillLabel: string;
  dueDate: string;
  tab: HomeworkTabKey;
  status: HomeworkStatus;
  scoreLabel?: string;
}

export const mockHomeworkItems: ParentHomeworkItem[] = [
  {
    id: "hw-1",
    title: "Unit 4 · Phiếu bài tập Reading & Prepositions",
    skillLabel: "Đọc hiểu",
    dueDate: "11/12/2026 · 17:30",
    tab: "todo",
    status: "NOT_STARTED",
  },
  {
    id: "hw-2",
    title: "Unit 4 · Luyện nghe đoạn hội thoại chỉ đường",
    skillLabel: "Nghe",
    dueDate: "07/12/2026 · 20:00",
    tab: "todo",
    status: "OVERDUE",
  },
  {
    id: "hw-3",
    title: "Unit 4 · Viết đoạn văn ngắn giới thiệu khu phố (60 từ)",
    skillLabel: "Viết",
    dueDate: "08/12/2026 · 17:30",
    tab: "submitted",
    status: "SUBMITTED",
  },
  {
    id: "hw-4",
    title: "Unit 3 · Ôn tập thì hiện tại tiếp diễn",
    skillLabel: "Ngữ pháp",
    dueDate: "04/12/2026 · 17:30",
    tab: "graded",
    status: "GRADED",
    scoreLabel: "8,5/10",
  },
  {
    id: "hw-5",
    title: "Unit 3 · Từ vựng miêu tả tính cách bạn bè",
    skillLabel: "Từ vựng",
    dueDate: "01/12/2026 · 17:30",
    tab: "graded",
    status: "GRADED",
    scoreLabel: "9,0/10",
  },
];

export interface ParentGradeRecord {
  id: string;
  assessmentTitle: string;
  publishedAt: string;
  scoreLabel: string;
  maxScoreLabel: string;
  ieltsBandEstimate?: string;
  status: "PUBLISHED" | "DRAFT";
  teacherComment: string;
}

export const mockGrades: ParentGradeRecord[] = [
  {
    id: "grd-1",
    assessmentTitle: "Kiểm tra Unit 3 · Friends (Tổng hợp 4 kỹ năng)",
    publishedAt: "05/12/2026",
    scoreLabel: "8,5",
    maxScoreLabel: "10",
    status: "PUBLISHED",
    teacherComment: "Phần Nghe và Từ vựng rất tốt, cần chú ý chia động từ ở thì hiện tại tiếp diễn.",
  },
  {
    id: "grd-2",
    assessmentTitle: "Kiểm tra ngắn Unit 2 · My home",
    publishedAt: "25/11/2026",
    scoreLabel: "9,0",
    maxScoreLabel: "10",
    status: "PUBLISHED",
    teacherComment: "Trình bày sạch đẹp, nắm chắc cấu trúc There is / There are.",
  },
  {
    id: "grd-3",
    assessmentTitle: "Bài đánh giá năng lực đầu kỳ (tham khảo band)",
    publishedAt: "10/11/2026",
    scoreLabel: "8,0",
    maxScoreLabel: "10",
    ieltsBandEstimate: "4.5 (tham khảo)",
    status: "PUBLISHED",
    teacherComment: "Nền tảng phát âm ổn, phù hợp lộ trình Tiếng Anh 6 nâng cao.",
  },
  {
    id: "grd-draft-hidden",
    assessmentTitle: "Nháp chấm bài Unit 4 (chưa công bố)",
    publishedAt: "08/12/2026",
    scoreLabel: "7,5",
    maxScoreLabel: "10",
    status: "DRAFT",
    teacherComment: "Bản nháp nội bộ, phụ huynh không được thấy.",
  },
];

export interface TeacherFeedback {
  id: string;
  dateLabel: string;
  title: string;
  content: string;
  visible_to_parent: boolean;
}

export const mockTeacherFeedback: TeacherFeedback[] = [
  {
    id: "fb-1",
    dateLabel: "08/12/2026",
    title: "Nhận xét tuần đầu tháng 12",
    content:
      "Minh An tuần này tập trung hơn trong giờ Đọc hiểu, tự tin giơ tay đọc mẫu câu mới. Phụ huynh nhắc con ôn thêm 10 phút từ vựng Unit 4 trước buổi kiểm tra giữa kỳ ngày 18/12 nhé.",
    visible_to_parent: true,
  },
  {
    id: "fb-2",
    dateLabel: "28/11/2026",
    title: "Nhận xét cuối tháng 11",
    content:
      "Con tiến bộ rõ ở kỹ năng Nghe so với đầu khóa. Bài viết câu ngắn đã ít lỗi chính tả hơn.",
    visible_to_parent: true,
  },
  {
    id: "fb-internal-hidden",
    dateLabel: "08/12/2026",
    title: "Ghi chú nội bộ giáo viên",
    content: "Ghi chú riêng cho trợ giảng, không hiển thị cho phụ huynh.",
    visible_to_parent: false,
  },
];

export interface ProgressPoint {
  id: string;
  periodLabel: string;
  completionPercent: number;
  averageScore: number;
  note: string;
}

export const mockProgressSeries: ProgressPoint[] = [
  { id: "prg-1", periodLabel: "Tuần 1 (11/11)", completionPercent: 80, averageScore: 7.5, note: "Làm quen lộ trình" },
  { id: "prg-2", periodLabel: "Tuần 2 (18/11)", completionPercent: 85, averageScore: 8.0, note: "Ổn định từ vựng Unit 2" },
  { id: "prg-3", periodLabel: "Tuần 3 (25/11)", completionPercent: 90, averageScore: 8.5, note: "Tăng điểm bài kiểm tra ngắn" },
  { id: "prg-4", periodLabel: "Tuần 4 (02/12)", completionPercent: 92, averageScore: 8.5, note: "Hoàn thành tốt bài Unit 3" },
  { id: "prg-5", periodLabel: "Tuần 5 (08/12)", completionPercent: 95, averageScore: 8.8, note: "Chuẩn bị kiểm tra giữa kỳ" },
];

export type ReportKind = "STUDENT_WEEKLY" | "STUDENT_MONTHLY";

export interface PeriodicReport {
  id: string;
  kind: ReportKind;
  title: string;
  period_start: string;
  period_end: string;
  status: "SENT" | "DRAFT";
  sent_at: string;
  attendanceSummary: string;
  homeworkSummary: string;
  scoreSummary: string;
  teacherNote: string;
}

export const mockReports: PeriodicReport[] = [
  {
    id: "rep-1",
    kind: "STUDENT_WEEKLY",
    title: "Báo cáo học tập Tuần 1 · Tháng 12/2026",
    period_start: "01/12/2026",
    period_end: "07/12/2026",
    status: "SENT",
    sent_at: "08/12/2026 · 09:00",
    attendanceSummary: "Có mặt 2/2 buổi (1 buổi đến muộn 10 phút)",
    homeworkSummary: "Hoàn thành 3/4 bài tập đúng hạn",
    scoreSummary: "Điểm trung bình tuần: 8,5/10",
    teacherNote:
      "Minh An tiếp thu nhanh phần từ vựng Unit 4. Cần hoàn thành nốt bài nghe trước thứ Sáu.",
  },
  {
    id: "rep-2",
    kind: "STUDENT_MONTHLY",
    title: "Báo cáo tổng kết Tháng 11/2026",
    period_start: "01/11/2026",
    period_end: "30/11/2026",
    status: "SENT",
    sent_at: "01/12/2026 · 19:30",
    attendanceSummary: "Có mặt 7/8 buổi, 1 buổi nghỉ có phép",
    homeworkSummary: "Hoàn thành 14/15 bài tập",
    scoreSummary: "Điểm trung bình tháng: 8,4/10",
    teacherNote:
      "Con giữ nhịp học đều, kỹ năng Nghe tiến bộ rõ. Gia đình tiếp tục đồng hành nhắc con ôn bài 10–15 phút mỗi tối.",
  },
  {
    id: "rep-draft-hidden",
    kind: "STUDENT_WEEKLY",
    title: "Báo cáo nháp Tuần 2 · Tháng 12/2026",
    period_start: "08/12/2026",
    period_end: "14/12/2026",
    status: "DRAFT",
    sent_at: "",
    attendanceSummary: "Đang tổng hợp",
    homeworkSummary: "Đang tổng hợp",
    scoreSummary: "Đang tổng hợp",
    teacherNote: "Bản nháp chưa gửi.",
  },
];

export type ObligationStatus = "OPEN" | "PARTIALLY_PAID" | "PAID";

export interface TuitionObligation {
  id: string;
  cycleLabel: string;
  amountFormatted: string;
  paidFormatted: string;
  remainingFormatted: string;
  dueDate: string;
  status: ObligationStatus;
  payToken: string;
}

export interface PaymentTransaction {
  id: string;
  verifiedAt: string;
  referenceCode: string;
  amountFormatted: string;
  methodLabel: string;
  status: "VERIFIED";
}

export const mockTuitionObligation: TuitionObligation = {
  id: "obl-2026-12",
  cycleLabel: "Học phí kỳ Tháng 12/2026 – 01/2027 (12 buổi)",
  amountFormatted: "2.400.000 đ",
  paidFormatted: "0 đ",
  remainingFormatted: "2.400.000 đ",
  dueDate: "15/12/2026",
  status: "OPEN",
  payToken: "tok-pay-minh-an-202612",
};

export const mockPaymentTransactions: PaymentTransaction[] = [
  {
    id: "pay-1",
    verifiedAt: "14/11/2026",
    referenceCode: "MT-202611-0042",
    amountFormatted: "2.400.000 đ",
    methodLabel: "Chuyển khoản VietQR",
    status: "VERIFIED",
  },
  {
    id: "pay-2",
    verifiedAt: "12/10/2026",
    referenceCode: "MT-202610-0019",
    amountFormatted: "2.400.000 đ",
    methodLabel: "Chuyển khoản VietQR",
    status: "VERIFIED",
  },
];

export interface ParentNotification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  kind: "info" | "warning" | "success";
}

export const mockNotifications: ParentNotification[] = [
  {
    id: "noti-1",
    title: "Nhắc lịch kiểm tra giữa kỳ Tiếng Anh 6",
    body: "Con có bài kiểm tra giữa kỳ vào Thứ Sáu, 18/12/2026 lúc 18:00 tại Phòng Hoa Hồng.",
    createdAt: "08/12/2026 · 08:30",
    kind: "info",
  },
  {
    id: "noti-2",
    title: "Đã có báo cáo học tập tuần 1 tháng 12",
    body: "Cô Minh Thư đã gửi báo cáo định kỳ tuần 01/12 – 07/12/2026 trong mục Báo cáo.",
    createdAt: "08/12/2026 · 09:00",
    kind: "success",
  },
  {
    id: "noti-3",
    title: "Nhắc học phí kỳ tiếp theo",
    body: "Kỳ học phí Tháng 12/2026 – 01/2027 (còn 4 buổi) có hạn đóng vào 15/12/2026.",
    createdAt: "06/12/2026 · 10:00",
    kind: "warning",
  },
];

export const mockInitialMessages: ThreadMessage[] = [
  {
    id: "msg-1",
    senderName: "Cô Minh Thư",
    sender_mode: "teacher",
    body: "Chào anh/chị, tuần này Minh An học phần Unit 4 rất tập trung. Nhờ gia đình nhắc con làm nốt bài nghe trước buổi thứ Sáu nhé ạ.",
    createdAt: "2026-12-07T19:15:00+07:00",
  },
  {
    id: "msg-2",
    senderName: "Phụ huynh Minh An",
    sender_mode: "parent",
    body: "Cảm ơn cô Thư, tối nay gia đình sẽ nhắc con mở lại phần nghe để ôn tập trước buổi học.",
    createdAt: "2026-12-07T20:05:00+07:00",
  },
];

export const mockZaloContact = {
  label: "Zalo Cô Minh Thư (Liên hệ nhanh)",
  phone: "0900 000 123 (Dữ liệu mẫu)",
  href: "https://zalo.me/",
  note: "Hỗ trợ trao đổi nhanh giờ hành chính 08:00 – 20:00.",
};

// Sample dates follow the real calendar (owner, 2026-12-11); see shared/time/sampleClock.ts.
for (const data of [
  mockChildren,
  mockSummaryMetrics,
  mockScheduleItems,
  mockAttendanceRecords,
  mockHomeworkItems,
  mockGrades,
  mockTeacherFeedback,
  mockProgressSeries,
  mockReports,
  mockTuitionObligation,
  mockPaymentTransactions,
  mockNotifications,
  mockInitialMessages,
  mockZaloContact,
]) {
  reanchorInPlace(data, SAMPLE_SHIFT_DAYS);
}
