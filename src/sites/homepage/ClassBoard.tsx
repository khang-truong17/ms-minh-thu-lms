"use client";

import { ArrowRight, CalendarDays, Clock, Sparkles, Users } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { todayInVietnam } from "./calendar/calendarModel";
import { daysUntil, nextToOpen, progressPct, seatInfo } from "./classBoardLogic";
import { FormatBadge } from "./formats/FormatKit";
import { CONTACT_INFO, type ClassItem, type ProgramSlug, type RunningClass } from "./mock";
import styles from "./ClassBoard.module.css";

const viDate = (iso: string) => iso.split("-").reverse().join("/");

function programSlugFromName(name: string): ProgramSlug {
  if (name === "Thiếu nhi") return "kids";
  if (name === "THCS 6–9") return "secondary";
  return "ielts";
}

function Countdown({ days }: { days: number | null }) {
  const t = useT();
  if (days === null || days < 0) return null;
  return <span className={styles.countdown}>{days === 0 ? t("Khai giảng hôm nay") : t("còn {n} ngày", { n: days })}</span>;
}

function SeatMeter({ taken, total, almostFull }: { taken: number; total: number; almostFull: boolean }) {
  const t = useT();
  const s = seatInfo(taken, total, almostFull);
  return (
    <div className={styles.meter} data-state={s.state}>
      <div className={styles.meterTrack} aria-hidden="true">
        <span className={styles.meterFill} style={{ width: `${s.pct}%` }} />
      </div>
      <p className={styles.meterText}>
        <Users size={14} aria-hidden="true" />
        {t("{taken}/{total} học viên", { taken, total })}
        <strong>{s.state === "full" ? t("Đã đủ") : t("còn {n} chỗ", { n: s.left })}</strong>
      </p>
    </div>
  );
}

function UpcomingCard({ cls, today }: { cls: ClassItem; today: string | null }) {
  const t = useT();
  const s = seatInfo(cls.seatsTaken, cls.seatsTotal, cls.status === "almost_full");
  return (
    <li className={styles.card} data-state={s.state} data-program={cls.programSlug}>
      <div className={styles.cardTop}>
        <span className={styles.cardBadges}>
          <FormatBadge format={cls.format} size="sm" />
          <span className={styles.programTag}><T>{cls.programName}</T></span>
        </span>
        {s.state !== "open" && <span className={styles.hot}><T>{s.state === "full" ? "Đã đủ" : "Sắp đầy"}</T></span>}
      </div>
      <h3 className={styles.cardTitle}>
        <Link href={`/classes/${cls.slug}`}><T>{cls.name}</T></Link>
      </h3>
      <ul className={styles.facts}>
        <li><Clock size={16} aria-hidden="true" /><T>{cls.schedule}</T></li>
        <li>
          <CalendarDays size={16} aria-hidden="true" />
          <span><T>{cls.startDate}</T></span>
          <Countdown days={daysUntil(cls.startsOn, today)} />
        </li>
      </ul>
      <SeatMeter taken={cls.seatsTaken} total={cls.seatsTotal} almostFull={cls.status === "almost_full"} />
      <div className={styles.cardActions}>
        {s.state === "full" ? (
          <ButtonLink href="/admissions/consultation" variant="outline">
            <T>Hỏi lớp tương tự</T>
          </ButtonLink>
        ) : (
          <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="primary" className={styles.cta}>
            <T>Đăng ký lớp này</T> <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        )}
        <Link href={`/classes/${cls.slug}`} className={styles.more} aria-label={t("Xem chi tiết lớp {name}", { name: t(cls.name) })}>
          <T>Chi tiết</T>
        </Link>
      </div>
    </li>
  );
}

