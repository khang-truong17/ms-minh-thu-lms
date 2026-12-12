"use client";

import { CalendarCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { minutesOfDayVN } from "@/shared/time/sampleClock";
import type { StudioSession } from "../mock";
import hero from "./hero.module.css";
import { minutesUntil, sessionPhases, type Phase } from "./today";
import styles from "./today.module.css";

/** Minutes since local midnight; null until mounted so server and client render the same HTML. */
function useNowMinutes() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => {
      setNow(minutesOfDayVN());
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/**
 * "Lớp dạy hôm nay" tile with today's sessions folded in (owner, 2026-12-11):
 * count, then one line per session; the running / next one carries the live dot and countdown.
 */
export function TodayKpiCard({ sessions, className = "" }: { sessions: readonly StudioSession[]; className?: string }) {
  const { t } = useI18n();
  const now = useNowMinutes();
  const phases: (Phase | null)[] = now === null ? sessions.map(() => null) : sessionPhases(sessions, now);

  const statusOf = (phase: Phase | null, start: string) => {
    if (phase === "LIVE") return t("Đang dạy");
    if (phase === "DONE") return t("Đã xong");
    if (phase !== "NEXT") return null;
    const mins = minutesUntil(start, now ?? 0);
    const h = Math.floor(mins / 60);
    return h > 0
      ? t("Bắt đầu sau {h} giờ {m} phút", { h, m: mins % 60 })
      : t("Bắt đầu sau {m} phút", { m: mins });
  };

  return (
    <section className={`${className} ${styles.card}`} data-tone="mint" aria-labelledby="today-kpi-title">
      <span className={hero.tileHead}>
        <h2 id="today-kpi-title" className={hero.tileLabel}>
          {t("Lớp dạy hôm nay")}
        </h2>
        <CalendarCheck size={18} aria-hidden="true" />
      </span>
      <span className={hero.tileValue}>{sessions.length}</span>

      {sessions.length === 0 ? (
        <span className={hero.tileHint}>{t("Hôm nay không có buổi dạy.")}</span>
      ) : (
        <ol className={styles.list}>
          {sessions.map((ses, i) => {
            const phase = phases[i];
            const status = statusOf(phase, ses.startTime);
            return (
              <li key={ses.id}>
                <Link
                  href="/studio/classes?view=today"
                  className={styles.row}
                  data-phase={phase ?? undefined}
                  title={`${ses.startTime}–${ses.endTime} · ${ses.title}`}
                >
                  <span className={styles.time}>{ses.startTime}</span>
                  <span className={styles.body}>
                    <span className={styles.cls}>{ses.className}</span>
                    {status ? (
                      <span className={styles.status}>
                        {phase === "LIVE" || phase === "NEXT" ? <span className={styles.pulse} aria-hidden="true" /> : null}
                        {status}
                      </span>
                    ) : null}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      )}

      <Link href="/studio/schedule" className={styles.more}>
        {t("Xem toàn bộ")}
      </Link>
    </section>
  );
}
