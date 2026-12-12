"use client";

import { AlertTriangle, ShieldAlert } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { Button } from "./Button";
import { Dialog } from "./Dialog";
import styles from "./ConfirmDialog.module.css";

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  title: ReactNode;
  description: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "default" | "danger";
  busy?: boolean;
}

/**
 * CMP-13. Confirmation dialog extending CMP-05 for sensitive or irreversible actions.
 */
export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Xác nhận",
  cancelLabel = "Hủy",
  tone = "default",
  busy = false,
}: ConfirmDialogProps) {
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const Icon = tone === "danger" ? AlertTriangle : ShieldAlert;

  return (
    <Dialog
      open={open}
      onClose={busy ? () => {} : onClose}
      title={title}
      closeOnBackdrop={!busy}
      initialFocusRef={cancelRef}
      footer={
        <>
          <Button ref={cancelRef} variant="outline" onClick={onClose} disabled={busy}>
            {cancelLabel}
          </Button>
          <Button
            variant="primary"
            className={tone === "danger" ? styles.dangerBtn : ""}
            onClick={() => void onConfirm()}
            disabled={busy}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className={styles.content}>
        <Icon
          size={22}
          aria-hidden="true"
          className={`${styles.icon} ${tone === "danger" ? styles.iconDanger : ""}`}
        />
        <div className={styles.message}>{description}</div>
      </div>
    </Dialog>
  );
}
