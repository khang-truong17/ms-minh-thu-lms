import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { AttendanceView } from "@/sites/parent/views/AttendanceView";

export const metadata: Metadata = {
  title: "Điểm danh · Phụ huynh",
};

export default function ParentAttendancePage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <AttendanceView />
    </Suspense>
  );
}
