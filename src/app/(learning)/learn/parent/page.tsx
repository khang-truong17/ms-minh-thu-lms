import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { DashboardView } from "@/sites/parent/views/DashboardView";

export const metadata: Metadata = {
  title: "Tổng quan của con · Phụ huynh",
};

export default function ParentDashboardPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <DashboardView />
    </Suspense>
  );
}
