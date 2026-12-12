import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ScheduleView } from "@/sites/teacher/views/ScheduleView";

export const metadata: Metadata = { title: "Teacher Studio · Lịch dạy" };

export default function SchedulePage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có buổi học"
        emptyMessage="Chưa có buổi học nào trong khoảng thời gian này."
      >
        <ScheduleView />
      </StudioStateGate>
    </Suspense>
  );
}
