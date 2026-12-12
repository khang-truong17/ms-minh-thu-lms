import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { NotificationsView } from "@/sites/teacher/views/NotificationsView";

export const metadata: Metadata = { title: "Teacher Studio · Thông báo & Tin nhắn" };

export default function NotificationsPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có hội thoại"
        emptyMessage="Chưa có hội thoại hoặc thông báo nào đã gửi."
      >
        <NotificationsView />
      </StudioStateGate>
    </Suspense>
  );
}
