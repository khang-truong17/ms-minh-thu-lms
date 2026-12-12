"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { addMonths, monthGrid, parseIso, type IsoDate } from "./calendarModel";
import styles from "./Calendar.module.css";

const SHORT_DAYS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"] as const;

export function MiniMonth({
  anchor,
  today,
  openingDates,
  onSelectDate,
}: {
  anchor: IsoDate;
  today: IsoDate;
  openingDates: ReadonlySet<IsoDate>;
  onSelectDate: (d: IsoDate) => void;
}) {
  const { locale } = useI18n();
  const t = useT();
  const [cursor, setCursor] = useState<IsoDate>(anchor);
  const grid = monthGrid(cursor);
  const currentMonth = cursor.slice(0, 7);

  const monthLabel = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "vi-VN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(parseIso(`${currentMonth}-01`)));

  return (
    <div className={styles.miniWrap}>
      <div className={styles.miniHead}>
        <span className={styles.miniTitle}>{monthLabel.charAt(0).toUpperCase() + monthLabel.slice(1)}</span>
        <div className={styles.miniNav}>
          <button
            type="button"
            className={styles.miniBtn}
            aria-label={t("Tháng trước")}
            onClick={() => setCursor((c) => addMonths(c, -1))}
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className={styles.miniBtn}
            aria-label={t("Tháng sau")}
            onClick={() => setCursor((c) => addMonths(c, 1))}
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <table className={styles.miniTable} aria-label={monthLabel}>
        <thead>
          <tr>
            {SHORT_DAYS.map((d) => (
              <th key={d} scope="col" className={styles.miniTh}>
                {t(d)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((week, wi) => (
            <tr key={wi}>
              {week.map((day) => {
                const inMonth = day.slice(0, 7) === currentMonth;
                const isToday = day === today;
                const isSelected = day === anchor;
                const hasOpening = openingDates.has(day);
                return (
                  <td key={day}>
                    <button
                      type="button"
                      onClick={() => onSelectDate(day)}
                      aria-label={day}
                      aria-current={isToday ? "date" : undefined}
                      className={[
                        styles.miniDay,
                        !inMonth ? styles.miniDayOut : "",
                        isToday ? styles.miniDayToday : "",
                        isSelected && !isToday ? styles.miniDaySelected : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {Number(day.slice(8, 10))}
                      {hasOpening ? <span className={styles.miniDot} aria-hidden="true" /> : null}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
