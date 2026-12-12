export interface TabLogicItem {
  value: string;
  disabled?: boolean;
}

/**
 * Computes the next enabled tab index for ARIA APG Tabs keyboard navigation.
 * Supports ArrowRight/ArrowLeft (horizontal), ArrowDown/ArrowUp (vertical), Home, and End.
 */
export function getNextTabIndex(
  items: readonly TabLogicItem[],
  currentIndex: number,
  key: string,
  orientation: "horizontal" | "vertical" = "horizontal",
): number {
  const count = items.length;
  if (count === 0) return -1;

  const isNextKey =
    (orientation === "horizontal" && key === "ArrowRight") ||
    (orientation === "vertical" && key === "ArrowDown");
  const isPrevKey =
    (orientation === "horizontal" && key === "ArrowLeft") ||
    (orientation === "vertical" && key === "ArrowUp");

  if (key === "Home") {
    return items.findIndex((item) => !item.disabled);
  }

  if (key === "End") {
    for (let i = count - 1; i >= 0; i -= 1) {
      if (!items[i].disabled) return i;
    }
    return -1;
  }

  if (!isNextKey && !isPrevKey) {
    return currentIndex;
  }

  const step = isNextKey ? 1 : -1;
  const start = currentIndex >= 0 && currentIndex < count ? currentIndex : 0;

  for (let offset = 1; offset <= count; offset += 1) {
    const candidate = (start + step * offset + count) % count;
    if (!items[candidate].disabled) {
      return candidate;
    }
  }

  return currentIndex;
}
