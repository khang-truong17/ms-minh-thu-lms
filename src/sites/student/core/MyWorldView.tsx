"use client";

import { Award, BookOpen, Calendar, Compass, ExternalLink, Gamepad2, GraduationCap, Headphones, Sparkles, TrendingUp, User } from "lucide-react";
import Link from "next/link";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Reveal } from "@/shared/motion";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import {
  progress,
  sampleClasses,
  sampleHomeworks,
  sampleProfile,
  sampleScheduleEntries,
} from "../mock";
import styles from "./core.module.css";

export function MyWorldView() {
  const t = useT();
  const activeClasses = sampleClasses.filter((c) => c.status === "ACTIVE");
  const pendingHomeworks = sampleHomeworks.filter((h) => h.status === "TODO" || h.status === "DRAFT").slice(0, 3);
  const nextSession = sampleScheduleEntries.find((s) => s.status === "live" || s.status === "upcoming");
  const pct = Math.round((progress.done / progress.total) * 100);

  return (
    <>
      <StudentPageHeader
        eyebrow="My World · Student Mode"
        title={t("Chào {name}!", { name: sampleProfile.fullName })}
        subtitle={t("Lớp đang học: {classes}", { classes: activeClasses.map((c) => t(c.name)).join(" · ") })}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Hôm nay chưa có bài tập mới")}
            message={t("Hôm nay chưa có bài tập mới. Em vào Hành trình ôn bài nhé!")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <div className={styles.stack}>
          <Card tone="pink" className={styles.heroCard}>
            <MascotFigure name="mimi" size={84} label={t("Mimi đồng hành cùng em")} />
            <div>
              <h2 className={styles.heroTitle}><T>Sẵn sàng leo núi hôm nay chưa?</T></h2>
              <p className={styles.heroMeta}>
                <T>Em đang ở Trạm 4 · Unit 4 My town. Hoàn thành hoạt động tiếp theo để mở khóa trạm nghỉ giữa kỳ nhé!</T>
              </p>
            </div>
            <ButtonLink href="/learn/student/adventure" variant="primary">
              <Compass size={18} aria-hidden /> <T>Tiếp tục Hành trình leo núi</T>
            </ButtonLink>
          </Card>

          <div className={styles.grid3}>
            <Reveal staggerIndex={0}>
              <Card tone={cycleThreeTones(0)} interactive>
                <h2 className={styles.cardTitle}><T>Bài tập sắp đến hạn</T></h2>
              <p className={styles.muted}><T>Tối đa 3 việc cần làm ngay trong tuần này.</T></p>
              <ul className={styles.list}>
                {pendingHomeworks.map((hw) => (
                  <li key={hw.id} className={styles.listRow}>
                    <div>
                      <div className={styles.listRowTitle}>{t(hw.title)}</div>
                      <div className={styles.muted}>{t(hw.dueLabel)}</div>
                    </div>
                    <ButtonLink href={`/learn/student/homework/${hw.id}`} variant="secondary">
                      <T>Làm bài</T>
                    </ButtonLink>
                  </li>
                ))}
              </ul>
              <div className={styles.actionsRow}>
                <Link href="/learn/student/homework" className={styles.linkAnchor}>
                  <T>Xem tất cả bài tập</T>
                </Link>
              </div>
            </Card>
            </Reveal>

            <Reveal staggerIndex={1}>
              <Card tone={cycleThreeTones(1)} interactive>
                <h2 className={styles.cardTitle}><T>Buổi học gần nhất</T></h2>
              {nextSession ? (
                <div className={styles.stack} style={{ gap: "var(--space-2)" }}>
                  <div className={styles.metaRow}>
                    <span className={`${styles.badge} ${nextSession.status === "live" ? styles.badgeSuccess : styles.badgeInfo}`}>
                      {nextSession.status === "live" ? <T>Đang diễn ra</T> : <T>Sắp diễn ra</T>}
                    </span>
                    {nextSession.isMakeup ? <span className={`${styles.badge} ${styles.badgeWarn}`}><T>Buổi bù</T></span> : null}
                  </div>
                  <div className={styles.listRowTitle}>{t(nextSession.title)}</div>
                  <p className={styles.muted}>
                    <Calendar size={14} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
                    {t(nextSession.dateLabel)} · {nextSession.timeRange}
                  </p>
                  {nextSession.roomLabel ? <p className={styles.muted}>{t(nextSession.roomLabel)}</p> : null}
                  <div className={styles.actionsRow}>
                    {nextSession.meeting_url ? (
                      <a
                        href={nextSession.meeting_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.linkAnchor}
                      >
                        <T>Vào lớp online</T> <ExternalLink size={14} aria-hidden style={{ verticalAlign: "text-bottom" }} />
                      </a>
                    ) : null}
                    <Link href="/learn/student/schedule" className={styles.linkAnchor}>
                      <T>Xem lịch học</T>
                    </Link>
                  </div>
                </div>
              ) : (
                <p className={styles.muted}><T>Chưa có buổi học sắp tới.</T></p>
              )}
            </Card>
            </Reveal>

            <Reveal staggerIndex={2}>
              <Card tone={cycleThreeTones(2)} interactive>
                <h2 className={styles.cardTitle}><T>Tổng quan tiến độ & sao</T></h2>
              <p className={styles.statValue}>
                {t("{pct}% · {stars} sao", { pct, stars: progress.stars })}
              </p>
              <p className={styles.muted}>
                {t("Đã hoàn thành {done}/{total} hoạt động chính khóa. Điểm trung bình: {score}/10.", {
                  done: progress.done,
                  total: progress.total,
                  score: progress.score,
                })}
              </p>
              <div className={styles.actionsRow}>
                <ButtonLink href="/learn/student/progress" variant="accent">
                  <T>Xem tiến độ</T>
                </ButtonLink>
                <ButtonLink href="/learn/student/rewards" variant="accentSky">
                  <T>Phần thưởng</T>
                </ButtonLink>
              </div>
            </Card>
            </Reveal>
          </div>

          <section aria-label={t("Lối tắt học tập")}>
            <h2 className={styles.cardTitle}><T>Góc học tập & tự luyện</T></h2>
            <div className={styles.quickLinks}>
              <Link href="/learn/student/classes" className={styles.quickLinkCard}>
                <GraduationCap size={20} aria-hidden /> <T>Lớp của em</T>
              </Link>
              <Link href="/learn/student/practice" className={styles.quickLinkCard}>
                <Headphones size={20} aria-hidden /> <T>Luyện 4 kỹ năng</T>
              </Link>
              <Link href="/learn/student/vocabulary" className={styles.quickLinkCard}>
                <BookOpen size={20} aria-hidden /> <T>Từ vựng & Flashcard</T>
              </Link>
              <Link href="/learn/student/games" className={styles.quickLinkCard}>
                <Gamepad2 size={20} aria-hidden /> Mini Games
              </Link>
              <Link href="/learn/student/progress" className={styles.quickLinkCard}>
                <TrendingUp size={20} aria-hidden /> <T>Kết quả & Tiến độ</T>
              </Link>
              <Link href="/learn/student/rewards" className={styles.quickLinkCard}>
                <Award size={20} aria-hidden /> <T>Phần thưởng</T>
              </Link>
              <Link href="/learn/student/profile" className={styles.quickLinkCard}>
                <User size={20} aria-hidden /> <T>Hồ sơ & Mục tiêu</T>
              </Link>
              <Link href="/learn/student/lessons" className={styles.quickLinkCard}>
                <Sparkles size={20} aria-hidden /> <T>Kho bài giảng</T>
              </Link>
            </div>
          </section>
        </div>
      </StudentStateGate>
    </>
  );
}
