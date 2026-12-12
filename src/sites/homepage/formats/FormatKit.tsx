import Image from "next/image";
import { Monitor, School, UserRound, type LucideIcon } from "lucide-react";
import { T } from "@/shared/i18n/T";
import { getFormatGuide, type FormatTone } from "../classFormats";
import type { ClassFormat } from "../mock";
import styles from "./Formats.module.css";

/** Each format keeps one colour, one icon and one border style everywhere, so it never relies on colour alone. */
export const FORMAT_ICON: Readonly<Record<ClassFormat, LucideIcon>> = {
  Offline: School,
  Online: Monitor,
  "1-1": UserRound,
};

export const TONE_CLASS: Readonly<Record<FormatTone, string>> = {
  pink: styles.tonePink,
  sky: styles.toneSky,
  mint: styles.toneMint,
};

export function FormatBadge({ format, size = "md" }: { format: ClassFormat; size?: "sm" | "md" }) {
  const g = getFormatGuide(format);
  const Icon = FORMAT_ICON[format];
  return (
    <span className={`${styles.badge} ${TONE_CLASS[g.tone]} ${size === "sm" ? styles.badgeSm : ""}`}>
      <Icon size={size === "sm" ? 14 : 16} aria-hidden="true" />
      <T>{g.short}</T>
    </span>
  );
}

const SCENE: Readonly<Record<ClassFormat, string>> = { Offline: "offline", Online: "online", "1-1": "one-to-one" };

/** Storybook scenes (T-071, AI-drawn fictional characters, owner-approved 2026-12-10): no real photos of online or 1–1 lessons yet. Dark theme swaps in the evening version. */
export function FormatIllustration({ format, className = "" }: { format: ClassFormat; className?: string }) {
  const base = `/illustrations/storybook/formats/${SCENE[format]}`;
  return (
    <span className={`${styles.illustration} ${className}`}>
      <Image src={`${base}-day.webp`} alt="" width={960} height={640} unoptimized className={styles.illDay} />
      <Image src={`${base}-evening.webp`} alt="" width={960} height={640} unoptimized className={styles.illEvening} />
    </span>
  );
}
