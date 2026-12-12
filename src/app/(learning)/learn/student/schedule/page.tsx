import type { Metadata } from "next";
import { ScheduleView } from "@/sites/student/core/ScheduleView";

export const metadata: Metadata = { title: "Lịch học & Lịch kiểm tra" };

export default function StudentSchedulePage() {
  return <ScheduleView />;
}
