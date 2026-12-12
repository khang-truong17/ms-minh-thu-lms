"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import { validatePasswordPair, type AccountViewState } from "./accountLogic";
import { sampleProfile } from "./mock";
import { PasswordField } from "./PasswordField";
import styles from "./Account.module.css";

function AccountProfileInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const t = useT();
  const [backupEmail, setBackupEmail] = useState(sampleProfile.verifiedEmail);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [readOnlyParentPreview, setReadOnlyParentPreview] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ password?: string; confirm?: string }>({});
  const [submitStatus, setSubmitStatus] = useState<{
    kind: "success" | "error";
    text: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const effectiveStatus =
    viewState === "error"
      ? { kind: "error" as const, text: "Không thể lưu thay đổi, vui lòng thử lại" }
      : submitStatus;

  useEffect(() => {
    if (viewState === "error") {
      bannerRef.current?.focus();
    }
  }, [viewState]);

  function handleSave(e: FormEvent) {
    e.preventDefault();
    if (saving || readOnlyParentPreview) return;

    if (newPassword || confirmPassword) {
      const errs = validatePasswordPair(newPassword, confirmPassword, 8);
      setFieldErrors(errs);
      if (errs.password || errs.confirm) return;
    } else {
      setFieldErrors({});
    }

    setSaving(true);
    setSaving(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSubmitStatus({ kind: "success", text: "Đã cập nhật hồ sơ" });
    requestAnimationFrame(() => bannerRef.current?.focus());
  }

  if (viewState === "loading") {
    return (
      <div className={styles.stack} aria-label={t("Đang tải hồ sơ tài khoản")}>
        <Card>
          <div className={styles.skeletonStack}>
            <Skeleton height={28} width="45%" radius="md" />
            <Skeleton height={20} width="80%" radius="md" />
            <Skeleton height={20} width="65%" radius="md" />
          </div>
        </Card>
        <Card>
          <div className={styles.skeletonStack}>
            <Skeleton height={24} width="40%" radius="md" />
            <Skeleton height={44} width="100%" radius="md" />
            <Skeleton height={44} width="100%" radius="md" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.stack}>
      <Card>
        <div className={styles.cardBody}>
          <AccountCardHeader
            title="Hồ sơ tài khoản"
            subtitle={sampleProfile.className}
          />

          {viewState === "empty" ? (
            <StatusBanner kind="info">
              <T>Chưa có thông tin liên hệ dự phòng</T>
            </StatusBanner>
          ) : null}

          <dl className={styles.infoList}>
            <div className={styles.infoItem}>
              <dt className={styles.infoTerm}><T>Tên đăng nhập</T></dt>
              <dd className={styles.infoValue}>{sampleProfile.username}</dd>
            </div>
            <div className={styles.infoItem}>
              <dt className={styles.infoTerm}><T>Họ và tên</T></dt>
              <dd className={styles.infoValue}>{sampleProfile.fullName}</dd>
            </div>
            <div className={styles.infoItem}>
              <dt className={styles.infoTerm}><T>Vai trò</T></dt>
              <dd className={styles.infoValue}>{t(sampleProfile.roleLabel)}</dd>
            </div>
            <div className={styles.infoItem}>
              <dt className={styles.infoTerm}><T>Trạng thái</T></dt>
              <dd className={styles.infoValue}>{t(sampleProfile.statusLabel)}</dd>
            </div>
            {viewState !== "empty" ? (
              <>
                <div className={styles.infoItem}>
                  <dt className={styles.infoTerm}><T>Phụ huynh liên kết</T></dt>
                  <dd className={styles.infoValue}>{t(sampleProfile.guardianName)}</dd>
                </div>
                <div className={styles.infoItem}>
                  <dt className={styles.infoTerm}><T>Liên hệ đã xác minh</T></dt>
                  <dd className={styles.infoValue}>
                    {sampleProfile.verifiedEmail} · {sampleProfile.verifiedPhone}
                  </dd>
                </div>
              </>
            ) : null}
          </dl>

          <div className={styles.linksRow}>
            <ButtonLink href="/auth/sessions" variant="outline">
              <T>Quản lý phiên đăng nhập</T>
            </ButtonLink>
            <Button
              variant="ghost"
              onClick={() => setReadOnlyParentPreview((prev) => !prev)}
            >
              <T>
                {readOnlyParentPreview
                  ? "Chuyển về chế độ Học sinh (có quyền sửa)"
                  : "Xem thử chế độ Phụ huynh (chỉ đọc)"}
              </T>
            </Button>
          </div>
        </div>
      </Card>

      {readOnlyParentPreview ? (
        <Card tone="lavender">
          <div className={styles.cardBody}>
            <StatusBanner kind="info">
              <T>
                Chế độ Phụ huynh (PM) chỉ có quyền xem hồ sơ. Để đổi mật khẩu, vui lòng chuyển sang
                tài khoản chính hoặc liên hệ cô Thư.
              </T>
            </StatusBanner>
          </div>
        </Card>
      ) : (
        <Card>
          <div className={styles.cardBody}>
            <h2 className={styles.modeTitle}><T>Đổi mật khẩu & liên hệ dự phòng</T></h2>

            {effectiveStatus ? (
              <div ref={bannerRef} tabIndex={-1} className={styles.bannerFocus}>
                <StatusBanner kind={effectiveStatus.kind}>{t(effectiveStatus.text)}</StatusBanner>
              </div>
            ) : null}

            <form className={styles.form} onSubmit={handleSave} noValidate>
              <Input
                label={t("Email liên hệ dự phòng")}
                name="backup-email"
                type="email"
                autoComplete="email"
                value={backupEmail}
                onChange={(e) => setBackupEmail(e.target.value)}
                disabled={saving}
              />

              <PasswordField
                label={t("Mật khẩu hiện tại")}
                name="current-password"
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                disabled={saving}
              />

              <PasswordField
                label={t("Mật khẩu mới (nếu muốn đổi)")}
                name="new-password"
                autoComplete="new-password"
                hint={t("Tối thiểu 8 ký tự.")}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                error={fieldErrors.password ? t(fieldErrors.password) : undefined}
                disabled={saving}
              />

              <PasswordField
                label={t("Xác nhận mật khẩu mới")}
                name="confirm-password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                error={fieldErrors.confirm ? t(fieldErrors.confirm) : undefined}
                disabled={saving}
              />

              <div className={styles.linksRow}>
                <Button type="submit" variant="primary" disabled={saving}>
                  <T>{saving ? "Đang lưu..." : "Lưu thay đổi"}</T>
                </Button>
                <Link href="/auth/choose-mode">
                  <T>Quay lại chọn chế độ</T>
                </Link>
              </div>
            </form>
          </div>
        </Card>
      )}
    </div>
  );
}

/** CMP-S03-07 · R-S03-07 (/auth/profile). */
export function AccountProfileView() {
  return (
    <AccountViewShell title="Hồ sơ tài khoản" width="wide">
      {(viewState) => <AccountProfileInner viewState={viewState} />}
    </AccountViewShell>
  );
}
