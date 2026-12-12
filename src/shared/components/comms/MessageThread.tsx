"use client";

import { MessageSquare, Send } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Button } from "@/shared/components/ui/Button";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import {
  canSendMessage,
  getSenderModeLabel,
  normalizeDraftMessage,
  sortMessagesChronologically,
  type SenderMode,
  type ThreadMessage,
} from "./messageThreadLogic";
import styles from "./MessageThread.module.css";

export interface MessageThreadProps {
  title?: string;
  currentSenderMode: SenderMode;
  messages: readonly ThreadMessage[];
  onSendMessage?: (body: string) => Promise<void> | void;
  readOnly?: boolean;
  className?: string;
}

/**
 * CMP-17: MessageThread.
 * 1-to-1 communication thread following message_threads/messages (sender_mode).
 */
export function MessageThread({
  title,
  currentSenderMode,
  messages,
  onSendMessage,
  readOnly = false,
  className = "",
}: MessageThreadProps) {
  const t = useT();
  const displayTitle = title ?? t("Trao đổi 1–1");
  const inputId = useId();
  const [draft, setDraft] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ordered = sortMessagesChronologically(messages);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!onSendMessage || !canSendMessage(draft, isSending)) return;
    const text = normalizeDraftMessage(draft);
    setIsSending(true);
    setError(null);
    try {
      await onSendMessage(text);
      setDraft("");
    } catch {
      setError(t("Không thể gửi tin nhắn. Vui lòng thử lại."));
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className={`${styles.thread} ${className}`} aria-label={displayTitle}>
      <header className={styles.header}>
        <h3 className={styles.title}>
          <MessageSquare size={18} aria-hidden style={{ verticalAlign: "text-bottom", marginRight: 6 }} />
          {displayTitle}
        </h3>
        <span className={styles.modeBadge}>
          {t("Vai trò: {role}", { role: t(getSenderModeLabel(currentSenderMode)) })}
        </span>
      </header>

      {ordered.length === 0 ? (
        <p className={styles.empty}>
          <T>Chưa có tin nhắn nào trong cuộc trò chuyện này.</T>
        </p>
      ) : (
        <ol className={styles.list} aria-label={t("Danh sách tin nhắn")} tabIndex={0}>
          {ordered.map((msg) => {
            const isSelf = msg.sender_mode === currentSenderMode;
            return (
              <li
                key={msg.id}
                className={isSelf ? `${styles.item} ${styles.itemSelf}` : styles.item}
              >
                <div className={styles.meta}>
                  <span className={styles.senderName}>{msg.senderName}</span>
                  <span className={styles.modeBadge}>{t(getSenderModeLabel(msg.sender_mode))}</span>
                  <time dateTime={msg.createdAt}>{msg.createdAt}</time>
                </div>
                <p className={styles.body}>{msg.body}</p>
              </li>
            );
          })}
        </ol>
      )}

      {error ? <StatusBanner kind="error">{error}</StatusBanner> : null}

      {!readOnly && onSendMessage ? (
        <form className={styles.composer} onSubmit={(e) => void handleSubmit(e)}>
          <label htmlFor={inputId} className={styles.meta}>
            <T>Nhập nội dung tin nhắn</T>
          </label>
          <textarea
            id={inputId}
            className={styles.textarea}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={t("Viết lời nhắn...")}
            disabled={isSending}
          />
          <div className={styles.composerActions}>
            <Button
              type="submit"
              variant="primary"
              disabled={!canSendMessage(draft, isSending)}
            >
              <Send size={16} aria-hidden />
              <span>{isSending ? t("Đang gửi...") : t("Gửi tin nhắn")}</span>
            </Button>
          </div>
        </form>
      ) : null}
    </section>
  );
}
