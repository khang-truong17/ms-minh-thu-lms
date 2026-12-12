"use client";

import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { FormatBadge } from "./formats/FormatKit";
import { ClassCalendar } from "./calendar/ClassCalendar";
import { HomepageStateGate } from "./HomepageStateGate";
import { CLASSES, type ClassItem, type ProgramSlug } from "./mock";
import styles from "./Homepage.module.css";

function ScheduleTable({ rows }: { rows: readonly ClassItem[] }) {
  const t = useT();
  const columns: readonly DataTableColumn<ClassItem>[] = [
    {
      key: "name",
      header: t("Lớp học"),
      mobileLabel: t("Lớp học"),
      sortValue: (row) => t(row.name),
      cell: (row) => (
        <Link href={`/classes/${row.slug}`} className={styles.strongLink}>
          <T>{row.name}</T>
        </Link>
      ),
    },
    {
      key: "programName",
      header: t("Chương trình"),
      mobileLabel: t("Chương trình"),
      sortValue: (row) => t(row.programName),
      cell: (row) => <T>{row.programName}</T>,
    },
    {
      key: "format",
      header: t("Hình thức"),
      mobileLabel: t("Hình thức"),
      sortValue: (row) => row.format,
      cell: (row) => <FormatBadge format={row.format} size="sm" />,
    },
    {
      key: "schedule",
      header: t("Lịch học"),
      mobileLabel: t("Lịch học"),
      cell: (row) => <T>{row.schedule}</T>,
    },
    {
      key: "seats",
      header: t("Sĩ số"),
      mobileLabel: t("Sĩ số"),
      cell: (row) => `${row.seatsTaken}/${row.seatsTotal}`,
    },
    {
      key: "action",
      header: t("Ghi danh"),
      mobileLabel: t("Ghi danh"),
      cell: (row) => (
        <ButtonLink href={`/admissions/enroll?classId=${row.id}`} variant="accentSky">
          <T>Đăng ký</T>
        </ButtonLink>
      ),
    },
  ];

  if (rows.length === 0) {
    return (
      <EmptyState
        mascot="mimi"
        title={t("Chưa có lịch khai giảng phù hợp")}
        message={t("Hiện chưa có lịch mở cho nhóm này. Bạn hãy đăng ký tư vấn để cô Minh Thư sắp xếp lớp mới.")}
        actionLabel={t("Đăng ký tư vấn")}
        actionHref="/admissions/consultation"
      />
    );
  }

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowKey={(row) => row.id}
      caption={t("Lịch khai giảng các lớp tiếng Anh cô Minh Thư")}
    />
  );
}

export function ScheduleView() {
  const t = useT();
  const filters: readonly { value: "all" | ProgramSlug; label: string }[] = [
    { value: "all", label: "Tất cả" },
    { value: "kids", label: "Thiếu nhi" },
    { value: "secondary", label: "THCS" },
    { value: "ielts", label: "IELTS" },
  ];

  const items: TabItem[] = filters.map((f) => ({
    value: f.value,
    label: t(f.label),
    content: (
      <ScheduleTable
        rows={f.value === "all" ? CLASSES : CLASSES.filter((c) => c.programSlug === f.value)}
      />
    ),
  }));

  return (
    <HomepageStateGate
      emptyTitle="Chưa có lịch khai giảng"
      emptyMessage="Hiện chưa có lịch khai giảng nào được công bố."
      emptyCtaLabel="Đăng ký tư vấn"
      emptyCtaHref="/admissions/consultation"
    >
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}><T>Lớp & Lịch học</T></p>
            <h1 className={styles.pageTitle}><T>Lịch khai giảng & Sĩ số lớp</T></h1>
            <p className={styles.pageLead}>
              <T>Chọn nhóm chương trình để lọc lịch học phù hợp. Nhấn vào tên lớp để xem chi tiết học phí và lộ trình.</T>
            </p>
          </div>
          <SampleDataBadge />
        </div>

        <section className={styles.section} aria-labelledby="sch-week-title">
          <div className={styles.sectionHeader}>
            <h2 id="sch-week-title" className={styles.sectionTitle}><T>Lịch học</T></h2>
            <Link href="/classes" className={styles.strongLink}>
              <T>3 hình thức khác nhau thế nào?</T>
            </Link>
          </div>
          <p className={styles.mutedText} style={{ margin: 0 }}>
            <T>Mỗi màu là một hình thức học. Bấm vào buổi học để xem chi tiết, đăng ký hoặc thêm vào lịch của bạn.</T>
          </p>
          <ClassCalendar classes={CLASSES} />
        </section>

        <section className={styles.section} aria-labelledby="sch-table-title">
          <h2 id="sch-table-title" className={styles.sectionTitle}><T>Bảng lịch khai giảng</T></h2>
          <Card tone="sky">
            <Tabs items={items} ariaLabel={t("Lọc lịch khai giảng theo chương trình")} />
          </Card>
        </section>
      </div>
    </HomepageStateGate>
  );
}
