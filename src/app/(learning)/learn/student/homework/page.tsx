import type { Metadata } from "next";
import { HomeworkListView } from "@/sites/student/practice/HomeworkListView";

export const metadata: Metadata = { title: "Bài tập về nhà" };

export default function StudentHomeworkPage() {
  return <HomeworkListView />;
}
