"use client";

import { Banknote, ClipboardCheck, HandCoins, Wallet } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  formatVnd,
  MOCK_OBLIGATIONS,
  MOCK_TRANSACTIONS,
  MOCK_TUITION_PLANS,
  type PaymentTransaction,
  type TuitionObligation,
  type TuitionPlan,
} from "../mock";
import { PageStats, PersonCell, ProgressCell } from "../components/PageParts";
import styles from "../studio.module.css";

export function TuitionView() {
  const t = useT();
  const [obligations] = useState<TuitionObligation[]>(MOCK_OBLIGATIONS);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(MOCK_TRANSACTIONS);
  const [plans] = useState<TuitionPlan[]>(MOCK_TUITION_PLANS);
  const [confirmTx, setConfirmTx] = useState<PaymentTransaction | null>(null);
  const [banner, setBanner] = useState<string | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const reviewQueue = transactions.filter((tx) => tx.status === "REVIEW");

  function handleConfirmPayment() {
    if (!confirmTx) return;
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === confirmTx.id ? { ...tx, status: "VERIFIED" } : tx)),
    );
    setBanner(
      t(
        "Đã xác nhận thanh toán tay (VERIFIED) cho {name} ({amount}), kích hoạt provisioning_jobs và ghi audit_events.",
        { name: confirmTx.studentName, amount: formatVnd(confirmTx.amountVnd) },
      ),
    );
    setConfirmTx(null);
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  const obligationColumns: DataTableColumn<TuitionObligation>[] = [
    {
      key: "student",
      header: t("Học viên / Gói"),
      sortValue: (o) => o.studentName,
      cell: (o) => (
        <PersonCell name={o.studentName} sub={`${o.className} · ${o.planName}`} />
      ),
    },
    {
      key: "amount",
      header: t("Phải thu / Đã thu"),
      cell: (o) => (
        <ProgressCell done={o.paidVnd} total={o.amountVnd} label={`${formatVnd(o.paidVnd)} / ${formatVnd(o.amountVnd)}`} />
      ),
    },
    {
      key: "due",
      header: t("Hạn đóng"),
      cell: (o) => o.dueDate,
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (o) => (
        <span
          className={`${styles.badge} ${
            o.status === "PAID" ? styles.badgeSuccess : styles.badgeWarning
          }`}
        >
          {o.status}
        </span>
      ),
    },
  ];

  const txColumns: DataTableColumn<PaymentTransaction>[] = [
    {
      key: "student",
      header: t("Học viên / Ghi chú"),
      cell: (tx) => (
        <PersonCell name={tx.studentName} sub={tx.note} />
      ),
    },
    {
      key: "amount",
      header: t("Số tiền"),
      cell: (tx) => (
        <div>
          <strong>{formatVnd(tx.amountVnd)}</strong>
          <div className={styles.muted}>
            <T vars={{ amount: formatVnd(tx.expectedVnd) }}>{"Kỳ vọng: {amount}"}</T>
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (tx) => (
        <span
          className={`${styles.badge} ${
            tx.status === "VERIFIED"
              ? styles.badgeSuccess
              : tx.status === "REVIEW"
                ? styles.badgeError
                : styles.badgeWarning
          }`}
        >
          {tx.status}
        </span>
      ),
    },
    {
      key: "action",
      header: t("Xác nhận"),
      cell: (tx) =>
        tx.status !== "VERIFIED" ? (
          <Button variant="primary" onClick={() => setConfirmTx(tx)}>
            {tx.status === "REVIEW" ? t("Xử lý hàng REVIEW") : t("Xác nhận đã thu tiền")}
          </Button>
        ) : (
          <span className={styles.muted}>
            <T>Đã đối soát</T>
          </span>
        ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-13 · Học phí, Thanh toán tay & Hàng REVIEW</T>
          </p>
          <h1 className={styles.title}>
            <T>Quản lý học phí</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Chỉ hỗ trợ ManualProvider / Sandbox. Tuyệt đối không bật thanh toán thật (live payment) trên giao diện (ADR-004).
            </T>
          </p>
        </div>
        <span className={`${styles.badge} ${styles.badgeWarning}`}>SANDBOX / MANUAL</span>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Phải thu"), value: formatVnd(obligations.reduce((n, o) => n + o.amountVnd, 0)), icon: Wallet },
          { label: t("Đã thu"), value: formatVnd(obligations.reduce((n, o) => n + o.paidVnd, 0)), icon: Banknote },
          { label: t("Còn phải thu"), value: formatVnd(obligations.reduce((n, o) => n + o.amountVnd - o.paidVnd, 0)), icon: HandCoins },
          { label: t("Giao dịch chờ đối soát"), value: transactions.filter((x) => x.status !== "VERIFIED").length, icon: ClipboardCheck },
        ]}
      />

      {banner ? (
        <div ref={bannerRef} tabIndex={-1}>
          <StatusBanner kind="success">{banner}</StatusBanner>
        </div>
      ) : null}

      <Tabs
        ariaLabel={t("Khu vực học phí và giao dịch")}
        items={[
          {
            value: "obligations",
            label: t("Khoản phải thu"),
            content: (
              <Card className={styles.skyTableTint}>
                <DataTable
                  columns={obligationColumns}
                  rows={obligations}
                  getRowKey={(o) => o.id}
                  caption={t("Khoản phải thu học phí")}
                />
              </Card>
            ),
          },
          {
            value: "transactions",
            label: t("Giao dịch & Xác nhận tay"),
            content: (
              <Card className={styles.skyTableTint}>
                <DataTable
                  columns={txColumns}
                  rows={transactions}
                  getRowKey={(tx) => tx.id}
                  caption={t("Giao dịch ManualProvider")}
                />
              </Card>
            ),
          },
          {
            value: "review",
            label: t("Hàng REVIEW ({count})", { count: reviewQueue.length }),
            content: (
              <Card tone="sky" className={styles.skyTableTint}>
                <DataTable
                  columns={txColumns}
                  rows={reviewQueue}
                  getRowKey={(tx) => tx.id}
                  caption={t("Hàng REVIEW thiếu/thừa tiền (D-11)")}
                  emptyState={
                    <EmptyState
                      mascot="mimi"
                      message={t("Không có giao dịch nào đang chờ xác nhận hoặc rà soát.")}
                    />
                  }
                />
              </Card>
            ),
          },
          {
            value: "plans",
            label: t("Gói học phí (S02 /tuition)"),
            content: (
              <Card>
                <div className={styles.stack}>
                  {plans.map((p) => (
                    <div key={p.id} className={styles.rowBetween}>
                      <div>
                        <strong>{p.name}</strong>
                        <p className={styles.muted}>
                          {p.program} · <T vars={{ count: p.sessions }}>{"{count} buổi"}</T>
                        </p>
                      </div>
                      <strong>{formatVnd(p.priceVnd)}</strong>
                    </div>
                  ))}
                </div>
              </Card>
            ),
          },
        ]}
      />

      <ConfirmDialog
        open={confirmTx !== null}
        onClose={() => setConfirmTx(null)}
        onConfirm={handleConfirmPayment}
        title={
          confirmTx?.status === "REVIEW"
            ? t("Xác nhận xử lý hàng REVIEW")
            : t("Xác nhận đã thu tiền (ManualProvider)")
        }
        description={
          confirmTx
            ? t(
                "Chuyển giao dịch của {name} ({amount}) sang VERIFIED, kích hoạt provisioning_jobs và ghi audit_events?",
                { name: confirmTx.studentName, amount: formatVnd(confirmTx.amountVnd) },
              )
            : ""
        }
        confirmLabel={t("Xác nhận VERIFIED")}
      />
    </div>
  );
}
