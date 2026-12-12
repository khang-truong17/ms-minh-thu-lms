"use client";

import { HardDrive, History, Hourglass, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  MOCK_AUDIT_EVENTS,
  MOCK_BACKUPS,
  MOCK_POLICIES,
  type AuditEventRecord,
  type BackupRecord,
  type PolicySetting,
} from "../mock";
import { PageStats } from "../components/PageParts";
import styles from "../studio.module.css";

export function SettingsView() {
  const t = useT();
  const [policies, setPolicies] = useState<PolicySetting[]>(MOCK_POLICIES);
  const [backups] = useState<BackupRecord[]>(MOCK_BACKUPS);
  const [auditQuery, setAuditQuery] = useState("");
  const [restoreTarget, setRestoreTarget] = useState<BackupRecord | null>(null);
  const [banner, setBanner] = useState<string | null>(null);

  const filteredAudit = useMemo(() => {
    const q = auditQuery.trim().toLowerCase();
    if (!q) return MOCK_AUDIT_EVENTS;
    return MOCK_AUDIT_EVENTS.filter(
      (ev) =>
        ev.action.toLowerCase().includes(q) ||
        ev.entityType.toLowerCase().includes(q) ||
        ev.summary.toLowerCase().includes(q),
    );
  }, [auditQuery]);

  function handleSavePolicies() {
    setBanner(t("Đã lưu policy_settings và ghi audit_events."));
  }

  function handleConfirmRestore() {
    if (!restoreTarget) return;
    setBanner(
      t("Đã tạo yêu cầu khôi phục theo từng mục (D-40) từ bản sao lưu {id} và ghi audit_events.", {
        id: restoreTarget.id,
      }),
    );
    setRestoreTarget(null);
  }

  const backupColumns: DataTableColumn<BackupRecord>[] = [
    {
      key: "id",
      header: t("Bản sao lưu"),
      cell: (b) => (
        <div>
          <strong>{b.id}</strong>
          <div className={styles.muted}>{b.scopeSummary}</div>
        </div>
      ),
    },
    {
      key: "time",
      header: t("Thời gian"),
      cell: (b) => `${b.startedAt} → ${b.finishedAt}`,
    },
    {
      key: "checksum",
      header: "Checksum",
      cell: (b) => <code>{b.checksum}</code>,
    },
    {
      key: "action",
      header: t("Khôi phục (D-40)"),
      cell: (b) => (
        <Button variant="accentSky" onClick={() => setRestoreTarget(b)}>
          <T>Khôi phục từng mục</T>
        </Button>
      ),
    },
  ];

  // Read-only audit log columns (no edit/delete buttons)
  const auditColumns: DataTableColumn<AuditEventRecord>[] = [
    {
      key: "time",
      header: t("Thời gian"),
      sortValue: (a) => a.occurredAt,
      cell: (a) => a.occurredAt,
    },
    {
      key: "action",
      header: t("Hành động"),
      sortValue: (a) => a.action,
      cell: (a) => <span className={`${styles.badge} ${styles.badgeInfo}`}>{a.action}</span>,
    },
    {
      key: "entity",
      header: t("Đối tượng"),
      cell: (a) => `${a.entityType} (${a.entityId})`,
    },
    {
      key: "summary",
      header: t("Chi tiết"),
      cell: (a) => a.summary,
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-17 · Cài đặt, Sao lưu & Nhật ký kiểm toán</T>
          </p>
          <h1 className={styles.title}>
            <T>Cài đặt hệ thống & Audit Log</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Quản lý policy_settings, khôi phục từng mục từ backups (D-40) và tra cứu audit_events chỉ đọc.</T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Chính sách"), value: policies.length, icon: SlidersHorizontal },
          { label: t("Chờ quyết định"), value: policies.filter((p) => p.status === "PENDING_DECISION").length, icon: Hourglass },
          { label: t("Bản sao lưu"), value: backups.length, icon: HardDrive },
          { label: t("Sự kiện audit"), value: MOCK_AUDIT_EVENTS.length, icon: History },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <Tabs
        ariaLabel={t("Cài đặt, sao lưu và nhật ký kiểm toán")}
        items={[
          {
            value: "policies",
            label: t("Cài đặt chính sách"),
            content: (
              <Card>
                <div className={styles.stack}>
                  {policies.map((pol) => (
                    <div key={pol.key} className={styles.rowBetween}>
                      <div style={{ flex: "1 1 280px" }}>
                        <strong>{pol.label}</strong>
                        <div className={styles.muted}>
                          <code>{pol.key}</code> · <T>Tham chiếu:</T> {pol.decisionRef} ({pol.status})
                        </div>
                      </div>
                      <Input
                        label={t("Giá trị")}
                        value={pol.valueJson}
                        onChange={(e) =>
                          setPolicies((prev) =>
                            prev.map((p) =>
                              p.key === pol.key ? { ...p, valueJson: e.target.value } : p,
                            ),
                          )
                        }
                      />
                    </div>
                  ))}
                  <div className={styles.rowActions}>
                    <Button variant="primary" onClick={handleSavePolicies}>
                      <T>Lưu cấu hình chính sách</T>
                    </Button>
                  </div>
                </div>
              </Card>
            ),
          },
          {
            value: "backups",
            label: t("Sao lưu & Khôi phục"),
            content: (
              <Card className={styles.skyTableTint}>
                <DataTable
                  columns={backupColumns}
                  rows={backups}
                  getRowKey={(b) => b.id}
                  caption={t("Danh sách bản sao lưu")}
                />
              </Card>
            ),
          },
          {
            value: "audit",
            label: t("Nhật ký kiểm toán (chỉ đọc)"),
            content: (
              <Card tone="sky" className={styles.skyTableTint}>
                <div className={styles.stack}>
                  <Input
                    label={t("Lọc nhật ký theo hành động hoặc đối tượng")}
                    placeholder={t("VD: GRADE_REVISION, payment_transactions...")}
                    value={auditQuery}
                    onChange={(e) => setAuditQuery(e.target.value)}
                  />
                  <DataTable
                    columns={auditColumns}
                    rows={filteredAudit}
                    getRowKey={(a) => a.id}
                    caption={t("Bảng audit_events chỉ đọc")}
                  />
                </div>
              </Card>
            ),
          },
        ]}
      />

      <ConfirmDialog
        open={restoreTarget !== null}
        onClose={() => setRestoreTarget(null)}
        onConfirm={handleConfirmRestore}
        tone="danger"
        title={t("Xác nhận khôi phục dữ liệu theo từng mục (D-40)")}
        description={
          restoreTarget
            ? t(
                "Khôi phục bản ghi đã chọn từ bản sao lưu {id} ({locationRef}) và ghi nhật ký audit_events?",
                { id: restoreTarget.id, locationRef: restoreTarget.locationRef },
              )
            : ""
        }
        confirmLabel={t("Khôi phục")}
      />
    </div>
  );
}
