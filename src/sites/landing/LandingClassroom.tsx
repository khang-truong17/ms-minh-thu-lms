"use client";

import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { MASCOTS, type MascotId } from "./landingData";
import landing from "./Landing.module.css";
import styles from "./Classroom.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const TONE_CLASS = {
  pink: styles.chairPink,
  sky: styles.chairSky,
  mint: styles.chairMint,
  lavender: styles.chairLavender,
  peach: styles.chairPeach,
} as const;

/** front row sits nearest the board (bottom of the picture), back row near the back wall */
const ROWS: { cls: string; ids: MascotId[] }[] = [
  { cls: styles.rowBack, ids: ["lulu", "fifi", "coco"] },
  { cls: styles.rowFront, ids: ["mimi", "bobo", "pipi"] },
];

/** Outdoor view through a window: sky, optional sun, drifting clouds, hills and trees. */
function WindowView({ sun = false }: { sun?: boolean }) {
  return (
    <svg className={styles.view} viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice" focusable="false">
      <rect className={styles.sky} width="160" height="120" />
      {sun && (
        <g className={styles.sun}>
          <g className={styles.sunRays}>
            {Array.from({ length: 8 }, (_, i) => (
              <rect key={i} x="-2" y="-26" width="4" height="9" rx="2" transform={`rotate(${i * 45})`} />
            ))}
          </g>
          <circle r="14" />
        </g>
      )}
      {/* evening only (dark theme): CSS shows these and hides the sun */}
      <g className={styles.stars}>
        {[
          [20, 18, 1.6],
          [58, 12, 1.2],
          [84, 30, 1.8],
          [146, 16, 1.4],
          [70, 48, 1.1],
          [30, 52, 1.3],
        ].map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
      {sun && (
        <g className={styles.moon}>
          <circle r="12" />
          <circle className={styles.moonBite} cx="6" cy="-5" r="10" stroke="none" />
        </g>
      )}
      <g className={styles.cloud}>
        <ellipse cx="0" cy="0" rx="18" ry="8" />
        <ellipse cx="-10" cy="2" rx="11" ry="6" />
        <ellipse cx="9" cy="-4" rx="11" ry="8" />
      </g>
      <g className={`${styles.cloud} ${styles.cloudSlow}`}>
        <ellipse cx="0" cy="0" rx="14" ry="6" />
        <ellipse cx="8" cy="-3" rx="9" ry="6" />
      </g>
      <path className={styles.hillBack} d="M0 92 Q40 70 80 86 T160 80 V120 H0Z" />
      <path className={styles.hillFront} d="M0 104 Q50 88 100 100 T160 96 V120 H0Z" />
      {[
        [26, 92, 1],
        [44, 96, 0.75],
        [118, 90, 1.1],
        [138, 95, 0.8],
      ].map(([x, y, k]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
          <rect className={styles.trunk} x="-2" y="-4" width="4" height="12" rx="1" />
          <circle className={styles.leaves} cx="0" cy="-12" r="10" />
          <circle className={styles.leavesLight} cx="-3" cy="-15" r="5" />
        </g>
      ))}
    </svg>
  );
}

/** LS-05 Character Universe as a classroom seen from the board: 6 DRAFT mascots at their desks (D-18). */
export function MascotClassroom() {
  const t = useT();
  const [selectedId, setSelectedId] = useState<MascotId>("mimi");
  const active = MASCOTS.find((m) => m.id === selectedId) ?? MASCOTS[0];

  return (
    <section id="ls-05" className={landing.sectionSky} aria-labelledby="ls-05-title">
      <div className={landing.inner}>
        <div className={landing.sectionHeader}>
          <h2 id="ls-05-title" className={landing.sectionTitle}>
            <T>Lớp học của các bạn nhỏ (DRAFT)</T>
          </h2>
          <p className={landing.sectionSubtitle}>
            <T>6 người bạn đồng hành ngồi sẵn trong lớp, mỗi bạn phụ trách một kỹ năng. Bấm vào một bàn để làm quen. Hình ảnh là bản nháp chờ duyệt D-18.</T>
          </p>
        </div>

        <div className={styles.room}>
          <div aria-hidden="true" className={styles.wall}>
            <span className={styles.window}>
              <WindowView sun />
            </span>
            <span className={styles.clock} />
            <span className={styles.bunting}>
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} />
              ))}
            </span>
            <span className={`${styles.window} ${styles.windowRight}`}>
              <WindowView />
            </span>
          </div>
          <div aria-hidden="true" className={styles.floor} />
          <div aria-hidden="true" className={styles.rug} />

          <div className={styles.rows}>
            {ROWS.map((row) => (
              <ul key={row.cls} className={`${styles.row} ${row.cls}`}>
                {row.ids.map((id) => {
                  const m = MASCOTS.find((x) => x.id === id);
                  if (!m) return null;
                  const selected = m.id === selectedId;
                  return (
                    <li key={m.id} className={`${styles.seat} ${TONE_CLASS[m.tone]}`}>
                      <button
                        type="button"
                        className={styles.seatBtn}
                        aria-pressed={selected}
                        aria-controls="classroom-detail"
                        onClick={() => setSelectedId(m.id)}
                      >
                        <span aria-hidden="true" className={styles.chairBack} />
                        <MascotFigure name={m.id} size={120} label={t(m.alt)} className={styles.mascot} />
                        <span className={styles.desk}>
                          <span aria-hidden="true" className={styles.deskTop}>
                            <span className={styles.book} />
                            <span className={styles.pencil} />
                          </span>
                          <span className={styles.deskFront}>
                            <span className={styles.plate}>
                              <span className={styles.plateName}><T>{m.name}</T></span>
                              <span className={styles.plateRole}><T>{m.role}</T></span>
                            </span>
                          </span>
                          <span aria-hidden="true" className={styles.legs} />
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>

          <div aria-hidden="true" className={styles.ledge}>
            <span />
            <span />
            <span />
          </div>
        </div>

        <div id="classroom-detail" className={landing.mascotDetailPanel} role="region" aria-live="polite" aria-label={t("Giới thiệu bạn đồng hành")}>
          <MascotFigure name={active.id} size={72} label={t(active.alt)} />
          <div>
            <h3 style={{ margin: "0 0 var(--space-1)" }}>
              <T>{active.name}</T> · <T>{active.species}</T> (<T>{active.skillFocus}</T>)
            </h3>
            <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)", maxWidth: "60ch" }}><T>{active.description}</T></p>
          </div>
        </div>
      </div>
    </section>
  );
}
