"use client";

import { Award, Lock, Star } from "lucide-react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleRewards } from "../mock";
import styles from "./exams.module.css";

export function RewardsView() {
  const t = useT();
  return (
    <>
      <StudentPageHeader
        eyebrow={t("Phần thưởng · R-S04A-14")}
        title={t("Sao & Huy hiệu khích lệ")}
        subtitle={t("Ghi nhận nỗ lực cá nhân của em. Không có bảng xếp hạng công khai và không trừ sao khi nghỉ học (BR-PRO-010).")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có huy hiệu")}
            message={t("Em chưa có huy hiệu nào. Hoàn thành trạm đầu tiên để nhận sao nhé!")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <div className={styles.stack}>
          <Card tone="pink" style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
            <MascotFigure name="mimi" size={76} label={t("Mimi chúc mừng")} />
            <div>
              <p className={styles.muted}><T>Tổng số sao đã nhận</T></p>
              <p className={styles.statValue}>
                <Star size={28} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
                {sampleRewards.totalStars} <T>sao</T>
              </p>
              <p className={styles.muted}><T>Sao chỉ cộng thêm khi em hoàn thành trạm hoặc bài tập — không bao giờ bị trừ.</T></p>
            </div>
          </Card>

          <section aria-label={t("Lưới huy hiệu")}>
            <h2 className={styles.cardTitle}><T>Bộ sưu tập huy hiệu</T></h2>
            <div className={styles.badgeGrid}>
              {sampleRewards.badges.map((bdg, index) => (
                <Card
                  key={bdg.id}
                  tone={bdg.unlocked ? cycleThreeTones(index) : "white"}
                  className={bdg.unlocked ? "" : styles.badgeLocked}
                >
                  <div className={styles.metaRow}>
                    <span className={`${styles.badge} ${bdg.unlocked ? styles.badgeSuccess : ""}`}>
                      {bdg.unlocked ? <Award size={13} aria-hidden /> : <Lock size={13} aria-hidden />}
                      {bdg.unlocked ? <T>Đã mở</T> : <T>Chưa mở</T>}
                    </span>
                    <span className={styles.badge}>+{bdg.starsEarned} <T>sao</T></span>
                  </div>
                  <h3 className={styles.cardTitle}>{t(bdg.title)}</h3>
                  <p className={styles.muted}>{t(bdg.description)}</p>
                  <p className={styles.muted} style={{ marginTop: "var(--space-2)" }}>
                    {bdg.unlocked
                      ? t("Đạt ngày {date}", { date: t(bdg.earnedAtLabel) })
                      : t(bdg.earnedAtLabel)}
                  </p>
                </Card>
              ))}
            </div>
          </section>

          <StatusBanner kind="info">
            <strong><T>Chứng nhận hoàn thành khóa học:</T></strong>{" "}
            <T>Tính năng cấp chứng nhận sẽ ra mắt sau giai đoạn MVP (IA §4).</T>
          </StatusBanner>
        </div>
      </StudentStateGate>
    </>
  );
}
