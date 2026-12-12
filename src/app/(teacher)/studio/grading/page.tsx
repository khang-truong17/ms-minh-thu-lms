import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { GradingView } from "@/sites/teacher/views/GradingView";

export const metadata: Metadata = { title: "Teacher Studio · Chấm điểm & Sổ điểm" };

export default function GradingPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Không có bài nộp chờ chấm"
        emptyMessage="Không có bài nộp nào đang chờ chấm."
      >
        <GradingView />
      </StudioStateGate>
    </Suspense>
  );
}
