import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./StatusBanner.module.css";

const ICON = { success: CheckCircle2, warning: AlertTriangle, error: XCircle, info: Info };

/** CMP-06. Errors use role="alert"; the others are polite status messages. */
export function StatusBanner({ kind, children }: { kind: keyof typeof ICON; children: ReactNode }) {
  const Icon = ICON[kind];
  return (
    <div className={`${styles.banner} ${styles[kind]}`} role={kind === "error" ? "alert" : "status"}>
      <Icon
        aria-hidden
        size={20}
        className={`${styles.icon} ${kind === "success" ? styles.iconSuccess : ""}`}
      />
      <div>{children}</div>
    </div>
  );
}
