"use client";

import { Calendar, Clock, ExternalLink, MapPin, User } from "lucide-react";
import { Card } from "@/shared/components/ui/Card";
import { projectScheduleItems, type ScheduleItem } from "./scheduleListLogic";
import styles from "./ScheduleListView.module.css";

export interface ScheduleListViewProps {
  title?: string;
  items: readonly ScheduleItem[];
  /** When true (S04-B Parent), hides meeting_url completely. */
  parentReadOnly?: boolean;
  emptyMessage?: string;
  className?: string;
}

/**
 * CMP-18: ScheduleListView.
 * Renders class/exam schedule; `parentReadOnly` suppresses meeting_url for S04-B.
 */
export function ScheduleListView({
  title = "Lịch học & kiểm tra",
  items,
  parentReadOnly = false,
  emptyMessage = "Chưa có lịch học hoặc kiểm tra nào.",
  className = "",
}: ScheduleListViewProps) {
  const projected = projectScheduleItems(items, parentReadOnly);

  return (
    <section className={`${styles.wrapper} ${className}`} aria-label={title}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {parentReadOnly ? <span className={styles.readOnlyTag}>Chế độ xem phụ huynh</span> : null}
      </div>

      {projected.length === 0 ? (
        <Card>
          <p className={styles.empty}>{emptyMessage}</p>
        </Card>
      ) : (
        <ul className={styles.list}>
          {projected.map((item) => (
            <li key={item.id}>
              <Card>
                <div className={styles.itemRow}>
                  <div className={styles.itemMain}>
                    <div className={styles.badges}>
                      <span className={styles.typeBadge}>{item.typeLabel}</span>
                      <span className={styles.statusBadge}>{item.statusLabel}</span>
                    </div>
                    <h4 className={styles.itemTitle}>{item.title}</h4>
                    <div className={styles.meta}>
                      <span className={styles.metaPiece}>
                        <Calendar size={15} aria-hidden />
                        {item.dateLabel}
                      </span>
                      <span className={styles.metaPiece}>
                        <Clock size={15} aria-hidden />
                        {item.timeRange}
                      </span>
                      {item.teacherName ? (
                        <span className={styles.metaPiece}>
                          <User size={15} aria-hidden />
                          {item.teacherName}
                        </span>
                      ) : null}
                      {item.roomLabel ? (
                        <span className={styles.metaPiece}>
                          <MapPin size={15} aria-hidden />
                          {item.roomLabel}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {!parentReadOnly && item.meetingUrl ? (
                    <a
                      href={item.meetingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.meetingLink}
                    >
                      <span>Vào lớp</span>
                      <ExternalLink size={15} aria-hidden />
                    </a>
                  ) : null}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
