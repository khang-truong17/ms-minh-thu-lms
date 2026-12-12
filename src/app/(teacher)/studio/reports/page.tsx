import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { ReportsView } from "@/sites/teacher/views/ReportsView";

export const metadata: Metadata = { title: "Teacher Studio · Báo cáo & Excel/PDF" };

export default function ReportsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có báo cáo nào"
        emptyMessage="Chưa có báo cáo nào được tạo."
      >
        <ReportsView />
      </StudioStateGate>
    </Suspense>
  );
}
