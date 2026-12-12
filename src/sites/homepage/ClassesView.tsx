"use client";

import { CheckCircle2, Clock, Laptop, Users } from "lucide-react";
import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { FACT_LABELS, FORMAT_GUIDES, type FactKey } from "./classFormats";
import { FORMAT_ICON, FormatBadge, FormatIllustration, TONE_CLASS } from "./formats/FormatKit";
import fmt from "./formats/Formats.module.css";
import { HomepageStateGate } from "./HomepageStateGate";
import { CLASSES } from "./mock";
import styles from "./Homepage.module.css";

const FACT_KEYS = Object.keys(FACT_LABELS) as FactKey[];
const COMPARE_KEYS = ["where", "size", "when"] as const;

/** /classes (T-070): pick a format, read what makes it different, compare all three, then see open classes. */
export function ClassesView() {
  const t = useT();

  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}><T>Lớp học</T></p>
            <h1 className={styles.pageTitle}><T>Các hình thức lớp học</T></h1>
            <p className={styles.pageLead}>
              <T>Cả 3 chương trình Thiếu nhi, THCS và IELTS đều có 3 hình thức học. Chọn hình thức hợp với lịch và cách học của con.</T>
            </p>
          </div>
          <ButtonLink href="/classes/schedule" variant="primary">
            <T>Xem lịch khai giảng</T>
          </ButtonLink>
        </div>

        {/* 1. Format picker */}
        <nav aria-label={t("Chọn hình thức học")}>
          <ul className={fmt.picker}>
            {FORMAT_GUIDES.map((g) => (
              <li key={g.id}>
                <a href={`#${g.anchor}`} className={`${fmt.pickCard} ${TONE_CLASS[g.tone]}`}>
                  <FormatIllustration format={g.id} />
                  <FormatBadge format={g.id} />
                  <span className={fmt.pickTitle}><T>{g.name}</T></span>
                  <span className={fmt.pickTagline}><T>{g.tagline}</T></span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* 2. One panel per format */}
        {FORMAT_GUIDES.map((g, idx) => {
          const Icon = FORMAT_ICON[g.id];
          return (
            <section
              key={g.id}
              id={g.anchor}
              aria-labelledby={`${g.anchor}-title`}
              className={`${fmt.panel} ${TONE_CLASS[g.tone]} ${idx % 2 === 1 ? fmt.panelFlip : ""}`}
            >
              <div className={fmt.panelArt}>
                <FormatIllustration format={g.id} />
              </div>
              <div className={fmt.panelBody}>
                <h2 id={`${g.anchor}-title`} className={fmt.panelTitle}>
                  <Icon size={26} aria-hidden="true" />
                  <T>{g.name}</T>
                </h2>
                <p className={fmt.panelTagline}><T>{g.tagline}</T></p>

                <dl className={fmt.facts}>
                  {FACT_KEYS.map((k) => (
                    <div key={k}>
                      <dt><T>{FACT_LABELS[k]}</T></dt>
                      <dd><T>{g.facts[k]}</T></dd>
                    </div>
                  ))}
                </dl>

                <p className={fmt.subhead}><T>Phù hợp khi</T></p>
                <ul className={fmt.checkList}>
                  {g.goodFor.map((x) => (
                    <li key={x}>
                      <CheckCircle2 size={18} aria-hidden="true" />
                      <span><T>{x}</T></span>
                    </li>
                  ))}
                </ul>

                {g.needs ? (
                  <>
                    <p className={fmt.subhead}><T>Ở nhà cần chuẩn bị</T></p>
                    <ul className={fmt.checkList}>
                      {g.needs.map((x) => (
                        <li key={x}>
                          <Laptop size={18} aria-hidden="true" />
                          <span><T>{x}</T></span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}

                <div className={fmt.panelActions}>
                  <ButtonLink href="/admissions/consultation" variant="primary">
                    <T>Tư vấn hình thức này</T>
                  </ButtonLink>
                  <ButtonLink href="/classes/schedule" variant="secondary">
                    <T>Xem lịch lớp</T>
                  </ButtonLink>
                </div>
              </div>
            </section>
          );
        })}

        {/* 3. Side-by-side comparison */}
        <section className={styles.section} aria-labelledby="cls-compare-title">
          <h2 id="cls-compare-title" className={styles.sectionTitle}><T>So sánh nhanh 3 hình thức</T></h2>
          <div className={fmt.compareScroll} role="region" aria-labelledby="cls-compare-title" tabIndex={0}>
            <table className={fmt.compare}>
              <caption><T>Kéo ngang để xem đủ cột trên điện thoại.</T></caption>
              <thead>
                <tr>
                  <td />
                  {FORMAT_GUIDES.map((g) => (
                    <th key={g.id} scope="col"><FormatBadge format={g.id} /></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_KEYS.map((k) => (
                  <tr key={k}>
                    <th scope="row"><T>{FACT_LABELS[k]}</T></th>
                    {FORMAT_GUIDES.map((g) => {
                      const c = g.compare[k];
                      return (
                        <td key={g.id} className={TONE_CLASS[g.tone]}>
                          <strong className={fmt.compareKey}><T>{c.key}</T></strong>
                          {c.note ? (
                            <span className={c.pending ? fmt.comparePending : fmt.compareNote}>
                              {c.pending ? <Clock size={14} aria-hidden="true" /> : null}
                              <T>{c.note}</T>
                            </span>
                          ) : null}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                {/* Baymard: what all three share is said once, across the row */}
                <tr className={fmt.compareShared}>
                  <th scope="row"><T>{FACT_LABELS.parents}</T></th>
                  <td colSpan={FORMAT_GUIDES.length}>
                    <Users size={16} aria-hidden="true" />
                    <span><T>Cả 3 hình thức:</T> <strong><T>{FORMAT_GUIDES[0].facts.parents}</T></strong></span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. Open classes */}
        <section className={styles.section} aria-labelledby="cls-open-title">
          <div className={styles.sectionHeader}>
            <h2 id="cls-open-title" className={styles.sectionTitle}>
              <T>Danh sách lớp đang tuyển sinh</T>
            </h2>
            <SampleDataBadge />
          </div>

          <div className={styles.grid2}>
            {CLASSES.map((cls) => (
              <Card key={cls.id}>
                <div className={styles.section} style={{ gap: "var(--space-2)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)", flexWrap: "wrap" }}>
                    <span style={{ display: "flex", gap: "var(--space-2)", alignItems: "center", flexWrap: "wrap" }}>
                      <FormatBadge format={cls.format} />
                      <span className={styles.pill}><T>{cls.programName}</T></span>
                    </span>
                    <span className={styles.mutedText}>
                      <T>Sĩ số:</T> {cls.seatsTaken}/{cls.seatsTotal}
                    </span>
                  </div>
                  <h3 style={{ fontSize: "var(--text-lg-size)", fontWeight: 800 }}>
                    <Link href={`/classes/${cls.slug}`} className={styles.strongLink}>
                      <T>{cls.name}</T>
                    </Link>
                  </h3>
                  <p className={styles.mutedText} style={{ margin: 0 }}>
                    <T>{cls.schedule}</T> · <T>{cls.startDate}</T>
                  </p>
                  <p style={{ margin: 0, fontSize: "var(--text-sm-size)" }}><T>{cls.teacherNote}</T></p>
                  <div style={{ display: "flex", gap: "var(--space-3)", paddingTop: "var(--space-2)", flexWrap: "wrap" }}>
                    <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="primary">
                      <T>Đăng ký lớp này</T>
                    </ButtonLink>
                    <ButtonLink href={`/classes/${cls.slug}`} variant="accentSky">
                      <T>Xem chi tiết</T>
                    </ButtonLink>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </HomepageStateGate>
  );
}
