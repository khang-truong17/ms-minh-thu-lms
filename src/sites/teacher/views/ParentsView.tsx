"use client";

import { Clock, Lock, ShieldCheck, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Dialog } from "@/shared/components/ui/Dialog";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats, PersonCell } from "../components/PageParts";
import { MOCK_GUARDIANS, type GuardianRecord } from "../mock";
import styles from "../studio.module.css";

export function ParentsView() {
  const t = useT();
  const [guardians, setGuardians] = useState<GuardianRecord[]>(MOCK_GUARDIANS);
  const [query, setQuery] = useState("");
  const [resetTarget, setResetTarget] = useState<GuardianRecord | null>(null);
  const [feedbackTarget, setFeedbackTarget] = useState<GuardianRecord | null>(null);
  const [feedbackText, setFeedbackText] = useState("");
  const [banner, setBanner] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return guardians;
    return guardians.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.studentName.toLowerCase().includes(q) ||
        g.phone.toLowerCase().includes(q),
    );
  }, [guardians, query]);

  function handleResetLock() {
    if (!resetTarget) return;
    setGuardians((prev) =>
      prev.map((g) =>
        g.id === resetTarget.id ? { ...g, credentialLocked: false, lockUntil: undefined } : g,
      ),
    );
    setBanner(
      t("Đã đặt lại khóa Parent Mode cho {name} (phụ huynh em {studentName}) và ghi audit_events.", {
        name: resetTarget.name,
        studentName: resetTarget.studentName,
      }),
    );
    setResetTarget(null);
  }

  function handleSendFeedback() {
    if (!feedbackTarget || !feedbackText.trim()) return;
    setBanner(
      t("Đã gửi nhận xét tới {name} (hiển thị tại cổng Phụ huynh).", { name: feedbackTarget.name }),
    );
    setFeedbackText("");
    setFeedbackTarget(null);
  }

  const columns: DataTableColumn<GuardianRecord>[] = [
    {
      key: "guardian",
      header: t("Phụ huynh"),
      sortValue: (g) => g.name,
      cell: (g) => (
        <PersonCell name={`${g.name} (${g.relation})`} sub={`${g.phone} · ${g.email}`} />
      ),
    },
    {
      key: "student",
      header: t("Học viên"),
      sortValue: (g) => g.studentName,
      cell: (g) => g.studentName,
    },
    {
      key: "link",
      header: t("Liên kết"),
      cell: (g) => (
        <span
          className={`${styles.badge} ${
            g.linkStatus === "VERIFIED" ? styles.badgeSuccess : styles.badgeWarning
          }`}
        >
          {g.linkStatus}
        </span>
      ),
    },
    {
      key: "lock",
      header: "Parent Mode",
      cell: (g) =>
        g.credentialLocked ? (
          <span className={`${styles.badge} ${styles.badgeError}`}>
            {g.lockUntil ?? t("Đang khóa")}
          </span>
        ) : (
          <span className={`${styles.badge} ${styles.badgeSuccess}`}>
            <T>Bình thường</T>
          </span>
        ),
    },
    {
      key: "actions",
      header: t("Thao tác"),
      cell: (g) => (
        <div className={styles.rowActions}>
          <Button variant="outline" onClick={() => setFeedbackTarget(g)}>
            <T>Gửi nhận xét</T>
          </Button>
          {g.credentialLocked ? (
            <Button variant="primary" onClick={() => setResetTarget(g)}>
              <T>Đặt lại khóa</T>
            </Button>
          ) : null}
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-14 · Quản lý Phụ huynh</T>
          </p>
          <h1 className={styles.title}>
            <T>Phụ huynh & Parent Mode</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Theo dõi liên kết phụ huynh, đặt lại khóa Parent Mode (15p) khi bị khóa và gửi nhận xét trực tiếp.
            </T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Phụ huynh"), value: guardians.length, icon: Users },
          { label: t("Đã xác minh"), value: guardians.filter((g) => g.linkStatus === "VERIFIED").length, icon: ShieldCheck },
          { label: t("Chờ xác minh"), value: guardians.filter((g) => g.linkStatus === "PENDING").length, icon: Clock },
          { label: t("Đang khóa đăng nhập"), value: guardians.filter((g) => g.credentialLocked).length, icon: Lock },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <div className={styles.toolbar}>
        <div className={styles.searchField}>
          <Input
            label={t("Tìm theo tên phụ huynh, học viên hoặc SĐT")}
            placeholder={t("Nhập từ khóa...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <DataTable
          columns={columns}
          rows={filtered}
          getRowKey={(g) => g.id}
          caption={t("Danh sách phụ huynh")}
          emptyState={
            <EmptyState
              mascot="mimi"
              message={t("Chưa có liên kết phụ huynh nào khớp bộ lọc.")}
              actionLabel={t("Xóa bộ lọc")}
              onAction={() => setQuery("")}
            />
          }
        />
      </Card>

      <ConfirmDialog
        open={resetTarget !== null}
        onClose={() => setResetTarget(null)}
        onConfirm={handleResetLock}
        title={t("Đặt lại khóa Parent Mode")}
        description={
          resetTarget
            ? t("Mở khóa xác thực Parent Mode cho {name} (học viên {studentName}) và ghi audit_events?", {
                name: resetTarget.name,
                studentName: resetTarget.studentName,
              })
            : ""
        }
        confirmLabel={t("Đặt lại khóa")}
      />

      <Dialog
        open={feedbackTarget !== null}
        onClose={() => setFeedbackTarget(null)}
        title={feedbackTarget ? t("Gửi nhận xét tới {name}", { name: feedbackTarget.name }) : t("Gửi nhận xét")}
        footer={
          <>
            <Button variant="outline" onClick={() => setFeedbackTarget(null)}>
              <T>Hủy</T>
            </Button>
            <Button variant="primary" onClick={handleSendFeedback} disabled={!feedbackText.trim()}>
              <T>Gửi nhận xét</T>
            </Button>
          </>
        }
      >
        <Textarea
          label={t("Nội dung nhận xét")}
          placeholder={t("Nhận xét về thái độ học tập, chuyên cần hoặc tiến bộ của học viên...")}
          value={feedbackText}
          onChange={(e) => setFeedbackText(e.target.value)}
          required
        />
      </Dialog>
    </div>
  );
}
