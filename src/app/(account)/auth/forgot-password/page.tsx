import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { ForgotPasswordForm } from "@/sites/account/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Quên mật khẩu · Ms. Minh Thư LMS",
};

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 440, margin: "16px auto 0" }}>
          <Skeleton height={280} radius="lg" label="Đang tải trang quên mật khẩu" />
        </div>
      }
    >
      <ForgotPasswordForm />
    </Suspense>
  );
}
