import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { ScheduleRequestsView } from "@/sites/parent/views/ScheduleRequestsView";

export const metadata: Metadata = {
  title: "Xin nghỉ, đổi lịch (V1.5) · Phụ huynh",
};

export default function ParentScheduleRequestsPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <ScheduleRequestsView />
    </Suspense>
  );
}
