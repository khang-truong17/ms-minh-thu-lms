import type { Metadata } from "next";
import { ScheduleView } from "@/sites/homepage/ScheduleView";

export const metadata: Metadata = {
  title: "Lịch khai giảng",
  description: "Bảng lịch khai giảng các lớp Thiếu nhi, THCS và IELTS.",
};

export default function SchedulePage() {
  return <ScheduleView />;
}
