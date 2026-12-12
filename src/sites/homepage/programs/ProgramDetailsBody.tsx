"use client";

import Link from "next/link";
import { CalendarDays, Check, ClipboardCheck, MessageSquare, UserCheck } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { FormatBadge } from "../formats/FormatKit";
import { CLASSES, TUITION_PLANS, type ClassFormat, type ClassItem, type ProgramItem } from "../mock";
import { CYCLE_LABEL, formatVnd, perLesson } from "../tuition/tuitionModel";
import styles from "./Programs.module.css";

const PARENT_TILES = [
  { key: "Lịch học", Icon: CalendarDays },
  { key: "Chuyên cần", Icon: UserCheck },
  { key: "Bài tập", Icon: ClipboardCheck },
  { key: "Nhắn cô", Icon: MessageSquare },
] as const;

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
          <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)", alignItems: "center" }}>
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
          <div>
            <ButtonLink href={`/classes/${cls.slug}`} variant="secondary">
              <T>Xem chi tiết lớp</T>
            </ButtonLink>
          </div>
        </article>
      ))}
    </div>
  );
}

export function ProgramDetailsBody({ program }: { program: ProgramItem }) {
  const t = useT();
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
      <section className={styles.section} aria-labelledby="prog-learn-title">
        <h2 id="prog-learn-title" className={styles.sectionTitle}>
          <T>Con sẽ học gì</T>
        </h2>
        <p className={styles.mutedText}>
          <T>Ví dụ 3 chủ đề đầu tiên</T>
        </p>
        <div className={styles.curriculumGrid}>
          <ol className={styles.unitList}>
            {program.sampleUnits.slice(0, 3).map((u, idx) => (
              <li key={u.unit} className={styles.unitRow}>
                <span className={styles.unitNum} aria-hidden="true">
                  {idx + 1}
                </span>
                <div>
                  <h3 className={styles.subTitle}>
                    {u.unit}: <span lang="en">{u.topic}</span>
                  </h3>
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
      </section>

      <section className={styles.section} aria-labelledby="prog-parent-title">
        <h2 id="prog-parent-title" className={styles.sectionTitle}>
          {program.slug === "ielts" ? (
            <T>Theo dõi tiến bộ</T>
          ) : (
            <T>Phụ huynh theo dõi thế nào</T>
          )}
        </h2>
        <p className={styles.mutedText}>
          <T>
            Mỗi phụ huynh có chế độ Phụ huynh riêng trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô Minh Thư.
          </T>
        </p>
        <div className={styles.tiles4}>
          {PARENT_TILES.map(({ key, Icon }) => (
            <div key={key} className={styles.glanceCell}>
              <Icon size={18} className={styles.checkIcon} aria-hidden="true" />
              <p className={styles.glanceValue}>
                <T>{key}</T>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="prog-tuition-title">
        <div className={styles.sampleNote}>
          <h2 id="prog-tuition-title" className={styles.sectionTitle}>
            <T>Học phí</T>
          </h2>
          <SampleDataBadge />
        </div>
        <div className={styles.section} style={{ gap: "var(--space-2)" }}>
          {plans.map((p) => {
            const lessonFee = perLesson(p);
            return (
              <div key={p.id} className={styles.tuitionRow}>
                <FormatBadge format={p.format} size="sm" />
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
                  <span className={`${styles.mutedText} ${styles.num}`}>
                    {t("≈ {price} / buổi", { price: formatVnd(lessonFee) })}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <Link href={`/tuition?p=${program.slug}`} className={homeStyles.strongLink}>
          <T>Xem chi tiết học phí</T> →
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="prog-classes-title">
        <h2 id="prog-classes-title" className={styles.sectionTitle}>
          <T>Lớp đang mở</T>
        </h2>
        <Tabs items={tabItems} ariaLabel={t("Lọc lớp theo hình thức học")} />
      </section>
    </>
  );
}
