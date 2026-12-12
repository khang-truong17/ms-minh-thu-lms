"use client";

import {
  BookOpen,
  CalendarClock,
  CircleCheck,
  CircleX,
  GraduationCap,
  Hourglass,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { T } from "@/shared/i18n/T";
import studioStyles from "../studio.module.css";
import { STAGE_LABEL, type LifecycleStage } from "./classModel";

const STAGE_META: Readonly<
  Record<LifecycleStage, { badgeClass: string; Icon: LucideIcon }>
> = {
  PLANNED: { badgeClass: studioStyles.badgeInfo, Icon: CalendarClock },
  ENROLLING: { badgeClass: studioStyles.badgeInfo, Icon: UserPlus },
  STARTING_SOON: { badgeClass: studioStyles.badgeWarning, Icon: Hourglass },
  RUNNING: { badgeClass: studioStyles.badgeSuccess, Icon: BookOpen },
  GRADUATING: { badgeClass: studioStyles.badgeWarning, Icon: GraduationCap },
  FINISHED: { badgeClass: studioStyles.badgeNeutral, Icon: CircleCheck },
  CANCELLED: { badgeClass: studioStyles.badgeError, Icon: CircleX },
};

export function StageTag({ stage }: { stage: LifecycleStage }) {
  const { badgeClass, Icon } = STAGE_META[stage];
  return (
    <span className={`${studioStyles.badge} ${badgeClass}`} style={{ textTransform: "none" }}>
      <Icon size={14} aria-hidden="true" />
      <span>
        <T>{STAGE_LABEL[stage]}</T>
      </span>
    </span>
  );
}
