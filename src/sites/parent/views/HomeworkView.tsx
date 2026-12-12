"use client";

import { AlertTriangle, CheckCircle2, Clock, FileCheck } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { filterHomeworkByTab } from "../logic";
import { mockHomeworkItems, type HomeworkStatus, type ParentHomeworkItem } from "../mock";
import styles from "../parent.module.css";

const HOMEWORK_STATUS_META: Record<
  HomeworkStatus,
  { label: string; className: string; icon: typeof Clock }
> = {
  NOT_STARTED: { label: "Chưa làm", className: styles.statusInfo, icon: Clock },
  OVERDUE: { label: "Trễ hạn", className: styles.statusError, icon: AlertTriangle },
  SUBMITTED: { label: "Đã nộp", className: styles.statusWarning, icon: FileCheck },
  GRADED: { label: "Đã chấm", className: styles.statusSuccess, icon: CheckCircle2 },
};

function HomeworkTable({ rows }: { rows: ParentHomeworkItem[] }) {
  const t = useT();

  const columns: DataTableColumn<ParentHomeworkItem>[] = [
    {
      key: "title",
      header: t("Tên bài tập"),
      cell: (row) => row.title,
    },
    {
      key: "skillLabel",
      header: t("Kỹ năng"),
      cell: (row) => t(row.skillLabel),
    },
    {
      key: "dueDate",
      header: t("Hạn nộp"),
      cell: (row) => row.dueDate,
      sortValue: (row) => row.dueDate,
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (row) => {
        const meta = HOMEWORK_STATUS_META[row.status];
        const Icon = meta.icon;
        return (
          <span className={`${styles.statusPill} ${meta.className}`}>
            <Icon size={14} aria-hidden="true" />
            <span>{t(meta.label)}</span>
          </span>
        );
      },
    },
    {
      key: "scoreLabel",
      header: t("Điểm"),
      align: "right",
      cell: (row) => row.scoreLabel ?? "—",
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      caption={t("Danh sách bài tập của con (chỉ xem)")}
      emptyState={<EmptyState mascot="mimi" message={t("Con không có bài tập nào trong mục này.")} />}
    />
  );
}

/** R-S04B-04 · Bài tập của con (/learn/parent/homework). BR-ACC-008: strictly no submit/attempt actions. */
export function HomeworkView() {
  const t = useT();
  const tabItems: TabItem[] = [
    {
      value: "todo",
      label: t("Chưa hoàn thành"),
      content: <HomeworkTable rows={filterHomeworkByTab(mockHomeworkItems, "todo")} />,
    },
    {
      value: "submitted",
      label: t("Đã nộp"),
      content: <HomeworkTable rows={filterHomeworkByTab(mockHomeworkItems, "submitted")} />,
    },
    {
      value: "graded",
      label: t("Đã chấm"),
      content: <HomeworkTable rows={filterHomeworkByTab(mockHomeworkItems, "graded")} />,
    },
  ];

  return (
    <ParentPageFrame
      title="Bài tập của con"
      subtitle="Theo dõi tiến độ làm bài và hạn nộp của con (không có thao tác nộp bài ở chế độ phụ huynh)."
    >
      <ParentStateGate
        emptyTitle="Không có bài tập"
        emptyMessage="Con không có bài tập nào trong mục này."
      >
        <StatusBanner kind="info">
          <T>
            Để đảm bảo tính trung thực học tập (BR-ACC-008), phụ huynh chỉ xem trạng thái bài tập; thao tác làm và nộp bài được thực hiện tại tài khoản học viên.
          </T>
        </StatusBanner>
        <Card>
          <Tabs items={tabItems} defaultValue="todo" ariaLabel={t("Phân loại bài tập của con")} />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
