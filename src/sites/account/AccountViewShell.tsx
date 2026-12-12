"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { parseAccountViewState, type AccountViewState } from "./accountLogic";
import styles from "./Account.module.css";

export function AccountCardHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  const t = useT();
  return (
    <div className={styles.headerRow}>
      <div>
        <h1 className={styles.title}>{t(title)}</h1>
        {subtitle ? <p className={styles.subtitle}>{t(subtitle)}</p> : null}
      </div>
      <SampleDataBadge />
    </div>
  );
}

export function AccountViewShell({
  title,
  subtitle,
  width = "narrow",
  forbiddenHref = "/auth/login",
  forbiddenLabel = "Quay lại đăng nhập",
  children,
}: {
  title: string;
  subtitle?: string;
  width?: "narrow" | "wide" | "sessions";
  forbiddenHref?: string;
  forbiddenLabel?: string;
  children: (viewState: Exclude<AccountViewState, "forbidden">) => ReactNode;
}) {
  const searchParams = useSearchParams();
  const t = useT();
  const viewState = parseAccountViewState(searchParams.get("state"));

  const shellClass =
    width === "sessions"
      ? styles.shellSessions
      : width === "wide"
        ? styles.shellWide
        : styles.shell;

  if (viewState === "forbidden") {
    return (
      <div className={shellClass}>
        <Card>
          <div className={styles.cardBody}>
            <AccountCardHeader title={title} subtitle={subtitle} />
            <StatusBanner kind="error">
              <T>Bạn không có quyền truy cập trang này hoặc phiên làm việc không hợp lệ.</T>
            </StatusBanner>
            <ButtonLink href={forbiddenHref} variant="primary" className={styles.fullBtn}>
              {t(forbiddenLabel)}
            </ButtonLink>
          </div>
        </Card>
      </div>
    );
  }

  return <div className={shellClass}>{children(viewState)}</div>;
}
