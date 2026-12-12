import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ProgramsView } from "@/sites/teacher/views/ProgramsView";

export const metadata: Metadata = { title: "Teacher Studio · Chương trình & Unit" };

export default function ProgramsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có Unit nào"
        emptyMessage="Khóa học này chưa có Unit nào."
      >
        <ProgramsView />
      </StudioStateGate>
    </Suspense>
  );
}
