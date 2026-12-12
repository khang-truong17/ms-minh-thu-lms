"use client";

import { Clock, GraduationCap, Lock, UserCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats, PersonCell, ProgressCell } from "../components/PageParts";
import { MOCK_STUDENTS, type AccountStatus, type StudioStudent } from "../mock";
import styles from "../studio.module.css";

type PendingAction =
  | { type: "REISSUE"; student: StudioStudent }
  | { type: "LOCK"; student: StudioStudent }
  | { type: "RESTORE"; student: StudioStudent }
  | null;

const STATUS_BADGE: Record<AccountStatus, string> = {
  ACTIVE: styles.badgeSuccess,
  PENDING_ACTIVATION: styles.badgeWarning,
  LOCKED: styles.badgeError,
  DEACTIVATED: styles.badgeNeutral,
};

export function StudentsView() {
  const t = useT();
  const [students, setStudents] = useState<StudioStudent[]>(MOCK_STUDENTS);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | AccountStatus>("ALL");
  const [selectedId, setSelectedId] = useState<string>(MOCK_STUDENTS[0]?.id ?? "");
  const [pendingAction, setPendingAction] = useState<PendingAction>(null);
  const [banner, setBanner] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      if (statusFilter !== "ALL" && s.accountStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q)
      );
    });
  }, [students, query, statusFilter]);

  const selected = students.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  function confirmAction() {
    if (!pendingAction) return;
    const { type, student } = pendingAction;
    if (type === "REISSUE") {
      setBanner(
        t(
          "Đã cấp lại link kích hoạt một lần (/auth/activate?token=act-{id}) cho {name} và ghi audit_events.",
          { id: student.id, name: student.fullName },
        ),
      );
    } else if (type === "LOCK") {
      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? { ...s, accountStatus: "LOCKED" } : s)),
      );
      setBanner(
        t("Đã khóa tài khoản {name} (giữ nguyên lịch sử học tập BR-ACC-011) và ghi audit_events.", {
          name: student.fullName,
        }),
      );
    } else if (type === "RESTORE") {
      setStudents((prev) =>
        prev.map((s) => (s.id === student.id ? { ...s, accountStatus: "ACTIVE" } : s)),
      );
      setBanner(
        t("Đã khôi phục tài khoản {name} về ACTIVE và ghi audit_events.", {
          name: student.fullName,
        }),
      );
    }
    setPendingAction(null);
  }

  const columns: DataTableColumn<StudioStudent>[] = [
    {
      key: "name",
      header: t("Học viên"),
      sortValue: (s) => s.fullName,
      cell: (s) => (
        <PersonCell name={s.fullName} sub={`${s.code} · ${s.className}`} />
      ),
    },
    {
      key: "sessions",
      header: t("Số buổi"),
      sortValue: (s) => s.sessionsUsed,
      cell: (s) => <ProgressCell done={s.sessionsUsed} total={s.sessionsTotal} />,
    },
    {
      key: "status",
      header: t("Tài khoản"),
      sortValue: (s) => s.accountStatus,
      cell: (s) => <span className={`${styles.badge} ${STATUS_BADGE[s.accountStatus]}`}>{s.accountStatus}</span>,
    },
    {
      key: "detail",
      header: t("Thao tác"),
      cell: (s) => (
        <Button variant="accentSky" onClick={() => setSelectedId(s.id)}>
          <T>Hồ sơ</T>
        </Button>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-03 · Học viên & Tài khoản</T>
          </p>
          <h1 className={styles.title}>
            <T>Quản lý học viên</T>
          </h1>
          <p className={styles.subtitle}>
            <T>
              Cấp lại link kích hoạt, khóa hoặc khôi phục tài khoản qua ConfirmDialog (không xóa cứng lịch sử học tập).
            </T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Tổng học viên"), value: students.length, icon: GraduationCap },
          { label: t("Đang hoạt động"), value: students.filter((s) => s.accountStatus === "ACTIVE").length, icon: UserCheck },
          { label: t("Chờ kích hoạt"), value: students.filter((s) => s.accountStatus === "PENDING_ACTIVATION").length, icon: Clock },
          { label: t("Bị khóa"), value: students.filter((s) => s.accountStatus === "LOCKED").length, icon: Lock },
        ]}
      />

      {banner ? <StatusBanner kind="success">{banner}</StatusBanner> : null}

      <div className={styles.toolbar}>
        <div className={styles.searchField}>
          <Input
            label={t("Tìm học viên")}
            placeholder={t("Tên, mã HV hoặc lớp...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label className={styles.muted} htmlFor="student-status-filter">
            <T>Trạng thái tài khoản</T>
          </label>
          <br />
          <select
            id="student-status-filter"
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "ALL" | AccountStatus)}
          >
            <option value="ALL">{t("Tất cả")}</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="PENDING_ACTIVATION">PENDING_ACTIVATION</option>
            <option value="LOCKED">LOCKED</option>
            <option value="DEACTIVATED">DEACTIVATED</option>
          </select>
        </div>
      </div>

      <div className={styles.grid2}>
        <Card className={styles.skyTableTint}>
          <DataTable
            columns={columns}
            rows={filtered}
            getRowKey={(s) => s.id}
            caption={t("Danh sách học viên")}
            emptyState={
              <EmptyState
                mascot="mimi"
                message={t("Chưa có học viên nào khớp bộ lọc.")}
                actionLabel={t("Xóa bộ lọc")}
                onAction={() => {
                  setQuery("");
                  setStatusFilter("ALL");
                }}
              />
            }
          />
        </Card>

        <Card tone="sky">
          {selected ? (
            <div className={styles.stack}>
              <div className={styles.rowBetween}>
                <h2 className={styles.sectionTitle}>{selected.fullName}</h2>
                <span className={`${styles.badge} ${STATUS_BADGE[selected.accountStatus]}`}>
                  {selected.accountStatus}
                </span>
              </div>
              <dl className={styles.metaList}>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Mã học viên</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.code}</dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Lớp đang học</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.className}</dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Phụ huynh liên kết</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.parentName}</dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Hoạt động gần nhất</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.lastActiveAt}</dd>
                </div>
              </dl>

              <div className={styles.rowActions}>
                <Button
                  variant="secondary"
                  onClick={() => setPendingAction({ type: "REISSUE", student: selected })}
                >
                  <T>Cấp lại link kích hoạt</T>
                </Button>
                {selected.accountStatus !== "LOCKED" ? (
                  <Button
                    variant="outline"
                    onClick={() => setPendingAction({ type: "LOCK", student: selected })}
                  >
                    <T>Khóa tài khoản</T>
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    onClick={() => setPendingAction({ type: "RESTORE", student: selected })}
                  >
                    <T>Khôi phục tài khoản</T>
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <EmptyState mascot="mimi" message={t("Chọn một học viên để xem chi tiết tài khoản.")} />
          )}
        </Card>
      </div>

      <ConfirmDialog
        open={pendingAction !== null}
        onClose={() => setPendingAction(null)}
        onConfirm={confirmAction}
        tone={pendingAction?.type === "LOCK" ? "danger" : "default"}
        title={
          pendingAction?.type === "REISSUE"
            ? t("Cấp lại link kích hoạt tài khoản")
            : pendingAction?.type === "LOCK"
              ? t("Xác nhận khóa tài khoản")
              : t("Xác nhận khôi phục tài khoản")
        }
        description={
          pendingAction
            ? pendingAction.type === "REISSUE"
              ? t("Tạo one_time_tokens (ACTIVATE) mới cho {name} và ghi audit_events?", {
                  name: pendingAction.student.fullName,
                })
              : pendingAction.type === "LOCK"
                ? t(
                    "Khóa đăng nhập của {name}? Lịch sử học tập và điểm số vẫn được giữ nguyên (BR-ACC-011).",
                    { name: pendingAction.student.fullName },
                  )
                : t("Khôi phục trạng thái ACTIVE cho {name} và ghi audit_events?", {
                    name: pendingAction.student.fullName,
                  })
            : ""
        }
      />
    </div>
  );
}
