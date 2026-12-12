import type { Metadata } from "next";
import { PracticeView } from "@/sites/student/practice/PracticeView";

export const metadata: Metadata = { title: "Luyện 4 kỹ năng" };

export default function StudentPracticePage() {
  return <PracticeView />;
}
