import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { ProgressView } from "@/sites/parent/views/ProgressView";

export const metadata: Metadata = {
  title: "Biểu đồ tiến bộ · Phụ huynh",
};

export default function ParentProgressPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <ProgressView />
    </Suspense>
  );
}
