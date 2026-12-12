import type { Metadata } from "next";
import { HomeView } from "@/sites/homepage/HomeView";

export const metadata: Metadata = {
  title: "Trang chủ",
  description: "Cổng thông tin và tuyển sinh lớp tiếng Anh cô Minh Thư: Thiếu nhi, THCS, IELTS.",
};

export default function HomepagePage() {
  return <HomeView />;
}
