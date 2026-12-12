"use client";

import { BadgeCheck, BookOpen, Copy, Eye, FolderOpen, ListChecks, Save, Timer } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Dialog } from "@/shared/components/ui/Dialog";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { ReorderControls } from "@/shared/components/ui/ReorderControls";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { StudentPreviewDialog } from "../components/StudentPreviewDialog";
import { MOCK_LESSONS, type StudioLesson } from "../mock";
import styles from "../studio.module.css";

const SHARED_MEDIA_LIBRARY = [
  { id: "med-1", title: "colours-chant.mp3", kind: "AUDIO" as const },
  { id: "med-2", title: "flashcard-colours.pdf", kind: "PDF" as const },
  { id: "med-3", title: "family-tree.png", kind: "IMAGE" as const },
  { id: "med-4", title: "zoo-animals.mp3", kind: "AUDIO" as const },
];

export function LessonsView() {
  const t = useT();
  const [lessons, setLessons] = useState<StudioLesson[]>(MOCK_LESSONS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_LESSONS[0]?.id ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [mediaPickerOpen, setMediaPickerOpen] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const selected = lessons.find((l) => l.id === selectedId) ?? lessons[0];

  function updateSelected(patch: Partial<StudioLesson>) {
    if (!selected) return;
    setLessons((prev) => prev.map((l) => (l.id === selected.id ? { ...l, ...patch } : l)));
  }

  function handleSaveDraft() {
    if (!selected) return;
    updateSelected({ status: "DRAFT" });
    setBanner(t('Đã lưu nháp bài giảng "{title}".', { title: selected.title }));
  }

  function handleCopyLesson() {
    if (!selected) return;
    const copy: StudioLesson = {
      ...selected,
      id: `les-${Date.now()}`,
      title: `${selected.title} ${t("(Bản sao)")}`,
      status: "DRAFT",
      copiedFromLessonId: selected.id,
    };
    setLessons((prev) => [copy, ...prev]);
    setSelectedId(copy.id);
    setBanner(t("Đã sao chép bài giảng (copied_from_lesson_id = {id}).", { id: selected.id }));
  }

  function attachMedia(item: (typeof SHARED_MEDIA_LIBRARY)[number]) {
    if (!selected) return;
    if (selected.mediaRefs.some((m) => m.id === item.id)) {
      setMediaPickerOpen(false);
      return;
    }
    updateSelected({ mediaRefs: [...selected.mediaRefs, item] });
    setMediaPickerOpen(false);
    setBanner(t('Đã gắn tài nguyên dùng chung "{title}" vào bài giảng.', { title: item.title }));
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-07 · Lesson Builder & Sao chép bài</T>
          </p>
          <h1 className={styles.title}>
            <T>Trình soạn bài giảng</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Lưu nháp, xem trước như học sinh, sao chép bài (copied_from_lesson_id) và sắp xếp hoạt động bằng bàn phím (CMP-20).
            </T>
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={handleCopyLesson} disabled={!selected}>
            <Copy size={16} aria-hidden /> <T>Sao chép bài</T>
          </Button>
          <Button variant="secondary" onClick={() => setPreviewOpen(true)} disabled={!selected}>
            <Eye size={16} aria-hidden /> <T>Xem trước như học sinh</T>
          </Button>
          <Button variant="primary" onClick={handleSaveDraft} disabled={!selected}>
            <Save size={16} aria-hidden /> <T>Lưu nháp</T>
          </Button>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Bài học"), value: lessons.length, icon: BookOpen },
          { label: t("Đã xuất bản"), value: lessons.filter((l) => l.status === "PUBLISHED").length, icon: BadgeCheck },
          { label: t("Hoạt động"), value: lessons.reduce((n, l) => n + l.activities.length, 0), icon: ListChecks },
          { label: t("Tổng thời lượng"), value: t("{n} phút", { n: lessons.reduce((n, l) => n + l.activities.reduce((m, a) => m + a.durationMin, 0), 0) }), icon: Timer },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <div className={styles.grid2}>
        <Card>
          <h2 className={styles.sectionTitle}>
            <T>Danh sách bài giảng</T>
          </h2>
          <div className={styles.stack}>
            {lessons.map((l) => (
              <button
                key={l.id}
                type="button"
                className={`${styles.listItemBtn} ${l.id === selected?.id ? styles.listItemBtnActive : ""}`}
                onClick={() => setSelectedId(l.id)}
              >
                <div>
                  <strong>{l.title}</strong>
                  <div className={styles.muted}>
                    {l.unitTitle}
                    {l.copiedFromLessonId ? ` · ${t("Sao chép từ {id}", { id: l.copiedFromLessonId })}` : ""}
                  </div>
                </div>
                <span
                  className={`${styles.badge} ${
                    l.status === "PUBLISHED" ? styles.badgeSuccess : styles.badgeWarning
                  }`}
                >
                  {l.status}
                </span>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          {selected ? (
            <div className={styles.stack}>
              <h2 className={styles.sectionTitle}>
                <T>Soạn nội dung bài giảng</T>
              </h2>
              <Input
                label={t("Tên bài giảng")}
                value={selected.title}
                onChange={(e) => updateSelected({ title: e.target.value })}
              />
              <Textarea
                label={t("Mục tiêu bài học (objectives)")}
                value={selected.objectives}
                onChange={(e) => updateSelected({ objectives: e.target.value })}
              />

              <div>
                <h3 className={styles.sectionTitle}>
                  <T>Thứ tự hoạt động (WCAG 2.5.7)</T>
                </h3>
                <ReorderControls
                  items={selected.activities}
                  getItemKey={(a) => a.id}
                  getItemLabel={(a) => a.title}
                  onReorder={(next) => updateSelected({ activities: next })}
                  renderItem={(a) => (
                    <div>
                      <strong>{a.title}</strong>
                      <div className={styles.muted}>
                        {a.kind} · <T vars={{ min: a.durationMin }}>{"{min} phút"}</T>
                      </div>
                    </div>
                  )}
                />
              </div>

              <div className={styles.rowBetween}>
                <h3 className={styles.sectionTitle} style={{ margin: 0 }}>
                  <T vars={{ count: selected.mediaRefs.length }}>{"Tài nguyên đính kèm ({count})"}</T>
                </h3>
                <Button variant="outline" onClick={() => setMediaPickerOpen(true)}>
                  <FolderOpen size={16} aria-hidden /> <T>Chọn từ Media</T>
                </Button>
              </div>
              <div className={styles.rowActions}>
                {selected.mediaRefs.map((m) => (
                  <span key={m.id} className={`${styles.badge} ${styles.badgeInfo}`}>
                    {m.kind}: {m.title}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </Card>
      </div>

      <Dialog
        open={mediaPickerOpen}
        onClose={() => setMediaPickerOpen(false)}
        title={t("Chọn tài nguyên dùng chung (/studio/media)")}
        description={t("Gắn tham chiếu media_assets dùng chung, không nhân bản tệp.")}
      >
        <div className={styles.stack}>
          {SHARED_MEDIA_LIBRARY.map((m) => (
            <button
              key={m.id}
              type="button"
              className={styles.listItemBtn}
              onClick={() => attachMedia(m)}
            >
              <span>
                <strong>{m.title}</strong> ({m.kind})
              </span>
              <span className={`${styles.badge} ${styles.badgeNeutral}`}>
                <T>Chọn</T>
              </span>
            </button>
          ))}
        </div>
      </Dialog>

      <StudentPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={selected?.title ?? ""}
        subtitle={t("Mô phỏng giao diện học viên R-S04A-05 · {unit}", { unit: selected?.unitTitle ?? "" })}
      >
        {selected ? (
          <Card tone="mint">
            <p className={styles.muted}>
              <T vars={{ objectives: selected.objectives }}>{"Mục tiêu: {objectives}"}</T>
            </p>
            <ol>
              {selected.activities.map((a) => (
                <li key={a.id}>
                  <strong>{a.title}</strong> ({a.kind} ·{" "}
                  <T vars={{ min: a.durationMin }}>{"{min} phút"}</T>)
                </li>
              ))}
            </ol>
          </Card>
        ) : null}
      </StudentPreviewDialog>
    </div>
  );
}
