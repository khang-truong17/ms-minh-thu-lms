"use client";

import Link from "next/link";
import { useT } from "@/shared/i18n/I18nProvider";
import { SAMPLE_TODAY, type StudioClass } from "../mock";
import studioStyles from "../studio.module.css";
import { ClassAvatar } from "./ClassAvatar";
import { StageTag } from "./StageTag";
import { lessonsLeft, type ClassFacts, type LifecycleStage } from "./classModel";
import styles from "./classes.module.css";

export function ClassTile({
  cls,
  stage,
  facts,
  onOpen,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
  facts: ClassFacts;
  onOpen: () => void;
}) {
  const t = useT();
  let stageLine = t("Đang học");
  if (stage === "PLANNED" || stage === "ENROLLING" || stage === "STARTING_SOON") {
    stageLine = cls.startsOn
      ? t("Khai giảng {date}", { date: cls.startsOn.split("-").reverse().join("/") })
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

  const next = facts.nextSession;
  const nextLabel = next
    ? next.date === SAMPLE_TODAY
      ? t("Buổi tới: hôm nay {time}", { time: next.startTime })
      : t("Buổi tới: {date} {time}", { date: next.date.slice(5).split("-").reverse().join("/"), time: next.startTime })
    : null;

  // Simplified tile (owner, 2026-12-10): who, where in the lifecycle, how full, when next. Details live in the profile.
  return (
    <Link
      href={`/studio/classes/${cls.id}`}
      className={styles.tileLink}
      data-class-tile={cls.id}
      aria-haspopup="dialog"
      onClick={(e) => {
        // Keep new-tab / modified clicks as normal links to the full profile page.
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onOpen();
      }}
    >
      <div className={styles.tileTop}>
        <ClassAvatar code={cls.code} program={cls.program} />
        <StageTag stage={stage} />
      </div>

      <div>
        <strong className={styles.num}>{cls.code}</strong>
        <h2 className={styles.tileName}>{cls.name}</h2>
      </div>

      <p className={`${studioStyles.muted} ${styles.num}`} style={{ margin: 0 }}>
        {t("{enrolled}/{capacity} học viên", { enrolled: cls.enrolled, capacity: cls.capacity })} · {stageLine}
      </p>

      {nextLabel ? <p className={styles.tileFooter}>{nextLabel}</p> : null}
    </Link>
  );
}
