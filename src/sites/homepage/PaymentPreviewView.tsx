"use client";

import { ShieldCheck } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { T } from "@/shared/i18n/T";
import { HomepageStateGate } from "./HomepageStateGate";
import styles from "./Homepage.module.css";

const INVALID_TOKENS = new Set(["invalid", "expired", "bad-token"]);

export function PaymentPreviewView({ token }: { token: string }) {
  const isInvalid = !token || INVALID_TOKENS.has(token.toLowerCase());

  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}><T>Xác nhận khoản phí (MOD-15 / MOD-16)</T></p>
            <h1 className={styles.pageTitle}><T>Thông tin thanh toán học phí</T></h1>
          </div>
          <SampleDataBadge />
        </div>

        {isInvalid ? (
          <Card>
            <div className={styles.section} style={{ gap: "var(--space-4)" }}>
              <StatusBanner kind="error">
                <T>Liên kết thanh toán không hợp lệ hoặc đã hết hạn. Vui lòng liên hệ cô Minh Thư để nhận liên kết mới.</T>
              </StatusBanner>
              <div>
                <ButtonLink href="/contact" variant="primary">
                  <T>Liên hệ cô Minh Thư</T>
                </ButtonLink>
              </div>
            </div>
          </Card>
        ) : (
          <div className={styles.detailLayout}>
            <Card>
              <div className={styles.section} style={{ gap: "var(--space-4)" }}>
                <h2 className={styles.sectionTitle}><T>HS-PAY-01 · Tóm tắt khoản phí (Mẫu)</T></h2>
                <StatusBanner kind="info">
                  <T>Đây là giao diện xem trước (Mock UI preview). Không thực hiện giao dịch thật, không nhúng script thanh toán bên thứ ba; dự kiến áp dụng</T>{" "}
                  <code>Cache-Control: no-store</code> <T>và</T> <code>Referrer-Policy: no-referrer</code> <T>khi triển khai máy chủ.</T>
                </StatusBanner>
                <dl style={{ display: "grid", gap: "var(--space-3)", margin: 0 }}>
                  <div>
                    <dt className={styles.mutedText}><T>Mã tham chiếu hồ sơ</T></dt>
                    <dd style={{ margin: "var(--space-1) 0 0", fontWeight: 700 }}>{token}</dd>
                  </div>
                  <div>
                    <dt className={styles.mutedText}><T>Lớp đăng ký (Mẫu)</T></dt>
                    <dd style={{ margin: "var(--space-1) 0 0", fontWeight: 700 }}><T>Kids Starter A (Offline)</T></dd>
                  </div>
                  <div>
                    <dt className={styles.mutedText}><T>Số tiền cần xác nhận (Mẫu)</T></dt>
                    <dd style={{ margin: "var(--space-1) 0 0", fontWeight: 800, color: "var(--color-semantic-text-brand-strong)" }}>
                      <T>1.600.000 đ</T>
                    </dd>
                  </div>
                </dl>
              </div>
            </Card>

            <Card tone="mint">
              <div className={styles.section} style={{ gap: "var(--space-3)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}>
                  <ShieldCheck size={22} aria-hidden="true" />
                  <h2 className={styles.sectionTitle}><T>HS-PAY-02 · Hướng dẫn chuyển khoản (Sandbox)</T></h2>
                </div>
                <p className={styles.mutedText} style={{ margin: 0 }}>
                  <T>Thông tin tài khoản nhận học phí sẽ hiển thị tại đây khi kết nối cổng thanh toán thật của cô Minh Thư.</T>
                </p>
                <div
                  style={{
                    padding: "var(--space-4)",
                    borderRadius: "var(--radius-lg)",
                    background: "var(--color-semantic-bg-card)",
                    border: "1px dashed var(--color-semantic-border-default)",
                    textAlign: "center",
                  }}
                >
                  <p style={{ margin: 0, fontWeight: 700 }}><T>Khung QR chuyển khoản (Mẫu)</T></p>
                  <p className={styles.mutedText} style={{ margin: "var(--space-1) 0 0" }}>
                    <T>Nội dung chuyển khoản mẫu:</T> {token}
                  </p>
                </div>
                <ButtonLink href="/" variant="secondary">
                  <T>Quay về trang chủ</T>
                </ButtonLink>
              </div>
            </Card>
          </div>
        )}
      </div>
    </HomepageStateGate>
  );
}
