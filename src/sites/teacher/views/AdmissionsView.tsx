"use client";

import { CalendarClock, Download, Inbox, PhoneCall, UserCheck } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { EXPORT_COLUMNS, formatVnTime, loadDemoAdmissions, toExportRows, type AdmissionRecord } from "@/shared/admissions/admissionSchema";
import { buildXlsx, downloadXlsx } from "@/shared/admissions/xlsx";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { Input, Textarea } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats, PersonCell } from "../components/PageParts";
import { MOCK_ADMISSIONS, type AdmissionRequest, type AdmissionStatus } from "../mock";
import styles from "../studio.module.css";

const STATUS_TABS: { value: "ALL" | AdmissionStatus; label: string }[] = [
  { value: "ALL", label: "Tất cả" },
  { value: "NEW", label: "NEW" },
  { value: "CONTACTED", label: "CONTACTED" },
  { value: "SCHEDULED", label: "SCHEDULED" },
  { value: "ASSESSED", label: "ASSESSED" },
  { value: "OFFERED", label: "OFFERED" },
  { value: "CONVERTED", label: "CONVERTED" },
  { value: "CLOSED", label: "CLOSED" },
];

/** A form record shown as a studio row. */
function toRow(r: AdmissionRecord): AdmissionRequest {
  return {
    id: r.id,
    applicantName: r.contactName,
    phone: r.phone,
    email: r.email,
    studentName: r.studentName,
    program: r.program || "UNSURE",
    sourceSite: r.sourceSite,
    status: r.status,
    createdAt: formatVnTime(r.createdAt),
    notes: r.message,
  };
}

/** A studio sample row as a partial record: columns it lacks export blank. */
function toPartial(r: AdmissionRequest): Partial<AdmissionRecord> {
  return {
    id: r.id,
    status: r.status as AdmissionRecord["status"],
    contactName: r.applicantName,
    phone: r.phone,
    email: r.email,
    studentName: r.studentName,
    program: r.program,
    message: r.notes,
    sourceSite: r.sourceSite,
    createdAt: r.createdAt,
  };
}

