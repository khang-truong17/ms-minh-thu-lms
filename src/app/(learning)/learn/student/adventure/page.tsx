import type { Metadata } from "next";
import { T } from "@/shared/i18n/T";
import { AdventureView } from "@/sites/student/adventure/AdventureView";
import { progress, sampleStudent, sampleToday, stations } from "@/sites/student/mock";

export const metadata: Metadata = { title: "Hành trình" };

/** R-S04A-03 · spec docs/UX-UI/S04_STUDENT/ADVENTURE.md (T-022). Sample data until the API exists. */
export default function AdventurePage() {
  return (
    <>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 12, marginBottom: 20 }}>
        <div>
          <p style={{ margin: "0 0 4px", fontSize: 14, fontWeight: 600, color: "var(--color-semantic-text-brand)" }}><T>{sampleStudent.course}</T></p>
          <h1 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 800 }}><T>Hành trình leo lên đỉnh</T></h1>
        </div>
        <p style={{ margin: 0, maxWidth: 420, fontSize: 15, color: "var(--color-semantic-text-secondary)" }}>
          <T>Mỗi trạm là một Unit. Học xong các hoạt động của trạm là leo tiếp được. Trên đỉnh là bài kiểm tra cuối kỳ.</T>
        </p>
      </div>
      <AdventureView stations={stations} today={sampleToday} progress={progress} />
    </>
  );
}
