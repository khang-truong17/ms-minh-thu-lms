"use client";

import { CheckCircle2, Clock, FileEdit, Send } from "lucide-react";
import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleHomeworks, type HomeworkStatus } from "../mock";
import { filterHomeworkByStatus } from "./practiceLogic";
import styles from "./practice.module.css";

const STATUS_META: Record<HomeworkStatus, { label: string; icon: typeof Clock; tone: string }> = {
  TODO: { label: "Chưa làm", icon: Clock, tone: styles.badgeWarn },
  DRAFT: { label: "Đang làm nháp", icon: FileEdit, tone: styles.badgeInfo },
  SUBMITTED: { label: "Đã nộp", icon: Send, tone: styles.badge },
  GRADED: { label: "Đã chấm", icon: CheckCircle2, tone: styles.badgeSuccess },
};

function HomeworkTabPanel({ status }: { status: HomeworkStatus }) {
  const t = useT();
  const list = filterHomeworkByStatus(sampleHomeworks, status);

  if (list.length === 0) {
    return (
      <Card>
        <div style={{ display: "grid", justifyItems: "center", gap: "var(--space-3)", textAlign: "center" }}>
          <MascotFigure name="fifi" size={72} label="Fifi" />
          <p className={styles.muted}><T>Chưa có bài tập nào trong mục này.</T></p>
          <ButtonLink href="/learn/student/adventure" variant="primary">
            <T>Mở Hành trình</T>
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return (
    <div className={styles.grid2}>
      {list.map((hw) => {
        const meta = STATUS_META[hw.status];
        const Icon = meta.icon;
        return (
          <Card key={hw.id}>
            <div className={styles.metaRow}>
              <span className={`${styles.badge} ${meta.tone}`}>
                <Icon size={13} aria-hidden /> {t(meta.label)}
              </span>
              <span className={styles.badge}>{hw.kind}</span>
            </div>
            <h2 className={styles.cardTitle}>{t(hw.title)}</h2>
            <p className={styles.muted}>{t(hw.unitLabel)}</p>
            <p className={styles.muted}>
              {t("Hạn: {due}", { due: t(hw.dueLabel) })}
            </p>
            {hw.scoreLabel ? (
              <p className={styles.muted}>
                <T>Kết quả:</T> <strong>{t(hw.scoreLabel)}</strong>
              </p>
            ) : null}
            <div className={styles.actionsRow}>
              <ButtonLink href={`/learn/student/homework/${hw.id}`} variant="primary">
                {hw.status === "GRADED" || hw.status === "SUBMITTED" ? <T>Xem bài nộp</T> : <T>Làm & nộp bài</T>}
              </ButtonLink>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export function HomeworkListView() {
  const t = useT();
  const [tab, setTab] = useState<HomeworkStatus>("TODO");

  const items: TabItem[] = [
    { value: "TODO", label: t("Chưa làm"), content: <HomeworkTabPanel status="TODO" /> },
    { value: "DRAFT", label: t("Đang làm nháp"), content: <HomeworkTabPanel status="DRAFT" /> },
    { value: "SUBMITTED", label: t("Đã nộp"), content: <HomeworkTabPanel status="SUBMITTED" /> },
    { value: "GRADED", label: t("Đã chấm"), content: <HomeworkTabPanel status="GRADED" /> },
  ];

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Bài tập về nhà · R-S04A-06")}
        title={t("Danh sách bài tập")}
        subtitle={t("Bài tập được sắp xếp theo hạn nộp gần nhất. Nhớ lưu nháp thường xuyên khi làm bài nhé.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có bài tập nào")}
            message={t("Chưa có bài tập nào trong mục này.")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <Tabs
          ariaLabel={t("Trạng thái bài tập")}
          value={tab}
          onValueChange={(next) => setTab(next as HomeworkStatus)}
          items={items}
        />
      </StudentStateGate>
    </>
  );
}
