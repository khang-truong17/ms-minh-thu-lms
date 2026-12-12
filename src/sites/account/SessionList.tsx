"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState, Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import {
  revokeOtherSessions,
  revokeSessionCascade,
  type AccountViewState,
} from "./accountLogic";
import { sampleSessions, type SessionItem } from "./mock";
import styles from "./Account.module.css";

type PendingConfirm =
  | { kind: "single"; session: SessionItem }
  | { kind: "all-others" }
  | null;

function SessionListInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const t = useT();
  const [sessions, setSessions] = useState<SessionItem[]>(() => [...sampleSessions]);
  const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm>(null);
  const [statusMsg, setStatusMsg] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const effectiveStatusMsg =
    viewState === "error"
      ? { kind: "error" as const, text: "Không thể thu hồi phiên, vui lòng thử lại" }
      : statusMsg;

  useEffect(() => {
    if (viewState === "error") {
      bannerRef.current?.focus();
    }
  }, [viewState]);

  const otherSessionsCount = sessions.filter((s) => !s.isCurrent).length;
  const showEmptyOtherSessions = viewState === "empty" || otherSessionsCount === 0;

  function confirmRevoke() {
    if (!pendingConfirm) return;
    if (pendingConfirm.kind === "single") {
      setSessions((prev) => revokeSessionCascade(prev, pendingConfirm.session.id));
      setStatusMsg({ kind: "success", text: "Đã đăng xuất phiên đã chọn" });
    } else {
      setSessions((prev) => revokeOtherSessions(prev));
      setStatusMsg({ kind: "success", text: "Đã đăng xuất tất cả phiên khác" });
    }
    setPendingConfirm(null);
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  const columns: readonly DataTableColumn<SessionItem>[] = [
    {
      key: "device",
      header: t("Thiết bị & Phiên"),
      mobileLabel: t("Thiết bị"),
      cell: (row) => (
        <div className={styles.sessionTitle}>
          <span>{t(row.deviceLabel)}</span>
          {row.isCurrent ? (
            <span className={styles.badgeCurrent}>
              <T>Phiên hiện tại</T>
            </span>
          ) : null}
        </div>
      ),
    },
    {
      key: "mode",
      header: t("Chế độ"),
      cell: (row) => <span className={styles.badgeMode}>{row.activeMode}</span>,
    },
    {
      key: "ip",
      header: "IP",
      cell: (row) => <code>{row.ipPrefix}</code>,
    },
    {
      key: "activity",
      header: t("Hoạt động"),
      cell: (row) => (
        <div className={styles.sessionTitle}>
          <span>{t("Tạo: {time}", { time: row.createdAt })}</span>
          <span className={styles.subtitle}>
            {t("Gần nhất: {time}", { time: t(row.lastActiveAt) })}
          </span>
        </div>
      ),
    },
    {
      key: "action",
      header: t("Thao tác"),
      align: "right",
      cell: (row) =>
        row.isCurrent ? (
          <span className={styles.subtitle}><T>Đang dùng</T></span>
        ) : (
          <Button
            variant="outline"
            onClick={() => setPendingConfirm({ kind: "single", session: row })}
          >
            <T>Đăng xuất phiên này</T>
          </Button>
        ),
    },
  ];

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Quản lý phiên đăng nhập"
          subtitle="Theo dõi thiết bị đang đăng nhập và thu hồi phiên không còn sử dụng."
        />

        {effectiveStatusMsg ? (
          <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
            <StatusBanner kind={effectiveStatusMsg.kind}>{t(effectiveStatusMsg.text)}</StatusBanner>
          </div>
        ) : null}

        {viewState === "loading" ? (
          <div className={styles.skeletonStack} aria-label={t("Đang tải danh sách phiên")}>
            <Skeleton height={48} width="100%" radius="md" />
            <Skeleton height={48} width="100%" radius="md" />
            <Skeleton height={48} width="100%" radius="md" />
          </div>
        ) : showEmptyOtherSessions ? (
          <EmptyState
            mascot="mimi"
            title={t("Chỉ còn phiên hiện tại")}
            message={t("Không có phiên đăng nhập nào khác đang hoạt động.")}
            actionLabel={t("Quay về hồ sơ")}
            actionHref="/auth/profile"
          />
        ) : (
          <>
            <div className={styles.sessionActionsBar}>
              <Link href="/auth/profile">
                <T>Quay về hồ sơ tài khoản</T>
              </Link>
              <Button
                variant="secondary"
                onClick={() => setPendingConfirm({ kind: "all-others" })}
              >
                <T>Đăng xuất tất cả phiên khác</T>
              </Button>
            </div>

            <DataTable
              columns={columns}
              rows={sessions}
              getRowKey={(row) => row.id}
              caption={t("Danh sách phiên đăng nhập")}
            />
          </>
        )}

        <ConfirmDialog
          open={pendingConfirm !== null}
          onClose={() => setPendingConfirm(null)}
          onConfirm={confirmRevoke}
          tone="danger"
          confirmLabel={t("Đăng xuất")}
          title={
            pendingConfirm?.kind === "all-others"
              ? t("Đăng xuất tất cả phiên khác?")
              : t("Đăng xuất phiên này?")
          }
          description={
            pendingConfirm?.kind === "all-others"
              ? t(
                  "Mọi phiên trên thiết bị khác (bao gồm phiên Phụ huynh liên kết) sẽ bị thu hồi ngay.",
                )
              : t(
                  'Phiên "{device}" và mọi phiên Phụ huynh con liên kết sẽ bị thu hồi.',
                  { device: t(pendingConfirm?.session.deviceLabel ?? "") },
                )
          }
        />
      </div>
    </Card>
  );
}

/** CMP-S03-08 · R-S03-08 (/auth/sessions). */
export function SessionList() {
  return (
    <AccountViewShell title="Quản lý phiên đăng nhập" width="sessions">
      {(viewState) => <SessionListInner viewState={viewState} />}
    </AccountViewShell>
  );
}
