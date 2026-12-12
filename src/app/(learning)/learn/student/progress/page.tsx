import type { Metadata } from "next";
import { ProgressView } from "@/sites/student/exams/ProgressView";

export const metadata: Metadata = { title: "Kết quả & Tiến độ" };

export default function StudentProgressPage() {
  return <ProgressView />;
}
