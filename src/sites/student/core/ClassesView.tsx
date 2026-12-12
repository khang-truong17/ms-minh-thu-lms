"use client";

import { useState } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleClasses } from "../mock";
import { filterClassesByTab } from "./coreLogic";
import styles from "./core.module.css";

function ClassGrid({ tab }: { tab: "active" | "completed" }) {
  const t = useT();
  const items = filterClassesByTab(sampleClasses, tab);
  if (items.length === 0) {
    return (
      <EmptyState
        mascot="mimi"
        title={t("Chưa có lớp học nào")}
        message={t("Chưa có lớp học nào trong mục này.")}
        actionLabel={t("Về Tổng quan")}
        actionHref="/learn/student"
      />
    );
  }

  return (
    <div className={styles.grid2}>
      {items.map((cls, index) => (
        <Card key={cls.id} tone={cycleThreeTones(index)}>
          <div className={styles.metaRow}>
            <span className={`${styles.badge} ${cls.status === "ACTIVE" ? styles.badgeSuccess : styles.badgeMint}`}>
              {cls.status === "ACTIVE" ? <T>Đang học</T> : cls.status === "COMPLETED" ? <T>Đã hoàn thành</T> : <T>Tạm dừng</T>}
            </span>
            <span className={`${styles.badge} ${styles.badgeSky}`}>{cls.deliveryMode}</span>
          </div>
          <h2 className={styles.cardTitle}>{t(cls.name)}</h2>
          <p className={styles.muted}>{t(cls.programName)}</p>
          <p className={styles.muted}>
            {t("Lịch học: {schedule}", { schedule: t(cls.scheduleRule) })}
          </p>
          <p className={styles.muted}>
            {t("Giáo viên: {teacher} · Tiến độ: {pct}%", { teacher: cls.teacherName, pct: cls.progressPct })}
          </p>
          <div className={styles.actionsRow}>
            <ButtonLink href={cls.adventureHref} variant="primary">
              <T>Xem Hành trình</T>
            </ButtonLink>
            <ButtonLink href={cls.lessonsHref} variant="accentSky">
              <T>Xem bài giảng</T>
            </ButtonLink>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function ClassesView() {
  const t = useT();
  const [tab, setTab] = useState<"active" | "completed">("active");

  const tabItems: TabItem[] = [
    { value: "active", label: t("Đang học"), content: <ClassGrid tab="active" /> },
    { value: "completed", label: t("Đã hoàn thành"), content: <ClassGrid tab="completed" /> },
  ];

  return (
    <>
      <StudentPageHeader
        eyebrow="My Classes · R-S04A-02"
        title={t("Lớp học của em")}
        subtitle={t("Danh sách các lớp em đã ghi danh. Nếu đăng ký thêm lớp mới, cả lớp cũ và mới đều hiển thị đầy đủ tại đây.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có lớp học nào")}
            message={t("Chưa có lớp học nào trong mục này.")}
            actionLabel={t("Về Tổng quan")}
            actionHref="/learn/student"
          />
        }
      >
        <Tabs
          ariaLabel={t("Trạng thái lớp học")}
          value={tab}
          onValueChange={(next) => setTab(next as "active" | "completed")}
          items={tabItems}
        />
      </StudentStateGate>
    </>
  );
}
