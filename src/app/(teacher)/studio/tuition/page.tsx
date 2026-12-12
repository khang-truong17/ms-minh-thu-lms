import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { TuitionView } from "@/sites/teacher/views/TuitionView";

export const metadata: Metadata = { title: "Teacher Studio · Học phí & REVIEW" };

export default function TuitionPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Không có giao dịch chờ rà soát"
        emptyMessage="Không có giao dịch nào đang chờ xác nhận hoặc rà soát."
      >
        <TuitionView />
      </StudioStateGate>
    </Suspense>
  );
}
