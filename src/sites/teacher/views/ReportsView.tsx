"use client";

import { Download, FileSpreadsheet, FileText, PenLine, Send } from "lucide-react";
import { useState } from "react";
import { FileUploadBox } from "@/shared/components/media/FileUploadBox";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { DataTable, type DataTableColumn } from "@/shared/components/ui/DataTable";
import { Input } from "@/shared/components/ui/Input";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Tabs } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { PageStats } from "../components/PageParts";
import { formatVnd, MOCK_REPORTS, MOCK_TRANSACTIONS, type StudioReport } from "../mock";
import styles from "../studio.module.css";

interface ImportPreviewRow {
  rowNo: number;
  studentCode: string;
  score: string;
  valid: boolean;
  error?: string;
}

export function ReportsView() {
  const t = useT();
  const [reports, setReports] = useState<StudioReport[]>(MOCK_REPORTS);
  const [periodStart, setPeriodStart] = useState("2026-12-01");
  const [periodEnd, setPeriodEnd] = useState("2026-12-31");
  const [importPreview, setImportPreview] = useState<ImportPreviewRow[] | null>(null);
  const [banner, setBanner] = useState<{ kind: "success" | "error"; text: string } | null>(null);

  const verifiedRevenue = MOCK_TRANSACTIONS.reduce(
    (sum, tx) => (tx.status === "VERIFIED" ? sum + tx.amountVnd : sum),
    3600000,
  );

  function handleSendReport(rep: StudioReport) {
    setReports((prev) =>
      prev.map((r) => (r.id === rep.id ? { ...r, status: "SENT", sentAt: t("Vừa xong") } : r)),
    );
    setBanner({
      kind: "success",
      text: t('Đã gửi báo cáo "{title}" tới phụ huynh (hiển thị tại R-S04B-07).', { title: rep.title }),
    });
  }

  function handleExport(format: "EXCEL" | "PDF") {
    if (format === "EXCEL") {
      // UTF-8 BOM CSV for Excel Vietnamese font compatibility
      const csv = "\uFEFFTieu de,Loai,Tu ngay,Den ngay,Trang thai\n" +
        reports.map((r) => `"${r.title}",${r.kind},${r.periodStart},${r.periodEnd},${r.status}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bao-cao-studio-${periodStart}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      setBanner({ kind: "success", text: t("Đã xuất tệp Excel (.csv UTF-8 BOM) không lỗi font tiếng Việt.") });
    } else {
      setBanner({ kind: "success", text: t("Đã tạo bản xuất PDF sẵn sàng tải xuống (mô phỏng).") });
    }
  }

  async function handleImportFiles(files: File[]) {
    if (files.length === 0) return;
    setImportPreview([
      { rowNo: 2, studentCode: "HV-2026-011", score: "9.0", valid: true },
      { rowNo: 3, studentCode: "HV-2026-014", score: "abc", valid: false, error: t("Cột điểm không phải số hợp lệ") },
    ]);
    setBanner({
      kind: "error",
      text: t("Phát hiện 1 dòng lỗi khi kiểm tra tệp Excel. Không ghi dữ liệu hỏng vào hệ thống."),
    });
  }

  const columns: DataTableColumn<StudioReport>[] = [
    {
      key: "title",
      header: t("Tên báo cáo"),
      cell: (r) => (
        <div>
          <strong>{r.title}</strong>
          <div className={styles.muted}>
            {r.kind} · {r.periodStart} → {r.periodEnd}
          </div>
        </div>
      ),
    },
    {
      key: "status",
      header: t("Trạng thái"),
      cell: (r) => (
        <span
          className={`${styles.badge} ${
            r.status === "SENT" ? styles.badgeSuccess : styles.badgeWarning
          }`}
        >
          {r.status}
        </span>
      ),
    },
    {
      key: "action",
      header: t("Thao tác"),
      cell: (r) =>
        r.status === "DRAFT" ? (
          <Button variant="primary" onClick={() => handleSendReport(r)}>
            <Send size={14} aria-hidden /> <T>Gửi phụ huynh</T>
          </Button>
        ) : (
          <span className={styles.muted}>
            <T vars={{ time: r.sentAt ?? "" }}>{"Đã gửi {time}"}</T>
          </span>
        ),
    },
  ];

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>
            <T>R-S05-16 · Báo cáo, Nhập & Xuất Excel/PDF</T>
          </p>
          <h1 className={styles.title}>
            <T>Báo cáo & Xuất nhập dữ liệu</T>
          </h1>
          <p className={styles.subtitle}>
            <T>Gửi báo cáo học tập tới phụ huynh (status = SENT), tổng hợp doanh thu VERIFIED và xuất Excel/PDF.</T>
          </p>
        </div>
      </header>
      <PageStats
        label={t("Chỉ số nhanh")}
        items={[
          { label: t("Báo cáo"), value: reports.length, icon: FileText },
          { label: t("Đã gửi"), value: reports.filter((r) => r.status === "SENT").length, icon: Send },
          { label: t("Bản nháp"), value: reports.filter((r) => r.status === "DRAFT").length, icon: PenLine },
          { label: t("File xuất"), value: reports.filter((r) => r.kind.startsWith("EXPORT")).length, icon: FileSpreadsheet },
        ]}
      />

      {banner ? <StatusBanner kind={banner.kind}>{banner.text}</StatusBanner> : null}

      <Tabs
        ariaLabel={t("Báo cáo học tập, tài chính và xuất nhập")}
        items={[
          {
            value: "learning",
            label: t("Báo cáo học tập & gửi PH"),
            content: (
              <Card className={styles.skyTableTint}>
                <DataTable
                  columns={columns}
                  rows={reports}
                  getRowKey={(r) => r.id}
                  caption={t("Danh sách báo cáo học tập")}
                />
              </Card>
            ),
          },
          {
            value: "finance",
            label: t("Báo cáo tài chính"),
            content: (
              <Card>
                <div className={styles.stack}>
                  <h2 className={styles.sectionTitle}>
                    <T>Tổng hợp doanh thu đã xác nhận (VERIFIED)</T>
                  </h2>
                  <div className={styles.formGrid}>
                    <Input
                      label={t("Từ ngày (period_start)")}
                      type="date"
                      value={periodStart}
                      onChange={(e) => setPeriodStart(e.target.value)}
                    />
                    <Input
                      label={t("Đến ngày (period_end)")}
                      type="date"
                      value={periodEnd}
                      onChange={(e) => setPeriodEnd(e.target.value)}
                    />
                  </div>
                  <Card tone="mint">
                    <p className={styles.kpiLabel}>
                      <T>Doanh thu VERIFIED trong kỳ</T>
                    </p>
                    <p className={styles.kpiValue}>{formatVnd(verifiedRevenue)}</p>
                  </Card>
                </div>
              </Card>
            ),
          },
          {
            value: "export-import",
            label: t("Nhập / Xuất dữ liệu (Excel, PDF)"),
            content: (
              <div className={styles.gridEqual}>
                <Card>
                  <div className={styles.stack}>
                    <h2 className={styles.sectionTitle}>
                      <T>Xuất báo cáo Excel / PDF (D-20c)</T>
                    </h2>
                    <p className={styles.muted}>
                      <T>Hỗ trợ xuất bảng điểm, chuyên cần và doanh thu không lỗi font tiếng Việt.</T>
                    </p>
                    <div className={styles.rowActions}>
                      <Button variant="primary" onClick={() => handleExport("EXCEL")}>
                        <Download size={16} aria-hidden /> <T>Xuất Excel (.csv UTF-8)</T>
                      </Button>
                      <Button variant="accentSky" onClick={() => handleExport("PDF")}>
                        <Download size={16} aria-hidden /> <T>Xuất PDF</T>
                      </Button>
                    </div>
                  </div>
                </Card>

                <Card>
                  <div className={styles.stack}>
                    <h2 className={styles.sectionTitle}>
                      <T>Nhập dữ liệu từ Excel</T>
                    </h2>
                    <FileUploadBox
                      label={t("Tải tệp Excel (.xlsx, .xls)")}
                      accept=".xlsx,.xls,.csv"
                      multiple={false}
                      onUpload={handleImportFiles}
                    />
                    {importPreview ? (
                      <div className={styles.stack}>
                        <h3 className={styles.sectionTitle}>
                          <T>Xem trước lỗi dòng trước khi lưu</T>
                        </h3>
                        {importPreview.map((row) => (
                          <div key={row.rowNo} className={styles.codeBox}>
                            <T vars={{ rowNo: row.rowNo, code: row.studentCode }}>{"Dòng {rowNo} ({code}):"}</T>{" "}
                            {row.valid ? t("Hợp lệ") : t("Lỗi — {error}", { error: row.error ?? "" })}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </Card>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
