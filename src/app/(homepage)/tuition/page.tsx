import type { Metadata } from "next";
import { TuitionView } from "@/sites/homepage/TuitionView";

export const metadata: Metadata = {
  title: "Học phí",
  description: "Bảng học phí tham khảo theo chương trình và hình thức học tại lớp cô Minh Thư.",
};

export default function TuitionPage() {
  return <TuitionView />;
}
