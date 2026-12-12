"use client";

import { FileSpreadsheet, RefreshCw, Trash2, Upload } from "lucide-react";
import { useId, useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import {
  formatFileSize,
  mergePreservedFiles,
  validateUploadCandidates,
} from "./fileUploadLogic";
import styles from "./FileUploadBox.module.css";

export interface FileUploadBoxProps {
  label?: string;
  accept?: string;
  maxSizeBytes?: number;
  multiple?: boolean;
  onFilesChange?: (files: File[]) => void;
  /** Optional async upload handler; on rejection, selected files remain preserved for retry. */
  onUpload?: (files: File[]) => Promise<void>;
  className?: string;
}

/**
 * CMP-15: FileUploadBox.
 * Validates file type/size with clear errors and preserves selected files when retrying.
 */
export function FileUploadBox({
  label = "Tải tệp lên",
  accept = "image/*,.pdf,.xlsx,.xls",
  maxSizeBytes = 10 * 1024 * 1024,
  multiple = true,
  onFilesChange,
  onUpload,
  className = "",
}: FileUploadBoxProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "failed">("idle");
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(event.target.files ?? []);
    if (incoming.length === 0) return;

    const result = validateUploadCandidates(incoming, { accept, maxSizeBytes, multiple });
    setErrors(result.errors);
    setUploadError(null);
    setUploadStatus("idle");

    if (result.accepted.length > 0) {
      const next = mergePreservedFiles(selectedFiles, result.accepted, multiple);
      setSelectedFiles(next);
      onFilesChange?.(next);
    }

    // Reset native input so selecting the same file again triggers onChange.
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleRemove = (target: File) => {
    const next = selectedFiles.filter((f) => !(f.name === target.name && f.size === target.size));
    setSelectedFiles(next);
    setUploadStatus("idle");
    setUploadError(null);
    onFilesChange?.(next);
  };

  const handleUpload = async () => {
    if (!onUpload || selectedFiles.length === 0) return;
    setUploadStatus("uploading");
    setUploadError(null);
    try {
      await onUpload(selectedFiles);
      setUploadStatus("success");
    } catch {
      // Preserve selectedFiles so the user can retry without re-picking files.
      setUploadStatus("failed");
      setUploadError("Tải lên thất bại. Danh sách tệp đã chọn vẫn được giữ nguyên để bạn thử lại.");
    }
  };

  return (
    <section className={`${styles.wrapper} ${className}`} aria-label={label}>
      <div className={styles.dropHeader}>
        <div className={styles.labelGroup}>
          <span className={styles.iconCircle} aria-hidden>
            <Upload size={20} />
          </span>
          <div>
            <h3 className={styles.title}>{label}</h3>
            <p className={styles.meta}>
              Định dạng: {accept} · Tối đa {formatFileSize(maxSizeBytes)}
            </p>
          </div>
        </div>

        <div>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            aria-label={label}
            tabIndex={-1}
            accept={accept}
            multiple={multiple}
            className={styles.hiddenInput}
            onChange={handleFileChange}
          />
          <Button variant="secondary" onClick={() => inputRef.current?.click()}>
            Chọn tệp
          </Button>
        </div>
      </div>

      {errors.length > 0 ? (
        <StatusBanner kind="error">
          <ul className={styles.errorList}>
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </StatusBanner>
      ) : null}

      {uploadStatus === "failed" && uploadError ? (
        <StatusBanner kind="error">{uploadError}</StatusBanner>
      ) : null}

      {uploadStatus === "success" ? (
        <StatusBanner kind="success">Đã tải lên {selectedFiles.length} tệp thành công.</StatusBanner>
      ) : null}

      {selectedFiles.length > 0 ? (
        <>
          <ul className={styles.fileList} aria-label="Danh sách tệp đã chọn">
            {selectedFiles.map((file) => (
              <li key={`${file.name}-${file.size}`} className={styles.fileItem}>
                <div className={styles.fileInfo}>
                  <FileSpreadsheet size={16} aria-hidden />
                  <span className={styles.fileName}>{file.name}</span>
                  <span className={styles.fileSize}>({formatFileSize(file.size)})</span>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => handleRemove(file)}
                  aria-label={`Xóa tệp ${file.name}`}
                >
                  <Trash2 size={16} aria-hidden />
                </Button>
              </li>
            ))}
          </ul>

          {onUpload ? (
            <div className={styles.actions}>
              <Button
                variant="primary"
                onClick={() => void handleUpload()}
                disabled={uploadStatus === "uploading"}
              >
                {uploadStatus === "failed" ? <RefreshCw size={16} aria-hidden /> : <Upload size={16} aria-hidden />}
                <span>
                  {uploadStatus === "uploading"
                    ? "Đang tải lên..."
                    : uploadStatus === "failed"
                      ? "Thử lại"
                      : "Tải lên"}
                </span>
              </Button>
            </div>
          ) : null}
        </>
      ) : null}
    </section>
  );
}
