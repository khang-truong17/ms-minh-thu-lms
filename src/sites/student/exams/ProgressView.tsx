"use client";

import { Eye, Lock } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Dialog } from "@/shared/components/ui/Dialog";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Reveal } from "@/shared/motion";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { progress, sampleProgressRecords, type StudentProgressRecord } from "../mock";
import { canReviewAnswers, reviewAnswers } from "./examsLogic";
import styles from "./exams.module.css";

export function ProgressView() {
  const t = useT();
  const [reviewTarget, setReviewTarget] = useState<StudentProgressRecord | null>(null);
  const pct = Math.round((progress.done / progress.total) * 100);

  const columns: DataTableColumn<StudentProgressRecord>[] = [
    {
      key: "title",
      header: t("Bài làm"),
      mobileLabel: t("Bài làm"),
      cell: (row) => (
        <div>
          <strong>{t(row.title)}</strong>
          <div className={styles.muted}>
            {t(row.kindLabel)} · {t(row.submittedAtLabel)}
          </div>
          {row.isIelts ? (
            <span className={`${styles.badge} ${styles.badgeWarn}`} style={{ marginTop: 4 }}>
              <T>Không phải chứng chỉ chính thức</T>
            </span>
          ) : null}
        </div>
      ),
      sortValue: (row) => row.title,
    },
    {
      key: "score",
      header: t("Điểm / Band"),
      mobileLabel: t("Điểm"),
      cell: (row) => <strong>{t(row.scoreDisplay)}</strong>,
    },
    {
      key: "feedback",
      header: t("Nhận xét cô Thư"),
      mobileLabel: t("Nhận xét"),
      cell: (row) => <span className={styles.muted}>{t(row.teacherFeedback)}</span>,
    },
    {
      key: "review",
      header: t("Đáp án (review_policy)"),
      mobileLabel: t("Đáp án"),
      cell: (row) => {
        const allowed = canReviewAnswers(row.reviewPolicy, row.attemptStatus, row.gradeStatus);
        if (!allowed) {
          return (
            <span className={styles.muted}>
              <Lock size={14} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 4 }} />
              {row.reviewPolicy === "NEVER" ? <T>Không mở đáp án</T> : <T>Chờ công bố điểm</T>}
            </span>
          );
        }
        return (
          <Button variant="secondary" onClick={() => setReviewTarget(row)}>
            <Eye size={15} aria-hidden /> <T>Xem đáp án</T>
          </Button>
        );
      },
    },
  ];

  const answers = reviewTarget ? reviewAnswers(reviewTarget) : null;

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Kết quả & Tiến độ · R-S04A-13")}
        title={t("Tiến độ & Kết quả học tập")}
        subtitle={t("Tiến độ (%) và Kết quả điểm là hai chỉ số tách biệt (D-36). Bài tự luyện không cộng vào hai chỉ số này.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có kết quả bài làm")}
            message={t("Chưa có kết quả bài làm nào.")}
            actionLabel={t("Làm bài tập")}
            actionHref="/learn/student/homework"
          />
        }
      >
        <div className={styles.stack}>
          <div className={styles.grid2}>
            <Reveal staggerIndex={0}>
              <Card tone={cycleThreeTones(0)} interactive>
                <h2 className={styles.cardTitle}><T>Tiến độ chính khóa (%)</T></h2>
                <p className={styles.statValue}>{pct}%</p>
                <p className={styles.muted}>
                  {t("Hoàn thành {done}/{total} hoạt động bắt buộc. Tự luyện không tính vào tiến độ (D-36).", {
                    done: progress.done,
                    total: progress.total,
                  })}
                </p>
              </Card>
            </Reveal>

            <Reveal staggerIndex={1}>
              <Card tone={cycleThreeTones(1)} interactive>
                <h2 className={styles.cardTitle}><T>Kết quả điểm trung bình</T></h2>
                <p className={styles.statValue}>{progress.score} / 10</p>
                <p className={styles.muted}>
                  {t("Tổng hợp từ {count} bài kiểm tra & bài tập đã chấm.", { count: progress.scoredCount })}
                </p>
              </Card>
            </Reveal>
          </div>

          <Card tone={cycleThreeTones(2)}>
            <h2 className={styles.cardTitle}><T>Chi tiết bài đã làm</T></h2>
            <DataTable
              caption={t("Danh sách kết quả bài làm")}
              columns={columns}
              rows={sampleProgressRecords}
              getRowKey={(row) => row.attemptId}
            />
          </Card>

          <Dialog
            open={reviewTarget !== null}
            onClose={() => setReviewTarget(null)}
            title={reviewTarget ? t("Đáp án: {title}", { title: t(reviewTarget.title) }) : t("Đáp án")}
            description={
              reviewTarget
                ? t("Chính sách xem đáp án ({policy}) lấy từ phiên bản đề {version}", {
                    policy: reviewTarget.reviewPolicy,
                    version: reviewTarget.attemptAssessmentVersionId,
                  })
                : undefined
            }
            footer={
              <Button variant="primary" onClick={() => setReviewTarget(null)}>
                <T>Đóng</T>
              </Button>
            }
          >
            {answers ? (
              <div className={styles.stack} style={{ gap: "var(--space-3)" }}>
                {answers.map((ans, idx) => (
                  <Card key={idx} tone={ans.isCorrect ? "mint" : "peach"}>
                    <p style={{ margin: "0 0 4px", fontWeight: 700 }}>{t(ans.questionPrompt)}</p>
                    <p className={styles.muted}>
                      <T>Em chọn:</T> <strong>{t(ans.studentAnswer)}</strong>
                    </p>
                    <p className={styles.muted}>
                      <T>Đáp án đúng:</T> <strong>{t(ans.correctAnswer)}</strong>
                    </p>
                  </Card>
                ))}
              </div>
            ) : (
              <StatusBanner kind="error">
                <T>Không có quyền xem đáp án cho lượt làm bài này.</T>
              </StatusBanner>
            )}
          </Dialog>
        </div>
      </StudentStateGate>
    </>
  );
}
