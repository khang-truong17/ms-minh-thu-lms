import type { Metadata } from "next";
import { ClassesView } from "@/sites/homepage/ClassesView";

export const metadata: Metadata = {
  title: "Hình thức lớp học",
  description: "Ba hình thức học tập: Offline tại lớp, Online tương tác và Kèm 1–1 theo mục tiêu.",
};

export default function ClassesPage() {
  return <ClassesView />;
}
