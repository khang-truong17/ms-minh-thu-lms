"use client";

import { useState } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleClasses, sampleLessons } from "../mock";
import { filterLessonsByClass } from "./coreLogic";
import styles from "./core.module.css";

export function LessonsView() {
  const t = useT();
  const activeClasses = sampleClasses.filter((c) => c.status === "ACTIVE");
  const [selectedClassId, setSelectedClassId] = useState<string>("all");
  const visibleLessons = filterLessonsByClass(sampleLessons, selectedClassId);

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Bài giảng · R-S04A-04")}
        title={t("Danh sách bài giảng")}
        subtitle={t("Bài giảng được mở theo nhịp buổi học của lớp em đang theo học.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có bài giảng")}
            message={t("Cô Thư chưa mở bài giảng cho lớp này.")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <div className={styles.stack}>
          <div className={styles.filterBar} role="group" aria-label={t("Lọc theo lớp học")}>
            <button
              type="button"
              className={`${styles.filterBtn} ${selectedClassId === "all" ? styles.filterBtnActive : ""}`}
              aria-pressed={selectedClassId === "all"}
              onClick={() => setSelectedClassId("all")}
            >
              <T>Tất cả lớp</T>
            </button>
            {activeClasses.map((cls) => (
              <button
                key={cls.id}
                type="button"
                className={`${styles.filterBtn} ${selectedClassId === cls.id ? styles.filterBtnActive : ""}`}
                aria-pressed={selectedClassId === cls.id}
                onClick={() => setSelectedClassId(cls.id)}
              >
                {t(cls.name)}
              </button>
            ))}
          </div>

          {visibleLessons.length === 0 ? (
            <EmptyState
              mascot="mimi"
              title={t("Chưa có bài giảng")}
              message={t("Cô Thư chưa mở bài giảng cho lớp này.")}
              actionLabel={t("Mở Hành trình")}
              actionHref="/learn/student/adventure"
            />
          ) : (
            <div className={styles.grid2}>
              {visibleLessons.map((lesson) => (
                <Card key={lesson.id}>
                  <div className={styles.metaRow}>
                    <span className={styles.badge}>{t(lesson.unitTitle)}</span>
                    <span className={`${styles.badge} ${lesson.viewed ? styles.badgeSuccess : styles.badgeWarn}`}>
                      {lesson.viewed ? <T>Đã xem</T> : <T>Chưa xem</T>}
                    </span>
                  </div>
                  <h2 className={styles.cardTitle}>{t(lesson.title)}</h2>
                  <p className={styles.muted}>{t(lesson.sessionLabel)} · {t(lesson.className)}</p>
                  <ul className={styles.list}>
                    {lesson.objectives.map((obj) => (
                      <li key={obj} className={styles.muted}>• {t(obj)}</li>
                    ))}
                  </ul>
                  <div className={styles.actionsRow}>
                    <ButtonLink href={`/learn/student/lessons/${lesson.id}`} variant="primary">
                      <T>Mở bài giảng</T>
                    </ButtonLink>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </StudentStateGate>
    </>
  );
}
