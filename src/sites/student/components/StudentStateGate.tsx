"use client";

import { Suspense, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import styles from "./StudentShared.module.css";

export type StudentRouteState = "loading" | "empty" | "error" | "forbidden" | "success";

export function parseStudentRouteState(raw: string | null): StudentRouteState {
  if (raw === "loading" || raw === "empty" || raw === "error" || raw === "forbidden") {
    return raw;
  }
  return "success";
}

export function StudentPageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}) {
  return (
    <header className={styles.pageHeader}>
      <div>
        {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
        <h1 className={styles.title}>{title}</h1>
      </div>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      {actions ? <div className={styles.headerActions}>{actions}</div> : null}
    </header>
  );
}

export function DefaultStudentSkeleton() {
  const t = useT();
  return (
    <div className={styles.skeletonGrid} aria-label={t("Đang tải dữ liệu")}>
      {[1, 2, 3].map((item) => (
        <Card key={item} className={styles.skeletonCard}>
          <Skeleton width="42%" height={18} label={item === 1 ? t("Đang tải nội dung") : undefined} />
          <Skeleton width="85%" height={24} />
          <Skeleton width="100%" height={16} />
          <Skeleton width="65%" height={36} radius="pill" />
        </Card>
      ))}
    </div>
  );
}

function StateGateInner({
  children,
  loadingFallback,
  emptyFallback,
  errorMessage,
  onRetry,
}: {
  children: ReactNode;
  loadingFallback?: ReactNode;
  emptyFallback?: ReactNode;
  errorMessage?: string;
  onRetry?: () => void;
}) {
  const t = useT();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const state = parseStudentRouteState(searchParams.get("state"));
  const resolvedError = errorMessage ?? t("Không tải được dữ liệu, vui lòng thử lại.");

  if (state === "loading") {
    return <>{loadingFallback ?? <DefaultStudentSkeleton />}</>;
  }

  if (state === "empty") {
    return (
      <>
        {emptyFallback ?? (
          <EmptyState
            mascot="mimi"
            title={t("Chưa có dữ liệu")}
            message={t("Hiện chưa có nội dung nào trong mục này.")}
            actionLabel={t("Mở Hành trình")}
            actionHref="/learn/student/adventure"
          />
        )}
      </>
    );
  }

  if (state === "error") {
    return (
      <div className={styles.stateStack}>
        <StatusBanner kind="error">
          <strong>{resolvedError}</strong>
        </StatusBanner>
        <div className={styles.stateActions}>
          <Button
            variant="primary"
            onClick={() => {
              if (onRetry) {
                onRetry();
              } else {
                router.replace(pathname);
              }
            }}
          >
            <T>Thử lại</T>
          </Button>
          <ButtonLink href="/learn/student" variant="secondary">
            <T>Về Tổng quan</T>
          </ButtonLink>
        </div>
      </div>
    );
  }

  if (state === "forbidden") {
    return (
      <Card className={styles.stateStack}>
        <StatusBanner kind="error">
          <strong><T>403 Forbidden · Không có quyền truy cập Student Mode.</T></strong>
          <p style={{ margin: "6px 0 0" }}>
            <T>Trang này chỉ dành cho tài khoản học sinh đang ở chế độ Student Mode. Nếu em đang ở chế độ Phụ huynh hoặc Giáo viên, vui lòng chuyển lại đúng chế độ.</T>
          </p>
        </StatusBanner>
        <div className={styles.stateActions}>
          <ButtonLink href="/auth/login" variant="primary">
            <T>Quay về trang đăng nhập / chuyển chế độ</T>
          </ButtonLink>
          <ButtonLink href="/learn/student" variant="secondary">
            <T>Thử lại Student Mode</T>
          </ButtonLink>
        </div>
      </Card>
    );
  }

  return <>{children}</>;
}

/**
 * Handles ?state=loading|empty|error|forbidden inside <Suspense> for all S04-A routes.
 */
export function StudentStateGate(props: {
  children: ReactNode;
  loadingFallback?: ReactNode;
  emptyFallback?: ReactNode;
  errorMessage?: string;
  onRetry?: () => void;
}) {
  return (
    <Suspense fallback={props.loadingFallback ?? <DefaultStudentSkeleton />}>
      <StateGateInner {...props} />
    </Suspense>
  );
}
