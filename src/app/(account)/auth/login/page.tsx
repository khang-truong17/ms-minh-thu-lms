import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { LoginForm } from "@/sites/account/LoginForm";

export const metadata: Metadata = {
  title: "Đăng nhập · Ms. Minh Thư LMS",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 440, margin: "16px auto 0" }}>
          <Skeleton height={340} radius="lg" label="Đang tải trang đăng nhập" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
