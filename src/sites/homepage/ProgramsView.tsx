"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { HomepageStateGate } from "./HomepageStateGate";
import homeStyles from "./Homepage.module.css";
import { CLASSES, PROGRAMS, TUITION_PLANS, type ProgramSlug } from "./mock";
import { ProgramIllustration } from "./programs/programArt";
import {
  GRADE_LABEL,
  GRADE_TO_PROGRAM,
  programFacts,
  rangeText,
  type GradeChoice,
} from "./programs/programModel";
import styles from "./programs/Programs.module.css";
import { formatVnd, fromPerLesson } from "./tuition/tuitionModel";

const GRADE_CHOICES: readonly GradeChoice[] = [
  "primary",
  "lower-secondary",
  "upper-secondary-adult",
];

const STAGES = [
  { stage: "Tiểu học", target: "Bậc 1 (A1)" },
  { stage: "THCS", target: "Bậc 2 (A2)" },
  { stage: "THPT / IELTS", target: "Theo mục tiêu band" },
] as const;

export function ProgramsView() {
  const t = useT();
  const searchParams = useSearchParams();
  const [pickedGrade, setPickedGrade] = useState<GradeChoice | null>(null);
  const cardRefs = useRef<Partial<Record<ProgramSlug, HTMLElement | null>>>({});

  const urlParam = searchParams.get("grade");
  const urlGrade: GradeChoice | null =
    urlParam === "primary" || urlParam === "lower-secondary" || urlParam === "upper-secondary-adult"
      ? urlParam
      : null;
  const grade = pickedGrade ?? urlGrade;

  const selectedSlug = grade ? GRADE_TO_PROGRAM[grade] : null;
  const selectedProgram = selectedSlug
    ? PROGRAMS.find((p) => p.slug === selectedSlug)
    : undefined;

  function chooseGrade(g: GradeChoice) {
    setPickedGrade(g);
    const slug = GRADE_TO_PROGRAM[g];
    window.history.replaceState(null, "", `?grade=${g}`);
    const el = cardRefs.current[slug];
    if (el) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
    }
  }

  return (
    <HomepageStateGate>
      <div className={styles.pageWrap}>
        <div className={homeStyles.pageHeader}>
          <div>
            <p className={homeStyles.eyebrow}>
              <T>Đào tạo</T>
            </p>
            <h1 className={homeStyles.pageTitle}>
              <T>Ba chương trình, một lộ trình theo từng độ tuổi</T>
            </h1>
            <p className={homeStyles.pageLead}>
              <T>Tiếng Anh Thiếu nhi → THCS (Lớp 6 – 9) → IELTS nối tiếp nhau.</T>
            </p>
          </div>
          <SampleDataBadge />
        </div>

        <section className={styles.section} aria-labelledby="grade-picker-title">
          <h2 id="grade-picker-title" className={styles.sectionTitle}>
            <T>Con bạn đang học…</T>
          </h2>
          <div className={styles.chipsRow} role="group" aria-labelledby="grade-picker-title">
            {GRADE_CHOICES.map((g) => (
              <button
                key={g}
                type="button"
                className={styles.chip}
                aria-pressed={grade === g}
                onClick={() => chooseGrade(g)}
              >
                <T>{GRADE_LABEL[g]}</T>
              </button>
            ))}
          </div>
          <p className={styles.mutedText} aria-live="polite">
            {selectedProgram ? t("Gợi ý: {name}", { name: t(selectedProgram.name) }) : ""}
          </p>
        </section>

        <section className={styles.cards3} aria-label={t("Danh sách 3 chương trình")}>
          {PROGRAMS.map((p) => {
            const facts = programFacts(p.slug, CLASSES);
            const sessions = rangeText(facts.sessionsPerWeek);
            const minFee = fromPerLesson(TUITION_PLANS.filter((pl) => pl.programSlug === p.slug));
            const isSelected = selectedSlug === p.slug;
            return (
              <article
                key={p.slug}
                ref={(el) => {
                  cardRefs.current[p.slug] = el;
                }}
                aria-current={isSelected ? "true" : undefined}
                className={`${styles.infoCard} ${isSelected ? styles.infoCardSelected : ""}`}
              >
                <ProgramIllustration slug={p.slug} />
                <div>
                  <span className={homeStyles.pill}>
                    <T>{p.ageRange}</T>
                  </span>
                </div>
                <h2 className={styles.subTitle}>
                  <T>{p.name}</T>
                </h2>
                <p className={styles.mutedText}>
                  <T>{p.summary}</T>
                </p>
                <ul className={`${styles.checkList} ${styles.num}`}>
                  {sessions && (
                    <li className={styles.metaSource}>
                      {t("{sessions} buổi/tuần", { sessions })}
                    </li>
                  )}
                  {minFee != null && (
                    <li className={styles.metaSource}>
                      {t("Từ {price} / buổi (mẫu)", { price: formatVnd(minFee) })}
                    </li>
                  )}
                  <li className={styles.metaSource}>
                    {t("{n} lớp đang mở", { n: facts.openClasses })}
                  </li>
                </ul>
                <div style={{ marginTop: "auto", paddingTop: "var(--space-2)" }}>
                  <ButtonLink href={`/programs/${p.slug}`} variant="primary">
                    <T>Xem chương trình</T>
                    <span className={styles.srOnly}>
                      {" "}
                      <T>{p.name}</T>
                    </span>
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </section>

        <section className={styles.section} aria-labelledby="prog-path-title">
          <h2 id="prog-path-title" className={styles.sectionTitle}>
            <T>Lộ trình nối tiếp</T>
          </h2>
          <div className={styles.stageTrack}>
            {STAGES.map((s) => (
              <div key={s.stage} className={styles.infoCard}>
                <span className={styles.glanceLabel}>
                  <T>{s.stage}</T>
                </span>
                <p className={styles.glanceValue}>
                  <T>{s.target}</T>
                </p>
              </div>
            ))}
          </div>
          <p className={styles.metaSource}>
            <T>Nguồn:</T> <T>Thông tư 32/2018/TT-BGDĐT</T>
          </p>
        </section>

        <section className={styles.section} aria-labelledby="prog-compare-title">
          <h2 id="prog-compare-title" className={styles.sectionTitle}>
            <T>So sánh 3 chương trình</T>
          </h2>
          <div className={`${styles.tableWrap} ${styles.desktopOnly}`}>
            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th><T>Chương trình</T></th>
                  <th><T>Đối tượng</T></th>
                  <th><T>Mục tiêu chính</T></th>
                  <th><T>Nhịp học</T></th>
                  <th><T>Học phí từ</T></th>
                  <th><T>Hình thức</T></th>
                  <th><T>Chi tiết</T></th>
                </tr>
              </thead>
              <tbody>
                {PROGRAMS.map((p) => {
                  const facts = programFacts(p.slug, CLASSES);
                  const sessions = rangeText(facts.sessionsPerWeek);
                  const minFee = fromPerLesson(
                    TUITION_PLANS.filter((pl) => pl.programSlug === p.slug),
                  );
                  return (
                    <tr key={p.slug}>
                      <td><strong><T>{p.name}</T></strong></td>
                      <td><T>{p.ageRange}</T></td>
                      <td><T>{p.goal}</T></td>
                      <td className={styles.num}>
                        {sessions ? t("{sessions} buổi/tuần", { sessions }) : ""}
                      </td>
                      <td className={styles.num}>
                        {minFee != null ? t("Từ {price} / buổi (mẫu)", { price: formatVnd(minFee) }) : ""}
                      </td>
                      <td>{p.formats.join(", ")}</td>
                      <td>
                        <Link href={`/programs/${p.slug}`} className={homeStyles.strongLink}>
                          <T>Xem lộ trình</T>
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className={styles.mobileOnly}>
            {PROGRAMS.map((p) => {
              const facts = programFacts(p.slug, CLASSES);
              const sessions = rangeText(facts.sessionsPerWeek);
              const minFee = fromPerLesson(
                TUITION_PLANS.filter((pl) => pl.programSlug === p.slug),
              );
              return (
                <article key={p.slug} className={styles.infoCard}>
                  <h3 className={styles.subTitle}><T>{p.name}</T></h3>
                  <p className={styles.mutedText}><T>{p.ageRange}</T> · <T>{p.goal}</T></p>
                  {sessions && (
                    <p className={`${styles.metaSource} ${styles.num}`}>
                      <T>Nhịp học</T>: {t("{sessions} buổi/tuần", { sessions })}
                    </p>
                  )}
                  {minFee != null && (
                    <p className={`${styles.metaSource} ${styles.num}`}>
                      <T>Học phí từ</T>: {t("Từ {price} / buổi (mẫu)", { price: formatVnd(minFee) })}
                    </p>
                  )}
                  <Link href={`/programs/${p.slug}`} className={homeStyles.strongLink}>
                    <T>Xem lộ trình</T> →
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className={styles.infoCard} aria-labelledby="prog-bottom-cta">
          <h2 id="prog-bottom-cta" className={styles.subTitle}>
            <T>Chưa chắc chọn chương trình nào?</T>
          </h2>
          <div>
            <ButtonLink href="/admissions/placement-test" variant="primary">
              <T>Đặt lịch kiểm tra đầu vào</T>
            </ButtonLink>
          </div>
        </section>
      </div>
    </HomepageStateGate>
  );
}
