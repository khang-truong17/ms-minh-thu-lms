import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { ResetPasswordForm } from "@/sites/account/ResetPasswordForm";

export const metadata: Metadata = {
  title: "Đặt lại mật khẩu · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 440, margin: "16px auto 0" }}>
          <Skeleton height={320} radius="lg" label="Đang tải trang đặt lại mật khẩu" />
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
