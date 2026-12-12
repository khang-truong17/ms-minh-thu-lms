import type { Metadata } from "next";
import { EnrollView } from "@/sites/homepage/EnrollView";

export const metadata: Metadata = {
  title: "Gửi hồ sơ ghi danh",
  description: "Chọn lớp học và gửi hồ sơ ghi danh chờ cô Minh Thư duyệt.",
};

export default function EnrollPage() {
  return <EnrollView />;
}
