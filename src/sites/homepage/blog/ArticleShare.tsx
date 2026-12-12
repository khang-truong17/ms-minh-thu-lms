"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";
import { Button } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import styles from "./Article.module.css";

export function ArticleShare() {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "copied" | "fallback">("idle");
  const [fallbackUrl, setFallbackUrl] = useState("");
  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const url = window.location.href;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(url);
      setStatus("copied");
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setFallbackUrl(url);
      setStatus("fallback");
      window.requestAnimationFrame(() => inputRef.current?.select());
    }
  }

  return (
    <div className={styles.shareRow}>
      <span className={styles.caption}>
        <T>Chia sẻ:</T>
      </span>
      <Button type="button" variant="secondary" onClick={handleCopy}>
        {status === "copied" ? (
          <Check size={16} aria-hidden="true" />
        ) : (
          <LinkIcon size={16} aria-hidden="true" />
        )}
        <span>
          <T>{status === "copied" ? "Đã sao chép liên kết" : "Sao chép liên kết"}</T>
        </span>
      </Button>

      <span className="sr-only" aria-live="polite">
        {status === "copied" ? t("Đã sao chép liên kết") : ""}
      </span>

      {status === "fallback" && (
        <input
          ref={inputRef}
          type="text"
          readOnly
          value={fallbackUrl}
          aria-label={t("Đường dẫn bài viết")}
          className={styles.shareInput}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
