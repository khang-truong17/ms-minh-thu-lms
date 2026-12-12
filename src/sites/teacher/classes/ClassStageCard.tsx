"use client";

import Link from "next/link";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { StudioClass } from "../mock";
import studioStyles from "../studio.module.css";
import {
  lessonsLeft,
  stageChecklist,
  type ClassFacts,
  type LifecycleStage,
} from "./classModel";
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

export function ClassStageCard({
  cls,
  stage,
  facts,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
  facts: ClassFacts;
}) {
  const t = useT();
  const checks = stageChecklist(stage, cls, facts).filter((c) => c.done !== null);
  const doneCount = checks.filter((c) => c.done === true).length;

  let stageLine = t("Đang học");
  if (stage === "PLANNED" || stage === "ENROLLING" || stage === "STARTING_SOON") {
    stageLine = cls.startsOn
      ? t("Khai giảng {date}", { date: cls.startsOn })
      : t("Chưa chốt ngày khai giảng");
  } else if (stage === "RUNNING") {
    stageLine =
      cls.sessionsPlanned != null
        ? t("Buổi {done}/{planned}", { done: cls.sessionsDone ?? 0, planned: cls.sessionsPlanned })
        : t("Đang học");
  } else if (stage === "GRADUATING") {
    stageLine = t("Còn {n} buổi", { n: lessonsLeft(cls) ?? 0 });
  } else if (stage === "FINISHED") {
    stageLine = t("Kết thúc");
  } else if (stage === "CANCELLED") {
    stageLine = t("Đã hủy");
  }

  return (
    <article className={styles.stageCard}>
      <strong>
        {cls.code} · {cls.name}
      </strong>
      <span className={studioStyles.muted}>
        <T>{PROGRAM_LABEL[cls.program]}</T> · <T>{FORMAT_LABEL[cls.format]}</T>
      </span>
      <meter
        className={styles.seatMeter}
        min={0}
        max={cls.capacity}
        value={cls.enrolled}
        aria-label={t("Sĩ số {enrolled}/{capacity}", {
          enrolled: cls.enrolled,
          capacity: cls.capacity,
        })}
      />
      <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)" }}>
        <span className={`${studioStyles.muted} ${styles.num}`}>
          {cls.enrolled}/{cls.capacity}
        </span>
        <span className={`${studioStyles.muted} ${styles.num}`}>
          {t("{done}/{total} việc", { done: doneCount, total: checks.length })}
        </span>
      </div>
      <span className={`${studioStyles.muted} ${styles.num}`}>{stageLine}</span>
      <Link href={`/studio/classes/${cls.id}`} className={studioStyles.kpiLink}>
        <T>Mở hồ sơ</T> →
      </Link>
    </article>
  );
}
