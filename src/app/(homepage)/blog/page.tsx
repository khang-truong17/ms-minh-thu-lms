import type { Metadata } from "next";
import { BlogListView } from "@/sites/homepage/BlogListView";

export const metadata: Metadata = {
  title: "Bài viết & Chia sẻ",
  description: "Bài viết phương pháp học tiếng Anh, kinh nghiệm ôn tập và thông báo lớp học.",
};

export default function BlogPage() {
  return <BlogListView />;
}
