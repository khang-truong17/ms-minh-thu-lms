"use client";

import Link from "next/link";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { FormatBadge } from "../formats/FormatKit";
import type { ClassItem } from "../mock";
import { recurrenceText, type IsoDate } from "./calendarModel";
import styles from "./Calendar.module.css";

export function UpcomingOpenings({
  classes,
  today,
  onJump,
}: {
  classes: readonly ClassItem[];
  today: IsoDate | null;
  onJump: (date: IsoDate) => void;
}) {
  const t = useT();
  if (!today) return null;

  const upcoming = classes
    .filter((c) => c.startsOn && c.startsOn >= today)
    .sort((a, b) => a.startsOn!.localeCompare(b.startsOn!))
    .slice(0, 4);

  if (upcoming.length === 0) return null;

  return (
    <section className={styles.upcomingWrap} aria-labelledby="upcoming-openings-title">
      <h2 id="upcoming-openings-title" className={styles.upcomingTitle}>
        <T>Sắp khai giảng</T>
      </h2>
      <div className={styles.upcomingRow}>
        {upcoming.map((cls) => {
          const monthNum = Number(cls.startsOn!.slice(5, 7));
          const dayNum = cls.startsOn!.slice(8, 10);
          const remaining = Math.max(0, cls.seatsTotal - cls.seatsTaken);
          return (
            <article key={cls.id} className={styles.openingCard}>
              <div className={styles.openingHead}>
                <div className={styles.dateLeaf} aria-hidden="true">
                  <span className={styles.dateMonth}>{t("Thg {m}", { m: monthNum })}</span>
                  <span className={styles.dateDay}>{dayNum}</span>
                </div>
                <div className={styles.openingMeta}>
                  <h3 className={styles.openingName}>
                    <T>{cls.name}</T>
                  </h3>
                  <FormatBadge format={cls.format} size="sm" />
                </div>
              </div>
              <p className={styles.openingInfo}>
                <T>{recurrenceText(cls)}</T>
                {cls.sessions?.[0] ? ` · ${cls.sessions[0].start} – ${cls.sessions[0].end}` : null}
              </p>
              <p className={styles.openingInfo}>
                {t("Còn {n}/{total} chỗ", { n: remaining, total: cls.seatsTotal })}
              </p>
              <div className={styles.openingActions}>
                <button
                  type="button"
                  className={styles.jumpBtn}
                  onClick={() => onJump(cls.startsOn!)}
                >
                  <T>Xem trên lịch</T>
                </button>
                <Link href={`/admissions/enroll?classId=${cls.id}`} className={styles.jumpBtn}>
                  <T>Đăng ký</T>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
