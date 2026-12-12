import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ExamsView } from "@/sites/teacher/views/ExamsView";

export const metadata: Metadata = { title: "Teacher Studio · Exam Builder" };

export default function ExamsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có đề kiểm tra"
        emptyMessage="Chưa có đề kiểm tra nào."
      >
        <ExamsView />
      </StudioStateGate>
    </Suspense>
  );
}
