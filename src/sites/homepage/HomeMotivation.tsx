"use client";

import Image from "next/image";
import { CloudSun, Lock, Sparkles, Sprout, Star, Users } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { BADGE_ASSETS, type BadgeAssetName } from "@/shared/components/brand/assetCatalog";
import { BadgeCelebration } from "@/shared/components/brand/BadgeCelebration";
import { StreakFlame } from "@/shared/components/brand/StreakFlame";
import { Button } from "@/shared/components/ui/Button";
import { BadgeCollection } from "./BadgeCollection";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import {
  BADGE_RULES,
  SAMPLE_CLASS_GOAL,
  SAMPLE_STATS,
  SAMPLE_WEEKLY_TARGET,
  SAMPLE_WEEKS,
  badgeProgress,
  classGoalProgress,
  weekState,
  weeklyStreak,
} from "./motivation";
import styles from "./HomeMotivation.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const WEEK_TEXT = { done: "đủ buổi", rest: "nghỉ, tạm dừng", short: "chưa đủ, tạm dừng", current: "tuần này" } as const;

/**
 * HS-MOT: weekly streak, badges and a shared class goal with labelled sample data (D-43, BR-PRO-010).
 * A right-hand rail that stays in view while the homepage scrolls (≥1200px); inline after the hero below that.
 */
