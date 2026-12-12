import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { SettingsView } from "@/sites/teacher/views/SettingsView";

export const metadata: Metadata = { title: "Teacher Studio · Cài đặt, Sao lưu & Audit" };

export default function SettingsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có bản sao lưu hoặc nhật ký"
        emptyMessage="Chưa có bản sao lưu hoặc nhật ký nào khớp bộ lọc."
      >
        <SettingsView />
      </StudioStateGate>
    </Suspense>
  );
}
