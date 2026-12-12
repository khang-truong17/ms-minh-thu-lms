import type { Metadata } from "next";
import { Suspense } from "react";
import { ProgramsView } from "@/sites/homepage/ProgramsView";

export const metadata: Metadata = {
  title: "Chương trình học",
  description: "Tổng quan 3 chương trình đào tạo: Tiếng Anh Thiếu nhi, THCS (6–9) và IELTS.",
};

export default function ProgramsPage() {
  return (
    <Suspense fallback={null}>
      <ProgramsView />
    </Suspense>
  );
}
