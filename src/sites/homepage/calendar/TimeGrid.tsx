"use client";

import { useEffect, useState } from "react";
import { Flag } from "lucide-react";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { getFormatGuide } from "../classFormats";
import { FORMAT_ICON, TONE_CLASS } from "../formats/FormatKit";
import {
  eventsOn,
  gridHours,
  layoutDay,
  parseIso,
  type CalendarEvent,
  type IsoDate,
  type OpeningEvent,
  type SessionEvent,
} from "./calendarModel";
import styles from "./Calendar.module.css";

const HOUR_PX = 48;

function getVietnamMinutes(): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}

export function TimeGrid({
  days,
  events,
  today,
  onSelectEvent,
}: {
  days: readonly IsoDate[];
  events: readonly CalendarEvent[];
  today: IsoDate;
  onSelectEvent: (ev: CalendarEvent) => void;
}) {
  const { locale } = useI18n();
  const t = useT();
  const [nowMin, setNowMin] = useState<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setNowMin(getVietnamMinutes()));
    const id = window.setInterval(() => setNowMin(getVietnamMinutes()), 60_000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  const { startHour, endHour } = gridHours(events);
  const dayStartMin = startHour * 60;
  const totalHours = Math.max(1, endHour - startHour);
  const hours = Array.from({ length: totalHours }, (_, i) => startHour + i);
  const bodyHeight = totalHours * HOUR_PX;

  const weekdayFmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "vi-VN", {
    weekday: "short",
    timeZone: "UTC",
  });

  const openingsInRange = days.some((d) =>
    eventsOn(events, d).some((e) => e.kind === "opening"),
  );

  return (
    <div
      className={styles.timeGridScroll}
      style={{ "--cal-cols": String(days.length) } as React.CSSProperties}
    >
      <div className={styles.dayHeaderRow}>
        <div className={styles.cornerCell} aria-hidden="true" />
        {days.map((d) => {
          const isToday = d === today;
          const dayNum = Number(d.slice(8, 10));
          return (
            <div key={d} className={styles.dayHeadCell}>
              <span className={styles.dayHeadShort}>
                {weekdayFmt.format(new Date(parseIso(d)))}
              </span>
              <span
                className={`${styles.dayHeadNum} ${isToday ? styles.dayHeadToday : ""}`}
                aria-current={isToday ? "date" : undefined}
              >
                {dayNum}
              </span>
            </div>
          );
        })}
      </div>

      {openingsInRange && (
        <div className={styles.allDayRow}>
          <div className={styles.allDayLabel}>
            <T>Khai giảng</T>
          </div>
          {days.map((d) => {
            const openings = eventsOn(events, d).filter(
              (e): e is OpeningEvent => e.kind === "opening",
            );
            return (
              <div key={d} className={styles.allDayCell}>
                {openings.map((op) => {
                  const guide = getFormatGuide(op.format);
                  return (
                    <button
                      key={`${op.classId}-${op.date}`}
                      type="button"
                      className={`${styles.openingChip} ${TONE_CLASS[guide.tone]}`}
                      onClick={() => onSelectEvent(op)}
                    >
                      {t(op.title)}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      <div className={styles.gridBody}>
        <div className={styles.hourAxis} aria-hidden="true">
          {hours.map((h) => (
            <div key={h} className={styles.hourTick}>
              {`${String(h).padStart(2, "0")}:00`}
            </div>
          ))}
        </div>

        {days.map((d) => {
          const isToday = d === today;
          const daySessions = eventsOn(events, d).filter(
            (e): e is SessionEvent => e.kind === "session",
          );
          const placed = layoutDay(daySessions, dayStartMin);
          const showNow =
            isToday && nowMin !== null && nowMin >= dayStartMin && nowMin <= endHour * 60;
          const nowTop = showNow ? ((nowMin - dayStartMin) / 60) * HOUR_PX : 0;

          return (
            <div
              key={d}
              className={`${styles.dayCol} ${isToday ? styles.dayColToday : ""}`}
              style={{ height: bodyHeight }}
            >
              {showNow && (
                <div className={styles.nowLine} style={{ top: nowTop }} aria-hidden="true">
                  <span className={styles.nowDot} />
                </div>
              )}

              <ul className={styles.eventList}>
                {placed.map((p) => {
                  const ev = p.event;
                  const guide = getFormatGuide(ev.format);
                  const Icon = FORMAT_ICON[ev.format];
                  const topPx = (p.top / 60) * HOUR_PX;
                  const heightPx = Math.max(24, (p.height / 60) * HOUR_PX);
                  return (
                    <li key={`${ev.classId}-${ev.date}-${ev.start}`}>
                      <button
                        type="button"
                        className={`${styles.eventBtn} ${TONE_CLASS[guide.tone]}`}
                        style={{
                          top: `${topPx}px`,
                          height: `${heightPx}px`,
                          left: `calc(${(p.lane / p.lanes) * 100}% + 2px)`,
                          width: `calc(${(1 / p.lanes) * 100}% - 4px)`,
                        }}
                        aria-label={`${t(ev.title)}, ${ev.start}–${ev.end}, ${t(guide.short)}`}
                        onClick={() => onSelectEvent(ev)}
                      >
                        <div className={styles.eventTop}>
                          <span className={styles.eventTitle}>{t(ev.title)}</span>
                          <Icon size={13} aria-hidden="true" />
                        </div>
                        {heightPx >= 36 && (
                          <span className={styles.eventTime}>
                            {ev.start}–{ev.end}
                          </span>
                        )}
                        {ev.isOpening && heightPx >= 54 && (
                          <span className={styles.openingFlag}>
                            <Flag size={11} aria-hidden="true" />
                            <T>Khai giảng</T>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
