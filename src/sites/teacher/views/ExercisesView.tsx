"use client";

import { Copy, Eye, FileText, Library, Mic, Plus, Save, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { StudentPreviewDialog } from "../components/StudentPreviewDialog";
import {
  MOCK_EXERCISES,
  MOCK_QUESTIONS,
  type QuestionBankItem,
  type StudioExercise,
} from "../mock";
import styles from "../studio.module.css";

export function ExercisesView() {
  const t = useT();
  const [questions, setQuestions] = useState<QuestionBankItem[]>(MOCK_QUESTIONS);
  const [exercises, setExercises] = useState<StudioExercise[]>(MOCK_EXERCISES);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(MOCK_EXERCISES[0]?.id ?? "");
  const [newPrompt, setNewPrompt] = useState("");
  const [newAnswerKey, setNewAnswerKey] = useState("");
  const [newExplanation, setNewExplanation] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const selectedExercise = exercises.find((e) => e.id === selectedExerciseId) ?? exercises[0];

  function handleAddQuestion() {
    if (!newPrompt.trim()) return;
    const created: QuestionBankItem = {
      id: `q-${Date.now()}`,
      prompt: newPrompt.trim(),
      type: "MCQ",
      program: "SECONDARY",
      answerKey: newAnswerKey.trim() || t("Đáp án mẫu"),
      explanation: newExplanation.trim() || t("Giải thích ngắn gọn."),
      versionNo: 1,
    };
    setQuestions((prev) => [created, ...prev]);
    setNewPrompt("");
    setNewAnswerKey("");
    setNewExplanation("");
    setBanner(t("Đã tạo câu hỏi mới (version_no = 1) trong Ngân hàng câu hỏi."));
  }

  function handleBumpQuestionVersion(q: QuestionBankItem) {
    setQuestions((prev) =>
      prev.map((item) => (item.id === q.id ? { ...item, versionNo: item.versionNo + 1 } : item)),
    );
    setBanner(
      t(
        "Đã tạo question_versions mới (v{version}) cho câu hỏi {id} — không ghi đè bài học sinh đã nộp (BR-PRO-007).",
        { version: q.versionNo + 1, id: q.id },
      ),
    );
  }

  function handleSaveExerciseDraft() {
    if (!selectedExercise) return;
    setExercises((prev) =>
      prev.map((e) => (e.id === selectedExercise.id ? { ...e, status: "DRAFT" } : e)),
    );
    setBanner(t('Đã lưu nháp bài tập "{title}".', { title: selectedExercise.title }));
  }

  function handleCopyExercise() {
    if (!selectedExercise) return;
    const copy: StudioExercise = {
      ...selectedExercise,
      id: `ex-${Date.now()}`,
      title: `${selectedExercise.title} ${t("(Bản sao)")}`,
      status: "DRAFT",
    };
    setExercises((prev) => [copy, ...prev]);
    setSelectedExerciseId(copy.id);
    setBanner(t('Đã sao chép bài tập "{title}" sang bản nháp mới.', { title: selectedExercise.title }));
  }

  const questionColumns: DataTableColumn<QuestionBankItem>[] = [
    {
      key: "prompt",
      header: t("Nội dung câu hỏi"),
      cell: (q) => (
        <div>
          <strong>{q.prompt}</strong>
          <div className={styles.muted}>
            {q.program} · {q.type} · <T vars={{ key: q.answerKey }}>{"Đáp án: {key}"}</T>
          </div>
        </div>
      ),
    },
    {
      key: "ver",
      header: t("Phiên bản"),
      cell: (q) => <span className={`${styles.badge} ${styles.badgeInfo}`}>v{q.versionNo}</span>,
    },
    {
      key: "action",
      header: t("Thao tác"),
      cell: (q) => (
        <Button variant="outline" onClick={() => handleBumpQuestionVersion(q)}>
          <T>Tạo phiên bản mới</T>
        </Button>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-08 · Bài tập & Ngân hàng câu hỏi</T>
          </p>
          <h1 className={styles.title}>
            <T>Ngân hàng câu hỏi & Giao bài tập</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Phiên bản câu hỏi bất biến (BR-PRO-007); giao bài theo lớp hoặc từng học viên.</T>
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={handleCopyExercise} disabled={!selectedExercise}>
            <Copy size={16} aria-hidden /> <T>Sao chép</T>
          </Button>
          <Button variant="secondary" onClick={() => setPreviewOpen(true)} disabled={!selectedExercise}>
            <Eye size={16} aria-hidden /> <T>Xem trước như học sinh</T>
          </Button>
          <Button variant="primary" onClick={handleSaveExerciseDraft} disabled={!selectedExercise}>
            <Save size={16} aria-hidden /> <T>Lưu nháp</T>
          </Button>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Bài tập"), value: exercises.length, icon: FileText },
          { label: t("Đã giao"), value: exercises.filter((e) => e.status === "PUBLISHED").length, icon: Send },
          { label: t("Câu hỏi trong ngân hàng"), value: questions.length, icon: Library },
          { label: t("Câu cần chấm tay"), value: questions.filter((q) => q.type === "ESSAY" || q.type === "SPEAKING").length, icon: Mic },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <Tabs
        ariaLabel={t("Ngân hàng câu hỏi và bài tập")}
        items={[
          {
            value: "bank",
            label: t("Ngân hàng câu hỏi"),
            content: (
              <div className={styles.grid2}>
                <Card>
                  <DataTable
                    columns={questionColumns}
                    rows={questions}
                    getRowKey={(q) => q.id}
                    caption={t("Ngân hàng câu hỏi")}
                  />
                </Card>

                <Card>
                  <div className={styles.stack}>
                    <h2 className={styles.sectionTitle}>
                      <T>Thêm câu hỏi mới (QuestionEditor)</T>
                    </h2>
                    <Textarea
                      label={t("Đề bài (prompt_json)")}
                      placeholder={t("Nhập câu hỏi...")}
                      value={newPrompt}
                      onChange={(e) => setNewPrompt(e.target.value)}
                      required
                    />
                    <Input
                      label={t("Đáp án chuẩn (answer_key_json)")}
                      value={newAnswerKey}
                      onChange={(e) => setNewAnswerKey(e.target.value)}
                    />
                    <Textarea
                      label={t("Giải thích (explanation)")}
                      value={newExplanation}
                      onChange={(e) => setNewExplanation(e.target.value)}
                    />
                    <Button variant="primary" onClick={handleAddQuestion} disabled={!newPrompt.trim()}>
                      <Plus size={16} aria-hidden /> <T>Lưu vào ngân hàng</T>
                    </Button>
                  </div>
                </Card>
              </div>
            ),
          },
          {
            value: "builder",
            label: t("Bài tập & Giao bài"),
            content: (
              <div className={styles.grid2}>
                <Card>
                  <h2 className={styles.sectionTitle}>
                    <T>Danh sách bài tập</T>
                  </h2>
                  <div className={styles.stack}>
                    {exercises.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        className={`${styles.listItemBtn} ${
                          ex.id === selectedExercise?.id ? styles.listItemBtnActive : ""
                        }`}
                        onClick={() => setSelectedExerciseId(ex.id)}
                      >
                        <div>
                          <strong>{ex.title}</strong>
                          <div className={styles.muted}>
                            <T>Giao cho:</T> {ex.targetType === "CLASS" ? t("Lớp") : t("Học viên")}{" "}
                            {ex.targetName} · <T>Hạn:</T> {ex.dueAt}
                          </div>
                        </div>
                        <span
                          className={`${styles.badge} ${
                            ex.status === "PUBLISHED" ? styles.badgeSuccess : styles.badgeWarning
                          }`}
                        >
                          {ex.status}
                        </span>
                      </button>
                    ))}
                  </div>
                </Card>

                <Card>
                  {selectedExercise ? (
                    <div className={styles.stack}>
                      <h2 className={styles.sectionTitle}>
                        <T>Cấu hình giao bài (assignment_targets)</T>
                      </h2>
                      <Input
                        label={t("Tên bài tập")}
                        value={selectedExercise.title}
                        onChange={(e) =>
                          setExercises((prev) =>
                            prev.map((x) =>
                              x.id === selectedExercise.id ? { ...x, title: e.target.value } : x,
                            ),
                          )
                        }
                      />
                      <div className={styles.formGrid}>
                        <Input
                          label={t("Mở bài (opens_at)")}
                          value={selectedExercise.opensAt}
                          onChange={(e) =>
                            setExercises((prev) =>
                              prev.map((x) =>
                                x.id === selectedExercise.id ? { ...x, opensAt: e.target.value } : x,
                              ),
                            )
                          }
                        />
                        <Input
                          label={t("Hạn nộp (due_at)")}
                          value={selectedExercise.dueAt}
                          onChange={(e) =>
                            setExercises((prev) =>
                              prev.map((x) =>
                                x.id === selectedExercise.id ? { ...x, dueAt: e.target.value } : x,
                              ),
                            )
                          }
                        />
                      </div>
                      <p className={styles.muted}>
                        <T>Chính sách nộp trễ:</T> <strong>{selectedExercise.latePolicy}</strong> ·{" "}
                        <T>Công bố kết quả:</T> <strong>{selectedExercise.resultPublication}</strong>
                      </p>
                    </div>
                  ) : null}
                </Card>
              </div>
            ),
          },
        ]}
      />

      <StudentPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={selectedExercise?.title ?? ""}
        subtitle={t("Xem trước bài tập như học viên thấy")}
      >
        <Card tone="lavender">
          <p>
            <strong>
              <T>Đối tượng:</T>
            </strong>{" "}
            {selectedExercise?.targetName} ·{" "}
            <strong>
              <T>Số câu hỏi:</T>
            </strong>{" "}
            {selectedExercise?.questionCount}
          </p>
          <p className={styles.muted}>
            <T>Hạn nộp:</T> {selectedExercise?.dueAt}
          </p>
        </Card>
      </StudentPreviewDialog>
    </div>
  );
}
