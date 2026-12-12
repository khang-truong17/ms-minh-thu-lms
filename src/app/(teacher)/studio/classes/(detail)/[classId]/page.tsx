import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ClassProfileView } from "@/sites/teacher/classes/profile/ClassProfileView";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { MOCK_CLASSES } from "@/sites/teacher/mock";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ classId: string }>;
}): Promise<Metadata> {
  const { classId } = await params;
  const cls = MOCK_CLASSES.find((c) => c.id === classId);
  if (!cls) return { title: "Không tìm thấy lớp học" };
  return { title: `Teacher Studio · ${cls.code} · ${cls.name}` };
}

async function ClassProfileContent({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = await params;
  const cls = MOCK_CLASSES.find((c) => c.id === classId);
  if (!cls) notFound();

  return (
    <StudioStateGate emptyTitle="Không tìm thấy lớp học" emptyMessage="Lớp học không tồn tại.">
      <ClassProfileView initialClass={cls} />
    </StudioStateGate>
  );
}

export default function ClassProfilePage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <ClassProfileContent params={params} />
    </Suspense>
  );
}
