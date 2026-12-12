"use client";

import { BookOpen, House, Star, Trophy, Users, X } from "lucide-react";
import { useState, type CSSProperties, type KeyboardEvent } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { ADVENTURE_STAGES } from "./landingData";
import type { MimiPose } from "@/shared/components/brand/assetCatalog";
import landing from "./Landing.module.css";
import styles from "./UnitPath.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

/** Station centres in the 1000x360 map box; the trail's curve segments end exactly on them. */
const STATIONS = [
  { x: 90, y: 270, Icon: BookOpen, tone: styles.tonePink },
  { x: 360, y: 120, Icon: Users, tone: styles.toneMint },
  { x: 640, y: 250, Icon: House, tone: styles.toneSky },
  { x: 910, y: 100, Icon: Trophy, tone: styles.toneLavender },
] as const;
const TRAIL = "M 90 270 C 200 270, 230 120, 360 120 S 560 250, 640 250 S 800 100, 910 100";

/** Share of the trail (pathLength 100) walked when standing on each stop. */
const PROGRESS = [0, 33, 66, 100];
const POSE: readonly MimiPose[] = ["welcome", "guidance", "encouragement", "celebration"];

/** LS-09 Unit path as a board-game trail: 4 island stops, Mimi hops to the chosen one (INT-07, MOT-09). */
export function UnitPathSection() {
  const t = useT();
  const [activeStep, setActiveStep] = useState<number | null>(1);
  const stage = ADVENTURE_STAGES.find((s) => s.step === activeStep) ?? null;
  const index = stage ? stage.step - 1 : 0;
  const here = STATIONS[index];

  function onKeyDown(e: KeyboardEvent<HTMLElement>) {
    if (e.key === "Escape") setActiveStep(null);
  }

  return (
    <section id="ls-09" className={landing.sectionSubtle} aria-labelledby="ls-09-title" onKeyDown={onKeyDown}>
      <div className={landing.inner}>
        <div className={landing.sectionHeader}>
          <h2 id="ls-09-title" className={landing.sectionTitle}>
            <T>Bản đồ lộ trình học theo Unit</T>
          </h2>
          <p className={landing.sectionSubtitle}>
            <T>Mỗi Unit đi qua 4 chặng rõ ràng, nhận sao khích lệ theo nỗ lực và không phạt streak khi nghỉ ốm. Bấm vào từng hòn đảo để xem bé làm gì ở chặng đó.</T>
          </p>
        </div>

        <div className={styles.board} style={{ "--walked": PROGRESS[stage ? index : 0] } as CSSProperties}>
          <svg className={styles.trail} viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path data-map-path="true" className={styles.road} d={TRAIL} />
            <path className={styles.walked} d={TRAIL} pathLength={100} />
            <path className={styles.stones} d={TRAIL} />
          </svg>

          <span aria-hidden="true" className={`${styles.deco} ${styles.decoStar1}`}>
            <Star size={16} />
          </span>
          <span aria-hidden="true" className={`${styles.deco} ${styles.decoStar2}`}>
            <Star size={12} />
          </span>

          <ol className={styles.stops}>
            {ADVENTURE_STAGES.map((s, i) => {
              const st = STATIONS[i];
              if (!st) return null;
              const Icon = st.Icon;
              const open = s.step === activeStep;
              const passed = stage !== null && s.step < stage.step;
              return (
                <li
                  key={s.step}
                  data-stage-card="true"
                  className={`${styles.stop} ${st.tone}`}
                  style={{ "--x": `${st.x / 10}%`, "--y": `${(st.y / 360) * 100}%` } as CSSProperties}
                >
                  <button
                    type="button"
                    className={styles.island}
                    data-passed={passed || undefined}
                    aria-pressed={open}
                    aria-controls="adventure-stage-detail"
                    onClick={() => setActiveStep(open ? null : s.step)}
                  >
                    <span aria-hidden="true" className={styles.islandTop}>
                      <Icon size={26} strokeWidth={2} />
                    </span>
                    <span aria-hidden="true" className={styles.flag}>
                      {s.step}
                    </span>
                    <span className={styles.label}>
                      <span className={styles.labelTitle}><T>{s.title}</T></span>
                      <span className={styles.labelSub}><T>{s.shortLabel}</T></span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {here && stage ? (
            <span
              aria-hidden="true"
              className={styles.token}
              style={{ "--x": `${here.x / 10}%`, "--y": `${(here.y / 360) * 100}%` } as CSSProperties}
            >
              {/* remount per stop so the hop replays while the outer span glides */}
              <span key={stage.step} className={styles.hop}>
                <MascotFigure name="mimi" pose={POSE[index]} size={84} />
              </span>
            </span>
          ) : null}
        </div>

        <div id="adventure-stage-detail" role="region" aria-live="polite" aria-label={t("Chi tiết chặng")}>
          {stage ? (
            <div className={`${styles.bubble} ${STATIONS[index]?.tone ?? ""}`}>
              <MascotFigure name="mimi" pose={POSE[index]} size={72} label={t("Mimi dẫn đường qua các chặng")} className={styles.bubbleMascot} />
              <div className={styles.bubbleBody}>
                <p className={styles.bubbleStep}>
                  <T>Chặng</T> {stage.step} / {ADVENTURE_STAGES.length}
                </p>
                <h3 className={styles.bubbleTitle}><T>{stage.title}</T></h3>
                <p className={styles.bubbleText}><T>{stage.description}</T></p>
                <p className={styles.reward}>
                  <Star size={16} aria-hidden="true" />
                  <T>{stage.rewardNote}</T>
                </p>
              </div>
              <button type="button" className={styles.close} onClick={() => setActiveStep(null)} aria-label={t("Đóng chi tiết chặng (Esc)")}>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <p className={styles.hint}><T>Chọn một hòn đảo trên bản đồ để xem chi tiết chặng.</T></p>
          )}
        </div>
      </div>
    </section>
  );
}
