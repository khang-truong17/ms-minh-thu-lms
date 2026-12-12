"use client";

import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import { useState, type ReactNode } from "react";
import { moveItem, moveItemByOffset } from "./reorder.logic";
import styles from "./ReorderControls.module.css";

export interface ReorderButtonsProps {
  index: number;
  total: number;
  itemLabel: string;
  onMoveUp: () => void;
  onMoveDown: () => void;
  disabled?: boolean;
}

/**
 * WCAG 2.5.7 single-pointer / keyboard Up & Down controls for reordering.
 */
export function ReorderButtons({
  index,
  total,
  itemLabel,
  onMoveUp,
  onMoveDown,
  disabled = false,
}: ReorderButtonsProps) {
  return (
    <div className={styles.buttons}>
      <button
        type="button"
        className={styles.moveBtn}
        onClick={onMoveUp}
        disabled={disabled || index <= 0}
        aria-label={`Di chuyển ${itemLabel} lên`}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={styles.moveBtn}
        onClick={onMoveDown}
        disabled={disabled || index >= total - 1}
        aria-label={`Di chuyển ${itemLabel} xuống`}
      >
        <ArrowDown size={18} aria-hidden="true" />
      </button>
    </div>
  );
}

export interface ReorderControlsProps<T> {
  items: readonly T[];
  getItemKey: (item: T, index: number) => string;
  getItemLabel: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  onReorder: (nextItems: T[]) => void;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * CMP-20. Drag-and-drop + keyboard Up/Down reorderable list (WCAG 2.5.7).
 */
export function ReorderControls<T>({
  items,
  getItemKey,
  getItemLabel,
  renderItem,
  onReorder,
  ariaLabel = "Danh sách có thể sắp xếp thứ tự",
  disabled = false,
  className = "",
}: ReorderControlsProps<T>) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");

  function commitMove(fromIndex: number, toIndex: number) {
    if (disabled || fromIndex === toIndex) return;
    const next = moveItem(items, fromIndex, toIndex);
    const label = getItemLabel(items[fromIndex], fromIndex);
    setAnnouncement(`Đã chuyển ${label} sang vị trí ${toIndex + 1} trên ${items.length}.`);
    onReorder(next);
  }

  function handleOffsetMove(index: number, offset: -1 | 1) {
    if (disabled) return;
    const targetIndex = index + offset;
    if (targetIndex < 0 || targetIndex >= items.length) return;
    const next = moveItemByOffset(items, index, offset);
    const label = getItemLabel(items[index], index);
    setAnnouncement(`Đã chuyển ${label} sang vị trí ${targetIndex + 1} trên ${items.length}.`);
    onReorder(next);
  }

  return (
    <div className={className}>
      <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <ul className={styles.list} aria-label={ariaLabel}>
        {items.map((item, index) => {
          const key = getItemKey(item, index);
          const label = getItemLabel(item, index);
          const isDragging = dragIndex === index;
          const isDragOver = dragOverIndex === index && dragIndex !== index;

          return (
            <li
              key={key}
              draggable={!disabled}
              onDragStart={() => {
                if (!disabled) setDragIndex(index);
              }}
              onDragOver={(event) => {
                if (disabled || dragIndex === null) return;
                event.preventDefault();
                setDragOverIndex(index);
              }}
              onDragLeave={() => {
                if (dragOverIndex === index) setDragOverIndex(null);
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (dragIndex !== null) {
                  commitMove(dragIndex, index);
                }
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              className={`${styles.item} ${isDragging ? styles.itemDragging : ""} ${
                isDragOver ? styles.itemDragOver : ""
              }`}
            >
              <span className={styles.dragHandle} aria-hidden="true">
                <GripVertical size={18} />
              </span>
              <div className={styles.itemBody}>{renderItem(item, index)}</div>
              <ReorderButtons
                index={index}
                total={items.length}
                itemLabel={label}
                disabled={disabled}
                onMoveUp={() => handleOffsetMove(index, -1)}
                onMoveDown={() => handleOffsetMove(index, 1)}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
