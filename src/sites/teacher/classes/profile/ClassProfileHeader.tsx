"use client";

import Link from "next/link";
import { Pencil } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { StudioClass } from "../../mock";
import studioStyles from "../../studio.module.css";
import { StageTag } from "../StageTag";
import { stageChecklist, type ClassFacts, type LifecycleStage } from "../classModel";
import styles from "../classes.module.css";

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

export function ClassProfileHeader({
  cls,
  stage,
  facts,
  onEdit,
  onAttendance,
  embedded = false,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
  facts: ClassFacts;
  onEdit: () => void;
  onAttendance: () => void;
  embedded?: boolean;
}) {
  const t = useT();
  const todoCount = stageChecklist(stage, cls, facts).filter((c) => c.done === false).length;
  const isUrl = /^https?:\/\//i.test(cls.roomOrUrl);

  return (
    <header className={styles.page}>
      {embedded ? null : (
      <nav aria-label={t("Đường dẫn")} className={styles.breadcrumb}>
        <Link href="/studio/classes" className={studioStyles.kpiLink}>
          <T>Quản lý lớp học</T>
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{cls.code}</span>
      </nav>
      )}

      <div className={studioStyles.pageHeader}>
        <div style={{ display: "grid", gap: "var(--space-2)" }}>
          {embedded ? null : (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)" }}>
            <h1 className={studioStyles.title}>
              {cls.code} · {cls.name}
            </h1>
            <StageTag stage={stage} />
          </div>
          )}
          <p className={studioStyles.subtitle}>
            <T>{PROGRAM_LABEL[cls.program]}</T> ·{" "}
            {cls.type === "ONE_ON_ONE" ? "1-1" : <T>Nhóm</T>} ·{" "}
            <T>{FORMAT_LABEL[cls.format]}</T> ·{" "}
            {isUrl ? (
              <a
                href={cls.roomOrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={studioStyles.kpiLink}
              >
                {cls.roomOrUrl}
              </a>
            ) : (
              cls.roomOrUrl
            )}
          </p>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
          {facts.todaySessions.length > 0 && (
            <Button variant="primary" onClick={onAttendance}>
              <T>Điểm danh hôm nay</T>
            </Button>
          )}
          <Button variant="outline" onClick={onEdit}>
            <Pencil size={15} aria-hidden="true" /> <T>Sửa lớp</T>
          </Button>
        </div>
      </div>

      <div className={styles.kpiGrid4}>
        <div className={styles.kpiBox}>
          <span className={styles.kpiLabel}>
            <T>Sĩ số</T>
          </span>
          <span className={styles.kpiVal}>
            {cls.enrolled}/{cls.capacity}
          </span>
        </div>

        <div className={styles.kpiBox}>
          <span className={styles.kpiLabel}>
            <T>Tiến độ</T>
          </span>
          <span className={styles.kpiVal}>
            {cls.sessionsPlanned != null
              ? `${cls.sessionsDone ?? 0}/${cls.sessionsPlanned}`
              : "—"}
          </span>
        </div>

        {facts.attendanceRate !== null && (
          <div className={styles.kpiBox}>
            <span className={styles.kpiLabel}>
              <T>Chuyên cần</T>
            </span>
            <span className={styles.kpiVal}>{`${Math.round(facts.attendanceRate * 100)}%`}</span>
          </div>
        )}

        <div className={styles.kpiBox}>
          <span className={styles.kpiLabel}>
            <T>Việc cần làm</T>
          </span>
          <span className={styles.kpiVal}>{todoCount}</span>
        </div>
      </div>
    </header>
  );
}
