"use client";

import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { filterParentFeedback, filterPublishedGrades } from "../logic";
import { mockGrades, mockTeacherFeedback, type ParentGradeRecord } from "../mock";
import styles from "../parent.module.css";

/** R-S04B-05 · Kết quả & Nhận xét (/learn/parent/results). */
export function ResultsView() {
  const t = useT();
  const publishedGrades = filterPublishedGrades(mockGrades);
  const visibleFeedback = filterParentFeedback(mockTeacherFeedback);

  const columns: DataTableColumn<ParentGradeRecord>[] = [
    {
      key: "assessmentTitle",
      header: t("Bài kiểm tra / Bài tập"),
      cell: (row) => (
        <div className={styles.stack}>
          <span>{row.assessmentTitle}</span>
          {row.ieltsBandEstimate ? (
            <span className={`${styles.statusPill} ${styles.statusInfo}`}>
              {t("Band {band} · Không phải chứng chỉ chính thức", { band: row.ieltsBandEstimate })}
            </span>
          ) : null}
        </div>
      ),
    },
    {
      key: "publishedAt",
      header: t("Ngày công bố"),
      cell: (row) => row.publishedAt,
      sortValue: (row) => row.publishedAt,
    },
    {
      key: "score",
      header: t("Điểm số"),
      align: "right",
      cell: (row) => (
        <strong>
          {row.scoreLabel}/{row.maxScoreLabel}
        </strong>
      ),
    },
    {
      key: "teacherComment",
      header: t("Ghi chú"),
      cell: (row) => row.teacherComment,
    },
  ];

  return (
    <ParentPageFrame
      title="Kết quả & Nhận xét"
      subtitle="Bảng điểm đã công bố và nhận xét của cô Thư dành cho phụ huynh."
    >
      <ParentStateGate
        emptyTitle="Chưa có kết quả"
        emptyMessage="Chưa có kết quả hoặc nhận xét nào được công bố."
      >
        <StatusBanner kind="info">
          <T>
            Các mốc band điểm tham khảo (nếu có) chỉ mang tính theo dõi tiến bộ nội bộ — không phải chứng chỉ chính thức (BR-PRO-008).
          </T>
        </StatusBanner>

        <Card>
          <h2 className={styles.sectionTitle}><T>Bảng điểm đã công bố</T></h2>
          <DataTable
            columns={columns}
            rows={publishedGrades}
            getRowKey={(row) => row.id}
            caption={t("Điểm kiểm tra và bài tập đã công bố")}
          />
        </Card>

        <section className={styles.stack} aria-label={t("Nhận xét của cô Thư")}>
          <h2 className={styles.sectionTitle}><T>Nhận xét của cô Thư</T></h2>
          <div className={styles.twoCol}>
            {visibleFeedback.map((item) => (
              <Card key={item.id} tone="pink">
                <div className={styles.stack}>
                  <p className={styles.metaText}>{item.dateLabel}</p>
                  <h3 className={styles.sectionTitle}>{t(item.title)}</h3>
                  <p className={styles.cardBody}>{item.content}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
