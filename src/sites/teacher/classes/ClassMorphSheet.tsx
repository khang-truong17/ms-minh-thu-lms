"use client";

import { Dialog } from "@/shared/components/ui/Dialog";
import { useT } from "@/shared/i18n/I18nProvider";
import type { StudioClass } from "../mock";
import { StageTag } from "./StageTag";
import type { LifecycleStage } from "./classModel";
import { ClassProfileView } from "./profile/ClassProfileView";
import styles from "./classes.module.css";

/** The class profile, opened in place of the tile it morphs out of (see openWithMorph). */
export function ClassMorphSheet({
  cls,
  stage,
  onClose,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
  onClose: () => void;
}) {
  const t = useT();
  return (
    <Dialog
      open
      onClose={onClose}
      closeLabel={t("Đóng hồ sơ lớp")}
      className={styles.morphSheet}
      title={
        <span className={styles.morphTitle}>
          {cls.code} · {cls.name}
          <StageTag stage={stage} />
        </span>
      }
    >
      <ClassProfileView key={cls.id} initialClass={cls} embedded />
    </Dialog>
  );
}
