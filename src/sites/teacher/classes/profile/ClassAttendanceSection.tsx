"use client";

import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { MOCK_ATTENDANCE_BY_SESSION, type StudioClass } from "../../mock";
import studioStyles from "../../studio.module.css";
import { AttendanceBoard } from "../AttendanceBoard";
import type { ClassFacts } from "../classModel";
import styles from "../classes.module.css";

export function ClassAttendanceSection({
  cls,
  facts,
}: {
  cls: StudioClass;
  facts: ClassFacts;
}) {
  const pastSessions = facts.sessions.filter(
    (s) => (MOCK_ATTENDANCE_BY_SESSION[s.id] ?? []).length > 0,
  );

  return (
    <section id="attendance" className={styles.profileSection} aria-labelledby="attendance-heading">
      <h2 id="attendance-heading" className={studioStyles.cardTitle}>
        <T>Điểm danh</T>
      </h2>

      <AttendanceBoard classId={cls.id} nextSession={facts.nextSession} />

      <Card>
        <div className={studioStyles.stack}>
          <h3 style={{ margin: 0, fontSize: "var(--text-base-size)", fontWeight: 700 }}>
            <T>Lịch sử điểm danh</T>
          </h3>
          {pastSessions.length === 0 ? (
            <p className={studioStyles.muted} style={{ margin: 0 }}>
              <T>Chưa có lịch sử điểm danh.</T>
            </p>
          ) : (
            <ul className={styles.todayList}>
              {pastSessions.map((s) => {
                const marks = MOCK_ATTENDANCE_BY_SESSION[s.id] ?? [];
                const present = marks.filter((m) => m.status === "PRESENT").length;
                const late = marks.filter((m) => m.status === "LATE").length;
                const absent = marks.filter((m) => m.status === "ABSENT").length;
                const excused = marks.filter((m) => m.status === "EXCUSED").length;
                return (
                  <li key={s.id} className={styles.todayRow}>
                    <span className={styles.num}>
                      {s.date} · {s.title}
                    </span>
                    <span className={`${studioStyles.muted} ${styles.num}`}>
                      <T vars={{ present, late, absent, excused }}>
                        {"{present} có mặt · {late} trễ · {absent} vắng · {excused} có phép"}
                      </T>
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Card>
    </section>
  );
}
