import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { ParentVerifyForm } from "@/sites/account/ParentVerifyForm";

export const metadata: Metadata = {
  title: "Xác thực Phụ huynh · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function ParentVerifyPage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 440, margin: "16px auto 0" }}>
          <Skeleton height={300} radius="lg" label="Đang tải trang xác thực phụ huynh" />
        </div>
      }
    >
      <ParentVerifyForm />
    </Suspense>
  );
}
