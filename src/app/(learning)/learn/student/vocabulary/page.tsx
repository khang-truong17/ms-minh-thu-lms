import type { Metadata } from "next";
import { VocabularyView } from "@/sites/student/practice/VocabularyView";

export const metadata: Metadata = { title: "Từ vựng & Flashcard" };

export default function StudentVocabularyPage() {
  return <VocabularyView />;
}
