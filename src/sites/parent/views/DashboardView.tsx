"use client";

import { Award, BookOpenCheck, CalendarClock, CheckCircle2 } from "lucide-react";
import { ChildSelector } from "@/shared/components/parent/ChildSelector";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { Reveal } from "@/shared/motion";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { filterParentFeedback } from "../logic";
import {
  mockChildren,
  mockSummaryMetrics,
  mockTeacherFeedback,
  mockTuitionObligation,
} from "../mock";
import styles from "../parent.module.css";

/** R-S04B-01 · Parent Dashboard (/learn/parent). */
export function DashboardView() {
  const t = useT();
  const latestFeedback = filterParentFeedback(mockTeacherFeedback)[0];

  return (
    <ParentPageFrame
      title="Tổng quan học tập của con"
      subtitle="Theo dõi chuyên cần, bài tập, điểm số và nhắc học phí trong chế độ chỉ xem."
    >
      <ChildSelector childrenList={mockChildren} readOnly />

      <ParentStateGate
        emptyTitle="Chưa có dữ liệu học tập"
        emptyMessage="Chưa có dữ liệu học tập trong kỳ này."
        emptyActionLabel="Xem lịch học"
        emptyActionHref="/learn/parent/schedule"
      >
        <section className={styles.summaryGrid} aria-label={t("Chỉ số học tập chính")}>
          <Reveal staggerIndex={0}>
            <Card tone={cycleThreeTones(0)} interactive className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Chuyên cần</T></span>
                <CheckCircle2 size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>{mockSummaryMetrics.attendancePercent}%</p>
              <p className={styles.statHint}><T>Tỷ lệ đi học đúng giờ</T></p>
            </Card>
          </Reveal>

          <Reveal staggerIndex={1}>
            <Card tone={cycleThreeTones(1)} interactive className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Bài tập đã làm</T></span>
                <BookOpenCheck size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>
                {mockSummaryMetrics.homeworkCompleted}/{mockSummaryMetrics.homeworkTotal}
              </p>
              <p className={styles.statHint}><T>Chỉ xem trạng thái (BR-ACC-008)</T></p>
            </Card>
          </Reveal>

          <Reveal staggerIndex={2}>
            <Card tone={cycleThreeTones(2)} interactive className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Điểm trung bình</T></span>
                <Award size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>{mockSummaryMetrics.averageScore}</p>
              <p className={styles.statHint}><T>Các bài đã công bố</T></p>
            </Card>
          </Reveal>

          <Reveal staggerIndex={3}>
            <Card tone={cycleThreeTones(3)} interactive className={styles.statCard}>
              <div className={styles.statHeader}>
                <span><T>Số buổi còn lại</T></span>
                <CalendarClock size={18} aria-hidden="true" />
              </div>
              <p className={styles.statValue}>{mockSummaryMetrics.remainingSessions}</p>
              <p className={styles.statHint}><T>Trong gói học hiện tại</T></p>
            </Card>
          </Reveal>
        </section>

        <div className={styles.twoCol}>
          <Card>
            <h2 className={styles.sectionTitle}><T>Nhận xét gần nhất của cô Thư</T></h2>
            {latestFeedback ? (
              <div className={styles.stack}>
                <p className={styles.metaText}>
                  {latestFeedback.dateLabel} · {t(latestFeedback.title)}
                </p>
                <p className={styles.cardBody}>{latestFeedback.content}</p>
              </div>
            ) : (
              <p className={styles.metaText}><T>Chưa có nhận xét nào được chia sẻ.</T></p>
            )}
            <div className={styles.actionsRow}>
              <ButtonLink href="/learn/parent/results" variant="accentSky">
                <T>Xem kết quả & nhận xét</T>
              </ButtonLink>
              <ButtonLink href="/learn/parent/progress" variant="accent">
                <T>Biểu đồ tiến bộ</T>
              </ButtonLink>
            </div>
          </Card>

          <Card>
            <h2 className={styles.sectionTitle}><T>Nhắc học phí & trao đổi</T></h2>
            <div className={styles.stack}>
              <StatusBanner kind="warning">
                <strong>{t(mockTuitionObligation.cycleLabel)}</strong> —{" "}
                <T vars={{ amount: mockTuitionObligation.remainingFormatted, dueDate: mockTuitionObligation.dueDate }}>
                  {"Cần thanh toán {amount} trước {dueDate}."}
                </T>
              </StatusBanner>
              <div className={styles.actionsRow}>
                <ButtonLink href="/learn/parent/tuition" variant="primary">
                  <T>Xem học phí</T>
                </ButtonLink>
                <ButtonLink href="/learn/parent/messages" variant="outline">
                  <T>Nhắn tin cô Thư</T>
                </ButtonLink>
              </div>
            </div>
          </Card>
        </div>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
