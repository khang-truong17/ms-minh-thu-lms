"use client";

import { BookOpen, Calendar, Check, Flag, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { Station, StationKind } from "../mock";
import { countdownLabel, daysUntil, formatShortDate, formatViDate } from "./dates";
import styles from "./Adventure.module.css";

const KIND_TEXT: Record<StationKind, string> = {
  done: "Đã qua",
  current: "Đang leo",
  next: "Sắp tới",
  camp: "Trạm nghỉ · Sắp tới",
  summit: "Đỉnh núi · Sắp tới",
};

const ACT_TEXT = { done: "Xong", doing: "Đang làm", todo: "Chưa làm" } as const;

function StationIcon({ s }: { s: Station }) {
  if (s.kind === "done") return <Check aria-hidden size={24} strokeWidth={3} />;
  if (s.kind === "camp" || s.kind === "summit") {
    return <Image src={`/illustrations/draft/adventure/${s.kind}.svg`} alt="" width={32} height={32} />;
  }
  return <span aria-hidden>{s.no}</span>;
}

/** CMP-S04A-02…06: map, station node, panel, progress card, self-practice callout (spec: ADVENTURE.md). */
export function AdventureView({
  stations,
  today,
  progress,
}: {
  stations: Station[];
  today: string;
  progress: { done: number; total: number; score: string; scoredCount: number; stars: number; starsMax: number };
}) {
  const t = useT();
  const current = stations.find((s) => s.kind === "current") ?? stations[0];
  const [picked, setPicked] = useState(current.no);
  const panelRef = useRef<HTMLElement>(null);
  const s = stations.find((x) => x.no === picked) ?? current;
  const doneIdx = stations.findIndex((x) => x.kind === "current");
  const pct = Math.round((progress.done / progress.total) * 100);
  const remaining = current.activities.filter((a) => a.state !== "done").length;

  function stationLabel(st: Station) {
    return st.date ? `${t(st.title)} · ${formatShortDate(st.date)}` : t(st.title);
  }

  function formatDateLabel(iso: string) {
    const [weekday, datePart] = formatViDate(iso).split(", ");
    return `${t(weekday)}, ${datePart}`;
  }

  function pick(no: number) {
    setPicked(no);
    // On narrow screens the panel sits below the list: bring it into view.
    if (window.matchMedia("(max-width: 480px)").matches) {
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      panelRef.current?.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    }
  }

  const solid = stations.slice(0, doneIdx + 1).map((x) => `${x.x},${x.y}`).join(" ");
  const dashed = stations.slice(doneIdx).map((x) => `${x.x},${x.y}`).join(" ");
  const days = s.date ? daysUntil(today, s.date) : null;

  return (
    <div className={styles.layout}>
      <section aria-label={t("Bản đồ hành trình")} className={styles.map}>
        <div aria-hidden className={styles.mobilePeak}>
          <Flag size={20} /> <T>Đích đến:</T> {stations.at(-1) && stationLabel(stations.at(-1)!)}
        </div>
        {/* A local vector asset; the trails stay in the station coordinate system. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/illustrations/draft/adventure/mountain-desktop.svg" alt="" aria-hidden className={styles.scenery} />
        <div aria-hidden="true" className={styles.nightSky}>
          <svg viewBox="0 0 1000 320" preserveAspectRatio="xMidYMin slice" className={styles.nightSkySvg}>
            <circle cx="855" cy="92" r="34" className={styles.nightMoon} />
            <circle cx="870" cy="84" r="29" className={styles.nightMoonCut} />
            <circle cx="118" cy="64" r="3.5" className={styles.nightStar} />
            <circle cx="245" cy="44" r="2.5" className={styles.nightStar} />
            <circle cx="372" cy="86" r="3" className={styles.nightStar} />
            <circle cx="510" cy="48" r="2.5" className={styles.nightStar} />
            <circle cx="640" cy="76" r="3.5" className={styles.nightStar} />
            <circle cx="742" cy="52" r="2.5" className={styles.nightStar} />
            <circle cx="945" cy="128" r="3" className={styles.nightStar} />
          </svg>
        </div>
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.trails}>
          <polyline points={solid} className={styles.trailDone} vectorEffect="non-scaling-stroke" />
          <polyline points={dashed} className={styles.trailNext} vectorEffect="non-scaling-stroke" />
        </svg>

        <ol className={styles.stations}>
          {stations.map((st) => {
            const sel = st.no === picked;
            return (
              <li
                key={st.no}
                className={`${styles.station} ${st.x < 50 ? styles.labelRight : styles.labelLeft}`}
                style={{ "--x": `${st.x}%`, "--y": `${st.y}%` } as React.CSSProperties}
              >
                <button
                  type="button"
                  className={`${styles.node} ${styles[st.kind]}`}
                  aria-pressed={sel}
                  aria-label={t("Trạm {no}: {label}, {state}", {
                    no: st.no,
                    label: stationLabel(st),
                    state: t(KIND_TEXT[st.kind]).toLowerCase(),
                  })}
                  onClick={() => pick(st.no)}
                >
                  <StationIcon s={st} />
                </button>
                <span className={`${styles.tag} ${sel ? styles.tagSelected : ""}`} aria-hidden>
                  {stationLabel(st)}
                  <span className={styles.tagState}>{t(KIND_TEXT[st.kind])}</span>
                </span>
              </li>
            );
          })}
        </ol>
        <span
          className={styles.mimi}
          aria-hidden
          style={{ "--x": `${current.x}%`, "--y": `${current.y}%` } as React.CSSProperties}
        >
          <Image src="/characters/draft/mimi-guidance.svg" alt="" width={64} height={64} />
          <span className={styles.bubble}>
            {t("Em đang ở đây! Còn {remaining} hoạt động.", { remaining })}
          </span>
        </span>
      </section>

      <aside className={styles.aside}>
        <Card ref={panelRef} aria-live="polite" aria-label={t("Chi tiết trạm {no}", { no: s.no })} className={styles.panel}>
          <p className={`${styles.eyebrow} ${styles["eb_" + s.kind]}`}>
            {t("Trạm {no} · {state}", { no: s.no, state: t(KIND_TEXT[s.kind]) })}
          </p>
          <h2 className={styles.panelTitle}>{t(s.title)}</h2>
          {s.kind === "done" && (
            <p className={styles.sub}>
              {t("Em đã nhận {stars}/3 sao ở trạm này.", { stars: s.stars ?? 0 })}
            </p>
          )}
          {s.kind === "current" && (
            <p className={styles.sub}>
              {t("Xong {done}/{total} hoạt động. Cố lên, sắp tới trạm nghỉ rồi!", {
                done: s.activities.length - remaining,
                total: s.activities.length,
              })}
            </p>
          )}

          {s.date && days !== null && (
            <p className={styles.dateRow}>
              <span className={styles.date}>
                <Calendar aria-hidden size={18} /> {formatDateLabel(s.date)}
              </span>
              <span className={styles.countdown}>
                {days > 1 ? t("Còn {days} ngày", { days }) : t(countdownLabel(days))}
              </span>
            </p>
          )}

          {s.unlockCondition && s.kind !== "done" && s.kind !== "current" && (
            <p className={styles.condition}>
              <Lock aria-hidden size={18} />
              <span>
                <strong><T>Điều kiện mở:</T></strong> {t(s.unlockCondition)}
              </span>
            </p>
          )}

          <ul className={styles.acts}>
            {s.activities.map((a) => (
              <li key={a.name} className={`${styles.act} ${styles["act_" + a.state]}`}>
                <span>{t(a.name)}</span>
                <span className={styles.actState}>
                  {a.note && a.state === "todo" ? t(a.note) : t(ACT_TEXT[a.state])}
                </span>
              </li>
            ))}
          </ul>

          {s.kind === "current" && s.next && (
            <>
              <ButtonLink href={s.next.href} className={styles.cta}>
                {t(s.next.label)}
              </ButtonLink>
              <Link href="/learn/student/schedule" className={styles.secondary}>
                <T>Xem lịch học và lịch kiểm tra</T>
              </Link>
            </>
          )}
          {s.kind === "done" && (
            <ButtonLink href="/learn/student/lessons" variant="outline" className={styles.cta}>
              <T>Ôn lại trạm này</T>
            </ButtonLink>
          )}
          {s.kind !== "done" && s.kind !== "current" && (
            <p className={styles.note}>
              {s.kind === "camp" ? (
                <T>Bài kiểm tra mở đúng ngày. Em ôn trước ở Góc tự luyện nhé.</T>
              ) : s.kind === "summit" ? (
                <T>Leo hết các trạm phía dưới là tới đỉnh.</T>
              ) : (
                <T>Trạm sẽ tự mở khi em đạt điều kiện.</T>
              )}
            </p>
          )}
        </Card>

        <Card aria-label={t("Tiến độ và kết quả")} className={styles.progress}>
          <div className={styles.full}>
            <div className={styles.row}>
              <h2 className={styles.h2small}><T>Tiến độ</T></h2>
              <span className={styles.muted}>
                {t("{done}/{total} hoạt động", { done: progress.done, total: progress.total })}
              </span>
            </div>
            <div
              role="progressbar"
              aria-label={t("Tiến độ khóa học")}
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuetext={t("{pct}%, {done} trên {total} hoạt động", { pct, done: progress.done, total: progress.total })}
              className={styles.bar}
            >
              <div className={styles.barFill} style={{ width: `${pct}%` }} />
            </div>
            <p className={styles.muted}>
              {t("Đã leo {pct}% đường lên đỉnh", { pct })}
            </p>
          </div>
          <div className={`${styles.stat} ${styles.statMint}`}>
            <p className={styles.statLabel}><T>Kết quả</T></p>
            <p className={styles.statValue}>
              {progress.score}
              <small>/10</small>
            </p>
            <p className={styles.statHint}>
              {t("{count} bài đã có điểm", { count: progress.scoredCount })}
            </p>
          </div>
          <Link href="/learn/student/rewards" className={`${styles.stat} ${styles.statPeach}`}>
            <span className={styles.statLabel}><T>Sao thu được</T></span>
            <span className={styles.statValue}>
              {progress.stars}
              <small>/{progress.starsMax}</small>
            </span>
            <span className={styles.statHint}><T>Xem phần thưởng</T></span>
          </Link>
        </Card>

        <Card tone="lavender" aria-label={t("Góc tự luyện")} className={styles.practice}>
          <div className={styles.practiceHead}>
            <span aria-hidden className={styles.practiceIcon}>
              <BookOpen size={22} />
            </span>
            <div>
              <h2 className={styles.h2small}><T>Góc tự luyện đang mở</T></h2>
              <p className={styles.mutedDark}><T>Luyện thêm các Unit đã qua, không giới hạn lượt</T></p>
            </div>
          </div>
          <p className={styles.mutedDark}><T>Bài tự luyện không tính vào Tiến độ hay Kết quả.</T></p>
          <ButtonLink href="/learn/student/practice" variant="outline">
            <T>Vào tự luyện</T>
          </ButtonLink>
        </Card>
      </aside>
    </div>
  );
}
