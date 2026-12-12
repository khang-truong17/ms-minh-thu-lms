"use client";

import { Check, CircleAlert } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import type { StudioClass } from "../../mock";
import studioStyles from "../../studio.module.css";
import {
  GRADUATING_LESSONS_LEFT,
  STAGE_LABEL,
  STAGE_ORDER,
  STARTING_SOON_DAYS,
  stageChecklist,
  type ClassFacts,
  type LifecycleStage,
} from "../classModel";
import styles from "../classes.module.css";

type NextTransition = {
  target: "OPEN" | "RUNNING" | "FINISHED";
  label: string;
};

function nextTransitionFor(status: StudioClass["status"] | "CANCELLED"): NextTransition | null {
  if (status === "PLANNED") return { target: "OPEN", label: "Mở tuyển sinh" };
  if (status === "OPEN") return { target: "RUNNING", label: "Bắt đầu lớp" };
  if (status === "RUNNING") return { target: "FINISHED", label: "Kết thúc lớp" };
  return null;
}

export function ClassLifecycle({
  cls,
  stage,
  facts,
  onTransition,
}: {
  cls: StudioClass & { cancelled?: boolean };
  stage: LifecycleStage;
  facts: ClassFacts;
  onTransition: (next: StudioClass["status"] | "CANCELLED") => void;
}) {
  const t = useT();
  const [manualTicks, setManualTicks] = useState<Record<string, boolean>>({});
  const [pendingAction, setPendingAction] = useState<{
    target: StudioClass["status"] | "CANCELLED";
    label: string;
    danger?: boolean;
  } | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  const items = stageChecklist(stage, cls, facts);
  const undoneCount = items.filter((item) => item.done === false).length;
  const currentIdx = STAGE_ORDER.indexOf(stage);
  const nextTx = cls.cancelled ? null : nextTransitionFor(cls.status);

  function confirmTransition() {
    if (!pendingAction) return;
    onTransition(pendingAction.target);
    setBanner(t("Đã chuyển trạng thái lớp sang: {label}.", { label: t(pendingAction.label) }));
    setPendingAction(null);
  }

  return (
    <section id="lifecycle" className={styles.profileSection} aria-labelledby="lifecycle-heading">
      <h2 id="lifecycle-heading" className={studioStyles.cardTitle}>
        <T>Vòng đời</T>
      </h2>

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <Card>
        <div className={studioStyles.stack}>
          <ol className={styles.stepper} aria-label={t("Các giai đoạn của lớp")}>
            {STAGE_ORDER.map((s, idx) => {
              const isCurrent = s === stage;
              const isDone = currentIdx > idx;
              return (
                <li
                  key={s}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`${styles.stepItem} ${
                    isCurrent ? styles.stepCurrent : isDone ? styles.stepDone : ""
                  }`}
                >
                  {isDone ? <Check size={14} aria-hidden="true" /> : null}
                  <span>
                    <T>{STAGE_LABEL[s]}</T>
                  </span>
                </li>
              );
            })}
          </ol>

          <p className={studioStyles.muted} style={{ margin: 0 }}>
            {t(
              "Tự chuyển khi còn ≤ {days} ngày tới khai giảng · Tự chuyển khi còn ≤ {lessons} buổi.",
              { days: STARTING_SOON_DAYS, lessons: GRADUATING_LESSONS_LEFT },
            )}
          </p>

          {items.length > 0 && (
            <ul className={styles.taskList}>
              {items.map((item) => (
                <li key={item.label} className={styles.taskRow}>
                  {item.done === null ? (
                    <label className={studioStyles.checkboxRow}>
                      <input
                        type="checkbox"
                        checked={Boolean(manualTicks[item.label])}
                        onChange={(e) =>
                          setManualTicks((prev) => ({ ...prev, [item.label]: e.target.checked }))
                        }
                      />
                      <span>
                        <T>{item.label}</T>
                      </span>
                    </label>
                  ) : (
                    <span>
                      <T>{item.label}</T>
                    </span>
                  )}

                  {item.done === true ? (
                    <span className={`${studioStyles.badge} ${studioStyles.badgeSuccess}`} style={{ textTransform: "none" }}>
                      <Check size={14} aria-hidden="true" /> <T>Xong</T>
                    </span>
                  ) : item.done === false ? (
                    <span className={`${studioStyles.badge} ${studioStyles.badgeWarning}`} style={{ textTransform: "none" }}>
                      <CircleAlert size={14} aria-hidden="true" /> <T>Chưa xong</T>
                    </span>
                  ) : (
                    <span className={studioStyles.muted}>
                      <T>Tự đánh dấu</T> · <T>Chưa lưu vào hệ thống</T>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}

          {!cls.cancelled && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
              {nextTx && (
                <Button
                  variant="primary"
                  onClick={() => setPendingAction({ target: nextTx.target, label: nextTx.label })}
                >
                  <T>{nextTx.label}</T>
                </Button>
              )}
              {cls.status !== "FINISHED" && (
                <Button
                  variant="outline"
                  onClick={() =>
                    setPendingAction({ target: "CANCELLED", label: "Hủy lớp", danger: true })
                  }
                >
                  <T>Hủy lớp</T>
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>

      <ConfirmDialog
        open={Boolean(pendingAction)}
        onClose={() => setPendingAction(null)}
        onConfirm={confirmTransition}
        tone={pendingAction?.danger ? "danger" : "default"}
        title={pendingAction ? t(pendingAction.label) : ""}
        description={
          undoneCount > 0
            ? t("Còn {n} việc chưa xong. Bạn vẫn muốn tiếp tục chuyển giai đoạn?", {
                n: undoneCount,
              })
            : t("Xác nhận chuyển giai đoạn cho lớp {code}?", { code: cls.code })
        }
        confirmLabel={pendingAction ? t(pendingAction.label) : t("Xác nhận")}
        cancelLabel={t("Hủy")}
      />
    </section>
  );
}
