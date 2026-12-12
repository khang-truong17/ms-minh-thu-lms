"use client";

import { TrendingUp, Target } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { mockProgressSeries, type ProgressPoint } from "../mock";
import styles from "../parent.module.css";

/** R-S04B-06 · Biểu đồ tiến bộ (/learn/parent/progress). CMP-S04B-03 ProgressChart with data table fallback. */
export function ProgressView() {
  const t = useT();
  const latest = mockProgressSeries[mockProgressSeries.length - 1];

  const tableColumns: DataTableColumn<ProgressPoint>[] = [
    { key: "periodLabel", header: t("Giai đoạn"), cell: (row) => row.periodLabel },
    {
      key: "completionPercent",
      header: t("Tiến độ hoàn thành"),
      align: "right",
      cell: (row) => `${row.completionPercent}%`,
    },
    {
      key: "averageScore",
      header: t("Điểm trung bình"),
      align: "right",
      cell: (row) => `${row.averageScore}/10`,
    },
    { key: "note", header: t("Ghi chú"), cell: (row) => row.note },
  ];

  return (
    <ParentPageFrame
      title="Biểu đồ tiến bộ"
      subtitle="Xu hướng hoàn thành bài học và điểm trung bình qua từng tuần."
    >
      <ParentStateGate
        emptyTitle="Chưa đủ dữ liệu"
        emptyMessage="Chưa đủ dữ liệu để vẽ biểu đồ tiến bộ."
      >
        <div className={styles.chartWrap}>
          <div className={styles.twoCol}>
            <Card tone="mint" className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Tiến độ hoàn thành hiện tại</T></span>
                <Target size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>{latest?.completionPercent ?? 0}%</p>
              <p className={styles.statHint}>
                <T vars={{ period: latest?.periodLabel ?? "" }}>{"Cập nhật đến {period}"}</T>
              </p>
            </Card>

            <Card tone="mint" className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Điểm trung bình giai đoạn gần nhất</T></span>
                <TrendingUp size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>{latest?.averageScore ?? 0}/10</p>
              <p className={styles.statHint}><T>Tính trên các bài đã công bố</T></p>
            </Card>
          </div>
        </div>

        <Card tone="mint" className={styles.chartWrap}>
          <h2 className={styles.sectionTitle}><T>Biểu đồ tiến độ theo tuần</T></h2>
          <div className={styles.chartBars} role="region" aria-label={t("Biểu đồ cột tiến độ học tập")}>
            {mockProgressSeries.map((point) => (
              <div key={point.id} className={styles.chartRow}>
                <span className={styles.metaText}>{point.periodLabel}</span>
                <div
                  className={styles.barTrack}
                  role="progressbar"
                  aria-valuenow={point.completionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={t("{period}: hoàn thành {percent}%", {
                    period: point.periodLabel,
                    percent: point.completionPercent,
                  })}
                >
                  <div className={styles.barFill} style={{ width: `${point.completionPercent}%` }} />
                </div>
                <strong>
                  {point.completionPercent}% · {point.averageScore}/10
                </strong>
              </div>
            ))}
          </div>
        </Card>

        <Card className={styles.chartWrap}>
          <h2 className={styles.sectionTitle}><T>Bảng số liệu chi tiết</T></h2>
          <DataTable
            columns={tableColumns}
            rows={mockProgressSeries}
            getRowKey={(row) => row.id}
            caption={t("Bảng số liệu tiến bộ thay thế cho trình đọc màn hình")}
          />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
