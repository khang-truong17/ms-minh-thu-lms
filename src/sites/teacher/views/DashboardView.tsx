"use client";

import { ArrowRight, BookOpen, CalendarCheck } from "lucide-react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { DashboardCharts } from "../dashboard/DashboardCharts";
import { DashboardHero } from "../dashboard/DashboardHero";
import { OpsCards } from "../dashboard/OpsCards";
import styles from "../studio.module.css";

export function DashboardView() {
  const t = useT();

  return (
    <div className={styles.page}>
      <DashboardHero />

      <OpsCards />

      <DashboardCharts />

      <section aria-label={t("Lối tắt thao tác nhanh")}>
        <Card>
          <h2 className={styles.sectionTitle}>
            <T>Lối tắt nhanh</T>
          </h2>
          <div className={styles.shortcutGrid}>
            <ButtonLink href="/studio/classes?view=today" variant="accent">
              <CalendarCheck size={16} aria-hidden /> <T>Điểm danh hôm nay</T>
            </ButtonLink>
            <ButtonLink href="/studio/lessons" variant="secondary">
              <BookOpen size={16} aria-hidden /> <T>Tạo bài giảng mới</T>
            </ButtonLink>
            <ButtonLink href="/studio/programs" variant="accent">
              <ArrowRight size={16} aria-hidden /> <T>Chương trình & Unit</T>
            </ButtonLink>
            <ButtonLink href="/studio/reports" variant="accentSky">
              <ArrowRight size={16} aria-hidden /> <T>Báo cáo & Excel/PDF</T>
            </ButtonLink>
          </div>
        </Card>
      </section>

    </div>
  );
}
