"use client";

import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { dayMonth } from "../calendar/calendarModel";
import { FormatBadge } from "../formats/FormatKit";
import homeStyles from "../Homepage.module.css";
import { CLASSES, TUITION_PLANS, type ClassFormat, type ClassItem, type ProgramItem } from "../mock";
import { CYCLE_LABEL, formatVnd, perLesson } from "../tuition/tuitionModel";
import { programTone, type ProgramFacts } from "./programModel";
import { ProgramRoadmap } from "./ProgramRoadmapView";
import styles from "./Programs.module.css";

function ProgramClassList({
  classes,
  programSlug,
}: {
  classes: readonly ClassItem[];
  programSlug: string;
}) {
  const t = useT();
  if (classes.length === 0) {
    return (
      <EmptyState
        mascot="mimi"
        message={t("Chưa có lớp mở. Để lại thông tin, cô Thư báo khi có lớp mới.")}
        actionLabel={t("Đăng ký tư vấn")}
        actionHref={`/admissions/consultation?program=${programSlug}`}
      />
    );
  }

  return (
    <div className={styles.cards2}>
      {classes.map((cls) => (
        <article key={cls.id} className={styles.infoCard}>
          <div className={styles.classCardTop}>
            <FormatBadge format={cls.format} size="sm" />
            <span className={`${styles.mutedText} ${styles.num}`}>
              <T>Sĩ số:</T> {cls.seatsTaken}/{cls.seatsTotal}
            </span>
          </div>
          <h3 className={styles.subTitle}>
            <T>{cls.name}</T>
          </h3>
          <p className={styles.mutedText}>
            <T>{cls.schedule}</T> · <T>{cls.startDate}</T>
          </p>
          <div style={{ marginTop: "auto" }}>
            <ButtonLink href={`/classes/${cls.slug}`} variant="secondary">
              <T>Xem chi tiết lớp</T>
            </ButtonLink>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProgramDetailsBody({
  program,
  facts,
}: {
  program: ProgramItem;
  facts: ProgramFacts;
}) {
  const t = useT();
  const tone = programTone(program.slug);
  const plans = TUITION_PLANS.filter((p) => p.programSlug === program.slug);
  const programClasses = CLASSES.filter((c) => c.programSlug === program.slug);
  const formats: readonly ("Tất cả" | ClassFormat)[] = ["Tất cả", "Offline", "Online", "1-1"];

  const tabItems: TabItem[] = formats.map((fmt) => ({
    value: fmt,
    label: t(fmt),
    content: (
      <ProgramClassList
        classes={fmt === "Tất cả" ? programClasses : programClasses.filter((c) => c.format === fmt)}
        programSlug={program.slug}
      />
    ),
  }));

  return (
    <>
      {/* Chapter 2: Hành trình học (Lộ trình tương tác + Ví dụ chủ đề) */}
      <section id="hoc-gi" className={styles.chapterSection} aria-labelledby="prog-learn-title">
        <div className={styles.chapterHead}>
          <p className={styles.chapterKicker} data-tone={tone}>
            <Sparkles size={14} aria-hidden="true" />
            <T>Hành trình học</T>
          </p>
          <h2 id="prog-learn-title" className={styles.chapterTitle}>
            <T>Con sẽ học gì</T>
          </h2>
        </div>

        <ProgramRoadmap slug={program.slug} facts={facts} />

        <div className={styles.curriculumBlock}>
          <h3 className={styles.subTitle}>
            <T>Ví dụ chủ đề</T>
          </h3>
          <div className={styles.curriculumGrid}>
            <ol className={styles.unitList}>
              {program.sampleUnits.slice(0, 3).map((u, idx) => (
                <li key={u.unit} className={styles.unitRow}>
                  <span className={styles.unitNum} data-tone={tone} aria-hidden="true">
                    {idx + 1}
                  </span>
                  <div>
                    <h4 className={styles.subTitle}>
                      {u.unit}: <span lang="en">{u.topic}</span>
                    </h4>
                    <p className={styles.mutedText}>
                      <T>{u.outcome}</T>
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <ul className={styles.checkList}>
              {program.highlights.map((h) => (
                <li key={h} className={styles.checkItem}>
                  <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                  <span>
                    <T>{h}</T>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Chapter 3: Lớp & học phí (tinted band, sticky summary on desktop) */}
      <section
        id="lop-hoc-phi"
        className={`${styles.chapterSection} ${styles.chapterTinted}`}
        data-tone={tone}
        aria-labelledby="prog-classes-title"
      >
        <div className={styles.chapterHead}>
          <p className={styles.chapterKicker} data-tone={tone}>
            <Sparkles size={14} aria-hidden="true" />
            <T>Lớp & học phí</T>
          </p>
          <div className={styles.sampleNote}>
            <h2 id="prog-classes-title" className={styles.chapterTitle}>
              <T>Lớp đang mở</T>
            </h2>
            <SampleDataBadge />
          </div>
        </div>

        <div className={styles.classesTuitionSplit}>
          <div className={styles.classesCol}>
            <Tabs items={tabItems} ariaLabel={t("Lọc lớp theo hình thức học")} />
          </div>

          <aside className={styles.stickySummaryCard} aria-labelledby="prog-tuition-title">
            <div className={styles.sampleNote}>
              <h3 id="prog-tuition-title" className={styles.subTitle}>
                <T>Học phí</T>
              </h3>
              <SampleDataBadge />
            </div>

            <div className={styles.summaryRows}>
              {plans.map((p) => {
                const lessonFee = perLesson(p);
                return (
                  <div key={p.id} className={styles.summaryTuitionItem}>
                    <FormatBadge format={p.format} size="sm" />
                    <div className={styles.summaryFeeStack}>
                      <span className={`${styles.glanceValue} ${styles.num}`}>
                        {p.feeVnd != null ? (
                          <>
                            {formatVnd(p.feeVnd)} / <T>{CYCLE_LABEL[p.cycle]}</T>
                          </>
                        ) : (
                          <T>Báo giá theo mục tiêu</T>
                        )}
                      </span>
                      {lessonFee != null && (
                        <span className={`${styles.metaSource} ${styles.num}`}>
                          {t("≈ {price} / buổi", { price: formatVnd(lessonFee) })}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {facts.nextStart && (
              <div className={styles.summaryNextStart}>
                <span className={styles.glanceLabel}>
                  <T>Khai giảng gần nhất</T>
                </span>
                <strong className={`${styles.glanceValue} ${styles.num}`}>
                  {`${dayMonth(facts.nextStart)}/${facts.nextStart.slice(0, 4)}`}
                </strong>
              </div>
            )}

            <div className={styles.summaryActions}>
              <ButtonLink
                href={`/admissions/placement-test?program=${program.slug}`}
                variant="primary"
              >
                <T>Đặt lịch kiểm tra đầu vào</T>
              </ButtonLink>
              <Link href={`/tuition?p=${program.slug}`} className={homeStyles.strongLink}>
                <T>Xem chi tiết học phí</T> →
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
