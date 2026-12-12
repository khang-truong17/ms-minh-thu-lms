"use client";

import { BookOpen, CalendarCheck, Columns3, Globe, LayoutGrid, Plus, School, Table, Users } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { MOCK_CLASSES, type StudioClass } from "../mock";
import studioStyles from "../studio.module.css";
import { ClassFormDialog } from "./ClassFormDialog";
import { ClassListTab } from "./ClassListTab";
import { ClassTilesView } from "./ClassTilesView";
import { LifecycleBoard } from "./LifecycleBoard";
import { TodayTab } from "./TodayTab";
import styles from "./classes.module.css";

type ViewKey = "tiles" | "today" | "lifecycle" | "list";

function parseView(v: string | null): ViewKey {
  if (v === "today" || v === "lifecycle" || v === "list" || v === "tiles") return v;
  return "tiles";
}

export function ClassManagementView() {
  const t = useT();
  const searchParams = useSearchParams();
  const [classes, setClasses] = useState<StudioClass[]>(MOCK_CLASSES);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [banner, setBanner] = useState<string | null>(null);
  const [pickedView, setPickedView] = useState<ViewKey | null>(null);

  const activeView = pickedView ?? parseView(searchParams.get("view"));

  function handleSaveNew(created: StudioClass) {
    setClasses((prev) => [created, ...prev]);
    setDialogOpen(false);
    setBanner(
      created.listedPublicly
        ? t("Đã lưu lớp {code} (sĩ số {capacity}) và bật hiển thị trên Lịch khai giảng.", {
            code: created.code,
            capacity: created.capacity,
          })
        : t("Đã lưu lớp {code} (sĩ số {capacity}).", {
            code: created.code,
            capacity: created.capacity,
          }),
    );
  }

  const tabs: TabItem[] = [
    {
      value: "tiles",
      label: (
        <>
          <LayoutGrid size={16} aria-hidden="true" /> <T>Ô lớp</T>
        </>
      ),
      content: <ClassTilesView classes={classes} onCreateNew={() => setDialogOpen(true)} />,
    },
    {
      value: "today",
      label: (
        <>
          <CalendarCheck size={16} aria-hidden="true" /> <T>Hôm nay</T>
        </>
      ),
      content: <TodayTab />,
    },
    {
      value: "lifecycle",
      label: (
        <>
          <Columns3 size={16} aria-hidden="true" /> <T>Vòng đời</T>
        </>
      ),
      content: <LifecycleBoard classes={classes} />,
    },
    {
      value: "list",
      label: (
        <>
          <Table size={16} aria-hidden="true" /> <T>Bảng</T>
        </>
      ),
      content: <ClassListTab classes={classes} onCreateNew={() => setDialogOpen(true)} />,
    },
  ];

  return (
    <div className={styles.page}>
      <header className={studioStyles.pageHeader}>
        <div>
          <h1 className={studioStyles.title}>
            <T>Quản lý lớp học</T>
          </h1>
          <p className={studioStyles.subtitle}>
            <T>Điểm danh buổi hôm nay, theo dõi từng lớp từ lúc dự kiến tới khi tốt nghiệp.</T>
          </p>
        </div>
        <Button variant="primary" onClick={() => setDialogOpen(true)}>
          <Plus size={16} aria-hidden="true" /> <T>Tạo lớp mới</T>
        </Button>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Tổng lớp"), value: classes.length, icon: School },
          { label: t("Đang học"), value: classes.filter((c) => c.status === "RUNNING").length, icon: BookOpen },
          { label: t("Sĩ số / chỗ"), value: `${classes.reduce((n, c) => n + c.enrolled, 0)}/${classes.reduce((n, c) => n + c.capacity, 0)}`, icon: Users },
          { label: t("Hiển thị công khai"), value: classes.filter((c) => c.listedPublicly).length, icon: Globe },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <Tabs
        items={tabs}
        value={activeView}
        onValueChange={(next) => {
          const v = parseView(next);
          setPickedView(v);
          window.history.replaceState(null, "", `?view=${v}`);
        }}
        ariaLabel={t("Chế độ xem quản lý lớp học")}
      />

      <ClassFormDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSave={handleSaveNew}
      />
    </div>
  );
}
