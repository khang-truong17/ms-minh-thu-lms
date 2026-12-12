import type { Metadata } from "next";
import { LessonsView } from "@/sites/student/core/LessonsView";

export const metadata: Metadata = { title: "Bài giảng" };

export default function StudentLessonsPage() {
  return <LessonsView />;
}
