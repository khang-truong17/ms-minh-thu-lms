"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/shared/components/layout/AppShell";
import { useT } from "@/shared/i18n/I18nProvider";

/** CMP-S04B-01 ParentShell. Read-only mode: no lesson, class-link or submit actions (D-38 assumption). */
export function ParentShell({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <AppShell
      variant="parent"
      homeHref="/learn/parent"
      navLabel="Parent Mode"
      user={{ name: t("Phụ huynh của Minh An"), initial: "P", role: t("Chế độ phụ huynh") }}
      nav={[
        { href: "/learn/parent", label: t("Tổng quan"), exact: true },
        { href: "/learn/parent/schedule", label: t("Lịch") },
        { href: "/learn/parent/attendance", label: t("Điểm danh") },
        { href: "/learn/parent/homework", label: t("Bài tập") },
        { href: "/learn/parent/results", label: t("Kết quả") },
        { href: "/learn/parent/progress", label: t("Tiến bộ") },
        { href: "/learn/parent/reports", label: t("Báo cáo") },
        { href: "/learn/parent/tuition", label: t("Học phí") },
        { href: "/learn/parent/messages", label: t("Tin nhắn") },
      ]}
    >
      {children}
    </AppShell>
  );
}
