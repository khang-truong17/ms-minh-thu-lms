"use client";

import { BadgeCheck, ClipboardList, Mic, PenLine } from "lucide-react";
import { useRef, useState } from "react";
import { MediaPlayer } from "@/shared/components/media/MediaPlayer";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats, PersonCell } from "../components/PageParts";
import { MOCK_SUBMISSIONS, type GradingSubmission } from "../mock";
import styles from "../studio.module.css";

export function GradingView() {
  const t = useT();
  const [submissions, setSubmissions] = useState<GradingSubmission[]>(MOCK_SUBMISSIONS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_SUBMISSIONS[0]?.id ?? "");
  const [scoreDraft, setScoreDraft] = useState(MOCK_SUBMISSIONS[0]?.score ?? "");
  const [feedbackDraft, setFeedbackDraft] = useState(MOCK_SUBMISSIONS[0]?.feedback ?? "");
  const [visibleToParent, setVisibleToParent] = useState(MOCK_SUBMISSIONS[0]?.visibleToParent ?? true);
  const [revisionReason, setRevisionReason] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const reasonInputRef = useRef<HTMLInputElement | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const selected = submissions.find((s) => s.id === selectedId) ?? submissions[0];
  const pendingList = submissions.filter((s) => s.status !== "PUBLISHED");

  function selectSubmission(sub: GradingSubmission) {
    setSelectedId(sub.id);
    setScoreDraft(sub.score);
    setFeedbackDraft(sub.feedback);
    setVisibleToParent(sub.visibleToParent);
    setRevisionReason("");
    setErrorMsg(null);
  }

  function handleSave(nextStatus: "DRAFT" | "PUBLISHED") {
    if (!selected) return;
    setErrorMsg(null);

    const isEditingPublished = selected.status === "PUBLISHED";
    if (isEditingPublished && !revisionReason.trim()) {
      setErrorMsg(
        t(
          "Điểm đã công bố (PUBLISHED) bắt buộc phải nhập lý do sửa điểm (grade_revisions.reason, BR-PRO-009).",
        ),
      );
      window.requestAnimationFrame(() => reasonInputRef.current?.focus());
      return;
    }

    setSubmissions((prev) =>
      prev.map((item) => {
        if (item.id !== selected.id) return item;
        const nextRevisions = isEditingPublished
          ? [
              {
                id: `rev-${Date.now()}`,
                editedAt: t("Vừa xong"),
                previousScore: item.score || "—",
                newScore: scoreDraft || "—",
                reason: revisionReason.trim(),
              },
              ...item.revisions,
            ]
          : item.revisions;

        return {
          ...item,
          status: nextStatus,
          score: scoreDraft,
          feedback: feedbackDraft,
          visibleToParent,
          revisions: nextRevisions,
        };
      }),
    );

    setRevisionReason("");
    setBanner(
      isEditingPublished
        ? t("Đã cập nhật điểm PUBLISHED cho {name} và chèn bản ghi mới vào grade_revisions.", {
            name: selected.studentName,
          })
        : nextStatus === "PUBLISHED"
          ? t("Đã công bố điểm cho {name}.", { name: selected.studentName })
          : t("Đã lưu nháp điểm cho {name}.", { name: selected.studentName }),
    );
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  const gradebookColumns: DataTableColumn<GradingSubmission>[] = [
    {
      key: "student",
      header: t("Học viên / Lớp"),
      sortValue: (s) => s.studentName,
      cell: (s) => (
        <PersonCell name={s.studentName} sub={`${s.className} · ${s.assessmentTitle}`} />
      ),
    },
    {
      key: "score",
      header: t("Điểm"),
      cell: (s) => s.score || t("Chưa chấm"),
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (s) => (
        <span
          className={`${styles.badge} ${
            s.status === "PUBLISHED" ? styles.badgeSuccess : styles.badgeWarning
          }`}
        >
          {s.status}
        </span>
      ),
    },
    {
      key: "open",
      header: t("Thao tác"),
      cell: (s) => (
        <Button variant="outline" onClick={() => selectSubmission(s)}>
          <T>Mở bài</T>
        </Button>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-11 · Chấm điểm & Sổ điểm</T>
          </p>
          <h1 className={styles.title}>
            <T>Chấm bài & Sổ điểm</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Sửa điểm đã PUBLISHED bắt buộc nhập lý do (grade_revisions.reason) và lưu lịch sử bất biến.</T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Chờ chấm"), value: submissions.filter((s) => s.status === "PENDING").length, icon: ClipboardList },
          { label: t("Đang chấm dở"), value: submissions.filter((s) => s.status === "DRAFT").length, icon: PenLine },
          { label: t("Đã công bố"), value: submissions.filter((s) => s.status === "PUBLISHED").length, icon: BadgeCheck },
          { label: t("Bài nói"), value: submissions.filter((s) => s.kind === "SPEAKING").length, icon: Mic },
        ]}
      />

      {banner ? (
        <div ref={bannerRef} tabIndex={-1}>
          <StatusBanner kind="success">{banner}</StatusBanner>
        </div>
      ) : null}

      <div className={styles.grid2}>
        <Card tone="mint">
          <Tabs
            ariaLabel={t("Danh sách bài chấm và sổ điểm")}
            items={[
              {
                value: "pending",
                label: t("Bài chờ chấm ({count})", { count: pendingList.length }),
                content:
                  pendingList.length === 0 ? (
                    <EmptyState
                      mascot="mimi"
                      message={t("Không có bài nộp nào đang chờ chấm.")}
                    />
                  ) : (
                    <DataTable
                      columns={gradebookColumns}
                      rows={pendingList}
                      getRowKey={(s) => s.id}
                      caption={t("Danh sách bài chờ chấm")}
                    />
                  ),
              },
              {
                value: "gradebook",
                label: t("Sổ điểm theo lớp"),
                content: (
                  <DataTable
                    columns={gradebookColumns}
                    rows={submissions}
                    getRowKey={(s) => s.id}
                    caption={t("Sổ điểm tổng hợp")}
                  />
                ),
              },
            ]}
          />
        </Card>

        <Card>
          {selected ? (
            <div className={styles.stack}>
              <div className={styles.rowBetween}>
                <h2 className={styles.sectionTitle}>
                  GradingWorkspace · {selected.studentName}
                </h2>
                <span
                  className={`${styles.badge} ${
                    selected.status === "PUBLISHED" ? styles.badgeSuccess : styles.badgeWarning
                  }`}
                >
                  {selected.status}
                </span>
              </div>
              <p className={styles.muted}>
                {selected.assessmentTitle} · <T vars={{ time: selected.submittedAt }}>{"Nộp lúc {time}"}</T>
              </p>

              <Card tone="sky">
                <p style={{ margin: 0 }}>{selected.answerPreview}</p>
              </Card>

              {selected.mediaUrl ? (
                <MediaPlayer
                  src={selected.mediaUrl}
                  kind="audio"
                  title={t("Bài ghi âm Speaking của học viên")}
                  onRefreshUrl={async () => selected.mediaUrl ?? ""}
                />
              ) : null}

              {errorMsg ? <StatusBanner kind="error">{errorMsg}</StatusBanner> : null}

              <Input
                label={t("Điểm / IELTS Band")}
                placeholder={t("VD: 8.5 hoặc 7.0")}
                value={scoreDraft}
                onChange={(e) => setScoreDraft(e.target.value)}
              />

              <Textarea
                label={t("Nhận xét của cô Minh Thư (feedback)")}
                value={feedbackDraft}
                onChange={(e) => setFeedbackDraft(e.target.value)}
              />

              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={visibleToParent}
                  onChange={(e) => setVisibleToParent(e.target.checked)}
                />
                <span>
                  <T>Cho phép hiển thị nhận xét cho phụ huynh (visible_to_parent)</T>
                </span>
              </label>

              {selected.status === "PUBLISHED" ? (
                <div className={styles.stack}>
                  <label className={styles.muted} htmlFor="grade-revision-reason">
                    <T>Lý do sửa điểm (bắt buộc khi điểm đã PUBLISHED) *</T>
                  </label>
                  <input
                    ref={reasonInputRef}
                    id="grade-revision-reason"
                    className={styles.filterSelect}
                    placeholder={t("VD: Cộng điểm phần lập luận sau khi chấm phúc khảo...")}
                    value={revisionReason}
                    onChange={(e) => setRevisionReason(e.target.value)}
                    required
                  />
                </div>
              ) : null}

              <div className={styles.rowActions}>
                <Button variant="accent" onClick={() => handleSave("DRAFT")}>
                  <T>Lưu nháp</T>
                </Button>
                <Button variant="primary" onClick={() => handleSave("PUBLISHED")}>
                  {selected.status === "PUBLISHED" ? t("Lưu sửa điểm (PUBLISHED)") : t("Công bố điểm")}
                </Button>
              </div>

              {selected.revisions.length > 0 ? (
                <div className={styles.stack}>
                  <h3 className={styles.sectionTitle}>
                    <T>Lịch sử sửa điểm (grade_revisions)</T>
                  </h3>
                  {selected.revisions.map((rev) => (
                    <div key={rev.id} className={styles.codeBox}>
                      {rev.editedAt}: {rev.previousScore} → {rev.newScore} · <T>Lý do:</T> {rev.reason}
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
