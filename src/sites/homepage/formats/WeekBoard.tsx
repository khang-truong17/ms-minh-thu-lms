"use client";

import Link from "next/link";
import { useState } from "react";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { buildWeek, displayTime, FORMAT_GUIDES, getFormatGuide, WEEK_DAYS } from "../classFormats";
import type { ClassFormat, ClassItem } from "../mock";
import { FORMAT_ICON, FormatBadge, TONE_CLASS } from "./FormatKit";
import styles from "./Formats.module.css";

/** Weekly timetable: one column per weekday, each session coloured by its format; a legend filters formats. */
export function WeekBoard({ classes }: { classes: readonly ClassItem[] }) {
  const t = useT();
  const [hidden, setHidden] = useState<ReadonlySet<ClassFormat>>(new Set());
  const shown = classes.filter((c) => !hidden.has(c.format));
  const week = buildWeek(shown);
  const flexible = shown.filter((c) => !c.sessions?.length);

  const toggle = (f: ClassFormat) =>
    setHidden((prev) => {
      const next = new Set(prev);
      if (next.has(f)) next.delete(f);
      else next.add(f);
      return next;
    });

  return (
    <div className={styles.weekWrap}>
      <div className={styles.legend} role="group" aria-label={t("Lọc theo hình thức học")}>
        {FORMAT_GUIDES.map((g) => {
          const Icon = FORMAT_ICON[g.id];
          const on = !hidden.has(g.id);
          const count = classes.filter((c) => c.format === g.id).length;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={on}
              className={`${styles.legendBtn} ${TONE_CLASS[g.tone]} ${on ? "" : styles.legendOff}`}
              onClick={() => toggle(g.id)}
            >
              <Icon size={16} aria-hidden="true" />
              <T>{g.short}</T>
              <span className={styles.legendCount}>{t("{n} lớp", { n: count })}</span>
            </button>
          );
        })}
      </div>

      <ol className={styles.week} aria-label={t("Thời khóa biểu theo tuần")}>
        {WEEK_DAYS.map((d) => {
          const slots = week.get(d.day) ?? [];
          return (
            <li key={d.day} className={styles.day}>
              <h3 className={styles.dayHead}>
                <span className={styles.dayShort} aria-hidden="true">{t(d.short)}</span>
                <span className={styles.dayLabel}><T>{d.label}</T></span>
              </h3>
              {slots.length === 0 ? (
                <p className={styles.dayEmpty}><T>Không có lớp</T></p>
              ) : (
                <ul className={styles.slotList}>
                  {slots.map((s) => {
                    const g = getFormatGuide(s.cls.format);
                    return (
                      <li key={`${s.cls.id}-${s.start}`}>
                        <Link href={`/classes/${s.cls.slug}`} className={`${styles.slot} ${TONE_CLASS[g.tone]}`}>
                          <span className={styles.slotTime}>
                            {displayTime(s.start)} – {displayTime(s.end)}
                          </span>
                          <span className={styles.slotName}><T>{s.cls.name}</T></span>
                          <FormatBadge format={s.cls.format} size="sm" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ol>

      {flexible.length > 0 ? (
        <ul className={styles.flexBand} aria-label={t("Lớp có lịch linh hoạt")}>
          {flexible.map((c) => (
            <li key={c.id}>
              <Link href={`/classes/${c.slug}`} className={`${styles.flexItem} ${TONE_CLASS[getFormatGuide(c.format).tone]}`}>
                <FormatBadge format={c.format} size="sm" />
                <span className={styles.slotName}><T>{c.name}</T></span>
                <span className={styles.flexWhen}><T>{c.schedule}</T></span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
