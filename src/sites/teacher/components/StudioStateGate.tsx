"use client";

import { useSearchParams } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import styles from "../studio.module.css";

export function StudioLoadingSkeleton() {
  const t = useT();
  return (
    <div className={styles.skeletonWrap} aria-busy="true" aria-label={t("Đang tải dữ liệu")}>
      <Skeleton width="42%" height={32} radius="md" />
      <div className={styles.skeletonGrid}>
        <Skeleton height={112} radius="lg" />
        <Skeleton height={112} radius="lg" />
        <Skeleton height={112} radius="lg" />
        <Skeleton height={112} radius="lg" />
      </div>
      <Skeleton height={280} radius="lg" />
    </div>
  );
}

export interface StudioStateGateProps {
  emptyTitle?: string;
  emptyMessage?: string;
  emptyActionLabel?: string;
  emptyActionHref?: string;
  children: ReactNode;
}

/**
 * Supports ?state=loading|empty|error|forbidden inside <Suspense> across all S05 routes.
 */
export function StudioStateGate({
  emptyTitle = "Chưa có dữ liệu",
  emptyMessage = "Chưa có mục nào phù hợp để hiển thị.",
  emptyActionLabel,
  emptyActionHref,
  children,
}: StudioStateGateProps) {
  const searchParams = useSearchParams();
  const [retryCleared, setRetryCleared] = useState(false);
  const t = useT();
  const state = searchParams.get("state");

  if (state === "loading") {
    return <StudioLoadingSkeleton />;
  }

  if (state === "forbidden") {
    return (
      <Card tone="peach">
        <div className={styles.stack}>
          <StatusBanner kind="error">
            <strong>403 Forbidden:</strong> <T>Khu vực Teacher Studio chỉ dành cho tài khoản giáo viên (TA).</T>
          </StatusBanner>
          <p className={styles.muted}>
            <T>Nếu bạn là học viên hoặc phụ huynh, vui lòng quay lại cổng học tập tương ứng.</T>
          </p>
          <div className={styles.rowActions}>
            <ButtonLink href="/learn/student" variant="primary">
              <T>Về cổng Học viên</T>
            </ButtonLink>
            <ButtonLink href="/learn/parent" variant="outline">
              <T>Về cổng Phụ huynh</T>
            </ButtonLink>
          </div>
        </div>
      </Card>
    );
  }

  if (state === "error" && !retryCleared) {
    return (
      <Card>
        <div className={styles.stack}>
          <StatusBanner kind="error">
            <T>Không thể tải dữ liệu từ máy chủ (mô phỏng lỗi). Dữ liệu đang nhập được giữ nguyên.</T>
          </StatusBanner>
          <div className={styles.rowActions}>
            <Button variant="primary" onClick={() => setRetryCleared(true)}>
              <T>Thử lại</T>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (state === "empty") {
    return (
      <Card>
        <EmptyState
          mascot="mimi"
          title={t(emptyTitle)}
          message={t(emptyMessage)}
          actionLabel={emptyActionLabel ? t(emptyActionLabel) : undefined}
          actionHref={emptyActionHref}
        />
      </Card>
    );
  }

  return <>{children}</>;
}
