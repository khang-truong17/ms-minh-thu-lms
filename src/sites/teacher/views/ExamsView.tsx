"use client";

import { Award, BadgeCheck, Copy, Eye, GraduationCap, ListChecks, Save } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { Input } from "@/shared/components/ui/Input";
import { ReorderControls } from "@/shared/components/ui/ReorderControls";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { StudentPreviewDialog } from "../components/StudentPreviewDialog";
import { MOCK_EXAMS, type StudioExam } from "../mock";
import styles from "../studio.module.css";

export function ExamsView() {
  const t = useT();
  const [exams, setExams] = useState<StudioExam[]>(MOCK_EXAMS);
  const [selectedId, setSelectedId] = useState<string>(MOCK_EXAMS[0]?.id ?? "");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);

  const selected = exams.find((e) => e.id === selectedId) ?? exams[0];

  function updateSelected(patch: Partial<StudioExam>) {
    if (!selected) return;
    setExams((prev) => prev.map((e) => (e.id === selected.id ? { ...e, ...patch } : e)));
  }

  function handleCopy() {
    if (!selected) return;
    const copy: StudioExam = {
      ...selected,
      id: `exm-${Date.now()}`,
      title: `${selected.title} ${t("(Bản sao)")}`,
      status: "DRAFT",
      versionNo: 1,
    };
    setExams((prev) => [copy, ...prev]);
    setSelectedId(copy.id);
    setBanner(t('Đã sao chép đề "{title}" sang bản nháp mới.', { title: selected.title }));
  }

  function handlePublish() {
    if (!selected) return;
    const nextVer = selected.versionNo + 1;
    updateSelected({ status: "PUBLISHED", versionNo: nextVer });
    setPublishOpen(false);
    setBanner(
      t('Đã xuất bản đề "{title}" (assessment_versions v{version} bất biến).', {
        title: selected.title,
        version: nextVer,
      }),
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-09 · Exam Builder</T>
          </p>
          <h1 className={styles.title}>
            <T>Trình tạo đề kiểm tra & IELTS Mock</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Hỗ trợ QUIZ, EXAM, IELTS_MOCK (ielts_conversion_ref), PLACEMENT và sắp xếp câu hỏi bằng bàn phím (WCAG 2.5.7).
            </T>
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={handleCopy} disabled={!selected}>
            <Copy size={16} aria-hidden /> <T>Sao chép đề</T>
          </Button>
          <Button variant="secondary" onClick={() => setPreviewOpen(true)} disabled={!selected}>
            <Eye size={16} aria-hidden /> <T>Xem trước như học sinh</T>
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              updateSelected({ status: "DRAFT" });
              setBanner(t('Đã lưu nháp đề "{title}".', { title: selected?.title ?? "" }));
            }}
            disabled={!selected}
          >
            <Save size={16} aria-hidden /> <T>Lưu nháp</T>
          </Button>
          <Button variant="primary" onClick={() => setPublishOpen(true)} disabled={!selected}>
            <T>Xuất bản đề</T>
          </Button>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Đề kiểm tra"), value: exams.length, icon: Award },
          { label: t("Đã xuất bản"), value: exams.filter((e) => e.status === "PUBLISHED").length, icon: BadgeCheck },
          { label: t("Câu hỏi"), value: exams.reduce((n, e) => n + e.items.length, 0), icon: ListChecks },
          { label: t("Đề thi thử IELTS"), value: exams.filter((e) => e.kind === "IELTS_MOCK").length, icon: GraduationCap },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <div className={styles.grid2}>
        <Card>
          <h2 className={styles.sectionTitle}>
            <T>Danh sách đề kiểm tra</T>
          </h2>
          <div className={styles.stack}>
            {exams.map((ex) => (
              <button
                key={ex.id}
                type="button"
                className={`${styles.listItemBtn} ${ex.id === selected?.id ? styles.listItemBtnActive : ""}`}
                onClick={() => setSelectedId(ex.id)}
              >
                <div>
                  <strong>{ex.title}</strong>
                  <div className={styles.muted}>
                    {ex.kind} · <T vars={{ min: Math.round(ex.timeLimitSec / 60) }}>{"{min} phút"}</T> · v
                    {ex.versionNo}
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
          {selected ? (
            <div className={styles.stack}>
              <h2 className={styles.sectionTitle}>
                <T>Cấu hình đề thi</T>
              </h2>
              <Input
                label={t("Tên đề kiểm tra")}
                value={selected.title}
                onChange={(e) => updateSelected({ title: e.target.value })}
              />
              <div className={styles.formGrid}>
                <Input
                  label={t("Thời gian làm bài (giây)")}
                  type="number"
                  value={String(selected.timeLimitSec)}
                  onChange={(e) => updateSelected({ timeLimitSec: Number(e.target.value) || 900 })}
                />
                <Input
                  label={t("Số lần làm tối đa")}
                  type="number"
                  value={String(selected.attemptLimit)}
                  onChange={(e) => updateSelected({ attemptLimit: Number(e.target.value) || 1 })}
                />
                {selected.kind === "IELTS_MOCK" ? (
                  <div className={styles.fullSpan}>
                    <Input
                      label={t("Bảng quy đổi điểm IELTS (ielts_conversion_ref)")}
                      value={selected.ieltsConversionRef ?? ""}
                      onChange={(e) => updateSelected({ ieltsConversionRef: e.target.value })}
                    />
                  </div>
                ) : null}
              </div>

              <div>
                <h3 className={styles.sectionTitle}>
                  <T>Cấu trúc phần thi & câu hỏi (WCAG 2.5.7)</T>
                </h3>
                <ReorderControls
                  items={selected.items}
                  getItemKey={(i) => i.id}
                  getItemLabel={(i) => i.prompt}
                  onReorder={(next) => updateSelected({ items: next })}
                  renderItem={(i) => (
                    <div>
                      <strong>
                        [{i.section}] {i.prompt}
                      </strong>
                      <div className={styles.muted}>
                        <T vars={{ weight: i.weight }}>{"Trọng số: {weight} điểm"}</T>
                      </div>
                    </div>
                  )}
                />
              </div>
            </div>
          ) : null}
        </Card>
      </div>

      <StudentPreviewDialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={selected?.title ?? ""}
        subtitle={t("Bố cục phòng thi R-S04A-12 (tắt toàn bộ animation)")}
      >
        {selected ? (
          <Card>
            <p>
              <strong>
                <T>Loại:</T>
              </strong>{" "}
              {selected.kind} ·{" "}
              <strong>
                <T>Thời gian:</T>
              </strong>{" "}
              <T vars={{ min: Math.round(selected.timeLimitSec / 60) }}>{"{min} phút"}</T>
            </p>
            <ol>
              {selected.items.map((i) => (
                <li key={i.id}>
                  {i.section}: {i.prompt} ({i.weight}
                  <T>đ</T>)
                </li>
              ))}
            </ol>
          </Card>
        ) : null}
      </StudentPreviewDialog>

      <ConfirmDialog
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        onConfirm={handlePublish}
        title={t("Xuất bản đề kiểm tra")}
        description={
          selected
            ? t(
                'Xuất bản "{title}" thành assessment_versions v{version}? Phiên bản đã xuất bản sẽ bất biến để đảm bảo công bằng cho học viên đã thi.',
                { title: selected.title, version: selected.versionNo + 1 },
              )
            : ""
        }
        confirmLabel={t("Xuất bản đề")}
      />
    </div>
  );
}
