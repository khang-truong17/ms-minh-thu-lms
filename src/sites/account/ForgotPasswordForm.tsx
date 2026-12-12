"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import { validateForgotIdentifier, type AccountViewState } from "./accountLogic";
import styles from "./Account.module.css";

function ForgotPasswordInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const t = useT();
  const [identifier, setIdentifier] = useState("");
  const [fieldError, setFieldError] = useState<string | undefined>(undefined);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const isLoading = viewState === "loading" || submitting;
  const effectiveFieldError =
    viewState === "empty" ? "Vui lòng nhập tên đăng nhập hoặc email" : fieldError;
  const effectiveSubmitError =
    viewState === "error" ? "Hệ thống đang bận, vui lòng thử lại sau ít phút" : submitError;

  useEffect(() => {
    if (viewState === "error") {
      bannerRef.current?.focus();
    }
  }, [viewState]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isLoading) return;

    const err = validateForgotIdentifier(identifier);
    setFieldError(err);
    if (err) return;

    setSubmitError(null);
    setSubmitting(true);
    setSubmitting(false);
    setSubmitted(true);
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Quên mật khẩu"
          subtitle="Nhập tên đăng nhập hoặc email đã xác minh để nhận liên kết đặt lại (hiệu lực 30 phút)."
        />

        {effectiveSubmitError ? (
          <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
            <StatusBanner kind="error">{t(effectiveSubmitError)}</StatusBanner>
          </div>
        ) : null}

        {submitted ? (
          <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
            <StatusBanner kind="success">
              <T>Nếu thông tin khớp với hệ thống, hướng dẫn đặt lại mật khẩu đã được gửi.</T>
            </StatusBanner>
          </div>
        ) : null}

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <Input
            label={t("Tên đăng nhập hoặc email")}
            name="identifier"
            autoComplete="username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            error={effectiveFieldError ? t(effectiveFieldError) : undefined}
            placeholder={t("Ví dụ: minhan.hs hoặc lan@example.com")}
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
                <span><T>Đang gửi...</T></span>
              </>
            ) : (
              <T>Gửi hướng dẫn đặt lại</T>
            )}
          </Button>
        </form>

        <div className={styles.linksRow}>
          <Link href="/auth/login">
            <T>Quay lại đăng nhập</T>
          </Link>
        </div>
      </div>
    </Card>
  );
}

/** CMP-S03-03 · R-S03-03 (/auth/forgot-password). */
export function ForgotPasswordForm() {
  return (
    <AccountViewShell title="Quên mật khẩu">
      {(viewState) => <ForgotPasswordInner viewState={viewState} />}
    </AccountViewShell>
  );
}
