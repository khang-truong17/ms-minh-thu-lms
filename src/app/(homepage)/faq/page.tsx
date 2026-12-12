import type { Metadata } from "next";
import { FaqView } from "@/sites/homepage/FaqView";

export const metadata: Metadata = {
  title: "Câu hỏi thường gặp",
  description: "Giải đáp về tuyển sinh, hình thức học, học phí và tài khoản phụ huynh.",
};

export default function FaqPage() {
  return <FaqView />;
}
