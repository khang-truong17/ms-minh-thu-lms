import { T } from "@/shared/i18n/T";

/** Shown on every screen that renders mock data, so nobody mistakes it for real records. */
export function SampleDataBadge() {
  return (
    <span
      style={{
        fontSize: "var(--text-xs-size)",
        fontWeight: 600,
        color: "var(--color-status-warning-text)",
        background: "var(--color-status-warning-bg)",
        border: "1px solid var(--color-status-warning-border)",
        borderRadius: "var(--radius-pill)",
        padding: "4px 10px",
        whiteSpace: "nowrap",
      }}
    >
      <T>Dữ liệu mẫu</T>
    </span>
  );
}
