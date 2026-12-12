import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { AccountProfileView } from "@/sites/account/AccountProfileView";

export const metadata: Metadata = {
  title: "Hồ sơ tài khoản · Ms. Minh Thư LMS",
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div style={{ maxWidth: 640, margin: "16px auto 0" }}>
          <Skeleton height={380} radius="lg" label="Đang tải hồ sơ tài khoản" />
        </div>
      }
    >
      <AccountProfileView />
    </Suspense>
  );
}
