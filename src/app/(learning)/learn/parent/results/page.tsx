import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { ResultsView } from "@/sites/parent/views/ResultsView";

export const metadata: Metadata = {
  title: "Kết quả & Nhận xét · Phụ huynh",
};

export default function ParentResultsPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <ResultsView />
    </Suspense>
  );
}
