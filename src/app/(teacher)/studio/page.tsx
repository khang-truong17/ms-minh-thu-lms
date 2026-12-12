import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { DashboardView } from "@/sites/teacher/views/DashboardView";

export const metadata: Metadata = { title: "Teacher Studio · Tổng quan" };

export default function StudioDashboardPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Hôm nay chưa có việc tồn đọng"
        emptyMessage="Hôm nay chưa có việc tồn đọng. Cô có thể bắt đầu soạn bài giảng mới."
        emptyActionLabel="Soạn bài giảng mới"
        emptyActionHref="/studio/lessons"
      >
        <DashboardView />
      </StudioStateGate>
    </Suspense>
  );
}
