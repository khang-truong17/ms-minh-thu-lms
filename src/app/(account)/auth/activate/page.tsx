import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { ActivateAccountForm } from "@/sites/account/ActivateAccountForm";

export const metadata: Metadata = {
  title: "Kích hoạt tài khoản · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function ActivatePage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 440, margin: "16px auto 0" }}>
          <Skeleton height={340} radius="lg" label="Đang tải trang kích hoạt" />
        </div>
      }
    >
      <ActivateAccountForm />
    </Suspense>
  );
}
