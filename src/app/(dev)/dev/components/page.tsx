import type { Metadata } from "next";
import { Suspense } from "react";
import { ComponentShowcase } from "@/shared/components/dev/ComponentShowcase";
import { Skeleton } from "@/shared/components/ui/Feedback";

export const metadata: Metadata = {
  title: "Dev Component Showcase",
  robots: { index: false, follow: false },
};

export default function DevComponentsPage() {
  return (
    <Suspense
      fallback={
        <main id="main" style={{ padding: "32px 16px", maxWidth: 1280, margin: "0 auto" }}>
          <Skeleton height={48} width="50%" radius="md" label="Đang tải kho component" />
        </main>
      }
    >
      <ComponentShowcase />
    </Suspense>
  );
}
