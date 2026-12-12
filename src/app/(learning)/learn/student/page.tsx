import type { Metadata } from "next";
import { MyWorldView } from "@/sites/student/core/MyWorldView";

export const metadata: Metadata = { title: "Tổng quan · Học viên" };

export default function StudentHomePage() {
  return <MyWorldView />;
}
