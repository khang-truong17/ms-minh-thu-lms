"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import { resolveLogin, validateLogin, type AccountViewState } from "./accountLogic";
import { SAMPLE_PASSWORD, sampleAccounts, type SampleAccount } from "./mock";
import { PasswordField } from "./PasswordField";
import styles from "./Account.module.css";

const STATUS_LABEL: Record<SampleAccount["status"], string> = {
  ACTIVE: "Đang hoạt động",
  PENDING_ACTIVATION: "Chưa kích hoạt",
  LOCKED: "Đang khóa",
  DEACTIVATED: "Ngừng hoạt động",
};

function LoginFormInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const router = useRouter();
  const t = useT();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState<ReactNode>(null);
  const [submitting, setSubmitting] = useState(false);
  const [successTarget, setSuccessTarget] = useState<string | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const isLoading = viewState === "loading" || submitting;
  const effectiveError =
    viewState === "error" ? "Tên đăng nhập hoặc mật khẩu không đúng" : submitError;

  useEffect(() => {
    if (viewState === "error") {
      bannerRef.current?.focus();
    }
  }, [viewState]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isLoading) return;

    const errors = validateLogin(username, password);
    setFieldErrors(errors);
    if (errors.username || errors.password) {
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    const result = resolveLogin(sampleAccounts, username, password, SAMPLE_PASSWORD);
    setSubmitting(false);

    if (result.kind !== "ok") {
      setSubmitError(
        result.kind === "pending" ? (
          <>
            <T>Tài khoản chưa được kích hoạt. Mở link kích hoạt cô Minh Thư đã gửi qua Zalo/email.</T>{" "}
            <Link href={result.account.redirectTo}><T>Mở link kích hoạt mẫu</T></Link>
          </>
        ) : result.kind === "locked" ? (
          t("Tài khoản đang tạm khóa. Vui lòng liên hệ cô Minh Thư để mở khóa.")
        ) : result.kind === "deactivated" ? (
          t("Tài khoản đã ngừng hoạt động. Liên hệ cô Minh Thư nếu muốn học lại; kết quả học tập cũ vẫn được giữ.")
        ) : (
          t("Tên đăng nhập hoặc mật khẩu không đúng")
        ),
      );
      requestAnimationFrame(() => bannerRef.current?.focus());
      return;
    }

    setSuccessTarget(result.redirectTo);
    router.push(result.redirectTo);
  }

  function fillSample(a: SampleAccount) {
    setUsername(a.username);
    setPassword(SAMPLE_PASSWORD);
    setFieldErrors({});
    setSubmitError(null);
    requestAnimationFrame(() => document.getElementById("login-submit")?.focus());
  }

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Đăng nhập"
          subtitle="Dành cho học sinh, phụ huynh và giáo viên lớp Ms. Minh Thư."
        />

        {viewState === "empty" ? (
          <div className={styles.stack}>
            <StatusBanner kind="info">
              <T>Bạn đã đăng nhập trên thiết bị này.</T>
            </StatusBanner>
            <ButtonLink href="/auth/choose-mode" variant="primary" className={styles.fullBtn}>
              <T>Vào lớp học</T>
            </ButtonLink>
          </div>
        ) : (
          <>
            {effectiveError ? (
              <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
                <StatusBanner kind="error">{typeof effectiveError === "string" ? t(effectiveError) : effectiveError}</StatusBanner>
              </div>
            ) : null}

            {successTarget ? (
              <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
                <StatusBanner kind="success">
                  <T>Đăng nhập thành công. Đang chuyển hướng...</T>
                </StatusBanner>
              </div>
            ) : null}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <Input
                label={t("Tên đăng nhập")}
                name="username"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                error={fieldErrors.username ? t(fieldErrors.username) : undefined}
                placeholder={t("Ví dụ: minhan.hs")}
                required
                disabled={isLoading}
              />

              <PasswordField
                label={t("Mật khẩu")}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                error={fieldErrors.password ? t(fieldErrors.password) : undefined}
                required
                disabled={isLoading}
              />

              <div className={styles.actions}>
                <Button
                  id="login-submit"
                  type="submit"
                  variant="primary"
                  className={styles.fullBtn}
                  disabled={isLoading}
                  aria-busy={isLoading || undefined}
                >
                  {isLoading ? (
                    <>
                      <span className={styles.spinner} aria-hidden />
                      <span><T>Đang đăng nhập...</T></span>
                    </>
                  ) : (
                    <T>Đăng nhập</T>
                  )}
                </Button>

                <div className={styles.linksRow}>
                  <Link href="/auth/forgot-password">
                    <T>Quên mật khẩu?</T>
                  </Link>
                </div>
              </div>
            </form>

<details className={styles.samples}>
              <summary className={styles.samplesSummary}>
                <T>Tài khoản mẫu để xem thử</T> ({sampleAccounts.length})
              </summary>
              <p className={styles.demoHint}>
                <T>Dữ liệu giả, không phải học viên thật. Mật khẩu chung:</T> <code>{SAMPLE_PASSWORD}</code>
              </p>
              <ul className={styles.sampleList}>
                {sampleAccounts.map((a) => (
                  <li key={a.username} className={styles.sampleItem}>
                    <div className={styles.sampleText}>
                      <span className={styles.sampleName}>
                        {a.displayName} <code>{a.username}</code>
                      </span>
                      <span className={styles.sampleMeta}>
                        <span className={styles.sampleChip} data-status={a.status}>
                          {t(a.mustChangePassword ? "Phải đổi mật khẩu" : STATUS_LABEL[a.status])}
                        </span>{" "}
                        {t(a.purpose)}
                      </span>
                    </div>
                    <Button variant="outline" className={styles.sampleBtn} onClick={() => fillSample(a)} aria-label={t("Điền sẵn tài khoản {name}", { name: a.username })}>
                      <T>Điền sẵn</T>
                    </Button>
                  </li>
                ))}
              </ul>
            </details>

            <div className={styles.calloutBox}>
              <p className={styles.calloutText}>
                <T>Chưa có tài khoản?</T>{" "}
                <Link href="/admissions">
                  <T>Đăng ký tư vấn / học thử</T>
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

/** CMP-S03-01 · R-S03-01 (/auth/login). */
export function LoginForm() {
  return (
    <AccountViewShell title="Đăng nhập">
      {(viewState) => <LoginFormInner viewState={viewState} />}
    </AccountViewShell>
  );
}
