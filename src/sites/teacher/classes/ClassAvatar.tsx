import type { StudioClass } from "../mock";
import styles from "./classes.module.css";

function classAbbr(code: string): string {
  const [head, tail] = code.split("-");
  if (tail) return `${head[0] ?? ""}${tail.slice(0, 3)}`.toUpperCase();
  return code.slice(0, 3).toUpperCase();
}

const AVATAR_TONE: Readonly<Record<StudioClass["program"], string>> = {
  KIDS: styles.avatarKids,
  SECONDARY: styles.avatarSecondary,
  IELTS: styles.avatarIelts,
};

export function ClassAvatar({
  code,
  program,
}: {
  code: string;
  program: StudioClass["program"];
}) {
  return (
    <span className={`${styles.avatar} ${AVATAR_TONE[program]}`} aria-hidden="true">
      {classAbbr(code)}
    </span>
  );
}
