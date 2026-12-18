"use client";

import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import type { ProgramSlug } from "../mock";
import { IELTS_SECTIONS, IELTS_SOURCE, SCHOOL_TARGET } from "./programModel";
import styles from "./Programs.module.css";

const CAMBRIDGE_SOURCE =
  "https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/";

export function ProgramStandards({
  slug,
  embedded = false,
}: {
  slug: ProgramSlug;
  embedded?: boolean;
}) {
  const school = SCHOOL_TARGET[slug];

  const inner = (
    <>
      {slug === "kids" && school && (
        <div className={styles.cards2}>
          <article className={styles.infoCard}>
            <h3 className={styles.subTitle}>
              <T>Ở trường</T>
            </h3>
            <p className={styles.glanceValue}>
              <T>{school.level}</T> (CEFR {school.cefr})
            </p>
            <p className={styles.mutedText}>
              <T>{school.note}</T>
            </p>
            <p className={styles.metaSource}>
              <T>Nguồn:</T> <T>{school.source}</T>
            </p>
          </article>

          <article className={styles.infoCard}>
            <h3 className={styles.subTitle}>
              <T>Chuẩn quốc tế cho thiếu nhi</T>
            </h3>
            <p className={styles.mutedText}>
              <T>
                Cambridge English có 3 cấp cho 6–12 tuổi: Pre A1 Starters, A1 Movers, A2 Flyers.
              </T>
            </p>
            <div className={styles.scaleRow} aria-label="Pre A1 → A1 → A2">
              <span className={styles.scaleStep}>Pre A1</span>
              <span aria-hidden="true">→</span>
              <span className={styles.scaleStep}>A1</span>
              <span aria-hidden="true">→</span>
              <span className={styles.scaleStep}>A2</span>
            </div>
            <p className={styles.metaSource}>
              <T>Nguồn:</T>{" "}
              <a
                href={CAMBRIDGE_SOURCE}
                target="_blank"
                rel="noopener noreferrer"
                className={homeStyles.strongLink}
              >
                Cambridge English Young Learners
              </a>
            </p>
          </article>
        </div>
      )}

      {slug === "secondary" && school && (
        <article className={styles.infoCard}>
          <h3 className={styles.subTitle}>
            <T>Ở trường</T>
          </h3>
          <p className={styles.glanceValue}>
            <T>{school.level}</T> (CEFR {school.cefr})
          </p>
          <p className={styles.mutedText}>
            <T>{school.note}</T>
          </p>
          <p className={styles.mutedText}>
            <T>Lớp bám sát chương trình lớp 6–9</T>
          </p>
          <p className={styles.metaSource}>
            <T>Nguồn:</T> <T>{school.source}</T>
          </p>
        </article>
      )}

      {slug === "ielts" && (
        <article className={styles.infoCard}>
          <h3 className={styles.subTitle}>
            <T>Bài thi IELTS gồm gì</T>
          </h3>
          <p className={styles.mutedText}>
            <T>Mỗi module trong lộ trình luyện một phần của bài thi.</T>
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th><T>Kỹ năng</T></th>
                  <th><T>Thời lượng</T></th>
                  <th><T>Nội dung</T></th>
                </tr>
              </thead>
              <tbody>
                {IELTS_SECTIONS.map((row) => (
                  <tr key={row.skill}>
                    <td>
                      <strong><T>{row.skill}</T></strong>
                    </td>
                    <td className={styles.num}>
                      <T>{row.minutes}</T>
                    </td>
                    <td>
                      <T>{row.what}</T>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={styles.metaSource}>
            <T>Nguồn:</T>{" "}
            <a
              href={IELTS_SOURCE}
              target="_blank"
              rel="noopener noreferrer"
              className={homeStyles.strongLink}
            >
              ielts.org
            </a>
          </p>
        </article>
      )}
    </>
  );

  if (embedded) {
    return (
      <div className={styles.standardsEmbedded}>
        <h3 className={styles.subTitle}>
          <T>Đặt trong chuẩn chung</T>
        </h3>
        {inner}
      </div>
    );
  }

  return (
    <section className={styles.section} aria-labelledby="prog-standards-title">
      <h2 id="prog-standards-title" className={styles.sectionTitle}>
        <T>Đặt trong chuẩn chung</T>
      </h2>
      {inner}
    </section>
  );
}
