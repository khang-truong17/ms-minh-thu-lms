import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { ScheduleView } from "@/sites/parent/views/ScheduleView";

export const metadata: Metadata = {
  title: "Lịch học của con · Phụ huynh",
};

export default function ParentSchedulePage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <ScheduleView />
    </Suspense>
  );
}
