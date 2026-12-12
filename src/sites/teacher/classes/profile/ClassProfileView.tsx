"use client";

import { useState } from "react";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import {
  MOCK_ATTENDANCE_BY_SESSION,
  MOCK_OBLIGATIONS,
  MOCK_SESSIONS,
  MOCK_STUDENTS,
  MOCK_SUBMISSIONS,
  SAMPLE_TODAY,
  type StudioClass,
} from "../../mock";
import { ClassFormDialog } from "../ClassFormDialog";
import { classFacts, lifecycleStage } from "../classModel";
import styles from "../classes.module.css";
import { ClassAttendanceSection } from "./ClassAttendanceSection";
import { ClassCurriculumSection } from "./ClassCurriculumSection";
import { ClassLifecycle } from "./ClassLifecycle";
import { ClassParentsSection } from "./ClassParentsSection";
import { ClassProfileHeader } from "./ClassProfileHeader";
import { ClassRosterSection } from "./ClassRosterSection";
import { ClassScheduleSection } from "./ClassScheduleSection";
import { ClassTuitionSection } from "./ClassTuitionSection";
import { ClassWorkSection } from "./ClassWorkSection";

const CLASS_DATA = {
  sessions: MOCK_SESSIONS,
  attendanceBySession: MOCK_ATTENDANCE_BY_SESSION,
  students: MOCK_STUDENTS,
  submissions: MOCK_SUBMISSIONS,
  obligations: MOCK_OBLIGATIONS,
};

export function ClassProfileView({
  initialClass,
  embedded = false,
}: {
  initialClass: StudioClass;
  /** Rendered inside the morph sheet on the tiles page: the sheet shows the title, so no breadcrumb or h1. */
  embedded?: boolean;
}) {
  const t = useT();
  const [cls, setCls] = useState<StudioClass & { cancelled?: boolean }>(initialClass);
  const [editOpen, setEditOpen] = useState(false);
  const [tab, setTab] = useState("overview");

  const stage = cls.cancelled ? "CANCELLED" : lifecycleStage(cls, SAMPLE_TODAY);
  const facts = classFacts(cls, CLASS_DATA, SAMPLE_TODAY);
  const showAttendance = stage !== "PLANNED" && stage !== "ENROLLING";

  // Simplified (owner, 2026-12-10): 5 tabs instead of 8 stacked sections; each tab still renders the separate section components.
  const tabs: TabItem[] = [
    {
      value: "overview",
      label: t("Tổng quan"),
      content: (
        <ClassLifecycle
          cls={cls}
          stage={stage}
          facts={facts}
          onTransition={(next) => {
            if (next === "CANCELLED") setCls((prev) => ({ ...prev, cancelled: true }));
            else setCls((prev) => ({ ...prev, status: next, cancelled: false }));
          }}
        />
      ),
    },
    ...(showAttendance
      ? [{ value: "attendance", label: t("Điểm danh"), content: <ClassAttendanceSection cls={cls} facts={facts} /> }]
      : []),
    {
      value: "students",
      label: t("Học viên"),
      content: (
        <div className={styles.tabStack}>
          <ClassRosterSection facts={facts} />
          <ClassParentsSection facts={facts} />
        </div>
      ),
    },
    {
      value: "schedule",
      label: t("Lịch & chương trình"),
      content: (
        <div className={styles.tabStack}>
          <ClassScheduleSection facts={facts} />
          <ClassCurriculumSection cls={cls} stage={stage} />
        </div>
      ),
    },
    {
      value: "money",
      label: t("Bài tập & học phí"),
      content: (
        <div className={styles.tabStack}>
          <ClassWorkSection cls={cls} facts={facts} />
          <ClassTuitionSection cls={cls} />
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>

      <ClassProfileHeader
        cls={cls}
        stage={stage}
        facts={facts}
        onEdit={() => setEditOpen(true)}
        onAttendance={() => setTab("attendance")}
        embedded={embedded}
      />

      <Tabs
        items={tabs}
        value={tabs.some((x) => x.value === tab) ? tab : "overview"}
        onValueChange={setTab}
        ariaLabel={t("Mục trong hồ sơ lớp")}
      />

      <ClassFormDialog
        open={editOpen}
        initial={cls}
        onClose={() => setEditOpen(false)}
        onSave={(updated) => {
          setCls(updated);
          setEditOpen(false);
        }}
      />

    </div>
  );
}
