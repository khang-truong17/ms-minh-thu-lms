import type { Metadata } from "next";
import { GamesView } from "@/sites/student/practice/GamesView";

export const metadata: Metadata = { title: "Mini Games ôn bài" };

export default function StudentGamesPage() {
  return <GamesView />;
}
