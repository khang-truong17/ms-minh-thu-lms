import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { HomepageStateGate } from "@/sites/homepage/HomepageStateGate";
import { ClassDetailView } from "@/sites/homepage/classDetail/ClassDetailView";
import { getClassBySlug } from "@/sites/homepage/mock";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}): Promise<Metadata> {
  const { classSlug } = await params;
  const cls = getClassBySlug(classSlug);
  if (!cls) return { title: "Không tìm thấy lớp học" };
  return { title: cls.name, description: `${cls.programName} · ${cls.schedule}` };
}

async function ClassDetailContent({ params }: { params: Promise<{ classSlug: string }> }) {
  const { classSlug } = await params;
  const cls = getClassBySlug(classSlug);
  if (!cls) {
    notFound();
  }

  return (
    <HomepageStateGate>
      <ClassDetailView cls={cls} />
    </HomepageStateGate>
  );
}

export default function ClassDetailPage({
  params,
}: {
  params: Promise<{ classSlug: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ClassDetailContent params={params} />
    </Suspense>
  );
}