export function HomeMotivation({ className = "" }: { className?: string }) {
  const t = useT();
  // demo only: "one more session this week" lifts the sample streak and plays the flame (D-48)
  const [extra, setExtra] = useState(0);
  const [igniteKey, setIgniteKey] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const weeks = SAMPLE_WEEKS.map((w) => (w.current ? { ...w, sessions: w.sessions + extra } : w));
  const streak = weeklyStreak(weeks, SAMPLE_WEEKLY_TARGET);
  const current = weeks.find((w) => w.current);
  const stats = { ...SAMPLE_STATS, weeks: streak };
  const progress = BADGE_RULES.map((r) => ({ r, p: badgeProgress(r, stats) }));
  // the badge closest to being earned: shown as "next up" and celebrated by the demo
  const next = progress.filter(({ p }) => !p.earned).sort((a, b) => b.p.current / b.p.target - a.p.current / a.p.target)[0];
  const earnedCount = progress.filter(({ p }) => p.earned).length;
  const goal = classGoalProgress(SAMPLE_CLASS_GOAL);

  return (
    <aside className={`${styles.rail} ${className}`} aria-labelledby="hs-motivation-title">
      <div className={styles.head}>
        <h2 id="hs-motivation-title" className={styles.title}>
          <T>Động lực học mỗi tuần</T>
        </h2>
        <SampleDataBadge />
      </div>

      {/* Weekly streak: the hero of the rail */}
      <section className={`${styles.card} ${styles.pink} ${styles.streak}`} aria-labelledby="mot-streak">
        <h3 id="mot-streak" className={styles.cardTitle}>
          <Sprout size={18} aria-hidden="true" /> <T>Chuỗi tuần học</T>
        </h3>
        <p className={styles.big}>
          <StreakFlame size={52} igniteKey={igniteKey} milestone={streak % 4 === 0} />
          <span className={styles.bigNum}>{streak}</span>
          <span className={styles.bigUnit}><T>tuần liên tiếp</T></span>
        </p>
        <ol className={styles.weeks} aria-label={t("8 tuần gần nhất")}>
          {weeks.map((w) => {
            const state = weekState(w, SAMPLE_WEEKLY_TARGET);
            return (
              <li key={w.label} className={styles.week} data-state={state}>
                <span aria-hidden="true" className={styles.weekDot}>
                  {state === "done" ? <Star size={14} /> : state === "rest" ? <CloudSun size={14} /> : `${w.sessions}/${SAMPLE_WEEKLY_TARGET}`}
                </span>
                <span className={styles.weekLabel}><T>{w.label}</T></span>
                <span className="visually-hidden">: {t(WEEK_TEXT[state])}</span>
              </li>
            );
          })}
        </ol>
        <p className={styles.note}>
          {current ? t("Tuần này bé đã học {done}/{target} buổi.", { done: current.sessions, target: SAMPLE_WEEKLY_TARGET }) + " " : ""}
          <T>Tuần nghỉ chỉ tạm dừng, chuỗi không bao giờ về 0.</T>
        </p>
        <Button
          variant="outline"
          className={styles.demoBtn}
          onClick={() => {
            setExtra(1);
            setIgniteKey((k) => k + 1);
          }}
        >
          {extra ? t("Xem lại hiệu ứng") : t("Xem thử: bé học thêm 1 buổi")}
        </Button>
        <span role="status" className={styles.status}>
          {igniteKey > 0 ? t("Chuỗi tăng lên {n} tuần. Lửa bùng lên chúc mừng bé.", { n: streak }) : ""}
        </span>
      </section>

      {/* Badges */}
      <section className={`${styles.card} ${styles.mint}`} aria-labelledby="mot-badges">
        <h3 id="mot-badges" className={styles.cardTitle}>
          <Star size={18} aria-hidden="true" /> <T>Huy hiệu</T>
          <span className={styles.count}>{earnedCount}/{BADGE_RULES.length}</span>
        </h3>
        <ul className={styles.medals}>
          {progress.map(({ r, p }) => {
            const art = BADGE_ASSETS[r.id as BadgeAssetName];
            return (
              <li key={r.id} className={styles.medal} data-earned={p.earned || undefined} data-next={r.id === next?.r.id || undefined} title={t(r.title)}>
                {art && <Image src={art.src} width={42} height={48} alt="" className={styles.medalArt} />}
                {!p.earned && (
                  <span className={styles.lock} aria-hidden="true">
                    <Lock size={10} />
                  </span>
                )}
                <span className="visually-hidden">
                  {t(r.title)}: {p.earned ? t("Đã nhận") : `${p.current}/${p.target}, ${t("chưa nhận")}`}
                </span>
              </li>
            );
          })}
        </ul>

        {next ? (
          <div className={styles.next}>
            <p className={styles.nextHead}>
              <Sparkles size={16} aria-hidden="true" />
              <span>{t("Sắp nhận: {badge}", { badge: t(next.r.title) })}</span>
              <span className={styles.nextNum}>{next.p.current}/{next.p.target}</span>
            </p>
            <div
              className={styles.bar}
              role="progressbar"
              aria-label={t("Tiến độ huy hiệu {badge}", { badge: t(next.r.title) })}
              aria-valuemin={0}
              aria-valuemax={next.p.target}
              aria-valuenow={next.p.current}
            >
              <span style={{ width: `${(next.p.current / next.p.target) * 100}%` }} />
            </div>
            <p className={styles.nextHow}>
              <span className={styles.howText}><T>{next.r.howTo}</T></span>
              <button type="button" className={styles.linkBtn} onClick={() => setCelebrating(true)}>
                <T>Xem lúc bé nhận huy hiệu</T>
              </button>
            </p>
          </div>
        ) : null}

        <div className={styles.actions}>
          <BadgeCollection />
        </div>
        {next ? (
          <BadgeCelebration
            open={celebrating}
            onClose={() => setCelebrating(false)}
            title={next.r.title}
            howTo={next.r.howTo}
            tierLabel="Đồng"
            art={BADGE_ASSETS[next.r.id as BadgeAssetName]}
          />
        ) : null}
      </section>

      {/* Class goal */}
      <section className={`${styles.card} ${styles.sky}`} aria-labelledby="mot-goal">
        <h3 id="mot-goal" className={styles.cardTitle}>
          <Users size={18} aria-hidden="true" /> <T>Mục tiêu chung của lớp</T>
          <span className={styles.count}>{goal.collected}/{SAMPLE_CLASS_GOAL.target} <T>sao</T></span>
        </h3>
        <div
          className={styles.track}
          role="progressbar"
          aria-label={t("Sao cả lớp đã góp, {name}", { name: t(SAMPLE_CLASS_GOAL.className) })}
          aria-valuemin={0}
          aria-valuemax={SAMPLE_CLASS_GOAL.target}
          aria-valuenow={goal.collected}
        >
          <span className={styles.fill} style={{ width: `${goal.percent}%` }} />
          {SAMPLE_CLASS_GOAL.milestones.map((m) => (
            <span
              key={m.at}
              aria-hidden="true"
              className={styles.flag}
              data-reached={m.at <= goal.collected || undefined}
              style={{ "--at": `${(m.at / SAMPLE_CLASS_GOAL.target) * 100}%` } as CSSProperties}
            >
              <Star size={12} />
            </span>
          ))}
        </div>
        <p className={styles.note}>
          {t("{n}/{total} bạn đã góp sao tuần này, cả lớp cùng về đích. Phần thưởng do cô Thư chọn (D-29).", { n: SAMPLE_CLASS_GOAL.contributors, total: SAMPLE_CLASS_GOAL.members })}
        </p>
      </section>
    </aside>
  );
}
