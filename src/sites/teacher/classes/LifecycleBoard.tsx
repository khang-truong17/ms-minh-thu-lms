"use client";

import { useState } from "react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_OBLIGATIONS,
  MOCK_SESSIONS,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  SAMPLE_TODAY,
  type StudioClass,
} from "../mock";
import studioStyles from "../studio.module.css";
import {
  STAGE_LABEL,
  STAGE_ORDER,
  classFacts,
  lifecycleStage,
  type LifecycleStage,
} from "./classModel";
import { ClassStageCard } from "./ClassStageCard";
import styles from "./classes.module.css";

const CLASS_DATA = {
  sessions: MOCK_SESSIONS,
  attendanceBySession: MOCK_ATTENDANCE_BY_SESSION,
  students: MOCK_STUDENTS,
  submissions: MOCK_SUBMISSIONS,
  obligations: MOCK_OBLIGATIONS,
};

export function LifecycleBoard({
  classes,
}: {
  classes: readonly (StudioClass & { cancelled?: boolean })[];
}) {
  const t = useT();
  const [showCancelled, setShowCancelled] = useState(false);

  const stageOf = (c: StudioClass & { cancelled?: boolean }): LifecycleStage =>
    c.cancelled ? "CANCELLED" : lifecycleStage(c, SAMPLE_TODAY);

  const cancelledClasses = classes.filter((c) => stageOf(c) === "CANCELLED");

  return (
    <div className={styles.page}>
      <div className={styles.boardToolbar}>
        <p className={studioStyles.muted} style={{ margin: 0 }}>
          <T>Theo dõi lớp theo từng giai đoạn. Mở hồ sơ lớp để xác nhận chuyển giai đoạn.</T>
        </p>
        <label className={studioStyles.checkboxRow}>
          <input
            type="checkbox"
            checked={showCancelled}
            onChange={(e) => setShowCancelled(e.target.checked)}
          />
          <span>
            {t("Hiện lớp đã hủy ({n})", { n: cancelledClasses.length })}
          </span>
        </label>
      </div>

      <div className={styles.kanbanDesktop}>
        {STAGE_ORDER.map((stage) => {
          const items = classes.filter((c) => stageOf(c) === stage);
          return (
            <section key={stage} className={styles.kanbanCol} aria-label={t(STAGE_LABEL[stage])}>
              <div className={styles.kanbanColHead}>
                <span>
                  <T>{STAGE_LABEL[stage]}</T>
                </span>
                <span className={styles.num}>{items.length}</span>
              </div>
              {items.map((cls) => (
                <ClassStageCard
                  key={cls.id}
                  cls={cls}
                  stage={stage}
                  facts={classFacts(cls, CLASS_DATA, SAMPLE_TODAY)}
                />
              ))}
            </section>
          );
        })}
      </div>

      <div className={styles.kanbanMobile}>
        {STAGE_ORDER.map((stage) => {
          const items = classes.filter((c) => stageOf(c) === stage);
          return (
            <details key={stage} className={styles.mobileGroup} open={items.length > 0}>
              <summary className={styles.mobileGroupSummary}>
                <T>{STAGE_LABEL[stage]}</T> ({items.length})
              </summary>
              <div className={studioStyles.stack} style={{ marginTop: "var(--space-2)" }}>
                {items.map((cls) => (
                  <ClassStageCard
                    key={cls.id}
                    cls={cls}
                    stage={stage}
                    facts={classFacts(cls, CLASS_DATA, SAMPLE_TODAY)}
                  />
                ))}
              </div>
            </details>
          );
        })}
      </div>

      {showCancelled && cancelledClasses.length > 0 && (
        <section className={styles.kanbanCol} aria-label={t("Đã hủy")}>
          <div className={styles.kanbanColHead}>
            <span>
              <T>Đã hủy</T>
            </span>
            <span className={styles.num}>{cancelledClasses.length}</span>
          </div>
          {cancelledClasses.map((cls) => (
            <ClassStageCard
              key={cls.id}
              cls={cls}
              stage="CANCELLED"
              facts={classFacts(cls, CLASS_DATA, SAMPLE_TODAY)}
            />
          ))}
        </section>
      )}
    </div>
  );
}
