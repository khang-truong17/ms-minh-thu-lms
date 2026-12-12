"use client";

import { Check, Clock, FileCheck, X, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_SESSIONS,
  SAMPLE_TODAY,
  type AttendanceRosterItem,
  type AttendanceStatus,
  type StudioSession,
} from "../mock";
import styles from "../studio.module.css";

const ATT_OPTIONS: { value: AttendanceStatus; label: string; Icon: LucideIcon }[] = [
  { value: "PRESENT", label: "Có mặt", Icon: Check },
  { value: "LATE", label: "Trễ", Icon: Clock },
  { value: "ABSENT", label: "Vắng", Icon: X },
  { value: "EXCUSED", label: "Có phép", Icon: FileCheck },
];

export function AttendanceBoard({
  classId,
  nextSession,
  onSaved,
}: {
  classId?: string;
  nextSession?: StudioSession | null;
  onSaved?: (sessionId: string) => void;
}) {
  const t = useT();
  const todaySessions = MOCK_SESSIONS.filter(
    (s) => s.date === SAMPLE_TODAY && s.status !== "CANCELLED" && (!classId || s.classId === classId),
  );
  const [sessionId, setSessionId] = useState(todaySessions[0]?.id ?? "");
  const [rosters, setRosters] = useState<Record<string, AttendanceRosterItem[]>>(
    MOCK_ATTENDANCE_BY_SESSION,
  );
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const activeRoster = rosters[sessionId] ?? [];

  function setStudentStatus(studentId: string, status: AttendanceStatus) {
    setSavedBanner(null);
    setRosters((prev) => ({
      ...prev,
      [sessionId]: (prev[sessionId] ?? []).map((item) =>
        item.studentId === studentId ? { ...item, status } : item,
      ),
    }));
  }

  function setStudentNote(studentId: string, note: string) {
    setRosters((prev) => ({
      ...prev,
      [sessionId]: (prev[sessionId] ?? []).map((item) =>
        item.studentId === studentId ? { ...item, note } : item,
      ),
    }));
  }

  function handleSave() {
    const presentCount = activeRoster.filter(
      (r) => r.status === "PRESENT" || r.status === "LATE",
    ).length;
    setSavedBanner(
      t("Đã lưu điểm danh cho {total} học viên ({present} có mặt/trễ).", {
        total: activeRoster.length,
        present: presentCount,
      }),
    );
    if (sessionId) onSaved?.(sessionId);
  }

  if (todaySessions.length === 0) {
    return (
      <Card>
        <EmptyState
          mascot="mimi"
          message={
            nextSession
              ? t("Hôm nay không có buổi học. Buổi kế tiếp: {date} ({start}–{end}).", {
                  date: nextSession.date,
                  start: nextSession.startTime,
                  end: nextSession.endTime,
                })
              : t("Buổi học này chưa có học viên ghi danh hoặc hôm nay không có buổi học nào.")
          }
        />
      </Card>
    );
  }

  return (
    <div className={styles.stack}>
      {savedBanner ? <StatusBanner kind="success">{savedBanner}</StatusBanner> : null}

      <Card>
        <div className={styles.rowBetween}>
          <div style={{ flex: "1 1 240px" }}>
            <label className={styles.muted} htmlFor={`att-session-${classId ?? "all"}`}>
              <T vars={{ date: SAMPLE_TODAY }}>{"Chọn buổi học hôm nay ({date})"}</T>
            </label>
            <div style={{ marginTop: 6 }}>
              <select
                id={`att-session-${classId ?? "all"}`}
                className={styles.filterSelect}
                style={{ width: "100%" }}
                value={sessionId}
                onChange={(e) => {
                  setSessionId(e.target.value);
                  setSavedBanner(null);
                }}
              >
                {todaySessions.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.startTime}–{s.endTime} · {s.className} ({s.title})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <Button variant="primary" onClick={handleSave} disabled={activeRoster.length === 0}>
            <T>Lưu điểm danh</T>
          </Button>
        </div>
      </Card>

      {activeRoster.length === 0 ? (
        <Card>
          <EmptyState
            mascot="mimi"
            message={t("Buổi học này chưa có học viên ghi danh hoặc hôm nay không có buổi học nào.")}
          />
        </Card>
      ) : (
        <div className={styles.stack}>
          {activeRoster.map((student) => (
            <article key={student.studentId} className={styles.attendanceCard}>
              <div className={styles.attWho}>
                <strong>{student.studentName}</strong>
                <span className={styles.muted}>
                  <T vars={{ count: student.remainingSessions }}>{"Còn {count} buổi"}</T>
                </span>
              </div>

              <div
                className={styles.attendanceButtons}
                role="group"
                aria-label={t("Trạng thái của {name}", { name: student.studentName })}
              >
                {ATT_OPTIONS.map(({ value, label, Icon }) => {
                  const active = student.status === value;
                  return (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={active}
                      data-status={value}
                      className={`${styles.attBtn} ${active ? styles.attBtnActive : ""}`}
                      onClick={() => setStudentStatus(student.studentId, value)}
                    >
                      <Icon size={16} aria-hidden="true" />
                      <span>
                        <T>{label}</T>
                      </span>
                    </button>
                  );
                })}
              </div>

              <input
                className={styles.attNote}
                aria-label={t("Ghi chú cho {name}", { name: student.studentName })}
                placeholder={t("Ghi chú")}
                value={student.note}
                onChange={(e) => setStudentNote(student.studentId, e.target.value)}
              />
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
