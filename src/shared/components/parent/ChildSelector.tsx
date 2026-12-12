"use client";

import { Users } from "lucide-react";
import { useId } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import {
  resolveChildSelectorMode,
  resolveSelectedChild,
  type ChildProfile,
} from "./childSelectorLogic";
import styles from "./ChildSelector.module.css";

export interface ChildSelectorProps {
  childrenList: readonly ChildProfile[];
  selectedChildId?: string;
  onSelectChild?: (childId: string) => void;
  /** Read-only at MVP per A-09 while D-09 multi-child switching is pending. */
  readOnly?: boolean;
  className?: string;
}

/**
 * CMP-19: ChildSelector.
 * Supports single and multi-child display; labeled as mock/D-09 pending.
 */
export function ChildSelector({
  childrenList,
  selectedChildId,
  onSelectChild,
  readOnly = true,
  className = "",
}: ChildSelectorProps) {
  const selectId = useId();
  const mode = resolveChildSelectorMode(childrenList);
  const activeChild = resolveSelectedChild(childrenList, selectedChildId);

  return (
    <section className={`${styles.selector} ${className}`} aria-label="Chọn học viên theo dõi">
      <div className={styles.info}>
        <div className={styles.titleRow}>
          <span className={styles.label}>Học viên đang theo dõi</span>
          <SampleDataBadge />
          <span className={styles.pendingTag}>Mock · Chờ D-09</span>
        </div>

        {mode === "empty" ? (
          <span className={styles.program}>Chưa có hồ sơ học viên liên kết.</span>
        ) : mode === "single" || readOnly || !onSelectChild ? (
          <div className={styles.singleName}>
            <Users size={16} aria-hidden />
            <span>{activeChild?.displayName}</span>
            <span className={styles.program}>· {activeChild?.programLabel}</span>
          </div>
        ) : (
          <div className={styles.singleName}>
            <Users size={16} aria-hidden />
            <label htmlFor={selectId} className={styles.program}>
              Chọn con:
            </label>
            <select
              id={selectId}
              className={styles.select}
              value={activeChild?.id ?? ""}
              onChange={(e) => onSelectChild(e.target.value)}
            >
              {childrenList.map((child) => (
                <option key={child.id} value={child.id}>
                  {child.displayName} ({child.programLabel})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </section>
  );
}
