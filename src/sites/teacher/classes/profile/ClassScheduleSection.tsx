"use client";

import { Card } from "@/shared/components/ui/Card";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { StudioSession } from "../../mock";
import studioStyles from "../../studio.module.css";
import type { ClassFacts } from "../classModel";
import styles from "../classes.module.css";

const SESSION_STATUS_LABEL: Readonly<Record<StudioSession["status"], string>> = {
  DONE: "Đã dạy",
  SCHEDULED: "Sắp tới",
  CANCELLED: "Hủy",
  MOVED: "Dời",
};

export function ClassScheduleSection({ facts }: { facts: ClassFacts }) {
  const t = useT();
  return (
    <section id="schedule" className={styles.profileSection} aria-labelledby="schedule-heading">
      <h2 id="schedule-heading" className={studioStyles.cardTitle}>
        <T>Lịch học</T>
      </h2>
      <Card>
        {facts.sessions.length === 0 ? (
          <p className={studioStyles.muted} style={{ margin: 0 }}>
            <T>Chưa có buổi học nào được xếp.</T>
          </p>
        ) : (
          <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={t("Lịch học")}>
            <table className={styles.simpleTable}>
              <thead>
                <tr>
                  <th><T>Ngày</T></th>
                  <th><T>Giờ</T></th>
                  <th><T>Bài học</T></th>
                  <th><T>Trạng thái</T></th>
                </tr>
              </thead>
              <tbody>
                {facts.sessions.map((s) => (
                  <tr key={s.id}>
                    <td className={styles.num}>{s.date}</td>
                    <td className={styles.num}>
                      {s.startTime}–{s.endTime}
                    </td>
                    <td>
                      {s.title}
                      {s.makeupForSessionId ? (
                        <span className={studioStyles.muted}>
                          {" "}
                          (<T>Buổi bù</T>)
                        </span>
                      ) : null}
                    </td>
                    <td>
                      <T>{SESSION_STATUS_LABEL[s.status]}</T>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
