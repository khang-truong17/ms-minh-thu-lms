export interface UploadCandidate {
  name: string;
  size: number;
  type: string;
}

export interface FileValidationResult<T extends UploadCandidate> {
  accepted: T[];
  errors: string[];
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

/** Matches a file's MIME type or extension against a comma-separated `accept` list. */
export function isFileTypeAllowed(file: UploadCandidate, accept?: string): boolean {
  if (!accept || !accept.trim()) return true;
  const rules = accept
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  if (rules.length === 0) return true;

  const fileName = file.name.toLowerCase();
  const mime = file.type.toLowerCase();

  return rules.some((rule) => {
    if (rule.startsWith(".")) {
      return fileName.endsWith(rule);
    }
    if (rule.endsWith("/*")) {
      const prefix = rule.slice(0, -1);
      return mime.startsWith(prefix);
    }
    return mime === rule;
  });
}

/** Validates candidate files against `accept` and `maxSizeBytes` without dropping existing files. */
export function validateUploadCandidates<T extends UploadCandidate>(
  candidates: readonly T[],
  options: { accept?: string; maxSizeBytes?: number; multiple?: boolean },
): FileValidationResult<T> {
  const { accept, maxSizeBytes, multiple = true } = options;
  const accepted: T[] = [];
  const errors: string[] = [];

  for (const file of candidates) {
    if (!isFileTypeAllowed(file, accept)) {
      errors.push(`Tệp "${file.name}" không đúng định dạng cho phép (${accept ?? "hợp lệ"}).`);
      continue;
    }
    if (typeof maxSizeBytes === "number" && maxSizeBytes > 0 && file.size > maxSizeBytes) {
      errors.push(
        `Tệp "${file.name}" (${formatFileSize(file.size)}) vượt quá giới hạn ${formatFileSize(maxSizeBytes)}.`,
      );
      continue;
    }
    accepted.push(file);
  }

  if (!multiple && accepted.length > 1) {
    return {
      accepted: [accepted[0]],
      errors: [...errors, "Chỉ được chọn 1 tệp cho mục này."],
    };
  }

  return { accepted, errors };
}

/** Merges newly accepted files into the preserved list without duplicating name+size. */
export function mergePreservedFiles<T extends UploadCandidate>(
  existing: readonly T[],
  incoming: readonly T[],
  multiple: boolean,
): T[] {
  if (!multiple) {
    return incoming.length > 0 ? [incoming[0]] : [...existing];
  }
  const seen = new Set(existing.map((f) => `${f.name}::${f.size}`));
  const next = [...existing];
  for (const item of incoming) {
    const key = `${item.name}::${item.size}`;
    if (!seen.has(key)) {
      seen.add(key);
      next.push(item);
    }
  }
  return next;
}
