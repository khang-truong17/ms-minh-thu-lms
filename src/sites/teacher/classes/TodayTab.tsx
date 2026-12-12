"use client";

import Link from "next/link";
import { useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { MOCK_SESSIONS, SAMPLE_TODAY } from "../mock";
import studioStyles from "../studio.module.css";
import { AttendanceBoard } from "./AttendanceBoard";
import { classCodeOf } from "./classModel";
import styles from "./classes.module.css";

export function TodayTab() {
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const todaySessions = MOCK_SESSIONS.filter(
    (s) => s.date === SAMPLE_TODAY && s.status !== "CANCELLED",
  );

  return (
    <div className={styles.page}>
      {todaySessions.length > 0 && (
        <Card>
          <ul className={styles.todayList}>
            {todaySessions.map((s) => {
              const isDone = s.status === "DONE" || Boolean(savedIds[s.id]);
              return (
                <li key={s.id} className={styles.todayRow}>
                  <span className={styles.num}>
                    <strong>
                      {s.startTime}–{s.endTime}
                    </strong>{" "}
                    · {classCodeOf(s.className)} · {s.title}
                  </span>
                  <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                    <span
                      className={`${studioStyles.badge} ${
                        isDone ? studioStyles.badgeSuccess : studioStyles.badgeWarning
                      }`}
                    >
                      <T>{isDone ? "Đã điểm danh" : "Chưa điểm danh"}</T>
                    </span>
                    <Link href={`/studio/classes/${s.classId}`} className={studioStyles.kpiLink}>
                      <T>Hồ sơ lớp</T>
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <AttendanceBoard
        onSaved={(sessionId) => setSavedIds((prev) => ({ ...prev, [sessionId]: true }))}
      />
    </div>
  );
}
