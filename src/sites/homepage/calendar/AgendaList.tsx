"use client";

import { Flag } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { FormatBadge } from "../formats/FormatKit";
import type { ClassItem } from "../mock";
import {
  eventsOn,
  parseIso,
  type CalendarEvent,
  type IsoDate,
} from "./calendarModel";
import styles from "./Calendar.module.css";

export function AgendaList({
  days,
  events,
  classById,
  onSelectEvent,
  onLoadMore,
}: {
  days: readonly IsoDate[];
  events: readonly CalendarEvent[];
  classById: ReadonlyMap<string, ClassItem>;
  onSelectEvent: (ev: CalendarEvent) => void;
  onLoadMore: () => void;
}) {
  const { locale } = useI18n();
  const t = useT();
  const dayFmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  const nonEmptyDays = days
    .map((d) => ({ date: d, items: eventsOn(events, d) }))
    .filter((entry) => entry.items.length > 0);

  return (
    <div className={styles.agendaList}>
      {nonEmptyDays.map(({ date, items }) => (
        <section key={date} className={styles.agendaDay}>
          <h3 className={styles.agendaHeading}>{dayFmt.format(new Date(parseIso(date)))}</h3>
          <ul className={styles.agendaUl}>
            {items.map((ev) => {
              const cls = classById.get(ev.classId);
              return (
                <li key={`${ev.kind}-${ev.classId}-${ev.date}`}>
                  <button
                    type="button"
                    className={styles.agendaRowBtn}
                    onClick={() => onSelectEvent(ev)}
                  >
                    <span className={styles.agendaTime}>
                      {ev.kind === "session" ? `${ev.start} – ${ev.end}` : t("Khai giảng")}
                    </span>
                    <FormatBadge format={ev.format} size="sm" />
                    <span className={styles.agendaName}>{t(ev.title)}</span>
                    {ev.kind === "session" && ev.isOpening && (
                      <span className={styles.openingFlag}>
                        <Flag size={12} aria-hidden="true" />
                        <T>Khai giảng</T>
                      </span>
                    )}
                    {cls && <span className={styles.agendaProgram}>{t(cls.programName)}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <div>
        <Button type="button" variant="secondary" onClick={onLoadMore}>
          <T>Xem 4 tuần tiếp</T>
        </Button>
      </div>
    </div>
  );
}
