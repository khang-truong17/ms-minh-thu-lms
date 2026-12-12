"use client";

import type { ReactNode } from "react";
import { Button } from "@/shared/components/ui/Button";
import { Dialog } from "@/shared/components/ui/Dialog";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import styles from "../studio.module.css";

export interface StudentPreviewDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * CMP-S05-03: Preview content exactly as a student sees it (Lesson / Exercise / Exam / Flashcard / Game).
 */
export function StudentPreviewDialog({
  open,
  onClose,
  title,
  subtitle,
  children,
}: StudentPreviewDialogProps) {
  const t = useT();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t("Xem trước như học sinh: {title}", { title })}
      description={subtitle}
      footer={
        <Button variant="primary" onClick={onClose}>
          <T>Đóng xem trước</T>
        </Button>
      }
    >
      <div className={styles.stack}>{children}</div>
    </Dialog>
  );
}
