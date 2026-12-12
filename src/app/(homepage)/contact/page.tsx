import type { Metadata } from "next";
import { ContactView } from "@/sites/homepage/ContactView";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Kênh liên hệ trực tiếp Zalo, Facebook, điện thoại và gửi tin nhắn nhanh.",
};

export default function ContactPage() {
  return <ContactView />;
}
