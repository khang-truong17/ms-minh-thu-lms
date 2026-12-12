/**
 * Returns a new array with the item at `fromIndex` moved to `toIndex`.
 * Returns the original array copy unchanged when indices are invalid or equal.
 */
export function moveItem<T>(items: readonly T[], fromIndex: number, toIndex: number): T[] {
  if (
    fromIndex < 0 ||
    fromIndex >= items.length ||
    toIndex < 0 ||
    toIndex >= items.length ||
    fromIndex === toIndex
  ) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Moves an item up (-1) or down (+1) by one position.
 */
export function moveItemByOffset<T>(items: readonly T[], index: number, offset: -1 | 1): T[] {
  return moveItem(items, index, index + offset);
}
