import type { LucideIcon } from "lucide-react";
import styles from "./pageParts.module.css";

export type StatTone = "pink" | "lavender" | "mint" | "peach" | "sky";

export interface PageStat {
  label: string;
  value: string | number;
  hint?: string;
  icon: LucideIcon;
  tone?: StatTone;
}

const TONES: StatTone[] = ["pink", "sky", "mint", "peach", "lavender"];

/** Row of KPI tiles under a page header (Sneat statistics / Dabang "Today's sales"). */
export function PageStats({ items, label }: { items: PageStat[]; label: string }) {
  return (
    <ul className={styles.stats} aria-label={label}>
      {items.map(({ label: l, value, hint, icon: Icon, tone }, i) => (
        <li key={l} className={styles.stat} data-tone={tone ?? TONES[i % TONES.length]}>
          <span className={styles.statIcon} aria-hidden="true">
            <Icon size={20} />
          </span>
          <span className={styles.statLabel}>{l}</span>
          <span className={styles.statValue}>{value}</span>
          {hint ? <span className={styles.statHint}>{hint}</span> : null}
        </li>
      ))}
    </ul>
  );
}

/** Initials from the last two words of a Vietnamese name: "Nguyễn Bảo Ngọc" → "BN". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return words
    .slice(-2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function toneOf(name: string): StatTone {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length]!;
}

/** Avatar + name + one muted line (Argon "Authors" table cell). */
export function PersonCell({ name, sub }: { name: string; sub?: string }) {
  return (
    <span className={styles.person}>
      <span className={styles.avatar} data-tone={toneOf(name)} aria-hidden="true">
        {initials(name)}
      </span>
      <span className={styles.personText}>
        <strong>{name}</strong>
        {sub ? <span className={styles.personSub}>{sub}</span> : null}
      </span>
    </span>
  );
}

/** "8/24" with a thin bar (Argon "Projects" completion column). The text carries the value. */
export function ProgressCell({ done, total, label }: { done: number; total: number; label?: string }) {
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  return (
    <span className={styles.progress}>
      <span className={styles.progressText}>{label ?? `${done}/${total}`}</span>
      <span className={styles.progressTrack} aria-hidden="true">
        {pct > 0 ? <span className={styles.progressBar} style={{ width: `${pct}%` }} /> : null}
      </span>
    </span>
  );
}
