import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { ReportsView } from "@/sites/parent/views/ReportsView";

export const metadata: Metadata = {
  title: "Báo cáo định kỳ · Phụ huynh",
};

export default function ParentReportsPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <ReportsView />
    </Suspense>
  );
}
