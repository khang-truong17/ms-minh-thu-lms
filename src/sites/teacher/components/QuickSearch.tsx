"use client";

import { BookOpen, GraduationCap, LayoutDashboard, Search, type LucideIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Dialog } from "@/shared/components/ui/Dialog";
import { useI18n } from "@/shared/i18n/I18nProvider";
import { MOCK_CLASSES, MOCK_STUDENTS } from "../mock";
import { searchEntries, type SearchEntry, type SearchKind } from "./searchIndex";
import styles from "./QuickSearch.module.css";

const KIND: Record<SearchKind, { label: string; icon: LucideIcon }> = {
  PAGE: { label: "Trang", icon: LayoutDashboard },
  STUDENT: { label: "Học viên", icon: GraduationCap },
  CLASS: { label: "Lớp học", icon: BookOpen },
};

/** Topbar search (ARIA combobox inside a modal). `compact` = icon-only trigger for the mobile header. */
export function QuickSearch({ pages, compact = false }: { pages: { href: string; label: string }[]; compact?: boolean }) {
  const { t } = useI18n();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  // One global shortcut: only the desktop instance listens, the mobile one is a plain button.
  useEffect(() => {
    if (compact) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compact]);

  const entries = useMemo<SearchEntry[]>(
    () => [
      ...pages.map((p) => ({ kind: "PAGE" as const, label: t(p.label), href: p.href })),
      ...MOCK_STUDENTS.map((s) => ({
        kind: "STUDENT" as const,
        label: s.fullName,
        sub: `${s.code} · ${s.className}`,
        href: "/studio/students",
      })),
      ...MOCK_CLASSES.map((c) => ({ kind: "CLASS" as const, label: `${c.code} · ${c.name}`, href: `/studio/classes/${c.id}` })),
    ],
    [pages, t],
  );
  const results = searchEntries(entries, query);
  const current = Math.min(active, Math.max(results.length - 1, 0));

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };
  const go = (e: SearchEntry) => {
    close();
    router.push(e.href);
  };

  return (
    <>
      <button
        type="button"
        className={compact ? styles.iconTrigger : styles.trigger}
        onClick={() => setOpen(true)}
        aria-label={compact ? t("Tìm nhanh") : undefined}
        aria-keyshortcuts={compact ? undefined : "Control+K Meta+K"}
      >
        <Search size={compact ? 20 : 16} aria-hidden="true" />
        {compact ? null : (
          <>
            <span className={styles.triggerText}>{t("Tìm nhanh")}</span>
            <kbd className={styles.kbd}>Ctrl K</kbd>
          </>
        )}
      </button>

      <Dialog open={open} onClose={close} title={t("Tìm nhanh")} initialFocusRef={inputRef} className={styles.dialog}>
        <div className={styles.field}>
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            className={styles.input}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={results.length ? `${listId}-${current}` : undefined}
            aria-label={t("Tìm trang, học viên hoặc lớp")}
            placeholder={t("Tìm trang, học viên hoặc lớp")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (!results.length) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const step = e.key === "ArrowDown" ? 1 : -1;
                setActive((current + step + results.length) % results.length);
              } else if (e.key === "Enter") {
                e.preventDefault();
                go(results[current]);
              }
            }}
          />
        </div>

        <ul id={listId} role="listbox" aria-label={t("Kết quả")} className={styles.list}>
          {results.map((r, i) => {
            const Icon = KIND[r.kind].icon;
            return (
              <li
                key={`${r.kind}-${r.href}-${r.label}`}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === current}
                className={styles.option}
                onMouseMove={() => setActive(i)}
                onClick={() => go(r)}
              >
                <span className={styles.optIcon} aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className={styles.optText}>
                  <span className={styles.optLabel}>{r.label}</span>
                  {r.sub ? <span className={styles.optSub}>{r.sub}</span> : null}
                </span>
                <span className={styles.optKind}>{t(KIND[r.kind].label)}</span>
              </li>
            );
          })}
        </ul>
        <p className={styles.hint} aria-live="polite">
          {query.trim() === ""
            ? t("Gõ tên trang, học viên hoặc mã lớp. Gõ không dấu cũng được.")
            : results.length === 0
              ? t("Không tìm thấy kết quả cho “{q}”.", { q: query.trim() })
              : t("↑ ↓ để chọn, Enter để mở.")}
        </p>
      </Dialog>
    </>
  );
}
