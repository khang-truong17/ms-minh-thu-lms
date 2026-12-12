"use client";

import { CalendarDays, ExternalLink, List } from "lucide-react";
import { useState } from "react";
import { ScheduleListView } from "@/shared/components/schedule/ScheduleListView";
import type { ScheduleItem } from "@/shared/components/schedule/scheduleListLogic";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleScheduleEntries } from "../mock";
import styles from "./core.module.css";

const ATTENDANCE_LABELS: Record<string, string> = {
  PRESENT: "Có mặt",
  ABSENT: "Vắng",
  EXCUSED: "Có phép",
  PENDING: "Chưa điểm danh",
};

export function ScheduleView() {
  const t = useT();
  const [mode, setMode] = useState<"list" | "week">("list");

  const scheduleItems: ScheduleItem[] = sampleScheduleEntries.map((entry) => ({
    id: entry.id,
    title: entry.isMakeup ? `${t(entry.title)} (${t("Buổi bù")})` : t(entry.title),
    type: entry.type,
    dateLabel: entry.attendanceStatus
      ? `${t(entry.dateLabel)} · ${t("Điểm danh:")} ${t(ATTENDANCE_LABELS[entry.attendanceStatus] ?? entry.attendanceStatus)}`
      : t(entry.dateLabel),
    timeRange: entry.timeRange,
    status: entry.status,
    teacherName: entry.teacherName,
    roomLabel: entry.makeupNote
      ? `${entry.roomLabel ? t(entry.roomLabel) : ""} — ${t(entry.makeupNote)}`
      : entry.roomLabel
        ? t(entry.roomLabel)
        : undefined,
    meeting_url: entry.meeting_url,
  }));

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Lịch học & Lịch kiểm tra · R-S04A-15")}
        title={t("Lịch học của em")}
        subtitle={t("Hiển thị các buổi học, buổi bù, lịch kiểm tra và liên kết phòng học online (chỉ có ở Student Mode).")}
        actions={
          <div className={styles.filterBar} role="group" aria-label={t("Kiểu xem lịch")}>
            <Button
              variant={mode === "list" ? "accentSky" : "outline"}
              aria-pressed={mode === "list"}
              onClick={() => setMode("list")}
            >
              <List size={16} aria-hidden /> <T>Danh sách</T>
            </Button>
            <Button
              variant={mode === "week" ? "accentSky" : "outline"}
              aria-pressed={mode === "week"}
              onClick={() => setMode("week")}
            >
              <CalendarDays size={16} aria-hidden /> <T>Tuần</T>
            </Button>
          </div>
        }
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có lịch học")}
            message={t("Chưa có lịch học trong tuần này.")}
            actionLabel={t("Xem tất cả lớp")}
            actionHref="/learn/student/classes"
          />
        }
      >
        {mode === "list" ? (
          <ScheduleListView
            title={t("Lịch học & kiểm tra sắp tới")}
            items={scheduleItems}
            parentReadOnly={false}
            emptyMessage={t("Chưa có lịch học trong tuần này.")}
          />
        ) : (
          <div className={styles.weekGrid} aria-label={t("Lịch theo tuần")}>
            {sampleScheduleEntries.map((entry) => (
              <Card key={entry.id} tone={entry.status === "cancelled" ? "peach" : entry.status === "completed" ? "mint" : "sky"}>
                <div className={styles.metaRow}>
                  <span className={`${styles.badge} ${styles.badgeSky}`}>
                    {entry.type === "exam" ? <T>Kiểm tra</T> : entry.type === "coaching" ? <T>Kèm 1–1</T> : <T>Buổi học</T>}
                  </span>
                  {entry.isMakeup ? <span className={`${styles.badge} ${styles.badgeWarn}`}><T>Buổi bù</T></span> : null}
                  {entry.status === "cancelled" ? <span className={`${styles.badge} ${styles.badgeError}`}><T>Đã dời/hủy</T></span> : null}
                </div>
                <h2 className={styles.cardTitle}>{t(entry.title)}</h2>
                <p className={styles.muted}>{t(entry.dateLabel)}</p>
                <p className={styles.muted}>{entry.timeRange}</p>
                {entry.roomLabel ? <p className={styles.muted}>{t(entry.roomLabel)}</p> : null}
                {entry.makeupNote ? <p className={styles.muted}>{t(entry.makeupNote)}</p> : null}
                {entry.attendanceStatus ? (
                  <p className={styles.muted}>
                    <T>Điểm danh:</T> {t(ATTENDANCE_LABELS[entry.attendanceStatus])}
                  </p>
                ) : null}
                {entry.meeting_url ? (
                  <div className={styles.actionsRow}>
                    <a
                      href={entry.meeting_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.accentSkyText}
                    >
                      <T>Vào phòng học online</T> <ExternalLink size={14} aria-hidden style={{ verticalAlign: "text-bottom" }} />
                    </a>
                  </div>
                ) : null}
              </Card>
            ))}
          </div>
        )}
      </StudentStateGate>
    </>
  );
}
