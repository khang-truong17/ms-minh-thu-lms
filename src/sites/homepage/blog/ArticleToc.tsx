"use client";

import { useEffect, useRef, useState } from "react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { TocEntry } from "./articleModel";
import styles from "./Article.module.css";

export function ArticleToc({
  entries,
  variant,
}: {
  entries: readonly TocEntry[];
  variant: "desktop" | "mobile";
}) {
  const t = useT();
  const [activeId, setActiveId] = useState<string>(entries[0]?.id ?? "");
  const detailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver !== "function" || entries.length === 0) return;
    const elements = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (observed) => {
        const visible = observed
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0.05 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [entries]);

  const list = (
    <ol className={styles.tocList}>
      {entries.map((entry) => (
        <li key={entry.id}>
          <a
            href={`#${entry.id}`}
            className={styles.tocLink}
            aria-current={activeId === entry.id ? "location" : undefined}
            onClick={() => {
              if (variant === "mobile" && detailsRef.current) {
                detailsRef.current.open = false;
              }
            }}
          >
            <span className={styles.tocDot} aria-hidden="true" />
            <span>
              <T>{entry.text}</T>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "mobile") {
    return (
      <details ref={detailsRef} className={styles.tocMobileDetails}>
        <summary className={styles.tocMobileSummary}>
          {t("Trong bài này ({n} mục)", { n: entries.length })}
        </summary>
        <nav aria-label={t("Trong bài này")} style={{ marginTop: "var(--space-3)" }}>
          {list}
        </nav>
      </details>
    );
  }

  return (
    <nav className={styles.tocNav} aria-label={t("Trong bài này")}>
      <p className={styles.tocTitle}>
        <T>Trong bài này</T>
      </p>
      {list}
    </nav>
  );
}
