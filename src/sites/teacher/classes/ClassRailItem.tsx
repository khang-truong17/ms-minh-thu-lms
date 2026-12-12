"use client";

import Link from "next/link";
import type { KeyboardEvent } from "react";
import { useT } from "@/shared/i18n/I18nProvider";
import { SAMPLE_TODAY, type StudioClass } from "../mock";
import { ClassAvatar } from "./ClassAvatar";
import {
  STAGE_LABEL,
  type ClassFacts,
  type LifecycleStage,
} from "./classModel";
import styles from "./classes.module.css";

export function ClassRailItem({
  cls,
  stage,
  facts,
  active,
  tabIndex,
  onFocusMove,
  onSelect,
  linkRef,
}: {
  cls: StudioClass;
  stage: LifecycleStage;
  facts: ClassFacts;
  active: boolean;
  tabIndex: number;
  onFocusMove: (dir: -1 | 1) => void;
  onSelect?: () => void;
  linkRef: (el: HTMLAnchorElement | null) => void;
}) {
  const t = useT();

  const next = facts.nextSession;
  const subText = next
    ? next.date === SAMPLE_TODAY
      ? t("Hôm nay {time}", { time: next.startTime })
      : `${next.date.slice(5)} ${next.startTime}`
    : t(STAGE_LABEL[stage]);

  function handleKeyDown(e: KeyboardEvent<HTMLAnchorElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      onFocusMove(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      onFocusMove(-1);
    }
  }

  return (
    <li>
      <Link
        ref={linkRef}
        href={`/studio/classes/${cls.id}`}
        aria-current={active ? "page" : undefined}
        tabIndex={tabIndex}
        onKeyDown={handleKeyDown}
        onClick={onSelect}
        className={`${styles.railItem} ${active ? styles.railItemActive : ""}`}
      >
        <ClassAvatar code={cls.code} program={cls.program} />
        <span className={styles.railMid}>
          <span className={styles.railTitle}>
            {cls.code} · {cls.name}
          </span>
          <span className={styles.railSub}>{subText}</span>
        </span>
      </Link>
    </li>
  );
}
