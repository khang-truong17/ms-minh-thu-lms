"use client";

import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { filterSentReports } from "../logic";
import { mockReports, type PeriodicReport } from "../mock";
import styles from "../parent.module.css";

function ReportGrid({ reports }: { reports: PeriodicReport[] }) {
  const t = useT();
  const [expandedId, setExpandedId] = useState<string | null>(reports[0]?.id ?? null);

  if (reports.length === 0) {
    return (
      <EmptyState
        mascot="mimi"
        message={t("Cô Thư chưa gửi báo cáo định kỳ nào cho con.")}
        actionLabel={t("Xem kết quả gần nhất")}
        actionHref="/learn/parent/results"
      />
    );
  }

  return (
    <div className={styles.twoCol}>
      {reports.map((report) => {
        const isOpen = expandedId === report.id;
        return (
          <Card key={report.id} tone={report.kind === "STUDENT_MONTHLY" ? "lavender" : "white"}>
            <div className={styles.stack}>
              <div className={styles.headerBadges}>
                <span className={`${styles.statusPill} ${styles.statusInfo}`}>
                  <T>{report.kind === "STUDENT_WEEKLY" ? "Báo cáo tuần" : "Báo cáo tháng"}</T>
                </span>
                <span className={`${styles.statusPill} ${styles.statusSuccess}`}>
                  <T>Đã gửi</T>
                </span>
              </div>
              <h2 className={styles.sectionTitle}>{report.title}</h2>
              <p className={styles.metaText}>
                <T
                  vars={{
                    start: report.period_start,
                    end: report.period_end,
                    sentAt: report.sent_at,
                  }}
                >
                  {"Kỳ báo cáo: {start} – {end} · Gửi lúc {sentAt}"}
                </T>
              </p>

              {isOpen ? (
                <div className={styles.detailBox}>
                  <p className={styles.cardBody}>
                    <strong><T>Chuyên cần:</T></strong> {report.attendanceSummary}
                  </p>
                  <p className={styles.cardBody}>
                    <strong><T>Bài tập:</T></strong> {report.homeworkSummary}
                  </p>
                  <p className={styles.cardBody}>
                    <strong><T>Điểm số:</T></strong> {report.scoreSummary}
                  </p>
                  <p className={styles.cardBody}>
                    <strong><T>Nhận xét cô Thư:</T></strong> {report.teacherNote}
                  </p>
                </div>
              ) : null}

              <div className={styles.actionsRow}>
                <Button
                  variant="secondary"
                  onClick={() => setExpandedId(isOpen ? null : report.id)}
                  aria-expanded={isOpen}
                >
                  <T>{isOpen ? "Thu gọn chi tiết" : "Xem chi tiết báo cáo"}</T>
                </Button>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/** R-S04B-07 · Báo cáo định kỳ (/learn/parent/reports). AC: Only SENT reports, never DRAFT. */
export function ReportsView() {
  const t = useT();
  const allSent = filterSentReports(mockReports, "ALL");
  const weeklySent = filterSentReports(mockReports, "STUDENT_WEEKLY");
  const monthlySent = filterSentReports(mockReports, "STUDENT_MONTHLY");

  const tabItems: TabItem[] = [
    { value: "ALL", label: t("Tất cả"), content: <ReportGrid reports={allSent} /> },
    { value: "STUDENT_WEEKLY", label: t("Báo cáo tuần"), content: <ReportGrid reports={weeklySent} /> },
    { value: "STUDENT_MONTHLY", label: t("Báo cáo tháng"), content: <ReportGrid reports={monthlySent} /> },
  ];

  return (
    <ParentPageFrame
      title="Báo cáo định kỳ"
      subtitle="Tổng hợp chuyên cần, bài tập, điểm số và nhận xét theo tuần/tháng cô Thư đã gửi."
    >
      <ParentStateGate
        emptyTitle="Chưa có báo cáo định kỳ"
        emptyMessage="Cô Thư chưa gửi báo cáo định kỳ nào cho con."
        emptyActionLabel="Xem kết quả gần nhất"
        emptyActionHref="/learn/parent/results"
      >
        <Card>
          <Tabs items={tabItems} defaultValue="ALL" ariaLabel={t("Lọc loại báo cáo định kỳ")} />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
