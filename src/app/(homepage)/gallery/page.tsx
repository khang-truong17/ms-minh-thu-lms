import type { Metadata } from "next";
import { GalleryView } from "@/sites/homepage/GalleryView";

export const metadata: Metadata = {
  title: "Thư viện hình ảnh",
  description: "Khoảnh khắc lớp học đã có sự đồng ý công bố.",
};

export default function GalleryPage() {
  return <GalleryView />;
}
