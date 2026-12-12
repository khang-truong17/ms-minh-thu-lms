import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { LessonsView } from "@/sites/teacher/views/LessonsView";

export const metadata: Metadata = { title: "Teacher Studio · Lesson Builder" };

export default function LessonsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có bài giảng"
        emptyMessage="Chưa có bài giảng nào trong Unit này."
      >
        <LessonsView />
      </StudioStateGate>
    </Suspense>
  );
}
