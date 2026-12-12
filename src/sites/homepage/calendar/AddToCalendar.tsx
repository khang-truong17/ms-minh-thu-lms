"use client";

import { CalendarPlus, Download } from "lucide-react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { CONTACT_INFO, type ClassItem } from "../mock";
import { buildIcs, googleCalendarUrl } from "./calendarExport";
import styles from "./Calendar.module.css";

export function AddToCalendar({
  cls,
  icsLabel = "Tải .ics",
}: {
  cls: ClassItem;
  icsLabel?: string;
}) {
  const t = useT();
  const location =
    cls.format === "Offline"
      ? t(CONTACT_INFO.address)
      : t("Học trực tuyến (link gửi sau khi ghi danh)");
  const details = t(
    "Lớp mẫu – MS MINH THƯ. Lịch có thể thay đổi, xác nhận khi ghi danh.",
  );
  const gcalUrl = googleCalendarUrl(cls, { location, details });

  if (!gcalUrl) return null;

  function downloadIcs() {
    const dtstamp = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
    const ics = buildIcs(cls, { location, details, dtstamp });
    if (!ics) return;
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cls.slug}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <>
      <a
        href={gcalUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.jumpBtn}
      >
        <CalendarPlus size={14} aria-hidden="true" />
        <T>Thêm vào Google Calendar</T>
      </a>
      <button type="button" className={styles.jumpBtn} onClick={downloadIcs}>
        <Download size={14} aria-hidden="true" />
        <T>{icsLabel}</T>
      </button>
    </>
  );
}
