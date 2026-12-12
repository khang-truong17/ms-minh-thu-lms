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
import { sampleActivateToken } from "./mock";
import { PasswordField } from "./PasswordField";
import styles from "./Account.module.css";

function ActivateFormInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const t = useT();
  const searchParams = useSearchParams();
  const [hasValidToken] = useState(
    () => searchParams.get("token") === sampleActivateToken.token,
  );
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [activated, setActivated] = useState(false);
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
    setActivated(true);
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Kích hoạt tài khoản"
          subtitle="Đặt mật khẩu mới cho tài khoản được cô Thư cấp."
        />

        {isLoading && !isInvalidToken ? (
          <StatusBanner kind="info">
            <T>Đang kiểm tra và kích hoạt tài khoản...</T>
          </StatusBanner>
        ) : null}

        {isInvalidToken ? (
          <div className={styles.stack}>
            <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
              <StatusBanner kind="error">
                <T>
                  Liên kết kích hoạt không hợp lệ hoặc đã hết hạn. Vui lòng liên hệ cô Thư để cấp
                  lại.
                </T>
              </StatusBanner>
            </div>
            <ButtonLink href="/" variant="primary" className={styles.fullBtn}>
              <T>Về trang chủ</T>
            </ButtonLink>
            {viewState === "normal" ? (
              <p className={styles.demoHint}>
                <T>Xem thử với token mẫu:</T>{" "}
                <Link href={`/auth/activate?token=${sampleActivateToken.token}`}>
                  <T>Mở liên kết kích hoạt mẫu</T>
                </Link>
              </p>
            ) : null}
          </div>
        ) : activated ? (
          <div className={styles.stack}>
            <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
              <StatusBanner kind="success">
                <T>Kích hoạt thành công. Em có thể đăng nhập bằng mật khẩu vừa tạo.</T>
              </StatusBanner>
            </div>
            <ButtonLink href="/auth/login" variant="primary" className={styles.fullBtn}>
              <T>Đi đến trang đăng nhập</T>
            </ButtonLink>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <StatusBanner kind="info">
              <T>Tài khoản kích hoạt:</T> <strong>{sampleActivateToken.username}</strong> (
              {sampleActivateToken.displayName})
            </StatusBanner>

            <PasswordField
              label={t("Mật khẩu mới")}
              name="new-password"
              autoComplete="new-password"
              hint={t("Tối thiểu 8 ký tự, dễ nhớ nhưng không dùng ngày sinh.")}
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
                  <span><T>Đang kích hoạt...</T></span>
                </>
              ) : (
                <T>Kích hoạt tài khoản</T>
              )}
            </Button>
          </form>
        )}
      </div>
    </Card>
  );
}

/** CMP-S03-02 · R-S03-02 (/auth/activate). */
export function ActivateAccountForm() {
  return (
    <AccountViewShell title="Kích hoạt tài khoản" forbiddenHref="/" forbiddenLabel="Về trang chủ">
      {(viewState) => <ActivateFormInner viewState={viewState} />}
    </AccountViewShell>
  );
}
