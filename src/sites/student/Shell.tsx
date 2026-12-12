"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/shared/components/layout/AppShell";
import { useT } from "@/shared/i18n/I18nProvider";
import { sampleStudent } from "@/sites/student/mock";

/** CMP-S04A-01 StudentShell. Student Mode only; guard S is enforced server-side once auth exists. */
export function StudentShell({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <AppShell
      variant="teen"
      homeHref="/learn/student"
      navLabel="Student Mode"
      user={{ name: sampleStudent.name, initial: sampleStudent.name.split(" ").at(-1)?.[0] ?? "?", role: t("Học sinh") }}
      nav={[
        { href: "/learn/student", label: t("Tổng quan"), exact: true },
        { href: "/learn/student/adventure", label: t("Hành trình") },
        { href: "/learn/student/lessons", label: t("Bài học") },
        { href: "/learn/student/homework", label: t("Bài tập") },
        { href: "/learn/student/exams", label: t("Kiểm tra") },
        { href: "/learn/student/schedule", label: t("Lịch") },
        { href: "/learn/student/messages", label: t("Tin nhắn") },
      ]}
    >
      {children}
    </AppShell>
  );
}
