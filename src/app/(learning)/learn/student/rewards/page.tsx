import type { Metadata } from "next";
import { RewardsView } from "@/sites/student/exams/RewardsView";

export const metadata: Metadata = { title: "Phần thưởng" };

export default function StudentRewardsPage() {
  return <RewardsView />;
}
