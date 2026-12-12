"use client";

import { useRef, useState, type FormEvent } from "react";
import { Button, ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { StudentPageHeader, StudentStateGate } from "../components/StudentStateGate";
import { sampleProfile } from "../mock";
import { validateIeltsTargetBand } from "./coreLogic";
import styles from "./core.module.css";

export function ProfileView() {
  const t = useT();
  const [bandInput, setBandInput] = useState(
    sampleProfile.ieltsTargetBand !== null ? String(sampleProfile.ieltsTargetBand) : "",
  );
  const [savedBand, setSavedBand] = useState<number | null>(sampleProfile.ieltsTargetBand);
  const [error, setError] = useState<string | null>(null);
  const [savedBanner, setSavedBanner] = useState(false);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  function handleSave(event: FormEvent) {
    event.preventDefault();
    const check = validateIeltsTargetBand(bandInput);
    if (!check.valid || check.value === undefined) {
      setError(t(check.error ?? "Giá trị không hợp lệ."));
      setSavedBanner(false);
      return;
    }
    setError(null);
    setSavedBand(check.value);
    setBandInput(String(check.value));
    setSavedBanner(true);
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  return (
    <>
      <StudentPageHeader
        eyebrow={t("Hồ sơ học viên · R-S04A-17")}
        title={t("Hồ sơ & Mục tiêu")}
        subtitle={t("Xem thông tin tài khoản học viên và cập nhật band mục tiêu IELTS của em.")}
      />

      <StudentStateGate
        emptyFallback={
          <EmptyState
            mascot="mimi"
            title={t("Chưa đặt band mục tiêu IELTS")}
            message={t("Em chưa đặt band mục tiêu IELTS. Hãy nhập mục tiêu của mình bên dưới nhé.")}
            actionLabel={t("Về Tổng quan")}
            actionHref="/learn/student"
          />
        }
      >
        <div className={styles.profileWrap}>
          {savedBanner ? (
            <div ref={bannerRef} tabIndex={-1}>
              <StatusBanner kind="success">
                <strong>
                  {t("Đã lưu mục tiêu IELTS: Band {band}", { band: savedBand?.toFixed(1) ?? "" })}
                </strong>
              </StatusBanner>
            </div>
          ) : null}

          <Card>
            <h2 className={styles.cardTitle}><T>Thông tin học viên</T></h2>
            <p className={styles.muted}>
              <T>Họ và tên:</T> <strong>{sampleProfile.fullName}</strong>
            </p>
            <p className={styles.muted}>
              {t("Email tài khoản (mẫu): {email}", { email: sampleProfile.email })}
            </p>
            <p className={styles.muted}>
              {t("Chương trình chính: {program}", { program: t(sampleProfile.programName) })}
            </p>
            <div className={styles.actionsRow}>
              <ButtonLink href="/auth/profile" variant="secondary">
                <T>Quản lý tài khoản</T>
              </ButtonLink>
              <ButtonLink href="/auth/sessions" variant="outline">
                <T>Phiên đăng nhập</T>
              </ButtonLink>
            </div>
          </Card>

          {sampleProfile.isIeltsTrack ? (
            <Card>
              <h2 className={styles.cardTitle}><T>Band mục tiêu IELTS</T></h2>
              <p className={styles.muted}>
                <T>Chỉ nhận giá trị từ 4.0 đến 9.0 theo bước 0.5 (ví dụ: 6.5).</T>
              </p>
              <form onSubmit={handleSave} className={styles.formStack} style={{ marginTop: "var(--space-3)" }}>
                <Input
                  label={t("Band mục tiêu IELTS")}
                  hint={t("Bước 0.5 · từ 4.0 đến 9.0")}
                  value={bandInput}
                  onChange={(e) => {
                    setBandInput(e.target.value);
                    setSavedBanner(false);
                  }}
                  error={error ?? undefined}
                  inputMode="decimal"
                  placeholder="6.5"
                />
                <div>
                  <Button type="submit" variant="primary">
                    <T>Lưu mục tiêu IELTS</T>
                  </Button>
                </div>
              </form>
            </Card>
          ) : null}

          <Card tone="lavender">
            <h2 className={styles.cardTitle}><T>Mục tiêu chung (Thiếu nhi / THCS)</T></h2>
            <p className={styles.muted}>
              <T>Mục tiêu học tập cho chương trình Thiếu nhi và THCS sẽ được bổ sung sau giai đoạn MVP theo IA §4.</T>
            </p>
          </Card>
        </div>
      </StudentStateGate>
    </>
  );
}
