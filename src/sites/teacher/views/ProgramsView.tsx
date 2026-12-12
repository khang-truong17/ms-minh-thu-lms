"use client";

import { BadgeCheck, BookOpen, Layers, ListOrdered, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { Dialog } from "@/shared/components/ui/Dialog";
import { Input } from "@/shared/components/ui/Input";
import { ReorderControls } from "@/shared/components/ui/ReorderControls";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { MOCK_COURSES, type ProgramCourse, type ProgramUnit } from "../mock";
import styles from "../studio.module.css";

const STATION_LABEL: Record<ProgramUnit["stationKind"], string> = {
  UNIT: "Trạm bài học (UNIT)",
  MIDTERM_CAMP: "Trạm nghỉ giữa kỳ (MIDTERM_CAMP)",
  SUMMIT_EXAM: "Đỉnh núi cuối kỳ (SUMMIT_EXAM)",
};

export function ProgramsView() {
  const t = useT();
  const [courses, setCourses] = useState<ProgramCourse[]>(MOCK_COURSES);
  const [selectedId, setSelectedId] = useState<string>(MOCK_COURSES[0]?.id ?? "");
  const [addOpen, setAddOpen] = useState(false);
  const [publishOpen, setPublishOpen] = useState(false);
  const [newUnitTitle, setNewUnitTitle] = useState("");
  const [newStationKind, setNewStationKind] = useState<ProgramUnit["stationKind"]>("UNIT");
  const [banner, setBanner] = useState<string | null>(null);

  const selectedCourse = courses.find((c) => c.id === selectedId) ?? courses[0];

  function handleReorderUnits(nextUnits: ProgramUnit[]) {
    if (!selectedCourse) return;
    const reindexed = nextUnits.map((u, idx) => ({ ...u, position: idx + 1 }));
    setCourses((prev) =>
      prev.map((c) => (c.id === selectedCourse.id ? { ...c, units: reindexed, versionStatus: "DRAFT" } : c)),
    );
    setBanner(t("Đã cập nhật thứ tự Unit (ánh xạ sang bản đồ Hành trình T-022)."));
  }

  function handleAddUnit() {
    if (!selectedCourse || !newUnitTitle.trim()) return;
    const nextUnit: ProgramUnit = {
      id: `u-${Date.now()}`,
      position: selectedCourse.units.length + 1,
      title: newUnitTitle.trim(),
      stationKind: newStationKind,
      lessonCount: 0,
    };
    setCourses((prev) =>
      prev.map((c) =>
        c.id === selectedCourse.id
          ? { ...c, units: [...c.units, nextUnit], versionStatus: "DRAFT" }
          : c,
      ),
    );
    setNewUnitTitle("");
    setAddOpen(false);
    setBanner(t('Đã thêm "{title}" vào bản nháp khóa học.', { title: nextUnit.title }));
  }

  function handlePublishVersion() {
    if (!selectedCourse) return;
    const nextVer = selectedCourse.versionNo + 1;
    setCourses((prev) =>
      prev.map((c) =>
        c.id === selectedCourse.id
          ? { ...c, versionNo: nextVer, versionStatus: "PUBLISHED" }
          : c,
      ),
    );
    setPublishOpen(false);
    setBanner(
      t(
        'Đã xuất bản phiên bản mới v{version} cho "{title}". Lớp đang chạy giữ phiên bản cũ cho tới khi cô Thư chuyển.',
        { version: nextVer, title: selectedCourse.title },
      ),
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-06 · Chương trình, Khóa học & Unit</T>
          </p>
          <h1 className={styles.title}>
            <T>Cây Chương trình & Trạm Hành trình</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Mỗi Unit ánh xạ thành 1 trạm trên bản đồ Hành trình (T-022); hỗ trợ sắp xếp 100% bằng bàn phím (WCAG 2.5.7).
            </T>
          </p>
        </div>
        <div className={styles.headerActions}>
          <Button variant="outline" onClick={() => setAddOpen(true)}>
            <Plus size={16} aria-hidden /> <T>Thêm Unit</T>
          </Button>
          <Button variant="primary" onClick={() => setPublishOpen(true)}>
            <T>Xuất bản phiên bản</T>
          </Button>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Khóa học"), value: courses.length, icon: Layers },
          { label: t("Đã xuất bản"), value: courses.filter((c) => c.versionStatus === "PUBLISHED").length, icon: BadgeCheck },
          { label: t("Unit"), value: courses.reduce((n, c) => n + c.units.length, 0), icon: ListOrdered },
          { label: t("Bài học"), value: courses.reduce((n, c) => n + c.units.reduce((m, u) => m + u.lessonCount, 0), 0), icon: BookOpen },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <div className={styles.grid2}>
        <Card>
          <h2 className={styles.sectionTitle}>
            <T>3 Chương trình & Khóa học</T>
          </h2>
          <div className={styles.stack}>
            {courses.map((c) => {
              const active = c.id === selectedCourse?.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`${styles.listItemBtn} ${active ? styles.listItemBtnActive : ""}`}
                  onClick={() => setSelectedId(c.id)}
                >
                  <div>
                    <strong>{c.title}</strong>
                    <div className={styles.muted}>
                      {c.program} · <T vars={{ version: c.versionNo }}>{"Phiên bản v{version}"}</T> ·{" "}
                      <T vars={{ count: c.units.length }}>{"{count} trạm"}</T>
                    </div>
                  </div>
                  <span
                    className={`${styles.badge} ${
                      c.versionStatus === "PUBLISHED" ? styles.badgeSuccess : styles.badgeWarning
                    }`}
                  >
                    {c.versionStatus}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>

        <Card>
          {selectedCourse ? (
            <div className={styles.stack}>
              <div className={styles.rowBetween}>
                <h2 className={styles.sectionTitle}>
                  <T vars={{ program: selectedCourse.program, version: selectedCourse.versionNo }}>{"Cây Unit → Trạm Hành trình ({program} · v{version})"}</T>
                </h2>
                <span className={`${styles.badge} ${styles.badgeInfo}`}>
                  {selectedCourse.versionStatus}
                </span>
              </div>

              <ReorderControls
                items={selectedCourse.units}
                getItemKey={(u) => u.id}
                getItemLabel={(u) => u.title}
                onReorder={handleReorderUnits}
                ariaLabel={t("Thứ tự Unit trong khóa học")}
                renderItem={(u) => (
                  <div>
                    <strong>
                      <T vars={{ pos: u.position, title: u.title }}>{"Trạm {pos}: {title}"}</T>
                    </strong>
                    <div className={styles.muted}>
                      {t(STATION_LABEL[u.stationKind])} ·{" "}
                      <T vars={{ count: u.lessonCount }}>{"{count} bài giảng"}</T>
                    </div>
                  </div>
                )}
              />
            </div>
          ) : null}
        </Card>
      </div>

      <Dialog
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title={t("Thêm Unit / Trạm mới")}
        footer={
          <>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              <T>Hủy</T>
            </Button>
            <Button variant="primary" onClick={handleAddUnit} disabled={!newUnitTitle.trim()}>
              <T>Thêm vào khóa học</T>
            </Button>
          </>
        }
      >
        <div className={styles.stack}>
          <Input
            label={t("Tên Unit")}
            placeholder={t("VD: Unit 3: Food & Drinks")}
            value={newUnitTitle}
            onChange={(e) => setNewUnitTitle(e.target.value)}
            required
          />
          <div>
            <label className={styles.muted} htmlFor="unit-station-kind">
              <T>Loại trạm trên bản đồ Hành trình</T>
            </label>
            <select
              id="unit-station-kind"
              className={styles.filterSelect}
              style={{ width: "100%" }}
              value={newStationKind}
              onChange={(e) => setNewStationKind(e.target.value as ProgramUnit["stationKind"])}
            >
              <option value="UNIT">{t("UNIT (Trạm bài học)")}</option>
              <option value="MIDTERM_CAMP">{t("MIDTERM_CAMP (Trạm nghỉ giữa kỳ)")}</option>
              <option value="SUMMIT_EXAM">{t("SUMMIT_EXAM (Đỉnh núi cuối kỳ)")}</option>
            </select>
          </div>
        </div>
      </Dialog>

      <ConfirmDialog
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        onConfirm={handlePublishVersion}
        title={t("Xuất bản phiên bản khóa học mới")}
        description={
          selectedCourse
            ? t(
                'Tạo course_versions v{version} (PUBLISHED) cho "{title}"? Các lớp đang chạy vẫn giữ phiên bản cũ cho tới khi cô Thư chuyển.',
                { version: selectedCourse.versionNo + 1, title: selectedCourse.title },
              )
            : ""
        }
        confirmLabel={t("Xuất bản")}
      />
    </div>
  );
}
