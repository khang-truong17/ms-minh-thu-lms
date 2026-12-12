import type { Metadata } from "next";
import { ExamsListView } from "@/sites/student/exams/ExamsListView";

export const metadata: Metadata = { title: "Bài kiểm tra & Luyện đề IELTS" };

export default function StudentExamsPage() {
  return <ExamsListView />;
}
