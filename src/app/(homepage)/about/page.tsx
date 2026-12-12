import type { Metadata } from "next";
import { AboutView } from "@/sites/homepage/AboutView";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description: "Hồ sơ giáo viên và phương pháp giảng dạy tại lớp tiếng Anh cô Minh Thư.",
};

export default function AboutPage() {
  return <AboutView />;
}
