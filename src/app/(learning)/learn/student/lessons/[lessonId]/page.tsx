import type { Metadata } from "next";
import { Suspense } from "react";
import { DefaultStudentSkeleton } from "@/sites/student/components/StudentStateGate";
import { LessonDetailView } from "@/sites/student/core/LessonDetailView";

export const metadata: Metadata = { title: "Chi tiết bài giảng" };

async function LessonDetailLoader({ params }: { params: Promise<{ lessonId: string }> }) {
  const { lessonId } = await params;
  return <LessonDetailView lessonId={lessonId} />;
}

export default function StudentLessonDetailPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  return (
    <Suspense fallback={<DefaultStudentSkeleton />}>
      <LessonDetailLoader params={params} />
    </Suspense>
  );
}
