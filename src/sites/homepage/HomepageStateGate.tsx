"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

type UiState = "loading" | "empty" | "error" | "forbidden";

function parseUiState(raw: string | null): UiState | null {
  if (raw === "loading" || raw === "empty" || raw === "error" || raw === "forbidden") {
    return raw;
  }
  return null;
}

function StateSwitch({
  children,
  emptyTitle,
  emptyMessage,
  emptyCtaLabel,
  emptyCtaHref,
}: {
  children: ReactNode;
  emptyTitle?: string;
  emptyMessage?: string;
  emptyCtaLabel?: string;
  emptyCtaHref?: string;
}) {
  const t = useT();
  const params = useSearchParams();
  const state = parseUiState(params.get("state"));

  if (state === "loading") {
    return (
      <Card aria-busy="true" aria-label={t("Đang tải dữ liệu")}>
        <div style={{ display: "grid", gap: "var(--space-3)" }}>
          <Skeleton width="45%" height={28} />
          <Skeleton width="100%" height={18} />
          <Skeleton width="88%" height={18} />
          <Skeleton width="100%" height={120} radius="lg" />
        </div>
      </Card>
    );
  }

  if (state === "empty") {
    return (
      <Card>
        <EmptyState
          mascot="mimi"
          title={t(emptyTitle ?? "Chưa có nội dung hiển thị")}
          message={t(emptyMessage ?? "Hiện chưa có mục nào phù hợp để hiển thị tại đây.")}
          actionLabel={t(emptyCtaLabel ?? "Đăng ký tư vấn")}
          actionHref={emptyCtaHref ?? "/admissions/consultation"}
        />
      </Card>
    );
  }

  if (state === "error") {
    return (
      <Card>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <StatusBanner kind="error">
            <T>Không thể tải dữ liệu lúc này. Vui lòng thử lại sau hoặc quay về trang chủ.</T>
          </StatusBanner>
          <div>
            <ButtonLink href="/" variant="secondary">
              <T>Về trang chủ</T>
            </ButtonLink>
          </div>
        </div>
      </Card>
    );
  }

  if (state === "forbidden") {
    return (
      <Card>
        <div style={{ display: "grid", gap: "var(--space-4)" }}>
          <StatusBanner kind="warning">
            <T>Bạn không có quyền truy cập nội dung hoặc chế độ xem này.</T>
          </StatusBanner>
          <div>
            <ButtonLink href="/" variant="secondary">
              <T>Quay lại trang chủ</T>
            </ButtonLink>
          </div>
        </div>
      </Card>
    );
  }

  return <>{children}</>;
}

export function HomepageStateGate({
  children,
  emptyTitle,
  emptyMessage,
  emptyCtaLabel,
  emptyCtaHref,
}: {
  children: ReactNode;
  emptyTitle?: string;
  emptyMessage?: string;
  emptyCtaLabel?: string;
  emptyCtaHref?: string;
}) {
  return (
    <Suspense
      fallback={
        <Card aria-busy="true">
          <div style={{ display: "grid", gap: "var(--space-3)" }}>
            <Skeleton width="40%" height={28} />
            <Skeleton width="100%" height={90} radius="lg" />
          </div>
        </Card>
      }
    >
      <StateSwitch
        emptyTitle={emptyTitle}
        emptyMessage={emptyMessage}
        emptyCtaLabel={emptyCtaLabel}
        emptyCtaHref={emptyCtaHref}
      >
        {children}
      </StateSwitch>
    </Suspense>
  );
}
