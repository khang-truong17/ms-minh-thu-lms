"use client";

import { ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { Skeleton } from "@/shared/components/ui/Feedback";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AccountCardHeader, AccountViewShell } from "./AccountViewShell";
import type { AccountViewState } from "./accountLogic";
import { sampleProfile } from "./mock";
import styles from "./Account.module.css";

function ModeSelectorInner({
  viewState,
}: {
  viewState: Exclude<AccountViewState, "forbidden">;
}) {
  const router = useRouter();
  const t = useT();
  const [switching, setSwitching] = useState<"STUDENT" | "PARENT" | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(
    viewState === "error" ? "Không thể chuyển chế độ, vui lòng thử lại" : null,
  );

  function choose(mode: "STUDENT" | "PARENT") {
    if (switching) return;
    setErrorMsg(null);
    setSwitching(mode);
    router.push(mode === "STUDENT" ? "/learn/student" : "/auth/parent-verify");
  }

  return (
    <div className={styles.stack}>
      <Card>
        <div className={styles.cardBody}>
          <AccountCardHeader
            title="Chọn chế độ"
            subtitle={t("Tài khoản {fullName} ({username})", {
              fullName: sampleProfile.fullName,
              username: sampleProfile.username,
            })}
          />
          {errorMsg ? (
            <div className={styles.stack}>
              <StatusBanner kind="error">{t(errorMsg)}</StatusBanner>
              <Button variant="outline" onClick={() => setErrorMsg(null)}>
                <T>Thử lại</T>
              </Button>
            </div>
          ) : null}
        </div>
      </Card>

      {viewState === "loading" ? (
        <div className={styles.modeGrid} aria-label={t("Đang tải danh sách chế độ")}>
          <Card>
            <div className={styles.skeletonStack}>
              <Skeleton height={28} width="65%" radius="md" />
              <Skeleton height={44} width="100%" radius="md" />
              <Skeleton height={52} width="100%" radius="pill" />
            </div>
          </Card>
          <Card>
            <div className={styles.skeletonStack}>
              <Skeleton height={28} width="65%" radius="md" />
              <Skeleton height={44} width="100%" radius="md" />
              <Skeleton height={52} width="100%" radius="pill" />
            </div>
          </Card>
        </div>
      ) : (
        <div className={styles.modeGrid}>
          <Card tone="pink" className={styles.modeCard}>
            <div className={styles.cardBody}>
              <div className={styles.modeHeader}>
                <MascotFigure name="mimi" size={56} />
                <div>
                  <h2 className={styles.modeTitle}><T>Chế độ Học sinh</T></h2>
                  <p className={styles.subtitle}>Student Mode</p>
                </div>
              </div>
              <p className={styles.modeDesc}>
                <T>
                  Vào lớp học, xem bài giảng, làm bài tập về nhà và theo dõi hành trình leo núi cùng
                  Mimi.
                </T>
              </p>
            </div>
            <Button
              variant="primary"
              className={styles.modeBtn}
              disabled={switching !== null}
              aria-busy={switching === "STUDENT" || undefined}
              onClick={() => choose("STUDENT")}
            >
              <T>{switching === "STUDENT" ? "Đang vào lớp..." : "Vào Chế độ Học sinh"}</T>
            </Button>
          </Card>

          <Card tone="lavender" className={styles.modeCard}>
            <div className={styles.cardBody}>
              <div className={styles.modeHeader}>
                <ShieldCheck size={44} aria-hidden />
                <div>
                  <h2 className={styles.modeTitle}><T>Chế độ Phụ huynh</T></h2>
                  <p className={styles.subtitle}>Parent Mode</p>
                </div>
              </div>
              <p className={styles.modeDesc}>
                <T>
                  Xem báo cáo tiến độ, lịch học và học phí của con. Yêu cầu xác thực riêng, không
                  làm bài thay học sinh.
                </T>
              </p>
            </div>
            <Button
              variant="secondary"
              className={styles.modeBtn}
              disabled={switching !== null}
              aria-busy={switching === "PARENT" || undefined}
              onClick={() => choose("PARENT")}
            >
              <T>{switching === "PARENT" ? "Đang chuyển..." : "Vào Chế độ Phụ huynh"}</T>
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}

/** CMP-S03-05 · R-S03-05 (/auth/choose-mode). */
export function ModeSelector() {
  return (
    <AccountViewShell title="Chọn chế độ" width="wide">
      {(viewState) => <ModeSelectorInner viewState={viewState} />}
    </AccountViewShell>
  );
}
