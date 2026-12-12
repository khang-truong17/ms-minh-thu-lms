import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProgramDetailView } from "@/sites/homepage/ProgramDetailView";
import { getProgramBySlug } from "@/sites/homepage/mock";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ program: string }>;
}): Promise<Metadata> {
  const { program } = await params;
  const item = getProgramBySlug(program);
  if (!item) return { title: "Không tìm thấy chương trình" };
  return { title: item.name, description: item.summary };
}

async function ProgramDetailContent({ params }: { params: Promise<{ program: string }> }) {
  const { program } = await params;
  const item = getProgramBySlug(program);
  if (!item) {
    notFound();
  }
  return <ProgramDetailView program={item} />;
}

export default function ProgramDetailPage({
  params,
}: {
  params: Promise<{ program: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <ProgramDetailContent params={params} />
    </Suspense>
  );
}
