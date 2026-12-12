import type { Metadata } from "next";
import { MessagesView } from "@/sites/student/core/MessagesView";

export const metadata: Metadata = { title: "Tin nhắn & Thông báo" };

export default function StudentMessagesPage() {
  return <MessagesView />;
}
