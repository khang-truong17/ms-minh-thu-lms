import Image from "next/image";
import type { ProgramSlug } from "../mock";
import styles from "./Programs.module.css";

export const PROGRAM_ART: Readonly<Record<ProgramSlug, { day: string; evening: string }>> = {
  kids: {
    day: "/illustrations/storybook/programs/kids-day.webp",
    evening: "/illustrations/storybook/programs/kids-evening.webp",
  },
  secondary: {
    day: "/illustrations/storybook/programs/secondary-day.webp",
    evening: "/illustrations/storybook/programs/secondary-evening.webp",
  },
  ielts: {
    day: "/illustrations/storybook/programs/ielts-day.webp",
    evening: "/illustrations/storybook/programs/ielts-evening.webp",
  },
};

export function ProgramIllustration({
  slug,
  className = "",
}: {
  slug: ProgramSlug;
  className?: string;
}) {
  const art = PROGRAM_ART[slug];
  return (
    <span className={`${styles.illustration} ${className}`}>
      <Image src={art.day} alt="" width={960} height={640} unoptimized className={styles.illDay} />
      <Image src={art.evening} alt="" width={960} height={640} unoptimized className={styles.illEvening} />
    </span>
  );
}
