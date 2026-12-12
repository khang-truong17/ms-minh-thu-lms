import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { T } from "@/shared/i18n/T";
import type { TranslateVars } from "@/shared/i18n/locale";
import styles from "./PhotoStack.module.css";

export interface PhotoStackItem {
  id: string;
  photo: { src: string; position?: string };
  eyebrow: string;
  title: string;
  summary: string;
  href: string;
  ctaLabel: string;
  ctaVars?: TranslateVars;
}

/**
 * Sticky intro on the left, photo cards that pile up on the right as the page scrolls (≥1024px).
 * Layout borrowed from the Edefy reference (docs/03-brand/edefy-reference.md); dark text on light glass, never white on photo.
 * Photos are decorative illustrations: the card text carries the meaning, so alt is empty.
 */
export function PhotoStack({ intro, items }: { intro: ReactNode; items: readonly PhotoStackItem[] }) {
  return (
    <div className={styles.layout}>
      <div className={styles.intro}>{intro}</div>
      <ol className={styles.stack}>
        {items.map((item, i) => (
          <li key={item.id} className={styles.item} style={{ "--i": i } as CSSProperties}>
            <article className={styles.card}>
              <div className={styles.photoWrap}>
                <Image
                  src={item.photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className={styles.photo}
                  style={item.photo.position ? { objectPosition: item.photo.position } : undefined}
                />
                <span className={styles.label} aria-hidden="true"><T>Ảnh minh họa</T></span>
              </div>
              <div className={styles.glass}>
                <span className={styles.eyebrow}><T>{item.eyebrow}</T></span>
                <h3 className={styles.title}><T>{item.title}</T></h3>
                <p className={styles.summary}><T>{item.summary}</T></p>
                <Link href={item.href} className={styles.link}>
                  <span><T vars={item.ctaVars}>{item.ctaLabel}</T></span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}
