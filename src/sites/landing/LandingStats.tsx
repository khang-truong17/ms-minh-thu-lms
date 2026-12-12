"use client";

import { Hourglass } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/shared/motion";
import { DRAFT_SHOW_EMPTY_FRAMES } from "./trustData";
import { ACHIEVEMENT_STATS, formatStat, getVerifiedAchievements, PENDING_ACHIEVEMENTS, PRODUCT_STATS, type Stat } from "./statsData";
import styles from "./Stats.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const COUNT_MS = 1400;

/** Counts 0 -> value once the number scrolls into view. Screen readers get the final value only. */
function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / COUNT_MS);
          const eased = 1 - (1 - t) ** 3;
          setShown(t === 1 ? value : Math.round(value * eased));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, reduced]);

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {formatStat(reduced ? value : shown)}
        {suffix}
      </span>
      <span className="visually-hidden">
        {formatStat(value)}
        {suffix}
      </span>
    </>
  );
}

const TONES = [styles.tonePink, styles.toneMint, styles.toneSky];

function StatTile({ stat, index }: { stat: Stat; index: number }) {
  return (
    <li className={`${styles.tile} ${TONES[index % TONES.length]}`}>
      <p className={styles.value}>
        <CountUp value={stat.value} suffix={stat.suffix} />
      </p>
      <p className={styles.label}><T>{stat.label}</T></p>
    </li>
  );
}

/** LS-18 numbers, shown as the closing chapter of the landing story. Product facts now; achievements only once verified (D-01, D-31). */
export function StatsBlock() {
  const t = useT();
  const achievements = getVerifiedAchievements(ACHIEVEMENT_STATS);
  const showPending = achievements.length === 0 && DRAFT_SHOW_EMPTY_FRAMES;

  return (
    <>
        <ul className={styles.grid}>
          {[...PRODUCT_STATS, ...achievements].map((s, i) => (
            <StatTile key={s.id} stat={s} index={i} />
          ))}
        </ul>

        {showPending && (
          <div className={styles.pendingStrip}>
            <Hourglass size={18} aria-hidden="true" className={styles.pendingIcon} />
            <span><T>Sắp cập nhật khi cô Thư xác nhận:</T></span>
            <ul className={styles.pendingList}>
              {PENDING_ACHIEVEMENTS.map((p) => (
                <li key={p.label} title={t("Chờ {code}", { code: p.waitsFor })}>
                  <T>{p.label}</T>
                </li>
              ))}
            </ul>
          </div>
        )}
    </>
  );
}
