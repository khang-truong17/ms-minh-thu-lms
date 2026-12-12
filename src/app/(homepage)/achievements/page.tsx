import type { Metadata } from "next";
import { AchievementsView } from "@/sites/homepage/AchievementsView";

export const metadata: Metadata = {
  title: "Thành tích học viên",
  description: "Thành tích và phản hồi học viên đã có sự đồng ý công bố.",
};

export default function AchievementsPage() {
  return <AchievementsView />;
}
