"use client";

import { CheckCircle2, Clock, FileCheck2, XCircle } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { summarizeAttendance } from "../logic";
import { mockAttendanceRecords, type AttendanceRecord, type AttendanceStatus } from "../mock";
import styles from "../parent.module.css";

const STATUS_BADGE: Record<
  AttendanceStatus,
  { label: string; className: string; icon: typeof CheckCircle2 }
> = {
  PRESENT: { label: "Có mặt", className: styles.statusSuccess, icon: CheckCircle2 },
  LATE: { label: "Đi trễ", className: styles.statusWarning, icon: Clock },
  ABSENT: { label: "Vắng", className: styles.statusError, icon: XCircle },
  EXCUSED: { label: "Có phép", className: styles.statusInfo, icon: FileCheck2 },
};

/** R-S04B-03 · Điểm danh (/learn/parent/attendance). */
export function AttendanceView() {
  const t = useT();
  const counts = summarizeAttendance(mockAttendanceRecords);

  const columns: DataTableColumn<AttendanceRecord>[] = [
    {
      key: "sessionDate",
      header: t("Ngày học"),
      cell: (row) => row.sessionDate,
      sortValue: (row) => row.sessionDate,
    },
    {
      key: "classTitle",
      header: t("Buổi học"),
      cell: (row) => row.classTitle,
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (row) => {
        const meta = STATUS_BADGE[row.status];
        const Icon = meta.icon;
        return (
          <span className={`${styles.statusPill} ${meta.className}`}>
            <Icon size={14} aria-hidden="true" />
            <span>{t(meta.label)}</span>
          </span>
        );
      },
      sortValue: (row) => row.status,
    },
    {
      key: "note",
      header: t("Ghi chú của cô Thư"),
      cell: (row) => row.note,
    },
  ];

  return (
    <ParentPageFrame
      title="Điểm danh của con"
      subtitle="Tổng hợp số buổi có mặt, đi trễ, vắng, có phép và ghi chú từng buổi."
    >
      <ParentStateGate
        emptyTitle="Chưa có dữ liệu điểm danh"
        emptyMessage="Chưa có dữ liệu điểm danh nào."
        emptyActionLabel="Quay về tổng quan"
        emptyActionHref="/learn/parent"
      >
        <section className={styles.summaryGrid} aria-label={t("Tóm tắt điểm danh")}>
          <Card tone="mint" className={styles.statCard}>
            <div className={styles.statHeader}>
              <span><T>Có mặt</T></span>
              <CheckCircle2 size={18} aria-hidden="true" />
            </div>
            <p className={styles.statValue}>{counts.PRESENT}</p>
          </Card>

          <Card tone="peach" className={styles.statCard}>
            <div className={styles.statHeader}>
              <span><T>Đi trễ</T></span>
              <Clock size={18} aria-hidden="true" />
            </div>
            <p className={styles.statValue}>{counts.LATE}</p>
          </Card>

          <Card tone="pink" className={styles.statCard}>
            <div className={styles.statHeader}>
              <span><T>Vắng</T></span>
              <XCircle size={18} aria-hidden="true" />
            </div>
            <p className={styles.statValue}>{counts.ABSENT}</p>
          </Card>

          <Card tone="sky" className={styles.statCard}>
            <div className={styles.statHeader}>
              <span><T>Có phép</T></span>
              <FileCheck2 size={18} aria-hidden="true" />
            </div>
            <p className={styles.statValue}>{counts.EXCUSED}</p>
          </Card>
        </section>

        <StatusBanner kind="info">
          <T>Dữ liệu điểm danh được cập nhật ngay sau khi cô Thư ghi nhận cuối mỗi buổi học.</T>
        </StatusBanner>

        <Card tone="sky">
          <DataTable
            columns={columns}
            rows={mockAttendanceRecords}
            getRowKey={(row) => row.id}
            caption={t("Lịch sử điểm danh từng buổi học")}
          />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
