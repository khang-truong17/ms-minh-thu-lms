"use client";

import { AlertTriangle, CheckCircle2, WifiOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleExamRooms } from "../mock";
import {
  findUnsyncedQuestionOrders,
  formatExamClock,
  getExamDraftStorageKey,
  getRemainingSeconds,
} from "./examsLogic";
import styles from "./exams.module.css";

export function ExamTimer({ remainingSeconds }: { remainingSeconds: number }) {
  const t = useT();
  const clock = formatExamClock(remainingSeconds);
  return (
    <div className={styles.examTimer} aria-label={t("Thời gian còn lại {clock}", { clock })}>
      {clock}
    </div>
  );
}

export function ExamRoomView({ examId }: { examId: string }) {
  const t = useT();
  const room = sampleExamRooms[examId];

  const [deadlineAtMs, setDeadlineAtMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState<number>(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    if (!room || typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(getExamDraftStorageKey(room.attemptId));
      return raw ? (JSON.parse(raw) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });
  const [syncedAnswers, setSyncedAnswers] = useState<Record<string, string>>({});
  const [saveState, setSaveState] = useState<"saved" | "saving" | "offline">("saved");
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [submittedKind, setSubmittedKind] = useState<"STUDENT" | "SYSTEM_EXPIRY" | null>(null);
  const [unsyncedOnExpiry, setUnsyncedOnExpiry] = useState<number[]>([]);
  const [multiTabWarning, setMultiTabWarning] = useState(false);
  const statusBannerRef = useRef<HTMLDivElement | null>(null);

  // Server-deadline clock: keeps running even when offline (R-S04A-12).
  useEffect(() => {
    if (!room || submittedKind !== null) return;
    const initNow = Date.now();
    const targetDeadline = deadlineAtMs ?? initNow + room.durationSec * 1000;
    const initTimer = window.setTimeout(() => {
      if (deadlineAtMs === null) {
        setDeadlineAtMs(targetDeadline);
      }
      setNowMs(Date.now());
    }, 0);
    const id = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= targetDeadline) {
        const unsynced = findUnsyncedQuestionOrders(room.questions, answers, syncedAnswers);
        setUnsyncedOnExpiry(unsynced);
        setSubmittedKind("SYSTEM_EXPIRY");
        try {
          window.localStorage.removeItem(getExamDraftStorageKey(room.attemptId));
        } catch {
          // Ignore
        }
      }
    }, 1000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(id);
    };
  }, [room, deadlineAtMs, submittedKind, answers, syncedAnswers]);

  // C-20 multi-tab awareness via BroadcastChannel.
  useEffect(() => {
    if (!room || typeof BroadcastChannel === "undefined") return;
    const channel = new BroadcastChannel(`lms_exam_attempt_${room.attemptId}`);
    channel.postMessage({ type: "TAB_OPENED" });
    channel.onmessage = (event) => {
      if (event.data?.type === "TAB_OPENED") {
        setMultiTabWarning(true);
      }
    };
    return () => channel.close();
  }, [room]);

  if (!room) {
    return (
      <Card>
        <StatusBanner kind="error">
          <strong><T>Đề thi chưa sẵn sàng, vui lòng báo cô Thư.</T></strong>
        </StatusBanner>
        <div className={styles.actionsRow}>
          <ButtonLink href="/learn/student/exams" variant="primary">
            <T>Quay lại danh sách bài kiểm tra</T>
          </ButtonLink>
        </div>
      </Card>
    );
  }

  const remaining = deadlineAtMs !== null ? getRemainingSeconds(deadlineAtMs, nowMs) : room.durationSec;
  const currentQuestion = room.questions[currentIndex] ?? room.questions[0];

  function handleSelectOption(questionId: string, optionId: string) {
    if (submittedKind !== null) return;
    const nextAnswers = { ...answers, [questionId]: optionId };
    setAnswers(nextAnswers);

    const draftKey = getExamDraftStorageKey(room.attemptId);
    try {
      window.localStorage.setItem(draftKey, JSON.stringify(nextAnswers));
    } catch {
      // Ignore
    }

    if (simulatedOffline) {
      setSaveState("offline");
      return;
    }

    setSaveState("saving");
    window.setTimeout(() => {
      setSyncedAnswers(nextAnswers);
      setSaveState("saved");
      try {
        window.localStorage.removeItem(draftKey);
      } catch {
        // Ignore
      }
    }, 120);
  }

  function handleManualSubmit() {
    if (simulatedOffline) {
      const unsynced = findUnsyncedQuestionOrders(room.questions, answers, syncedAnswers);
      setUnsyncedOnExpiry(unsynced);
      setSaveState("offline");
      return;
    }
    setSyncedAnswers(answers);
    try {
      window.localStorage.removeItem(getExamDraftStorageKey(room.attemptId));
    } catch {
      // Ignore
    }
    setSubmittedKind("STUDENT");
    window.requestAnimationFrame(() => statusBannerRef.current?.focus());
  }

  function handleSimulateExpiry() {
    const unsynced = findUnsyncedQuestionOrders(room.questions, answers, syncedAnswers);
    setUnsyncedOnExpiry(unsynced);
    setDeadlineAtMs(Date.now() - 1000);
    setNowMs(Date.now());
    setSubmittedKind("SYSTEM_EXPIRY");
    try {
      window.localStorage.removeItem(getExamDraftStorageKey(room.attemptId));
    } catch {
      // Ignore
    }
  }

  return (
    <div className={styles.examRoomRoot} data-variant={room.isIelts ? "ielts" : "teen"}>
      <StudentPageHeader
        eyebrow={t("Phòng thi · Phiên bản đề {version}", { version: room.assessmentVersionId })}
        title={t(room.title)}
        subtitle={
          room.isIelts
            ? t("Biến thể IELTS tối giản · Không phải chứng chỉ chính thức.")
            : t("Không có hiệu ứng động trong phòng thi.")
        }
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Đề thi chưa sẵn sàng")}
            message={t("Đề thi chưa sẵn sàng, vui lòng báo cô Thư.")}
            actionLabel={t("Quay lại")}
            actionHref="/learn/student/exams"
          />
        }
      >
        <div className={styles.stack}>
          {multiTabWarning ? (
            <StatusBanner kind="warning">
              <strong><T>Phát hiện mở nhiều tab cho cùng một lượt làm bài (C-20).</T></strong>{" "}
              <T>Em vui lòng chỉ làm bài trên một tab duy nhất.</T>
            </StatusBanner>
          ) : null}

          {submittedKind ? (
            <div ref={statusBannerRef} tabIndex={-1} className={styles.stack}>
              <StatusBanner kind={submittedKind === "SYSTEM_EXPIRY" ? "warning" : "success"}>
                <strong>
                  {submittedKind === "SYSTEM_EXPIRY" ? (
                    <T>Đã hết thời gian làm bài, hệ thống đã tự động thu bài (SYSTEM_EXPIRY).</T>
                  ) : (
                    <T>Đã nộp bài kiểm tra thành công!</T>
                  )}
                </strong>
                {unsyncedOnExpiry.length > 0 ? (
                  <p style={{ margin: "6px 0 0" }}>
                    <T>Các câu chưa kịp đồng bộ lên máy chủ trước hạn:</T>{" "}
                    <strong>
                      {t("Câu {list}", { list: unsyncedOnExpiry.join(", ") })}
                    </strong>.
                  </p>
                ) : null}
              </StatusBanner>
              <div className={styles.actionsRow}>
                <ButtonLink href="/learn/student/progress" variant="primary">
                  <T>Xem kết quả & tiến độ</T>
                </ButtonLink>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.examTopBar}>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", flexWrap: "wrap" }}>
                  <ExamTimer remainingSeconds={remaining} />
                  <span className={styles.badge}>
                    {saveState === "saved" ? (
                      <>
                        <CheckCircle2 size={14} aria-hidden /> <T>Đã lưu</T>
                      </>
                    ) : saveState === "saving" ? (
                      <T>Đang lưu...</T>
                    ) : (
                      <>
                        <WifiOff size={14} aria-hidden /> <T>Mất mạng (đang giữ nháp cục bộ)</T>
                      </>
                    )}
                  </span>
                </div>

                <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const nextOffline = !simulatedOffline;
                      setSimulatedOffline(nextOffline);
                      if (!nextOffline) {
                        setSyncedAnswers(answers);
                        setSaveState("saved");
                        try {
                          window.localStorage.removeItem(getExamDraftStorageKey(room.attemptId));
                        } catch {
                          // Ignore
                        }
                      } else {
                        setSaveState("offline");
                      }
                    }}
                  >
                    {simulatedOffline ? <T>Khôi phục mạng</T> : <T>Giả lập mất mạng</T>}
                  </Button>
                  <Button variant="outline" onClick={handleSimulateExpiry}>
                    <T>Giả lập hết giờ</T>
                  </Button>
                  <Button variant="primary" onClick={handleManualSubmit}>
                    <T>Nộp bài</T>
                  </Button>
                </div>
              </div>

              {simulatedOffline && unsyncedOnExpiry.length > 0 ? (
                <StatusBanner kind="error">
                  <AlertTriangle size={16} aria-hidden />{" "}
                  {t("Đang mất mạng — chưa thể nộp bài. Các câu chưa đồng bộ: Câu {list}.", {
                    list: unsyncedOnExpiry.join(", "),
                  })}
                </StatusBanner>
              ) : null}

              <div className={styles.examLayout}>
                <Card>
                  <p className={styles.muted}>
                    {t("Câu {order} / {total}", { order: currentQuestion.order, total: room.questions.length })}
                  </p>
                  <h2 className={styles.cardTitle} style={{ marginTop: "var(--space-2)" }}>
                    {t(currentQuestion.prompt)}
                  </h2>
                  <div className={styles.stack} style={{ gap: "var(--space-2)", marginTop: "var(--space-3)" }}>
                    {currentQuestion.options.map((opt) => (
                      <label key={opt.id} className={styles.radioLabel}>
                        <input
                          type="radio"
                          name={currentQuestion.id}
                          checked={answers[currentQuestion.id] === opt.id}
                          onChange={() => handleSelectOption(currentQuestion.id, opt.id)}
                        />
                        <span>{opt.id.toUpperCase()}. {t(opt.label)}</span>
                      </label>
                    ))}
                  </div>
                  <div className={styles.actionsRow} style={{ justifyContent: "space-between" }}>
                    <Button
                      variant="secondary"
                      disabled={currentIndex === 0}
                      onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    >
                      <T>Câu trước</T>
                    </Button>
                    <Button
                      variant="secondary"
                      disabled={currentIndex >= room.questions.length - 1}
                      onClick={() => setCurrentIndex((i) => Math.min(room.questions.length - 1, i + 1))}
                    >
                      <T>Câu tiếp theo</T>
                    </Button>
                  </div>
                </Card>

                <Card>
                  <h2 className={styles.cardTitle}><T>Bảng điều hướng câu hỏi</T></h2>
                  <div className={styles.questionNav} role="navigation" aria-label={t("Điều hướng số câu")}>
                    {room.questions.map((q, idx) => {
                      const answered = Boolean(answers[q.id]);
                      const isCurrent = idx === currentIndex;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          className={`${styles.qNavBtn} ${answered ? styles.qNavBtnAnswered : ""} ${isCurrent ? styles.qNavBtnCurrent : ""}`}
                          aria-current={isCurrent ? "step" : undefined}
                          onClick={() => setCurrentIndex(idx)}
                        >
                          {q.order}
                        </button>
                      );
                    })}
                  </div>
                </Card>
              </div>
            </>
          )}
        </div>
      </StudentStateGate>
    </div>
  );
}
