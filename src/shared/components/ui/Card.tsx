import type { ComponentProps } from "react";
import styles from "./Card.module.css";

type Tone = "white" | "pink" | "lavender" | "mint" | "peach" | "sky";

const THREE_TONES = ["pink", "mint", "sky"] as const;

export function cycleThreeTones(index: number): "pink" | "mint" | "sky" {
  const safeIndex = Number.isFinite(index) ? Math.abs(Math.trunc(index)) : 0;
  return THREE_TONES[safeIndex % THREE_TONES.length];
}

/** CMP-02. Pastel tones keep text at Plum (#493244), which passes 4.5:1 on all of them. */
export function Card({
  tone = "white",
  interactive = false,
  className = "",
  ...props
}: ComponentProps<"section"> & { tone?: Tone; interactive?: boolean }) {
  return (
    <section
      className={`${styles.card} ${styles[tone]} ${interactive ? styles.interactive : ""} ${className}`}
      {...props}
    />
  );
}
