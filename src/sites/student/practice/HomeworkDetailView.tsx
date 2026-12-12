"use client";

import { useEffect, useRef, useState } from "react";
import { AudioRecorder } from "@/shared/components/media/AudioRecorder";
import { FileUploadBox } from "@/shared/components/media/FileUploadBox";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleHomeworks } from "../mock";
import { getHomeworkDraftKey, hasHomeworkContent } from "./practiceLogic";
import styles from "./practice.module.css";

export function HomeworkDetailView({ assignmentId }: { assignmentId: string }) {
  const t = useT();
  const hw = sampleHomeworks.find((item) => item.id === assignmentId);
  const draftKey = getHomeworkDraftKey(assignmentId);

  const [text, setText] = useState(() => {
    if (typeof window === "undefined") return "";
    try {
      const raw = window.localStorage.getItem(draftKey);
      return raw ? (JSON.parse(raw) as { text?: string }).text ?? "" : "";
    } catch {
      return "";
    }
  });
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    if (typeof window === "undefined") return {};
    try {
      const raw = window.localStorage.getItem(draftKey);
      return raw ? (JSON.parse(raw) as { answers?: Record<string, string> }).answers ?? {} : {};
    } catch {
      return {};
    }
  });
  const [files, setFiles] = useState<File[]>([]);
  const [audioBlob, setAudioBlob] = useState<Blob | File | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: "success" | "error" | "info"; text: string } | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!hw) return;
    try {
      window.localStorage.setItem(draftKey, JSON.stringify({ text, answers }));
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [draftKey, hw, text, answers]);

  if (!hw) {
    return (
      <Card>
        <StatusBanner kind="error">
          <strong><T>404 · Không tìm thấy bài tập này trong danh sách bài giao cho em.</T></strong>
        </StatusBanner>
        <div className={styles.actionsRow}>
          <ButtonLink href="/learn/student/homework" variant="primary">
            <T>Quay lại danh sách bài tập</T>
          </ButtonLink>
        </div>
      </Card>
    );
  }

  function handleSaveDraft() {
    try {
      window.localStorage.setItem(draftKey, JSON.stringify({ text, answers }));
    } catch {
      // Ignore
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setStatusMsg({ kind: "info", text: t("Đã lưu nháp lúc {hh}:{mm}.", { hh, mm }) });
  }

  function handleSubmit() {
    const valid = hasHomeworkContent({
      text,
      answers,
      hasAudio: Boolean(audioBlob),
      fileNames: files.map((f) => f.name),
    });
    if (!valid) {
      setStatusMsg({ kind: "error", text: t("Em chưa nhập bài hoặc đính kèm tệp nào.") });
      window.requestAnimationFrame(() => bannerRef.current?.focus());
      return;
    }
    try {
      window.localStorage.removeItem(draftKey);
    } catch {
      // Ignore
    }
    setStatusMsg({
      kind: "success",
      text: t("Đã nộp bài thành công (chế độ ghi nhận máy chủ: STUDENT)."),
    });
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  return (
    <>
      <StudentPageHeader
        eyebrow={`${t(hw.unitLabel)} · ${hw.kind}`}
        title={t(hw.title)}
        subtitle={t("Hạn nộp: {due}", { due: t(hw.dueLabel) })}
        actions={
          <ButtonLink href="/learn/student/homework" variant="secondary">
            <T>Danh sách bài tập</T>
          </ButtonLink>
        }
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa có nội dung bài tập")}
            message={t("Bài tập này chưa có tệp đính kèm đề bài.")}
            actionLabel={t("Quay lại bài tập")}
            actionHref="/learn/student/homework"
          />
        }
      >
        <div className={styles.stack}>
          {statusMsg ? (
            <div ref={bannerRef} tabIndex={-1}>
              <StatusBanner kind={statusMsg.kind}>
                <strong>{statusMsg.text}</strong>
              </StatusBanner>
            </div>
          ) : null}

          <div className={styles.homeworkLayout}>
            <Card>
              <h2 className={styles.cardTitle}><T>Đề bài & Hướng dẫn</T></h2>
              <p style={{ margin: "0 0 var(--space-3)" }}>{t(hw.instructions)}</p>
              <p className={styles.muted}>
                {t("Chính sách nộp muộn: {policy}", { policy: t(hw.latePolicy) })}
              </p>
              {hw.attachmentNote ? <p className={styles.muted}>{t(hw.attachmentNote)}</p> : null}
              {hw.teacherFeedback ? (
                <div style={{ marginTop: "var(--space-4)" }}>
                  <StatusBanner kind="success">
                    <strong>
                      {t("Nhận xét của cô Thư ({score}):", { score: t(hw.scoreLabel ?? "") })}
                    </strong>{" "}
                    {t(hw.teacherFeedback)}
                  </StatusBanner>
                </div>
              ) : null}
            </Card>

            <Card>
              <h2 className={styles.cardTitle}><T>Khu vực làm & nộp bài</T></h2>
              <div className={styles.stack}>
                {hw.questions && hw.questions.length > 0 ? (
                  <div className={styles.stack}>
                    {hw.questions.map((q, idx) => (
                      <fieldset key={q.id} className={styles.questionBlock} style={{ border: "none" }}>
                        <legend style={{ fontWeight: 700, marginBottom: "var(--space-1)" }}>
                          {t("Câu {index}:", { index: idx + 1 })} {t(q.prompt)}
                        </legend>
                        {q.options.map((opt) => (
                          <label key={opt} className={styles.radioLabel}>
                            <input
                              type="radio"
                              name={q.id}
                              value={opt}
                              checked={answers[q.id] === opt}
                              onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                            />
                            <span>{t(opt)}</span>
                          </label>
                        ))}
                      </fieldset>
                    ))}
                  </div>
                ) : null}

                <Textarea
                  label={t("Bài viết / Ghi chú câu trả lời")}
                  hint={t("Bản nháp tự động lưu trên trình duyệt cho tới khi em nộp bài.")}
                  rows={5}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={t("Nhập câu trả lời của em tại đây...")}
                />

                {(hw.kind === "SPEAKING" || hw.kind === "UPLOAD") && (
                  <AudioRecorder
                    title={t("Ghi âm bài nói (hoặc tải tệp âm thanh dự phòng)")}
                    onAudioReady={(blob) => setAudioBlob(blob)}
                  />
                )}

                <FileUploadBox
                  label={t("Đính kèm ảnh hoặc tệp bài làm")}
                  accept="image/*,.pdf,.mp3,.m4a,.wav"
                  maxSizeBytes={10 * 1024 * 1024}
                  onFilesChange={setFiles}
                />

                <div className={styles.actionsRow}>
                  <Button variant="secondary" onClick={handleSaveDraft}>
                    <T>Lưu nháp</T>
                  </Button>
                  <Button variant="primary" onClick={handleSubmit}>
                    <T>Nộp bài</T>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </StudentStateGate>
    </>
  );
}
