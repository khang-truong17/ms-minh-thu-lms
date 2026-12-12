import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentLoadingSkeleton } from "@/sites/parent/components/ParentStateGate";
import { MessagesView } from "@/sites/parent/views/MessagesView";

export const metadata: Metadata = {
  title: "Tin nhắn & Thông báo · Phụ huynh",
};

export default function ParentMessagesPage() {
  return (
    <Suspense fallback={<ParentLoadingSkeleton />}>
      <MessagesView />
    </Suspense>
  );
}
