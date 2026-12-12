import type { Metadata } from "next";
import { Suspense } from "react";
import { DefaultStudentSkeleton } from "@/sites/student/components/StudentStateGate";
import { ExamRoomView } from "@/sites/student/exams/ExamRoomView";

export const metadata: Metadata = { title: "Phòng thi" };

async function ExamRoomLoader({ params }: { params: Promise<{ examId: string }> }) {
  const { examId } = await params;
  return <ExamRoomView examId={examId} />;
}

export default function StudentExamRoomPage({
  params,
}: {
  params: Promise<{ examId: string }>;
}) {
  return (
    <Suspense fallback={<DefaultStudentSkeleton />}>
      <ExamRoomLoader params={params} />
    </Suspense>
  );
}
