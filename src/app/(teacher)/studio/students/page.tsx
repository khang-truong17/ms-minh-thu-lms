import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { StudentsView } from "@/sites/teacher/views/StudentsView";

export const metadata: Metadata = { title: "Teacher Studio · Học viên" };

export default function StudentsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có học viên"
        emptyMessage="Chưa có học viên nào khớp bộ lọc."
      >
        <StudentsView />
      </StudioStateGate>
    </Suspense>
  );
}
