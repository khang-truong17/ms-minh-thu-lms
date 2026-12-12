import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ExercisesView } from "@/sites/teacher/views/ExercisesView";

export const metadata: Metadata = { title: "Teacher Studio · Bài tập & Câu hỏi" };

export default function ExercisesPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Ngân hàng câu hỏi trống"
        emptyMessage="Ngân hàng câu hỏi chưa có mục nào khớp bộ lọc."
      >
        <ExercisesView />
      </StudioStateGate>
    </Suspense>
  );
}
