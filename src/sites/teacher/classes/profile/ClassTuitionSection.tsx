"use client";

import Link from "next/link";
import { Card } from "@/shared/components/ui/Card";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { MOCK_OBLIGATIONS, type StudioClass, type TuitionObligation } from "../../mock";
import studioStyles from "../../studio.module.css";
import { classCodeOf } from "../classModel";
import styles from "../classes.module.css";

const OBLIGATION_STATUS: Readonly<Record<TuitionObligation["status"], string>> = {
  PAID: "Đã đóng",
  PARTIAL: "Đóng một phần",
  UNPAID: "Chưa đóng",
};

const formatVnd = (n: number) =>
  `${new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(n)} đ`;

export function ClassTuitionSection({ cls }: { cls: StudioClass }) {
  const t = useT();
  const obligations = MOCK_OBLIGATIONS.filter((o) => classCodeOf(o.className) === cls.code);

  return (
    <section id="tuition" className={styles.profileSection} aria-labelledby="tuition-heading">
      <div className={studioStyles.rowBetween}>
        <h2 id="tuition-heading" className={studioStyles.cardTitle}>
          <T>Học phí</T>
        </h2>
        <Link href="/studio/tuition" className={studioStyles.kpiLink}>
          <T>Xem trang học phí</T> →
        </Link>
      </div>
      <Card>
        {obligations.length === 0 ? (
          <p className={studioStyles.muted} style={{ margin: 0 }}>
            <T>Chưa có khoản học phí nào của lớp này.</T>
          </p>
        ) : (
          <div className={styles.tableScroll} tabIndex={0} role="region" aria-label={t("Học phí")}>
            <table className={styles.simpleTable}>
              <thead>
                <tr>
                  <th><T>Học viên</T></th>
                  <th><T>Số tiền</T></th>
                  <th><T>Trạng thái</T></th>
                </tr>
              </thead>
              <tbody>
                {obligations.map((o) => (
                  <tr key={o.id}>
                    <td><strong>{o.studentName}</strong></td>
                    <td className={styles.num}>{formatVnd(o.amountVnd)}</td>
                    <td>
                      <T>{OBLIGATION_STATUS[o.status]}</T>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
