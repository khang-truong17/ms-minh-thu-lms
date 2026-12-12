import type { Metadata } from "next";
import { PreviewView } from "@/sites/homepage/PreviewView";

export const metadata: Metadata = {
  title: "Học thử mẫu",
  description: "Trải nghiệm từ vựng, mini quiz và bài đọc mẫu bằng dữ liệu minh họa.",
};

export default function PreviewPage() {
  return <PreviewView />;
}
