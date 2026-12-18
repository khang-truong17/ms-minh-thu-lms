"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { PhotoCta } from "@/shared/components/marketing/PhotoCta";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { HomepageStateGate } from "./HomepageStateGate";
import homeStyles from "./Homepage.module.css";
import { CLASSES, PROGRAMS, TUITION_PLANS, type ProgramSlug } from "./mock";
import { PROGRAM_ART } from "./programs/programArt";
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

const TONES = ["pink", "mint", "sky"] as const;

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
      <div className={styles.listPageWrap}>
        {/* 1. Centered Edefy Hero */}
        <header className={styles.listHero}>
          <div className={styles.listHeroMeta}>
            <span className={styles.listHeroPill}>
              <T>Đào tạo</T>
            </span>
            <SampleDataBadge />
          </div>
          <h1 className={styles.listHeroTitle}>
            <T>Ba chương trình, một lộ trình theo từng độ tuổi</T>
          </h1>
          <p className={styles.listHeroLead}>
            <T>Tiếng Anh Thiếu nhi → THCS (Lớp 6 – 9) → IELTS nối tiếp nhau.</T>
          </p>

          <div className={styles.listHeroMedia} aria-hidden="true">
            <div className={styles.listHeroFrame}>
              <Image
                src="/illustrations/storybook/study-kit.webp"
                alt=""
                width={640}
                height={425}
                priority
                unoptimized
                className={styles.listHeroImg}
              />
            </div>
            <div className={styles.listHeroFrame}>
              <Image
                src="/illustrations/storybook/student-thinking.webp"
                alt=""
                width={406}
                height={640}
                priority
                unoptimized
                className={styles.listHeroImg}
              />
            </div>
          </div>
        </header>

        {/* 2. Grade Picker (preserves ?grade= URL sync) */}
        <section className={styles.listPickerSection} aria-labelledby="grade-picker-title">
          <h2 id="grade-picker-title" className={styles.listCenteredTitle}>
            <T>Con bạn đang học…</T>
          </h2>
          <div className={styles.listChipsRow} role="group" aria-labelledby="grade-picker-title">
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
          <p className={styles.listPickerNote} aria-live="polite">
            {selectedProgram ? t("Gợi ý: {name}", { name: t(selectedProgram.name) }) : ""}
          </p>
        </section>

        {/* 3. Programs Overview: 3 Two-Layer Cards */}
        <section className={styles.listOverviewSection} aria-labelledby="prog-overview-title">
          <div className={styles.listSectionHead}>
            <p className={styles.listKicker}>
              <Sparkles size={14} aria-hidden="true" />
              <T>Đào tạo</T>
            </p>
            <h2 id="prog-overview-title" className={styles.listSectionTitle}>
              <T>Danh sách 3 chương trình</T>
            </h2>
          </div>

          <div className={styles.listCards3}>
            {PROGRAMS.map((p, idx) => {
              const facts = programFacts(p.slug, CLASSES);
              const sessions = rangeText(facts.sessionsPerWeek);
              const minFee = fromPerLesson(TUITION_PLANS.filter((pl) => pl.programSlug === p.slug));
              const isSelected = selectedSlug === p.slug;
              const tone = TONES[idx % TONES.length];

              return (
                <article
                  key={p.slug}
                  ref={(el) => {
                    cardRefs.current[p.slug] = el;
                  }}
                  aria-current={isSelected ? "true" : undefined}
                  data-tone={tone}
                  data-selected={isSelected ? "true" : "false"}
                  className={styles.twoLayerCard}
                >
                  <div className={styles.twoLayerMedia} aria-hidden="true">
                    <span className={styles.twoLayerArt}>
                      <Image
                        src={PROGRAM_ART[p.slug].day}
                        alt=""
                        width={960}
                        height={640}
                        loading="eager"
                        unoptimized
                        className={styles.twoLayerDay}
                      />
                      <Image
                        src={PROGRAM_ART[p.slug].evening}
                        alt=""
                        width={960}
                        height={640}
                        loading="eager"
                        unoptimized
                        className={styles.twoLayerEvening}
                      />
                    </span>
                  </div>

                  <div className={styles.twoLayerBody}>
                    <div className={styles.twoLayerPills}>
                      <span className={homeStyles.pill}>
                        <T>{p.ageRange}</T>
                      </span>
                      {isSelected && (
                        <span className={styles.recommendedPill}>
                          <T>Gợi ý</T>
                        </span>
                      )}
                    </div>

                    <h3 className={styles.subTitle}>
                      <T>{p.name}</T>
                    </h3>
                    <p className={styles.mutedText}>
                      <T>{p.summary}</T>
                    </p>

                    <ul className={`${styles.twoLayerFacts} ${styles.num}`}>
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

                    <div className={styles.twoLayerAction}>
                      <ButtonLink href={`/programs/${p.slug}`} variant="outline">
                        <T>Xem chương trình</T>
                        <ArrowRight size={15} aria-hidden="true" />
                        <span className={styles.srOnly}>
                          {" "}
                          <T>{p.name}</T>
                        </span>
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. Sequence Roadmap */}
        <section className={styles.listSection} aria-labelledby="prog-path-title">
          <div className={styles.listSectionHead}>
            <h2 id="prog-path-title" className={styles.listSectionTitle}>
              <T>Lộ trình nối tiếp</T>
            </h2>
          </div>
          <div className={styles.listStageTrack}>
            {STAGES.map((s) => (
              <div key={s.stage} className={styles.listStageCard}>
                <span className={styles.glanceLabel}>
                  <T>{s.stage}</T>
                </span>
                <p className={styles.glanceValue}>
                  <T>{s.target}</T>
                </p>
              </div>
            ))}
          </div>
          <p className={`${styles.metaSource} ${styles.listCenteredSource}`}>
            <T>Nguồn:</T> <T>Thông tư 32/2018/TT-BGDĐT</T>
          </p>
        </section>

        {/* 5. Comparison Table / Mobile Cards */}
        <section className={styles.listSection} aria-labelledby="prog-compare-title">
          <div className={styles.listSectionHead}>
            <h2 id="prog-compare-title" className={styles.listSectionTitle}>
              <T>So sánh 3 chương trình</T>
            </h2>
          </div>

          <div className={`${styles.listTableWrap} ${styles.desktopOnly}`}>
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
                <article key={p.slug} className={styles.listStageCard}>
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

        {/* 6. Full-bleed Edefy Closing CTA Band */}
        <section className={styles.listClosingBand} aria-labelledby="prog-bottom-cta">
          <PhotoCta photo="/illustrations/photo/hero/consult.webp">
            <h2 id="prog-bottom-cta" className={styles.listClosingTitle}>
              <T>Chưa chắc chọn chương trình nào?</T>
            </h2>
            <p className={styles.listClosingLead}>
              <T>Tiếng Anh Thiếu nhi → THCS (Lớp 6 – 9) → IELTS nối tiếp nhau.</T>
            </p>
            <div className={styles.listClosingActions}>
              <ButtonLink href="/admissions/placement-test" variant="primary">
                <T>Đặt lịch kiểm tra đầu vào</T>
              </ButtonLink>
              <ButtonLink href="/classes/schedule" variant="accent">
                <T>Xem lịch khai giảng</T>
              </ButtonLink>
            </div>
          </PhotoCta>
        </section>
      </div>
    </HomepageStateGate>
  );
}
