"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { T } from "@/shared/i18n/T";
import { ArticleToc } from "../blog/ArticleToc";
import type { TocEntry } from "../blog/articleModel";
import { HomepageStateGate } from "../HomepageStateGate";
import homeStyles from "../Homepage.module.css";
import styles from "./Legal.module.css";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

export function LegalPage({
  eyebrow,
  title,
  updatedLabel,
  summaryItems,
  sections,
}: {
  eyebrow: string;
  title: string;
  updatedLabel: string;
  summaryItems: readonly string[];
  sections: readonly LegalSection[];
}) {
  const tocEntries: TocEntry[] = sections.map((s) => ({
    id: s.id,
    text: s.title,
    level: 2,
  }));

  return (
    <HomepageStateGate>
      <div className={styles.pageWrap}>
        <header className={styles.header}>
          <p className={homeStyles.eyebrow}>
            <T>{eyebrow}</T>
          </p>
          <h1 className={homeStyles.pageTitle}>
            <T>{title}</T>
          </h1>
          <p className={styles.updated}>
            <time>
              <T>{updatedLabel}</T>
            </time>
          </p>
        </header>

        <section className={styles.summaryBox} aria-labelledby="legal-summary-title">
          <h2 id="legal-summary-title" className={styles.summaryTitle}>
            <T>Tóm tắt</T>
          </h2>
          <ul className={styles.summaryList}>
            {summaryItems.map((item) => (
              <li key={item}>
                <T>{item}</T>
              </li>
            ))}
          </ul>
        </section>

        <div className={styles.tocMobile}>
          <ArticleToc entries={tocEntries} variant="mobile" />
        </div>

        <div className={styles.layout}>
          <aside className={styles.tocDesktop}>
            <ArticleToc entries={tocEntries} variant="desktop" />
          </aside>

          <div className={styles.prose}>
            {sections.map((s) => (
              <section
                key={s.id}
                id={s.id}
                className={styles.clauseSection}
                aria-labelledby={`${s.id}-heading`}
              >
                <h2 id={`${s.id}-heading`} className={styles.clauseTitle}>
                  <T>{s.title}</T>
                </h2>
                <div className={styles.clauseBody}>{s.body}</div>
              </section>
            ))}

            <div className={styles.footerNote}>
              <Link href="/contact" className={homeStyles.strongLink}>
                <T>Câu hỏi về dữ liệu của bạn?</T> →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </HomepageStateGate>
  );
}
