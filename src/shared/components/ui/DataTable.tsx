"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { nextSortState, sortRows, type SortState } from "./datatable.logic";
import styles from "./DataTable.module.css";

export interface DataTableColumn<T> {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  align?: "left" | "center" | "right";
  sortValue?: (row: T) => string | number;
  mobileLabel?: string;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string;
  caption?: string;
  emptyState?: ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

function alignClass(align?: "left" | "center" | "right") {
  if (align === "center") return styles.alignCenter;
  if (align === "right") return styles.alignRight;
  return "";
}

/**
 * CMP-07. DataTable with >= 44px rows, horizontal scroll, and card fallback at <= 640px.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  caption,
  emptyState,
  onRowClick,
  className = "",
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(null);

  const sortedRows = useMemo(() => {
    if (!sort) return [...rows];
    const col = columns.find((c) => c.key === sort.key);
    return sortRows(rows, sort, col?.sortValue);
  }, [rows, columns, sort]);

  if (rows.length === 0) {
    return (
      <div className={`${styles.wrapper} ${className}`}>
        <div className={styles.empty}>{emptyState ?? "Chưa có dữ liệu."}</div>
      </div>
    );
  }

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          {caption ? <caption className={styles.caption}>{caption}</caption> : null}
          <thead>
            <tr>
              {columns.map((col) => {
                const isSorted = sort?.key === col.key;
                const ariaSort = col.sortValue
                  ? isSorted
                    ? sort.direction === "asc"
                      ? "ascending"
                      : "descending"
                    : "none"
                  : undefined;

                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={ariaSort}
                    className={`${styles.th} ${alignClass(col.align)}`}
                  >
                    {col.sortValue ? (
                      <button
                        type="button"
                        className={styles.sortBtn}
                        onClick={() => setSort((prev) => nextSortState(prev, col.key))}
                      >
                        <span>{col.header}</span>
                        {isSorted ? (
                          sort.direction === "asc" ? (
                            <ArrowUp size={14} aria-hidden="true" />
                          ) : (
                            <ArrowDown size={14} aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown size={14} aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sortedRows.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className={`${styles.row} ${onRowClick ? styles.rowClickable : ""}`}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((col) => (
                  <td key={col.key} className={`${styles.td} ${alignClass(col.align)}`}>
                    {col.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.cardList} aria-label={caption}>
        {sortedRows.map((row, index) => (
          <div
            key={getRowKey(row, index)}
            className={`${styles.mobileCard} ${onRowClick ? styles.rowClickable : ""}`}
            onClick={onRowClick ? () => onRowClick(row) : undefined}
          >
            {columns.map((col) => (
              <div key={col.key} className={styles.mobileRow}>
                <span className={styles.mobileLabel}>{col.mobileLabel ?? col.header}</span>
                <span className={styles.mobileValue}>{col.cell(row)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
