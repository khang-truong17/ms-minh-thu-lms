"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type RefObject } from "react";
import { CalendarDays, Check, Clock, Users } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { AddToCalendar } from "../calendar/AddToCalendar";
import {
  DAY_NAMES,
  addDays,
  dayCode,
  dayMonth,
  expandEvents,
  recurrenceText,
  type SessionEvent,
} from "../calendar/calendarModel";
import { FACT_LABELS, WEEK_DAYS, getFormatGuide } from "../classFormats";
import { FORMAT_ICON, FormatBadge, FormatIllustration } from "../formats/FormatKit";
import {
  CLASSES,
  PROGRAMS,
  TUITION_PLANS,
  type ClassItem,
  type TuitionPlan,
} from "../mock";
import { CYCLE_LABEL, formatVnd, perLesson } from "../tuition/tuitionModel";
import styles from "./ClassDetail.module.css";

function formatOpeningDate(startsOn: string, t: (key: string) => string): string {
  const dayLabel = t(DAY_NAMES[dayCode(startsOn)]);
  return `${dayLabel}, ${dayMonth(startsOn)}/${startsOn.slice(0, 4)}`;
}

function TuitionCard({
  cls,
  plan,
  ctaRef,
}: {
  cls: ClassItem;
  plan: TuitionPlan | undefined;
  ctaRef?: RefObject<HTMLDivElement | null>;
}) {
  const t = useT();
  const unitPrice = plan ? perLesson(plan) : null;

  return (
    <div className={styles.tuitionCard}>
      <h2 className={styles.sectionTitle}>
        <T>Học phí</T>
      </h2>

      <div className={styles.priceRow}>
        {plan?.feeVnd != null ? (
          <>
            <span className={styles.priceValue}>{formatVnd(plan.feeVnd)}</span>
            <span className={styles.mutedText}>
              / <T>{CYCLE_LABEL[plan.cycle]}</T>
            </span>
          </>
        ) : (
          <span className={styles.priceQuote}>
            <T>Báo giá theo mục tiêu</T>
          </span>
        )}
        <span className={styles.sampleChip}>
          <T>mẫu</T>
        </span>
      </div>

      {plan && (
        <p className={styles.mutedText}>
          {unitPrice != null ? (
            t("≈ {price} / buổi", { price: formatVnd(unitPrice) })
          ) : (
            <T>{plan.billingCycle}</T>
          )}
        </p>
      )}

      {plan && plan.includes.length > 0 && (
        <ul className={styles.checkList}>
          {plan.includes.map((inc) => (
            <li key={inc} className={styles.checkItem}>
              <Check size={16} className={styles.checkIcon} aria-hidden="true" />
              <span>
                <T>{inc}</T>
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className={styles.cardActions}>
        <div ref={ctaRef} style={{ display: "grid" }}>
          <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="primary">
            <T>Đăng ký lớp này</T>
          </ButtonLink>
        </div>
        <ButtonLink href="/admissions/trial" variant="accent">
          <T>Đặt lịch học thử trước</T>
        </ButtonLink>
      </div>

      <p className={styles.mutedText}>
        <T>Chỉ đóng học phí sau khi cô Thư duyệt hồ sơ</T>
      </p>
    </div>
  );
}

export function ClassDetailView({ cls }: { cls: ClassItem }) {
  const t = useT();
  const mobileCtaRef = useRef<HTMLDivElement | null>(null);
  const [showBar, setShowBar] = useState(false);

  const plan = TUITION_PLANS.find((p) => p.id === cls.tuitionPlanId);
  const program = PROGRAMS.find((p) => p.slug === cls.programSlug);
  const otherClasses = CLASSES.filter(
    (c) => c.programSlug === cls.programSlug && c.id !== cls.id,
  ).slice(0, 3);
  const guide = getFormatGuide(cls.format);
  const FormatIcon = FORMAT_ICON[cls.format];

  const upcomingSessions =
    cls.startsOn && cls.sessions?.length
      ? expandEvents([cls], cls.startsOn, addDays(cls.startsOn, 28))
          .filter((e): e is SessionEvent => e.kind === "session")
          .slice(0, 6)
      : [];

  const seatsLeft = Math.max(0, cls.seatsTotal - cls.seatsTaken);

  useEffect(() => {
    const el = mobileCtaRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className={`${styles.pageWrap} ${showBar ? styles.pageWrapWithBar : ""}`}>
      <nav aria-label={t("Đường dẫn")} className={homeStyles.breadcrumb}>
        <Link href="/" className={homeStyles.strongLink}>
          <T>Trang chủ</T>
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/classes" className={homeStyles.strongLink}>
          <T>Lớp học</T>
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">
          <T>{cls.name}</T>
        </span>
      </nav>

      <section className={styles.hero} aria-labelledby="class-title">
        <div className={styles.heroText}>
          <div className={styles.badgeRow}>
            <FormatBadge format={cls.format} />
            <span className={homeStyles.pill}>
              <T>{cls.programName}</T>
            </span>
            <SampleDataBadge />
          </div>
          <h1 id="class-title" className={styles.heroTitle}>
            <T>{cls.name}</T>
          </h1>
          <p className={styles.heroLead}>
            <T>{cls.teacherNote}</T>
          </p>
        </div>
        <div className={styles.heroArt}>
          <FormatIllustration format={cls.format} />
        </div>
      </section>

      <section className={styles.factsGrid} aria-label={t("Thông tin chính")}>
        <div className={styles.factCard}>
          <div className={styles.factHead}>
            <Clock size={18} className={styles.factIcon} aria-hidden="true" />
            <span>
              <T>Lịch học</T>
            </span>
          </div>
          <p className={styles.factValue}>
            {cls.sessions?.length
              ? `${t(recurrenceText(cls))} · ${cls.sessions[0].start} – ${cls.sessions[0].end}`
              : t(recurrenceText(cls))}
          </p>
        </div>

        <div className={styles.factCard}>
          <div className={styles.factHead}>
            <CalendarDays size={18} className={styles.factIcon} aria-hidden="true" />
            <span>
              <T>Khai giảng</T>
            </span>
          </div>
          <p className={styles.factValue}>
            {cls.startsOn ? formatOpeningDate(cls.startsOn, t) : <T>{cls.startDate}</T>}
          </p>
        </div>

        <div className={styles.factCard}>
          <div className={styles.factHead}>
            <FormatIcon size={18} className={styles.factIcon} aria-hidden="true" />
            <span>
              <T>Hình thức</T>
            </span>
          </div>
          <p className={styles.factValue}>
            <T>{guide.facts.where}</T>
          </p>
        </div>

        <div className={styles.factCard}>
          <div className={styles.factHead}>
            <Users size={18} className={styles.factIcon} aria-hidden="true" />
            <span>
              <T>Sĩ số</T>
            </span>
          </div>
          <meter
            className={styles.seatMeter}
            min={0}
            max={cls.seatsTotal}
            value={cls.seatsTaken}
            aria-label={t("Sĩ số hiện tại: {taken}/{total}", {
              taken: cls.seatsTaken,
              total: cls.seatsTotal,
            })}
          />
          <p className={`${styles.factValue} ${cls.status === "almost_full" ? styles.seatsWarn : ""}`}>
            {t("Còn {n} chỗ", { n: seatsLeft })}
          </p>
        </div>
      </section>

      <div className={styles.mobileTuitionSlot}>
        <TuitionCard cls={cls} plan={plan} ctaRef={mobileCtaRef} />
      </div>

      <div className={styles.mainGrid}>
        <div className={styles.mainCol}>
          <section className={styles.section} aria-labelledby="sessions-heading">
            <h2 id="sessions-heading" className={styles.sectionTitle}>
              <T>Các buổi học sắp tới</T>
            </h2>
            {upcomingSessions.length > 0 ? (
              <>
                <ul className={styles.sessionsList}>
                  {upcomingSessions.map((ev) => {
                    const shortDay =
                      WEEK_DAYS.find((w) => w.day === dayCode(ev.date))?.short ??
                      DAY_NAMES[dayCode(ev.date)];
                    return (
                      <li key={ev.id} className={styles.sessionRow}>
                        <span className={styles.sessionDateChip}>
                          <T>{shortDay}</T>, {dayMonth(ev.date)}/{ev.date.slice(0, 4)}
                        </span>
                        <span className={styles.sessionTime}>
                          {ev.start} – {ev.end}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className={styles.addCalRow}>
                  <span className={styles.mutedText}>
                    <T>Thêm cả lịch học vào:</T>
                  </span>
                  <AddToCalendar cls={cls} icsLabel="Tải tệp .ics" />
                </div>
              </>
            ) : (
              <p className={styles.mutedText}>
                <T>Lịch linh hoạt, cô Thư xếp theo lịch của học viên</T>
              </p>
            )}
          </section>

          <section className={styles.section} aria-labelledby="format-heading">
            <h2 id="format-heading" className={styles.sectionTitle}>
              <T>Lớp học diễn ra thế nào</T>
            </h2>
            <p className={styles.mutedText}>
              <T>{guide.tagline}</T>
            </p>
            <dl className={styles.formatFactsDl}>
              {(["where", "size", "when", "parents"] as const).map((k) => (
                <div key={k}>
                  <dt className={styles.formatFactDt}>
                    <T>{FACT_LABELS[k]}</T>
                  </dt>
                  <dd className={styles.formatFactDd}>
                    <T>{guide.facts[k]}</T>
                  </dd>
                </div>
              ))}
            </dl>
            <ul className={styles.checkList}>
              {guide.goodFor.map((item) => (
                <li key={item} className={styles.checkItem}>
                  <Check size={16} className={styles.checkIcon} aria-hidden="true" />
                  <span>
                    <T>{item}</T>
                  </span>
                </li>
              ))}
            </ul>
            <Link href={`/classes#${guide.anchor}`} className={homeStyles.strongLink}>
              <T>So sánh với hình thức khác</T> →
            </Link>
          </section>

          {program && (
            <section className={styles.section} aria-labelledby="curriculum-heading">
              <h2 id="curriculum-heading" className={styles.sectionTitle}>
                <T>Chương trình học</T>
              </h2>
              <ol className={styles.unitList}>
                {program.sampleUnits.slice(0, 3).map((u, idx) => (
                  <li key={u.unit} className={styles.unitRow}>
                    <span className={styles.unitNum} aria-hidden="true">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className={styles.unitTitle}>
                        <T>{u.unit}</T>: {u.topic}
                      </h3>
                      <p className={styles.mutedText}>
                        <T>{u.outcome}</T>
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href={`/programs/${program.slug}`} className={homeStyles.strongLink}>
                {t("Xem cả lộ trình {program}", { program: t(program.name) })} →
              </Link>
            </section>
          )}

          {otherClasses.length > 0 && (
            <section className={styles.section} aria-labelledby="other-classes-heading">
              <h2 id="other-classes-heading" className={styles.sectionTitle}>
                <T>Lớp khác cùng chương trình</T>
              </h2>
              <div className={styles.otherGrid}>
                {otherClasses.map((other) => (
                  <article key={other.id} className={styles.otherCard}>
                    <div>
                      <FormatBadge format={other.format} size="sm" />
                    </div>
                    <h3 className={styles.unitTitle}>
                      <T>{other.name}</T>
                    </h3>
                    <p className={styles.mutedText}>
                      <T>{other.schedule}</T>
                    </p>
                    <Link href={`/classes/${other.slug}`} className={homeStyles.strongLink}>
                      <T>Xem chi tiết lớp</T> →
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className={styles.sidebarDesktop} aria-label={t("Học phí")}>
          <TuitionCard cls={cls} plan={plan} />
        </aside>
      </div>

      {showBar && (
        <div className={styles.mobileStickyBar} role="region" aria-label={t("Đăng ký nhanh")}>
          <span className={styles.barPrice}>
            {plan?.feeVnd != null ? (
              <>
                {formatVnd(plan.feeVnd)} / <T>{CYCLE_LABEL[plan.cycle]}</T>
              </>
            ) : (
              <T>Báo giá theo mục tiêu</T>
            )}
          </span>
          <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="primary">
            <T>Đăng ký lớp này</T>
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
