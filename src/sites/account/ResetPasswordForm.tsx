"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import { validatePasswordPair, type AccountViewState } from "./accountLogic";
import { sampleResetToken } from "./mock";
import { PasswordField } from "./PasswordField";
import styles from "./Account.module.css";

function ResetPasswordInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const t = useT();
  const searchParams = useSearchParams();
  const [hasValidToken] = useState(
    () => searchParams.get("token") === sampleResetToken.token,
  );
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (url.searchParams.has("token")) {
      url.searchParams.delete("token");
      window.history.replaceState(null, "", url.pathname + url.search);
    }
  }, []);

  const isLoading = viewState === "loading" || submitting;
  const isInvalidToken =
    viewState === "empty" || viewState === "error" || !hasValidToken;

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isLoading || isInvalidToken) return;

    const errors = validatePasswordPair(password, confirm, 8);
    setFieldErrors(errors);
    if (errors.password || errors.confirm) return;

    setSubmitting(true);
    setSubmitting(false);
    setSaved(true);
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Đặt lại mật khẩu"
          subtitle="Tạo mật khẩu mới cho tài khoản của bạn. Mọi phiên đăng nhập cũ sẽ được đăng xuất."
        />

        {isInvalidToken ? (
          <div className={styles.stack}>
            <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
              <StatusBanner kind="error">
                <T>Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn.</T>
              </StatusBanner>
            </div>
            <ButtonLink href="/auth/forgot-password" variant="primary" className={styles.fullBtn}>
              <T>Yêu cầu liên kết mới</T>
            </ButtonLink>
            {viewState === "normal" ? (
              <p className={styles.demoHint}>
                <T>Xem thử với token mẫu:</T>{" "}
                <Link href={`/auth/reset-password?token=${sampleResetToken.token}`}>
                  <T>Mở liên kết đặt lại mẫu</T>
                </Link>
              </p>
            ) : null}
          </div>
        ) : saved ? (
          <div className={styles.stack}>
            <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
              <StatusBanner kind="success">
                <T>Đặt lại mật khẩu thành công. Vui lòng đăng nhập lại.</T>
              </StatusBanner>
            </div>
            <ButtonLink href="/auth/login" variant="primary" className={styles.fullBtn}>
              <T>Đăng nhập ngay</T>
            </ButtonLink>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <PasswordField
              label={t("Mật khẩu mới")}
              name="new-password"
              autoComplete="new-password"
              hint={t("Mật khẩu tối thiểu 8 ký tự.")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={fieldErrors.password ? t(fieldErrors.password) : undefined}
              required
              disabled={isLoading}
            />

            <PasswordField
              label={t("Xác nhận mật khẩu mới")}
              name="confirm-password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              error={fieldErrors.confirm ? t(fieldErrors.confirm) : undefined}
              required
              disabled={isLoading}
            />

            <Button
              type="submit"
              variant="primary"
              className={styles.fullBtn}
              disabled={isLoading}
              aria-busy={isLoading || undefined}
            >
              {isLoading ? (
                <>
                  <span className={styles.spinner} aria-hidden />
                  <span><T>Đang lưu...</T></span>
                </>
              ) : (
                <T>Lưu mật khẩu mới</T>
              )}
            </Button>
          </form>
        )}
      </div>
    </Card>
  );
}

/** CMP-S03-04 · R-S03-04 (/auth/reset-password). */
export function ResetPasswordForm() {
  return (
    <AccountViewShell
      title="Đặt lại mật khẩu"
      forbiddenHref="/auth/forgot-password"
      forbiddenLabel="Yêu cầu liên kết mới"
    >
      {(viewState) => <ResetPasswordInner viewState={viewState} />}
    </AccountViewShell>
  );
}
