"use client";

import Link from "next/link";
import { Card } from "@/shared/components/ui/Card";
import { T } from "@/shared/i18n/T";
import { MOCK_SUBMISSIONS, type GradingSubmission, type StudioClass } from "../../mock";
import studioStyles from "../../studio.module.css";
import { classCodeOf, type ClassFacts } from "../classModel";
import styles from "../classes.module.css";

const SUB_STATUS: Readonly<Record<GradingSubmission["status"], string>> = {
  PENDING: "Chờ chấm",
  DRAFT: "Nháp",
  PUBLISHED: "Đã công bố",
};

export function ClassWorkSection({
  cls,
  facts,
}: {
  cls: StudioClass;
  facts: ClassFacts;
}) {
  const submissions = MOCK_SUBMISSIONS.filter((s) => classCodeOf(s.className) === cls.code);

  return (
    <section id="work" className={styles.profileSection} aria-labelledby="work-heading">
      <div className={studioStyles.rowBetween}>
        <h2 id="work-heading" className={studioStyles.cardTitle}>
          <T>Bài tập & chấm bài</T>
        </h2>
        <Link href="/studio/grading" className={studioStyles.kpiLink}>
          <T>Mở trang chấm bài</T> →
        </Link>
      </div>
      <Card>
        <div className={studioStyles.stack}>
          <p className={`${studioStyles.muted} ${styles.num}`} style={{ margin: 0 }}>
            <T vars={{ count: facts.pendingGrading }}>{"Số bài chờ chấm: {count}"}</T>
          </p>
          {submissions.length === 0 ? (
            <p className={studioStyles.muted} style={{ margin: 0 }}>
              <T>Chưa có bài nộp nào của lớp này.</T>
            </p>
          ) : (
            <ul className={styles.todayList}>
              {submissions.map((sub) => (
                <li key={sub.id} className={styles.todayRow}>
                  <span>
                    <strong>{sub.studentName}</strong> · {sub.assessmentTitle}
                  </span>
                  <span className={`${studioStyles.muted} ${styles.num}`}>
                    <T>{SUB_STATUS[sub.status]}</T>
                    {sub.score ? ` · ${sub.score}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </section>
  );
}
