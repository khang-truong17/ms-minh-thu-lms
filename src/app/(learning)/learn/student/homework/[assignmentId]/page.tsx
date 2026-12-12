import type { Metadata } from "next";
import { Suspense } from "react";
import { DefaultStudentSkeleton } from "@/sites/student/components/StudentStateGate";
import { HomeworkDetailView } from "@/sites/student/practice/HomeworkDetailView";

export const metadata: Metadata = { title: "Làm và nộp bài tập" };

async function HomeworkDetailLoader({ params }: { params: Promise<{ assignmentId: string }> }) {
  const { assignmentId } = await params;
  return <HomeworkDetailView assignmentId={assignmentId} />;
}

export default function StudentHomeworkDetailPage({
  params,
}: {
  params: Promise<{ assignmentId: string }>;
}) {
  return (
    <Suspense fallback={<DefaultStudentSkeleton />}>
      <HomeworkDetailLoader params={params} />
    </Suspense>
  );
}
