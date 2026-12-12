import { Construction } from "lucide-react";

/** Temporary page body for routes not built yet. scaffold_routes.py --check counts these. */
export function RoutePlaceholder({ id, path, title, spec }: { id: string; path: string; title: string; spec: string }) {
  return (
    <section
      style={{
        maxWidth: 640,
        margin: "40px auto",
        padding: 24,
        borderRadius: "var(--radius-xl)",
        border: "1px dashed var(--color-semantic-border-default)",
        background: "var(--color-semantic-bg-card)",
      }}
    >
      <p style={{ display: "flex", alignItems: "center", gap: 8, margin: 0, fontWeight: 600, color: "var(--color-status-warning-text)" }}>
        <Construction aria-hidden size={20} /> Trang đang được xây
      </p>
      <h1 style={{ fontSize: "var(--text-2xl-size)", margin: "8px 0" }}>{title}</h1>
      <p style={{ margin: 0, color: "var(--color-semantic-text-secondary)", fontSize: "var(--text-sm-size)" }}>
        {id} · <code>{path}</code> · spec: <code>{spec}</code>
      </p>
    </section>
  );
}
