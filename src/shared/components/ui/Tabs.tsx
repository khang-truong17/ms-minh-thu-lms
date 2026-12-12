"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { getNextTabIndex } from "./tabs.logic";
import styles from "./Tabs.module.css";

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: readonly TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  ariaLabel: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
}

/**
 * CMP-04. ARIA APG Tabs pattern (tablist/tab/tabpanel, Arrow keys, Home/End).
 */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  ariaLabel,
  orientation = "horizontal",
  className = "",
}: TabsProps) {
  const baseId = useId();
  const firstEnabled = items.find((item) => !item.disabled)?.value ?? items[0]?.value ?? "";
  const [internalValue, setInternalValue] = useState(defaultValue ?? firstEnabled);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeValue = value !== undefined ? value : internalValue;

  function selectTab(nextValue: string) {
    if (value === undefined) {
      setInternalValue(nextValue);
    }
    onValueChange?.(nextValue);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) {
    const nextIndex = getNextTabIndex(items, currentIndex, event.key, orientation);
    if (nextIndex === -1 || nextIndex === currentIndex) {
      return;
    }
    const nextItem = items[nextIndex];
    if (!nextItem || nextItem.disabled) {
      return;
    }
    event.preventDefault();
    selectTab(nextItem.value);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className={`${styles.root} ${orientation === "vertical" ? styles.vertical : ""} ${className}`}>
      <div role="tablist" aria-label={ariaLabel} aria-orientation={orientation} className={styles.tablist}>
        {items.map((item, index) => {
          const isSelected = item.value === activeValue;
          const tabId = `${baseId}-tab-${index}`;
          const panelId = `${baseId}-panel-${index}`;
          return (
            <button
              key={item.value}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              disabled={item.disabled}
              className={styles.tab}
              onClick={() => selectTab(item.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item, index) => {
        const isSelected = item.value === activeValue;
        const tabId = `${baseId}-tab-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div
            key={item.value}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId}
            tabIndex={0}
            hidden={!isSelected}
            className={styles.panel}
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}
