"use client";

import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { getFormatGuide } from "../classFormats";
import { TONE_CLASS } from "../formats/FormatKit";
import {
  eventsOn,
  monthGrid,
  parseIso,
  type CalendarEvent,
  type IsoDate,
} from "./calendarModel";
import styles from "./Calendar.module.css";

export type ViewportKind = "mobile" | "tablet" | "desktop";

export function MonthGrid({
  anchor,
  events,
  today,
  viewport,
  onSelectEvent,
  onSelectDay,
}: {
  anchor: IsoDate;
  events: readonly CalendarEvent[];
  today: IsoDate;
  viewport: ViewportKind;
  onSelectEvent: (ev: CalendarEvent) => void;
  onSelectDay: (d: IsoDate) => void;
}) {
  const { locale } = useI18n();
  const t = useT();
  const rows = monthGrid(anchor);
  const currentMonth = anchor.slice(0, 7);
  const tag = locale === "en" ? "en-GB" : "vi-VN";

  const captionText = new Intl.DateTimeFormat(tag, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(parseIso(anchor)));

  const weekdayFmt = new Intl.DateTimeFormat(tag, {
    weekday: "short",
    timeZone: "UTC",
  });

  const maxChips = viewport === "desktop" ? 3 : 2;

  return (
    <table className={styles.monthTable}>
      <caption
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
          whiteSpace: "nowrap",
        }}
      >
        {captionText}
      </caption>
      <thead>
        <tr>
          {rows[0].map((d) => (
            <th key={d} scope="col" className={styles.monthTh}>
              {weekdayFmt.format(new Date(parseIso(d)))}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((d) => {
              const isOut = d.slice(0, 7) !== currentMonth;
              const isToday = d === today;
              const dayEvents = eventsOn(events, d);
              const dayNum = Number(d.slice(8, 10));

              return (
                <td key={d} className={styles.monthTd}>
                  <button
                    type="button"
                    className={`${styles.monthDayBtn} ${isOut ? styles.monthDayOut : ""} ${
                      isToday ? styles.monthDayToday : ""
                    }`}
                    aria-current={isToday ? "date" : undefined}
                    onClick={() => onSelectDay(d)}
                  >
                    {dayNum}
                  </button>

                  {dayEvents.length > 0 &&
                    (viewport === "mobile" ? (
                      <div className={styles.monthDots} aria-hidden="true">
                        {dayEvents.slice(0, 4).map((ev) => {
                          const guide = getFormatGuide(ev.format);
                          return (
                            <span
                              key={`${ev.kind}-${ev.classId}-${ev.date}`}
                              className={`${styles.monthDot} ${TONE_CLASS[guide.tone]}`}
                            />
                          );
                        })}
                        {dayEvents.length > 4 && (
                          <span className={styles.monthMoreBtn}>+{dayEvents.length - 4}</span>
                        )}
                      </div>
                    ) : (
                      <ul className={styles.monthChips}>
                        {dayEvents.slice(0, maxChips).map((ev) => {
                          const guide = getFormatGuide(ev.format);
                          const label =
                            ev.kind === "session"
                              ? `${ev.start} ${t(ev.title)}`
                              : t(ev.title);
                          return (
                            <li key={`${ev.kind}-${ev.classId}-${ev.date}`}>
                              <button
                                type="button"
                                className={`${styles.monthChipBtn} ${TONE_CLASS[guide.tone]}`}
                                onClick={() => onSelectEvent(ev)}
                              >
                                {label}
                              </button>
                            </li>
                          );
                        })}
                        {dayEvents.length > maxChips && (
                          <li>
                            <button
                              type="button"
                              className={styles.monthMoreBtn}
                              onClick={() => onSelectDay(d)}
                            >
                              {`+${dayEvents.length - maxChips} ${t("buổi nữa")}`}
                            </button>
                          </li>
                        )}
                      </ul>
                    ))}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
