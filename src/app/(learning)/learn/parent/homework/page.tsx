import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { HomeworkView } from "@/sites/parent/views/HomeworkView";

export const metadata: Metadata = {
  title: "Bài tập của con · Phụ huynh",
};

export default function ParentHomeworkPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <HomeworkView />
    </Suspense>
  );
}
