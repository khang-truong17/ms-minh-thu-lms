import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ParentsView } from "@/sites/teacher/views/ParentsView";

export const metadata: Metadata = { title: "Teacher Studio · Phụ huynh" };

export default function ParentsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có liên kết phụ huynh"
        emptyMessage="Chưa có liên kết phụ huynh nào khớp bộ lọc."
      >
        <ParentsView />
      </StudioStateGate>
    </Suspense>
  );
}
