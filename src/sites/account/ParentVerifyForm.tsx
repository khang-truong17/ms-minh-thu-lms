"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ClipboardEvent, type FormEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import {
  nextLockoutState,
  normalizePinPaste,
  validateParentPin,
  type AccountViewState,
} from "./accountLogic";
import { sampleParentCredential } from "./mock";
import styles from "./Account.module.css";

function ParentVerifyInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const router = useRouter();
  const t = useT();
  const [pin, setPin] = useState("");
  const [fieldError, setFieldError] = useState<string | undefined>(undefined);
  const [failedCount, setFailedCount] = useState(0);
  const [lockedUntilMs, setLockedUntilMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [statusMsg, setStatusMsg] = useState<{
    kind: "error" | "success";
    text: string;
  } | null>(
    viewState === "error" ? { kind: "error", text: "Mã xác thực không đúng" } : null,
  );
  const [submitting, setSubmitting] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const isLoading = viewState === "loading" || submitting;
  const isLocked = lockedUntilMs !== null && nowMs < lockedUntilMs;

  useEffect(() => {
    if (!lockedUntilMs) return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      if (current >= lockedUntilMs) {
        setLockedUntilMs(null);
        setFailedCount(0);
        setStatusMsg(null);
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockedUntilMs]);

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    const pasted = e.clipboardData.getData("text");
    const normalized = normalizePinPaste(pasted, 6);
    if (normalized) {
      e.preventDefault();
      setPin(normalized);
      setFieldError(undefined);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isLoading || isLocked || viewState === "empty") return;

    const err = validateParentPin(pin);
    setFieldError(err);
    if (err) return;

    setSubmitting(true);

    if (pin.trim() === sampleParentCredential.demoPin) {
      setSubmitting(false);
      setFailedCount(0);
      setStatusMsg({
        kind: "success",
        text: t("Xác thực thành công (phiên {minutes} phút). Đang chuyển sang Chế độ Phụ huynh...", {
          minutes: sampleParentCredential.sessionMinutes,
        }),
      });
      requestAnimationFrame(() => bannerRef.current?.focus());
      router.push("/learn/parent");
      return;
    }

    const currentNow = Date.now();
    setNowMs(currentNow);
    const next = nextLockoutState(
      failedCount,
      currentNow,
      sampleParentCredential.maxAttempts,
      sampleParentCredential.lockMinutes,
    );
    setFailedCount(next.failedCount);
    setLockedUntilMs(next.lockedUntilMs);
    setSubmitting(false);

    if (next.lockedUntilMs !== null) {
      setStatusMsg({
        kind: "error",
        text: t("Đã nhập sai {max} lần. Chức năng xác thực tạm khóa {minutes} phút.", {
          max: sampleParentCredential.maxAttempts,
          minutes: sampleParentCredential.lockMinutes,
        }),
      });
    } else {
      setStatusMsg({
        kind: "error",
        text: t("Mã xác thực không đúng. Còn {remaining} lần thử.", {
          remaining: next.remainingAttempts,
        }),
      });
    }
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  const remainingTotalSeconds =
    lockedUntilMs !== null ? Math.ceil(Math.max(0, lockedUntilMs - nowMs) / 1000) : 0;
  const remainingMinutes = Math.floor(remainingTotalSeconds / 60);
  const remainingSeconds = String(remainingTotalSeconds % 60).padStart(2, "0");

  return (
    <Card>
      <div className={styles.cardBody}>
        <AccountCardHeader
          title="Xác thực Phụ huynh"
          subtitle="Nhập mã PIN / OTP để mở Chế độ Phụ huynh (hiệu lực 20 phút)."
        />

        {viewState === "empty" ? (
          <div className={styles.stack}>
            <StatusBanner kind="warning">
              <T>Tài khoản chưa cài khóa phụ huynh, vui lòng liên hệ cô Thư để thiết lập.</T>
            </StatusBanner>
            <div className={styles.linksRow}>
              <Link href="/auth/choose-mode">
                <T>Quay lại chọn chế độ</T>
              </Link>
            </div>
          </div>
        ) : (
          <>
            {isLocked && lockedUntilMs !== null ? (
              <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
                <StatusBanner kind="error">
                  <T vars={{ max: sampleParentCredential.maxAttempts }}>
                    {"Đã nhập sai {max} lần. Vui lòng thử lại sau"}
                  </T>{" "}
                  <strong>
                    <T vars={{ minutes: remainingMinutes, seconds: remainingSeconds }}>
                      {"{minutes} phút {seconds} giây"}
                    </T>
                  </strong>
                  .
                </StatusBanner>
              </div>
            ) : statusMsg ? (
              <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
                <StatusBanner kind={statusMsg.kind}>{t(statusMsg.text)}</StatusBanner>
              </div>
            ) : null}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <Input
                label={t("Mã PIN / OTP Phụ huynh")}
                name="parent-pin"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                onPaste={handlePaste}
                error={fieldError ? t(fieldError) : undefined}
                hint={t("Cho phép dán mã từ trình quản lý mật khẩu hoặc email.")}
                className={styles.pinInput}
                required
                disabled={isLoading || isLocked}
              />

              <Button
                type="submit"
                variant="primary"
                className={styles.fullBtn}
                disabled={isLoading || isLocked}
                aria-busy={isLoading || undefined}
              >
                {isLoading ? (
                  <>
                    <span className={styles.spinner} aria-hidden />
                    <span><T>Đang xác thực...</T></span>
                  </>
                ) : (
                  <T>Xác nhận</T>
                )}
              </Button>
            </form>

            <p className={styles.demoHint}>
              <T>Mã PIN mẫu:</T> <code>{sampleParentCredential.demoPin}</code> (
              <T>nhập sai 5 lần để thử khóa 15 phút</T>).{" "}
              <T>Quên PIN? Liên hệ cô Thư khôi phục tại</T> <code>/studio/parents</code>.
            </p>

            <div className={styles.linksRow}>
              <Link href="/auth/choose-mode">
                <T>Quay lại chọn chế độ</T>
              </Link>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}

/** CMP-S03-06 · R-S03-06 (/auth/parent-verify). */
export function ParentVerifyForm() {
  return (
    <AccountViewShell title="Xác thực Phụ huynh">
      {(viewState) => <ParentVerifyInner viewState={viewState} />}
    </AccountViewShell>
  );
}
