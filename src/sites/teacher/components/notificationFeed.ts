// Teacher inbox for the top-bar bell, built only from existing Studio mock records (no invented items).
import {
  MOCK_ADMISSIONS,
  MOCK_NOTIFICATIONS,
  MOCK_SUBMISSIONS,
  MOCK_THREAD_MESSAGES,
  MOCK_TRANSACTIONS,
  formatVnd,
} from "../mock.ts";

export type FeedKind = "ADMISSION" | "GRADING" | "TUITION" | "MESSAGE" | "SENT";

export interface FeedItem {
  id: string;
  kind: FeedKind;
  /** Vietnamese template + vars for t() */
  text: string;
  vars: Record<string, string>;
  at: string;
  href: string;
  /** Needs the teacher's action → "Quan trọng" group, unread by default. */
  important: boolean;
}

export function buildFeed(): FeedItem[] {
  const items: FeedItem[] = [
    ...MOCK_ADMISSIONS.filter((a) => a.status === "NEW").map((a) => ({
      id: a.id,
      kind: "ADMISSION" as const,
      text: "{name} gửi phiếu đăng ký cho {student}",
      vars: { name: a.applicantName, student: a.studentName },
      at: a.createdAt,
      href: "/studio/admissions",
      important: true,
    })),
    ...MOCK_SUBMISSIONS.filter((s) => s.status === "PENDING").map((s) => ({
      id: s.id,
      kind: "GRADING" as const,
      text: "{name} ({cls}) đã nộp {task}",
      vars: { name: s.studentName, cls: s.className, task: s.assessmentTitle },
      at: s.submittedAt,
      href: "/studio/grading",
      important: true,
    })),
    ...MOCK_TRANSACTIONS.filter((x) => x.status !== "VERIFIED").map((x) => ({
      id: x.id,
      kind: "TUITION" as const,
      text: "Chờ xác nhận học phí {amount} của {name}",
      vars: { amount: formatVnd(x.amountVnd), name: x.studentName },
      at: x.createdAt,
      href: "/studio/tuition",
      important: true,
    })),
    ...MOCK_THREAD_MESSAGES.filter((m) => m.sender_mode === "parent").map((m) => ({
      id: m.id,
      kind: "MESSAGE" as const,
      text: "{name}: {body}",
      vars: { name: m.senderName, body: m.body },
      at: m.createdAt,
      href: "/studio/notifications",
      important: true,
    })),
    ...MOCK_NOTIFICATIONS.map((n) => ({
      id: n.id,
      kind: "SENT" as const,
      text: "Đã gửi: {title} · {target}",
      vars: { title: n.title, target: n.targetLabel },
      at: n.sentAt,
      href: "/studio/notifications",
      important: false,
    })),
  ];
  return items.sort((a, b) => b.at.localeCompare(a.at));
}

/** "YYYY-MM-DD HH:mm" → whole minutes between `at` and `now` (local, no timezone math needed). */
export function minutesAgo(at: string, now: string): number {
  const ms = (s: string) => new Date(s.replace(" ", "T") + ":00").getTime();
  return Math.max(0, Math.round((ms(now) - ms(at)) / 60_000));
}

/** Vietnamese template + vars for a relative time, YouTube-style ("3 giờ trước"). */
export function relativeTime(mins: number): { text: string; vars: Record<string, number> } {
  if (mins < 1) return { text: "Vừa xong", vars: {} };
  if (mins < 60) return { text: "{n} phút trước", vars: { n: mins } };
  if (mins < 60 * 24) return { text: "{n} giờ trước", vars: { n: Math.floor(mins / 60) } };
  return { text: "{n} ngày trước", vars: { n: Math.floor(mins / (60 * 24)) } };
}

/** Items still waiting for the teacher, per page: the counts beside sidebar links match the bell. */
export function pendingByHref(feed: readonly FeedItem[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const f of feed) if (f.important) out[f.href] = (out[f.href] ?? 0) + 1;
  return out;
}
