"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { useT } from "@/shared/i18n/I18nProvider";
import { SAMPLE_TODAY, type StudioClass } from "../mock";
import studioStyles from "../studio.module.css";
import {
  STAGE_LABEL,
  STAGE_ORDER,
  lifecycleStage,
  type LifecycleStage,
} from "./classModel";
import { StageTag } from "./StageTag";
import styles from "./classes.module.css";

const PROGRAM_LABEL: Readonly<Record<StudioClass["program"], string>> = {
  KIDS: "Thiếu nhi",
  SECONDARY: "THCS",
  IELTS: "IELTS",
};

const FORMAT_LABEL: Readonly<Record<StudioClass["format"], string>> = {
  OFFLINE: "Trực tiếp",
  ONLINE: "Trực tuyến",
  HYBRID: "Kết hợp",
};

export function ClassListTab({
  classes,
  onCreateNew,
}: {
  classes: readonly StudioClass[];
  onCreateNew: () => void;
}) {
  const t = useT();
  const [typeFilter, setTypeFilter] = useState<"ALL" | StudioClass["type"]>("ALL");
  const [formatFilter, setFormatFilter] = useState<"ALL" | StudioClass["format"]>("ALL");
  const [stageFilter, setStageFilter] = useState<"ALL" | LifecycleStage>("ALL");

  const filtered = useMemo(() => {
    return classes.filter((c) => {
      if (typeFilter !== "ALL" && c.type !== typeFilter) return false;
      if (formatFilter !== "ALL" && c.format !== formatFilter) return false;
      if (stageFilter !== "ALL" && lifecycleStage(c, SAMPLE_TODAY) !== stageFilter) return false;
      return true;
    });
  }, [classes, typeFilter, formatFilter, stageFilter]);

  const columns: DataTableColumn<StudioClass>[] = [
    {
      key: "name",
      header: t("Mã & Tên lớp"),
      sortValue: (c) => c.code,
      cell: (c) => (
        <div>
          <Link href={`/studio/classes/${c.id}`} className={studioStyles.kpiLink}>
            <strong>
              {c.code} · {c.name}
            </strong>
          </Link>
          <div className={studioStyles.muted}>
            {t(PROGRAM_LABEL[c.program])} · {c.roomOrUrl}
          </div>
        </div>
      ),
    },
    {
      key: "type",
      header: t("Loại / Hình thức"),
      cell: (c) =>
        `${c.type === "ONE_ON_ONE" ? "1-1" : t("Nhóm")} · ${t(FORMAT_LABEL[c.format])}`,
    },
    {
      key: "capacity",
      header: t("Sĩ số"),
      sortValue: (c) => c.enrolled,
      cell: (c) => <span className={styles.num}>{`${c.enrolled}/${c.capacity}`}</span>,
    },
    {
      key: "progress",
      header: t("Tiến độ"),
      sortValue: (c) => c.sessionsDone ?? 0,
      cell: (c) => (
        <span className={styles.num}>
          {c.sessionsPlanned != null
            ? t("Buổi {done}/{planned}", {
                done: c.sessionsDone ?? 0,
                planned: c.sessionsPlanned,
              })
            : "—"}
        </span>
      ),
    },
    {
      key: "public",
      header: t("Hiện trên web"),
      cell: (c) => (c.listedPublicly ? t("Có") : t("Ẩn")),
    },
    {
      key: "status",
      header: t("Trạng thái"),
      sortValue: (c) => lifecycleStage(c, SAMPLE_TODAY),
      cell: (c) => <StageTag stage={lifecycleStage(c, SAMPLE_TODAY)} />,
    },
  ];

  return (
    <div className={styles.page}>
      <div className={studioStyles.toolbar}>
        <select
          aria-label={t("Lọc theo loại lớp")}
          className={studioStyles.filterSelect}
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as "ALL" | StudioClass["type"])}
        >
          <option value="ALL">{t("Mọi loại lớp")}</option>
          <option value="GROUP">{t("Nhóm")}</option>
          <option value="ONE_ON_ONE">1-1</option>
        </select>

        <select
          aria-label={t("Lọc theo hình thức")}
          className={studioStyles.filterSelect}
          value={formatFilter}
          onChange={(e) => setFormatFilter(e.target.value as "ALL" | StudioClass["format"])}
        >
          <option value="ALL">{t("Mọi hình thức")}</option>
          <option value="OFFLINE">{t("Trực tiếp")}</option>
          <option value="ONLINE">{t("Trực tuyến")}</option>
          <option value="HYBRID">{t("Kết hợp")}</option>
        </select>

        <select
          aria-label={t("Lọc theo trạng thái")}
          className={studioStyles.filterSelect}
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value as "ALL" | LifecycleStage)}
        >
          <option value="ALL">{t("Mọi trạng thái")}</option>
          {STAGE_ORDER.map((s) => (
            <option key={s} value={s}>
              {t(STAGE_LABEL[s])}
            </option>
          ))}
        </select>
      </div>

      <Card className={studioStyles.skyTableTint}>
        <DataTable
          columns={columns}
          rows={filtered}
          getRowKey={(c) => c.id}
          caption={t("Bảng lớp học")}
          emptyState={
            <EmptyState
              mascot="mimi"
              message={t("Chưa có lớp học nào khớp bộ lọc.")}
              actionLabel={t("Tạo lớp mới")}
              onAction={onCreateNew}
            />
          }
        />
      </Card>
    </div>
  );
}
