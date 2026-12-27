import { useId } from "react";
import styles from "./StreakFlame.module.css";

/**
 * Streak flame (D-48). Static by default; a new `igniteKey` plays one burst (≈1.3 s, under 3 sways per second).
 * `asleep` shows a small grey flame for paused weeks: the streak never goes out (D-43).
 * Reduced motion: the CSS drops every animation and the final state shows at once.
 * Paths come from Codex's T-055 `public/illustrations/draft/effects/streak-flame.svg` (same group ids, origin 60,140).
 */
export function StreakFlame({
  size = 48,
  igniteKey = 0,
  milestone = false,
  asleep = false,
  className,
}: {
  size?: number;
  igniteKey?: number;
  milestone?: boolean;
  asleep?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <svg
      // remounting restarts the one-shot CSS animation
      key={igniteKey}
      viewBox="0 0 120 150"
      width={size}
      height={Math.round((size * 150) / 120)}
      aria-hidden="true"
      focusable="false"
      className={`${styles.flame} ${className ?? ""}`}
      data-play={igniteKey > 0 && !asleep ? (milestone ? "milestone" : "ignite") : undefined}
      data-asleep={asleep || undefined}
    >
      <g className={styles.body}>
        <g id={`flame-outer-${uid}`} className={styles.outer}>
          <path
            d="M60 140C26 140 17 118 25 92C29 77 40 71 40 54C49 60 51 66 50 75C68 58 80 40 75 22C96 41 95 66 88 81C100 79 100 69 100 66C116 98 100 140 60 140Z"
            fill="var(--color-primitive-flame)"
            stroke="var(--color-primitive-plum-text)"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
        <g id={`flame-mid-${uid}`} className={styles.mid}>
          <path
            d="M60 138C36 136 31 121 38 105C43 93 58 83 70 56C78 81 66 90 77 103C82 111 85 115 85 120C83 132 73 139 60 138Z"
            fill="var(--color-primitive-flame-hot)"
          />
        </g>
        <g id={`flame-core-${uid}`} className={styles.core}>
          <path d="M60 137C45 136 44 125 50 117C55 111 61 104 61 96C77 111 80 130 68 136Z" fill="var(--color-primitive-gold-light)" />
        </g>
      </g>
      <g id={`embers-${uid}`} className={styles.embers}>
        {[
          [47, 29, 4],
          [65, 7, 4],
          [95, 22, 4],
        ].map(([cx, cy, r], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={r}
            className={styles.ember}
            style={{ animationDelay: `${520 + i * 110}ms` }}
            fill="var(--color-primitive-flame-hot)"
            stroke="var(--color-primitive-flame-deep)"
            strokeWidth="2"
          />
        ))}
      </g>
    </svg>
  );
}
