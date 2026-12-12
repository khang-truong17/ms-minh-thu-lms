import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { TuitionView } from "@/sites/parent/views/TuitionView";

export const metadata: Metadata = {
  title: "Học phí & Thanh toán · Phụ huynh",
};

export default function ParentTuitionPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <TuitionView />
    </Suspense>
  );
}
