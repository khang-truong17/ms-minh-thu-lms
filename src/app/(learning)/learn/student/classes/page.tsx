import type { Metadata } from "next";
import { ClassesView } from "@/sites/student/core/ClassesView";

export const metadata: Metadata = { title: "Lớp học của em" };

export default function StudentClassesPage() {
  return <ClassesView />;
}
