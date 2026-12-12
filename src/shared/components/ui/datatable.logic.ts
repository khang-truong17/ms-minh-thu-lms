export type SortDirection = "asc" | "desc";

export interface SortState {
  key: string;
  direction: SortDirection;
}

export function nextSortState(current: SortState | null, key: string): SortState | null {
  if (!current || current.key !== key) {
    return { key, direction: "asc" };
  }
  if (current.direction === "asc") {
    return { key, direction: "desc" };
  }
  return null;
}

export function sortRows<T>(
  rows: readonly T[],
  sort: SortState | null,
  getSortValue: ((row: T) => string | number) | undefined,
): T[] {
  if (!sort || !getSortValue) {
    return [...rows];
  }
  const factor = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const va = getSortValue(a);
    const vb = getSortValue(b);
    if (typeof va === "number" && typeof vb === "number") {
      return (va - vb) * factor;
    }
    return String(va).localeCompare(String(vb), "vi") * factor;
  });
}
