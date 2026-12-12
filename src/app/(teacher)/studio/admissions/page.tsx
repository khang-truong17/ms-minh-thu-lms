import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { AdmissionsView } from "@/sites/teacher/views/AdmissionsView";

export const metadata: Metadata = { title: "Teacher Studio · Tuyển sinh" };

export default function AdmissionsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có hồ sơ tuyển sinh"
        emptyMessage="Không có hồ sơ tuyển sinh nào trong mục này."
      >
        <AdmissionsView />
      </StudioStateGate>
    </Suspense>
  );
}
