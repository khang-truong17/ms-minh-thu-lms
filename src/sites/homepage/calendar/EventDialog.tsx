"use client";

import Link from "next/link";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { FormatBadge } from "../formats/FormatKit";
import { CONTACT_INFO, type ClassItem } from "../mock";
import { AddToCalendar } from "./AddToCalendar";
import { parseIso, recurrenceText, type CalendarEvent } from "./calendarModel";
import styles from "./Calendar.module.css";

export function EventDialog({
  event,
  cls,
  onClose,
}: {
  event: CalendarEvent | null;
  cls: ClassItem | undefined;
  onClose: () => void;
}) {
  const { locale } = useI18n();
  const t = useT();

  if (!event || !cls) return null;

  const dateText = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "vi-VN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(parseIso(event.date)));

  const timeText = event.kind === "session" ? ` · ${event.start} – ${event.end}` : "";
  const location =
    cls.format === "Offline"
      ? t(CONTACT_INFO.address)
      : t("Học trực tuyến (link gửi sau khi ghi danh)");

  return (
    <Dialog
      open={Boolean(event)}
      onClose={onClose}
      title={<T>{cls.name}</T>}
      description={`${dateText}${timeText}`}
      closeLabel={t("Đóng")}
    >
      <div className={styles.dialogBody}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-2)" }}>
          <FormatBadge format={cls.format} size="sm" />
          <span>
            <T>{cls.programName}</T>
          </span>
        </div>

        <p className={styles.dialogRow}>
          <strong><T>Lặp lại:</T></strong> <T>{recurrenceText(cls)}</T>
          {event.kind === "opening" || (event.kind === "session" && event.isOpening) ? (
            <>
              {" · "}
              <strong><T>Buổi khai giảng</T></strong>
            </>
          ) : null}
        </p>

        <p className={styles.dialogRow}>
          <strong><T>Địa điểm:</T></strong> {location}
        </p>

        <p className={styles.dialogRow}>
          <strong><T>Sĩ số:</T></strong>{" "}
          {t("{taken}/{total} chỗ đã đăng ký", { taken: cls.seatsTaken, total: cls.seatsTotal })}
        </p>

        <div className={styles.dialogFooter}>
          <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="primary">
            <T>Đăng ký lớp này</T>
          </ButtonLink>
          <AddToCalendar cls={cls} />
          <Link href={`/classes/${cls.slug}`} className={styles.jumpBtn}>
            <T>Xem chi tiết lớp</T>
          </Link>
        </div>
      </div>
    </Dialog>
  );
}

const SHORTCUTS: readonly [string, string][] = [
  ["t", "Hôm nay"],
  ["d / 1", "Ngày"],
  ["w / 2", "Tuần"],
  ["m / 3", "Tháng"],
  ["a / 4", "Lịch trình"],
  ["n / j", "Kỳ sau"],
  ["p / k", "Kỳ trước"],
  ["?", "Phím tắt"],
];

export function ShortcutsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useT();
  return (
    <Dialog open={open} onClose={onClose} title={<T>Phím tắt</T>} closeLabel={t("Đóng")}>
      <ul className={styles.kbdGrid}>
        {SHORTCUTS.map(([keys, label]) => (
          <li key={keys} className={styles.kbdRow}>
            <span><T>{label}</T></span>
            <kbd className={styles.kbd}>{keys}</kbd>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