function RunningCard({ cls }: { cls: RunningClass }) {
  const t = useT();
  const pct = progressPct(cls.sessionsDone, cls.sessionsTotal);
  const program = programSlugFromName(cls.programName);
  return (
    <li className={`${styles.card} ${styles.running}`} data-program={program}>
      <div className={styles.cardTop}>
        <span className={styles.cardBadges}>
          <FormatBadge format={cls.format} size="sm" />
          <span className={styles.programTag}><T>{cls.programName}</T></span>
        </span>
        <span className={styles.live}>
          <span className={styles.liveDot} aria-hidden="true" />
          <T>Lớp đang học</T>
        </span>
      </div>
      <h3 className={styles.cardTitle}><T>{cls.name}</T></h3>
      <ul className={styles.facts}>
        <li><Clock size={16} aria-hidden="true" /><T>{cls.schedule}</T></li>
        <li><CalendarDays size={16} aria-hidden="true" />{t("Bắt đầu {date}", { date: viDate(cls.startedOn) })}</li>
      </ul>
      <div className={styles.meter} data-state="progress">
        <div
          className={styles.meterTrack}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={cls.sessionsTotal}
          aria-valuenow={cls.sessionsDone}
          aria-label={t("Tiến độ khóa học")}
        >
          <span className={styles.meterFill} style={{ width: `${pct}%` }} />
        </div>
        <p className={styles.meterText}>
          {t("Buổi {done}/{total}", { done: cls.sessionsDone, total: cls.sessionsTotal })}
          <strong>{t("{n}% chặng đường", { n: pct })}</strong>
        </p>
      </div>
      <div className={styles.cardActions}>
        <ButtonLink href="/admissions/consultation" variant="outline">
          <T>Hỏi lớp tương tự</T>
        </ButtonLink>
      </div>
    </li>
  );
}

/** HS-03: upcoming + running classes. Cards (browsing) on the homepage; the full schedule page keeps the comparison views. */
export function ClassBoard({ upcoming, running }: { upcoming: readonly ClassItem[]; running: readonly RunningClass[] }) {
  const t = useT();
  // today is read after mount (as ClassCalendar does) so the prerendered HTML never depends on the clock
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setToday(todayInVietnam()));
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const next = nextToOpen(upcoming, today);
  const nextDays = next ? daysUntil(next.startsOn, today) : null;

  return (
    <div className={styles.board}>
      <div className={styles.head}>
        <div>
          <p className={styles.kicker}><T>Lịch lớp</T></p>
          <h2 id="hs03-title" className={styles.title}><T>Lớp sắp khai giảng & đang học</T></h2>
        </div>
        <div className={styles.headAside}>
          <SampleDataBadge />
          <Link href="/classes/schedule" className={styles.more}>
            <T>Xem toàn bộ lịch học</T> <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {next && (
        <div className={styles.hook}>
          <span className={styles.hookIcon} aria-hidden="true"><Sparkles size={22} /></span>
          <div className={styles.hookText}>
            <p className={styles.hookLabel}><T>Lớp khai giảng gần nhất</T></p>
            <p className={styles.hookName}>
              <T>{next.name}</T> · <T>{next.schedule}</T>
            </p>
          </div>
          {nextDays !== null && (
            <p className={styles.hookCount} aria-live="polite">
              <strong>{nextDays}</strong>
              <span><T>ngày nữa khai giảng</T></span>
            </p>
          )}
          <ButtonLink href={`/admissions/enroll?classId=${next.id}`} variant="primary" className={styles.cta}>
            <T>Giữ chỗ ngay</T> <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </div>
      )}

      <Tabs
        ariaLabel={t("Nhóm lớp")}
        className={styles.tabs}
        items={[
          {
            value: "upcoming",
            label: t("Sắp khai giảng ({n})", { n: upcoming.length }),
            content: upcoming.length ? (
              <ul className={styles.grid}>{upcoming.map((c) => <UpcomingCard key={c.id} cls={c} today={today} />)}</ul>
            ) : (
              <p className={styles.empty}><T>Hiện chưa có lớp mở mới trong tuần này.</T></p>
            ),
          },
          {
            value: "running",
            label: t("Đang học ({n})", { n: running.length }),
            content: (
              <>
                <p className={styles.runningNote}>
                  <T>Các lớp này đã bắt đầu. Muốn học lịch tương tự, phụ huynh để lại thông tin để cô Thư báo khi mở lớp mới.</T>
                </p>
                <ul className={styles.grid}>{running.map((c) => <RunningCard key={c.id} cls={c} />)}</ul>
              </>
            ),
            disabled: running.length === 0,
          },
        ]}
      />

      <div className={styles.band}>
        <div>
          <p className={styles.bandTitle}><T>Chưa thấy lịch phù hợp?</T></p>
          <p className={styles.bandText}><T>Đặt lịch tư vấn để cô Thư gợi ý lớp hợp với trình độ và thời gian của con.</T></p>
        </div>
        <div className={styles.bandActions}>
          <ButtonLink href="/admissions/consultation" variant="primary">
            <T>Đặt lịch tư vấn</T>
          </ButtonLink>
          <a href={CONTACT_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className={styles.more}>
            <T>Nhắn Zalo</T>
            <span className="visually-hidden"> (mở tab mới)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
