import type { Metadata } from "next";
import { AdmissionsHubView } from "@/sites/homepage/AdmissionsHubView";

export const metadata: Metadata = {
  title: "Tuyển sinh",
  description: "Chọn hình thức tuyển sinh: tư vấn, học thử, kiểm tra đầu vào hoặc ghi danh.",
};

export default function AdmissionsHubPage() {
  return <AdmissionsHubView />;
}
