"use client";

import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { dayMonth } from "../calendar/calendarModel";
import { FormatBadge } from "../formats/FormatKit";
import type { ProgramItem } from "../mock";
import { rangeText, type ProgramFacts } from "./programModel";
import styles from "./Programs.module.css";

export function ProgramGlance({
  program,
  facts,
}: {
  program: ProgramItem;
  facts: ProgramFacts;
}) {
  const t = useT();
  const sessions = rangeText(facts.sessionsPerWeek);
  const minutes = rangeText(facts.minutesPerSession);

  return (
    <section className={styles.section} aria-labelledby="prog-glance-title">
      <h2 id="prog-glance-title" className={styles.sectionTitle}>
        <T>Nhìn nhanh</T>
      </h2>
      <div className={styles.glanceGrid}>
        <div className={styles.glanceCell}>
          <span className={styles.glanceLabel}>
            <T>Độ tuổi</T>
          </span>
          <p className={styles.glanceValue}>
            <T>{program.ageRange}</T>
          </p>
        </div>

        {sessions && minutes && (
          <div className={styles.glanceCell}>
            <span className={styles.glanceLabel}>
              <T>Nhịp học</T>
            </span>
            <p className={styles.glanceValue}>
              {t("{sessions} buổi/tuần · {minutes} phút/buổi", { sessions, minutes })}
            </p>
          </div>
        )}

        {facts.formats.length > 0 && (
          <div className={styles.glanceCell}>
            <span className={styles.glanceLabel}>
              <T>Hình thức</T>
            </span>
            <div className={styles.badgeWrap}>
              {facts.formats.map((f) => (
                <FormatBadge key={f} format={f} size="sm" />
              ))}
            </div>
          </div>
        )}

        {facts.nextStart && (
          <div className={styles.glanceCell}>
            <span className={styles.glanceLabel}>
              <T>Khai giảng gần nhất</T>
            </span>
            <p className={styles.glanceValue}>
              {`${dayMonth(facts.nextStart)}/${facts.nextStart.slice(0, 4)}`}
            </p>
          </div>
        )}
      </div>

      <div className={styles.sampleNote}>
        <span className={styles.mutedText}>
          <T>Lịch học theo dữ liệu mẫu</T>
        </span>
        <SampleDataBadge />
      </div>
    </section>
  );
}
