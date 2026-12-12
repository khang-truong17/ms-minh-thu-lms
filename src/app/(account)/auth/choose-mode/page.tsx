import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { ModeSelector } from "@/sites/account/ModeSelector";

export const metadata: Metadata = {
  title: "Chọn chế độ · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function ChooseModePage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 640, margin: "16px auto 0" }}>
          <Skeleton height={320} radius="lg" label="Đang tải trang chọn chế độ" />
        </div>
      }
    >
      <ModeSelector />
    </Suspense>
  );
}
