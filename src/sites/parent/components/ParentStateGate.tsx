"use client";

import { Eye, Lock } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { resolveViewState } from "../logic";
import styles from "../parent.module.css";

export function ParentLoadingSkeleton() {
  const t = useT();
  return (
    <div className={styles.skeletonGroup} aria-busy="true" aria-label={t("Đang tải dữ liệu phụ huynh")}>
      <div className={styles.summaryGrid}>
        <Card>
          <Skeleton height={20} width="60%" />
          <Skeleton height={36} width="45%" />
        </Card>
        <Card>
          <Skeleton height={20} width="60%" />
          <Skeleton height={36} width="45%" />
        </Card>
        <Card>
          <Skeleton height={20} width="60%" />
          <Skeleton height={36} width="45%" />
        </Card>
        <Card>
          <Skeleton height={20} width="60%" />
          <Skeleton height={36} width="45%" />
        </Card>
      </div>
      <Card>
        <Skeleton height={24} width="40%" />
        <Skeleton height={120} width="100%" />
      </Card>
    </div>
  );
}

export interface ParentPageFrameProps {
  title: string;
  subtitle: string;
  readOnlyLabel?: string;
  children: ReactNode;
}

export function ParentPageFrame({
  title,
  subtitle,
  readOnlyLabel = "Chế độ chỉ xem",
  children,
}: ParentPageFrameProps) {
  const t = useT();
  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>{t(title)}</h1>
          <p className={styles.pageSubtitle}>{t(subtitle)}</p>
        </div>
        <div className={styles.headerBadges}>
          <SampleDataBadge />
          <span className={styles.readOnlyBadge}>
            <Eye size={14} aria-hidden="true" />
            <span>{t(readOnlyLabel)}</span>
          </span>
        </div>
      </header>
      {children}
    </div>
  );
}

export interface ParentStateGateProps {
  emptyTitle?: string;
  emptyMessage: string;
  emptyActionLabel?: string;
  emptyActionHref?: string;
  children: ReactNode;
}

/**
 * Handles ?state=loading|empty|error|forbidden per ST-PARENT spec.
 * Must be rendered inside a <Suspense> boundary.
 */
export function ParentStateGate({
  emptyTitle,
  emptyMessage,
  emptyActionLabel,
  emptyActionHref,
  children,
}: ParentStateGateProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useT();
  const viewState = resolveViewState(searchParams.get("state"));

  if (viewState === "loading") {
    return <ParentLoadingSkeleton />;
  }

  if (viewState === "error") {
    return (
      <Card>
        <div className={styles.stack}>
          <StatusBanner kind="error">
            <T>Không tải được dữ liệu, vui lòng thử lại.</T>
          </StatusBanner>
          <div className={styles.actionsRow}>
            <Button
              variant="primary"
              onClick={() => {
                router.replace("?");
                router.refresh();
              }}
            >
              <T>Thử lại</T>
            </Button>
          </div>
        </div>
      </Card>
    );
  }

  if (viewState === "forbidden") {
    return (
      <Card>
        <div className={styles.stack}>
          <StatusBanner kind="error">
            <span>
              <Lock size={16} aria-hidden="true" style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
              <T>
                403 Forbidden — Phiên phụ huynh (PM) đã hết hạn hoặc bạn không có quyền truy cập trang này.
              </T>
            </span>
          </StatusBanner>
          <div className={styles.actionsRow}>
            <ButtonLink href="/auth/parent-verify" variant="primary">
              <T>Xác thực lại phiên phụ huynh</T>
            </ButtonLink>
            <ButtonLink href="/learn/parent" variant="outline">
              <T>Về tổng quan phụ huynh</T>
            </ButtonLink>
          </div>
        </div>
      </Card>
    );
  }

  if (viewState === "empty") {
    return (
      <Card>
        <EmptyState
          mascot="mimi"
          title={emptyTitle ? t(emptyTitle) : undefined}
          message={t(emptyMessage)}
          actionLabel={emptyActionLabel ? t(emptyActionLabel) : undefined}
          actionHref={emptyActionHref}
        />
      </Card>
    );
  }

  return <>{children}</>;
}
