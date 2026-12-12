"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSyncExternalStore, useTransition } from "react";
import { useI18n } from "./I18nProvider";
import { LOCALE_COOKIE, LOCALES, THEME_STORAGE_KEY, type Locale, type ThemeChoice } from "./locale";
import styles from "./DisplayControls.module.css";

const THEMES: { id: ThemeChoice; label: string; Icon: typeof Sun }[] = [
  { id: "system", label: "Theo hệ thống", Icon: Monitor },
  { id: "light", label: "Giao diện sáng", Icon: Sun },
  { id: "dark", label: "Giao diện tối", Icon: Moon },
];

const THEME_EVENT = "elms-theme";

function readTheme(): ThemeChoice {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    return v === "light" || v === "dark" ? v : "system";
  } catch {
    return "system";
  }
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
}

function writeLocale(next: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  document.documentElement.lang = next;
}

function applyTheme(next: ThemeChoice) {
  const root = document.documentElement;
  try {
    if (next === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    /* private mode: still apply for this page */
  }
  if (next === "system") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", next);
  window.dispatchEvent(new Event(THEME_EVENT));
}

/** Language (VI/EN, cookie) and theme (system/light/dark, localStorage) switches for site headers (D-46). */
export function DisplayControls({ className }: { className?: string }) {
  const { locale, t } = useI18n();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  // localStorage is client-only; the server snapshot is "system" and the pre-paint script already applied the saved theme.
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "system" as ThemeChoice);

  function setLocale(next: Locale) {
    if (next === locale) return;
    writeLocale(next);
    startTransition(() => router.refresh());
  }

  return (
    <div className={`${styles.controls} ${className ?? ""}`}>
      <div className={styles.group} role="group" aria-label={t("Ngôn ngữ")} aria-busy={pending || undefined}>
        {LOCALES.map((l) => (
          <button
            key={l}
            type="button"
            className={styles.option}
            aria-pressed={locale === l}
            lang={l}
            title={l === "vi" ? "Tiếng Việt" : "English"}
            onClick={() => setLocale(l)}
          >
            {l.toUpperCase()}
            <span className="visually-hidden">{l === "vi" ? " — Tiếng Việt" : " — English"}</span>
          </button>
        ))}
      </div>
      <div className={styles.group} role="group" aria-label={t("Giao diện")}>
        {THEMES.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className={styles.option}
            aria-pressed={theme === id}
            aria-label={t(label)}
            title={t(label)}
            onClick={() => applyTheme(id)}
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );
}