export function AdmissionsView() {
  const t = useT();
  const [rows, setRows] = useState<AdmissionRequest[]>(MOCK_ADMISSIONS);
  const [statusTab, setStatusTab] = useState<"ALL" | AdmissionStatus>("ALL");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(MOCK_ADMISSIONS[0]?.id ?? "");
  const [offerAmount, setOfferAmount] = useState("4200000");
  const [offerNote, setOfferNote] = useState(() => t("Đủ điều kiện ghi danh khóa 24 buổi."));
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);
  const [forms, setForms] = useState<AdmissionRecord[]>([]);

  // forms sent from the landing/admissions pages in this tab (demo storage until the API exists)
  useEffect(() => {
    const saved = loadDemoAdmissions();
    if (!saved.length) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after hydration
    setForms(saved);
    setRows((prev) => [...saved.map(toRow), ...prev.filter((p) => !saved.some((s) => s.id === p.id))]);
  }, []);


  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((item) => {
      if (statusTab !== "ALL" && item.status !== statusTab) return false;
      if (!q) return true;
      return (
        item.applicantName.toLowerCase().includes(q) ||
        item.studentName.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q)
      );
    });
  }, [rows, statusTab, query]);

  function exportExcel() {
    const byId = new Map(forms.map((f) => [f.id, f]));
    const records = filtered.map((r) => byId.get(r.id) ?? toPartial(r));
    const bytes = buildXlsx(t("Phiếu đăng ký"), toExportRows(records, t), EXPORT_COLUMNS.map((c) => c.width));
    downloadXlsx(`phieu-dang-ky-${formatVnTime(new Date().toISOString()).slice(0, 10)}.xlsx`, bytes);
  }

  const selected = rows.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  function handleConfirmOffer() {
    if (!selected) return;
    const token = `pay-${selected.id}-${Date.now().toString().slice(-4)}`;
    setRows((prev) =>
      prev.map((r) =>
        r.id === selected.id ? { ...r, status: "OFFERED", offerToken: token, notes: offerNote } : r,
      ),
    );
    setConfirmOpen(false);
    setBannerMsg(
      t(
        "Đã tạo EnrollmentOffer (APPROVED) cho {name} và ghi audit_events. Link thanh toán: /admissions/payment/{token}",
        { name: selected.studentName, token },
      ),
    );
    window.requestAnimationFrame(() => bannerRef.current?.focus());
  }

  const columns: DataTableColumn<AdmissionRequest>[] = [
    {
      key: "student",
      header: t("Học viên / Phụ huynh"),
      sortValue: (r) => r.studentName,
      cell: (r) => (
        <PersonCell name={r.studentName} sub={r.applicantName} />
      ),
    },
    {
      key: "program",
      header: t("Chương trình"),
      sortValue: (r) => r.program,
      cell: (r) => <span className={`${styles.badge} ${styles.badgeInfo}`}>{r.program}</span>,
    },
    {
      key: "source",
      header: t("Nguồn"),
      cell: (r) => r.sourceSite,
    },
    {
      key: "status",
      header: t("Trạng thái"),
      sortValue: (r) => r.status,
      cell: (r) => <span className={`${styles.badge} ${styles.badgeNeutral}`}>{r.status}</span>,
    },
    {
      key: "action",
      header: t("Xử lý"),
      cell: (r) => (
        <Button variant="accentSky" onClick={() => setSelectedId(r.id)}>
          <T>Chi tiết</T>
        </Button>
      ),
    },
  ];

  const tabItems: TabItem[] = STATUS_TABS.map((tab) => ({
    value: tab.value,
    label: tab.value === "ALL" ? t(tab.label) : tab.label,
    content: (
      <DataTable
        columns={columns}
        rows={filtered}
        getRowKey={(r) => r.id}
        caption={t("Danh sách yêu cầu tuyển sinh")}
        emptyState={
          <EmptyState
            mascot="mimi"
            message={t("Không có hồ sơ tuyển sinh nào trong mục này.")}
            actionLabel={t("Xóa bộ lọc")}
            onAction={() => {
              setQuery("");
              setStatusTab("ALL");
            }}
          />
        }
      />
    ),
  }));

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-02 · Tuyển sinh & EnrollmentOffer</T>
          </p>
          <h1 className={styles.title}>
            <T>Hồ sơ tuyển sinh</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Tiếp nhận đăng ký từ S01/S02/Studio, cập nhật kết quả đầu vào và phát hành link thanh toán.</T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Tổng yêu cầu"), value: rows.length, icon: Inbox },
          { label: t("Mới, chưa liên hệ"), value: rows.filter((r) => r.status === "NEW").length, icon: PhoneCall },
          { label: t("Đã hẹn kiểm tra"), value: rows.filter((r) => r.status === "SCHEDULED" || r.status === "ASSESSED").length, icon: CalendarClock },
          { label: t("Đã nhập học"), value: rows.filter((r) => r.status === "CONVERTED").length, icon: UserCheck },
        ]}
      />

      {bannerMsg ? (
        <div ref={bannerRef} tabIndex={-1}>
          <StatusBanner kind="success">{bannerMsg}</StatusBanner>
        </div>
      ) : null}

      <div className={styles.toolbar}>
        <div className={styles.searchField}>
          <Input
            label={t("Tìm kiếm hồ sơ")}
            placeholder={t("Tên học viên, phụ huynh hoặc SĐT...")}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <Button variant="outline" onClick={exportExcel} disabled={filtered.length === 0}>
          <Download size={18} aria-hidden="true" />{" "}
          {t("Xuất Excel ({n} phiếu)", { n: filtered.length })}
        </Button>
      </div>

      <div className={styles.grid2}>
        <Card className={styles.skyTableTint}>
          <Tabs
            items={tabItems}
            value={statusTab}
            onValueChange={(v) => setStatusTab(v as "ALL" | AdmissionStatus)}
            ariaLabel={t("Lọc hồ sơ theo trạng thái")}
          />
        </Card>

        <Card tone="sky">
          {selected ? (
            <div className={styles.stack}>
              <div className={styles.rowBetween}>
                <h2 className={styles.sectionTitle}>
                  <T vars={{ name: selected.studentName }}>{"Chi tiết hồ sơ · {name}"}</T>
                </h2>
                <span className={`${styles.badge} ${styles.badgeInfo}`}>{selected.status}</span>
              </div>

              <dl className={styles.metaList}>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Người đăng ký</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.applicantName}</dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Liên hệ</T>
                  </dt>
                  <dd className={styles.metaDesc}>
                    {selected.phone} · {selected.email}
                  </dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Chương trình / Nguồn</T>
                  </dt>
                  <dd className={styles.metaDesc}>
                    {selected.program} ({selected.sourceSite})
                  </dd>
                </div>
                <div>
                  <dt className={styles.metaTerm}>
                    <T>Kết quả đầu vào</T>
                  </dt>
                  <dd className={styles.metaDesc}>{selected.placementScore ?? t("Chưa kiểm tra")}</dd>
                </div>
              </dl>

              {selected.offerToken ? (
                <div className={styles.codeBox}>
                  <T vars={{ token: selected.offerToken }}>{"Link thanh toán hiện tại: /admissions/payment/{token}"}</T>
                </div>
              ) : null}

              <Input
                label={t("Học phí đề xuất (VNĐ)")}
                type="number"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
              />
              <Textarea
                label={t("Ghi chú xếp lớp / Offer")}
                value={offerNote}
                onChange={(e) => setOfferNote(e.target.value)}
              />
              <div className={styles.rowActions}>
                <Button variant="primary" onClick={() => setConfirmOpen(true)}>
                  <T>Tạo EnrollmentOffer & Phát hành link</T>
                </Button>
              </div>
            </div>
          ) : (
            <EmptyState mascot="mimi" message={t("Chọn một hồ sơ ở bảng bên trái để xử lý.")} />
          )}
        </Card>
      </div>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirmOffer}
        title={t("Xác nhận phát hành EnrollmentOffer")}
        description={
          selected
            ? t(
                "Hệ thống sẽ tạo EnrollmentOffer (APPROVED), khoản phải thu {amount} đ và link /admissions/payment/[token] cho học viên {name}, đồng thời ghi audit_events.",
                { amount: offerAmount, name: selected.studentName },
              )
            : ""
        }
        confirmLabel={t("Phát hành Offer")}
      />
    </div>
  );
}
