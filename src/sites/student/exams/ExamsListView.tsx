"use client";

import { Clock, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Dialog } from "@/shared/components/ui/Dialog";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleExams, sampleToday, type StudentExamSummary } from "../mock";
import { canStartExam } from "./examsLogic";
import styles from "./exams.module.css";

function ExamGrid({
  exams,
  onSelectStart,
}: {
  exams: readonly StudentExamSummary[];
  onSelectStart: (exam: StudentExamSummary) => void;
}) {
  const t = useT();
  const nowIso = `${sampleToday}T10:00:00+07:00`;

  if (exams.length === 0) {
    return (
      <EmptyState
        mascot="mimi"
        title={t("Chưa có bài kiểm tra")}
        message={t("Hiện chưa có bài kiểm tra nào.")}
        actionLabel={t("Quay lại Hành trình")}
        actionHref="/learn/student/adventure"
      />
    );
  }

  return (
    <div className={styles.grid2}>
      {exams.map((exam) => {
        const startable = canStartExam(exam, nowIso);
        const mins = Math.round(exam.timeLimitSec / 60);
        return (
          <Card key={exam.id} tone="sky">
            <div className={styles.metaRow}>
              <span className={`${styles.badge} ${styles.badgeSky}`}>{t(exam.kind)}</span>
              {exam.isIelts ? (
                <span className={`${styles.badge} ${styles.badgeWarn}`}>
                  <T>Không phải chứng chỉ chính thức</T>
                </span>
              ) : null}
            </div>
            <h2 className={styles.cardTitle}>{t(exam.title)}</h2>
            <p className={styles.muted}>{t(exam.className)}</p>
            <p className={styles.muted}>
              <Clock size={14} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
              {t("Thời lượng: {mins} phút · Số lượt: {used}/{limit}", {
                mins,
                used: exam.attemptsUsed,
                limit: exam.attemptLimit,
              })}
            </p>
            <p className={styles.muted}>{t(exam.windowLabel)}</p>
            <div className={styles.actionsRow}>
              <Button
                variant={startable ? "primary" : "accentSky"}
                disabled={!startable}
                onClick={() => onSelectStart(exam)}
              >
                {startable ? <T>Bắt đầu làm bài</T> : exam.status === "COMPLETED" ? <T>Đã hết lượt</T> : <T>Chưa tới giờ mở</T>}
              </Button>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export function ExamsListView() {
  const t = useT();
  const router = useRouter();
  const [tab, setTab] = useState<"open" | "done">("open");
  const [confirmExam, setConfirmExam] = useState<StudentExamSummary | null>(null);

  const openList = sampleExams.filter((e) => e.status === "OPEN" || e.status === "UPCOMING");
  const doneList = sampleExams.filter((e) => e.status === "COMPLETED");

  const tabItems: TabItem[] = [
    {
      value: "open",
      label: t("Sắp tới / Đang mở"),
      content: <ExamGrid exams={openList} onSelectStart={setConfirmExam} />,
    },
    {
      value: "done",
      label: t("Đã hoàn thành"),
      content: <ExamGrid exams={doneList} onSelectStart={setConfirmExam} />,
    },
  ];

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Kiểm tra & Luyện đề IELTS · R-S04A-11")}
        title={t("Danh sách bài kiểm tra")}
        subtitle={t("Nút bắt đầu chỉ mở khi đang trong khung giờ làm bài và còn lượt làm.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có bài kiểm tra")}
            message={t("Hiện chưa có bài kiểm tra nào.")}
            actionLabel={t("Quay lại Hành trình")}
            actionHref="/learn/student/adventure"
          />
        }
      >
        <Tabs
          ariaLabel={t("Danh sách bài kiểm tra")}
          value={tab}
          onValueChange={(next) => setTab(next as "open" | "done")}
          items={tabItems}
        />

        <Dialog
          open={confirmExam !== null}
          onClose={() => setConfirmExam(null)}
          title={t("Xác nhận quy chế phòng thi")}
          description={
            confirmExam
              ? t("Bài: {title} ({mins} phút)", {
                  title: t(confirmExam.title),
                  mins: Math.round(confirmExam.timeLimitSec / 60),
                })
              : undefined
          }
          footer={
            <>
              <Button variant="secondary" onClick={() => setConfirmExam(null)}>
                <T>Để sau</T>
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  if (!confirmExam) return;
                  const target = `/learn/student/exams/${confirmExam.id}`;
                  setConfirmExam(null);
                  router.push(target);
                }}
              >
                <T>Vào phòng thi</T>
              </Button>
            </>
          }
        >
          <p style={{ margin: 0 }}>
            <ShieldCheck size={16} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
            <T>Đồng hồ đếm ngược chạy theo mốc thời gian của máy chủ (không dừng khi mất mạng). Em hãy làm bài trên một tab duy nhất nhé.</T>
          </p>
        </Dialog>
      </StudentStateGate>
    </>
  );
}
