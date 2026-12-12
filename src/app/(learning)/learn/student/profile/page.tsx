import type { Metadata } from "next";
import { ProfileView } from "@/sites/student/core/ProfileView";

export const metadata: Metadata = { title: "Hồ sơ học viên" };

export default function StudentProfilePage() {
  return <ProfileView />;
}
