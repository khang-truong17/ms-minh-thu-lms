"use client";

import { CheckCircle2, CreditCard } from "lucide-react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import {
  mockPaymentTransactions,
  mockTuitionObligation,
  type ObligationStatus,
  type PaymentTransaction,
} from "../mock";
import styles from "../parent.module.css";

const OBLIGATION_LABELS: Record<ObligationStatus, string> = {
  OPEN: "Chưa thanh toán",
  PARTIALLY_PAID: "Thanh toán một phần",
  PAID: "Đã hoàn tất",
};

/** R-S04B-08 · Học phí & Thanh toán (/learn/parent/tuition). */
export function TuitionView() {
  const t = useT();

  const columns: DataTableColumn<PaymentTransaction>[] = [
    { key: "verifiedAt", header: t("Ngày xác minh"), cell: (row) => row.verifiedAt },
    { key: "referenceCode", header: t("Mã giao dịch"), cell: (row) => row.referenceCode },
    { key: "methodLabel", header: t("Hình thức"), cell: (row) => t(row.methodLabel) },
    { key: "amountFormatted", header: t("Số tiền"), align: "right", cell: (row) => <strong>{row.amountFormatted}</strong> },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: () => (
        <span className={`${styles.statusPill} ${styles.statusSuccess}`}>
          <CheckCircle2 size={14} aria-hidden="true" />
          <span><T>Đã xác minh</T></span>
        </span>
      ),
    },
  ];

  return (
    <ParentPageFrame
      title="Học phí & Thanh toán"
      subtitle="Theo dõi khoản học phí hiện tại và lịch sử giao dịch đã được xác minh."
    >
      <ParentStateGate
        emptyTitle="Không có khoản học phí"
        emptyMessage="Hiện chưa có khoản học phí nào cần thanh toán."
      >
        <StatusBanner kind="info">
          <T>
            Thanh toán kỳ tiếp theo sử dụng liên kết một lần (tok:pay) dành riêng cho học viên này (giả định D-39).
          </T>
        </StatusBanner>

        <Card tone="peach">
          <div className={styles.stack}>
            <div className={styles.headerBadges}>
              <span className={`${styles.statusPill} ${styles.statusWarning}`}>
                {t(OBLIGATION_LABELS[mockTuitionObligation.status])}
              </span>
              <span className={styles.metaText}>
                <T vars={{ dueDate: mockTuitionObligation.dueDate }}>{"Hạn đóng: {dueDate}"}</T>
              </span>
            </div>

            <h2 className={styles.sectionTitle}>{t(mockTuitionObligation.cycleLabel)}</h2>
            <p className={styles.statValue}>{mockTuitionObligation.remainingFormatted}</p>
            <p className={styles.metaText}>
              <T
                vars={{
                  amount: mockTuitionObligation.amountFormatted,
                  paid: mockTuitionObligation.paidFormatted,
                }}
              >
                {"Tổng kỳ: {amount} · Đã đóng: {paid}"}
              </T>
            </p>

            <div className={styles.actionsRow}>
              <ButtonLink
                href={`/admissions/payment/${mockTuitionObligation.payToken}`}
                variant="primary"
              >
                <CreditCard size={18} aria-hidden="true" />
                <span><T>Thanh toán kỳ tiếp theo</T></span>
              </ButtonLink>
            </div>
          </div>
        </Card>

        <Card>
          <h2 className={styles.sectionTitle}><T>Lịch sử giao dịch đã xác minh</T></h2>
          <DataTable
            columns={columns}
            rows={mockPaymentTransactions}
            getRowKey={(row) => row.id}
            caption={t("Lịch sử thanh toán học phí đã xác minh")}
          />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
