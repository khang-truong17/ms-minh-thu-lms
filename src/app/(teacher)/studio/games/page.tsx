import type { Metadata } from "next";
import { Suspense } from "react";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";
import { GamesView } from "@/sites/teacher/views/GamesView";

export const metadata: Metadata = { title: "Teacher Studio · Game & Flashcard" };

export default function GamesPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có bộ thẻ hoặc trò chơi"
        emptyMessage="Chưa có bộ thẻ hoặc trò chơi nào."
      >
        <GamesView />
      </StudioStateGate>
    </Suspense>
  );
}
