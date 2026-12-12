import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { SessionList } from "@/sites/account/SessionList";

export const metadata: Metadata = {
  title: "Quản lý phiên đăng nhập · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function SessionsPage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 780, margin: "16px auto 0" }}>
          <Skeleton height={340} radius="lg" label="Đang tải danh sách phiên" />
        </div>
      }
    >
      <SessionList />
    </Suspense>
  );
}
