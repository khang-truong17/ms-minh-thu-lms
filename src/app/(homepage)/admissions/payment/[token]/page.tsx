import type { Metadata } from "next";
import { Suspense } from "react";
import { PaymentPreviewView } from "@/sites/homepage/PaymentPreviewView";

export const metadata: Metadata = {
  title: "Thông tin khoản phí",
  description: "Xem thông tin khoản phí học tập (giao diện xem trước).",
  robots: { index: false, follow: false },
};

async function PaymentContent({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  return <PaymentPreviewView token={token} />;
}

export default function PaymentTokenPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  return (
    <Suspense fallback={null}>
      <PaymentContent params={params} />
    </Suspense>
  );
}
