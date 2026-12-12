import { EN } from "./en/index.ts";

/** D-46: Vietnamese is the source language; English mode looks strings up by their Vietnamese text. */
export type Locale = "vi" | "en";
export const LOCALES: readonly Locale[] = ["vi", "en"];
export const LOCALE_COOKIE = "lang";
export const THEME_STORAGE_KEY = "theme";
export type ThemeChoice = "system" | "light" | "dark";

export function parseLocale(value: unknown): Locale {
  return value === "en" ? "en" : "vi";
}

export type TranslateVars = Record<string, string | number>;

/** English when a translation exists, else the Vietnamese source. `{name}` placeholders are filled from vars. */
export function translate(locale: Locale, text: string, vars?: TranslateVars, dict: Record<string, string> = EN): string {
  const out = locale === "en" ? (dict[text] ?? text) : text;
  if (!vars) return out;
  return out.replace(/\{(\w+)\}/g, (m, key: string) => (key in vars ? String(vars[key]) : m));
}

/**
 * Runs before first paint (inline in <head>): applies the saved theme and the language cookie to <html>,
 * so there is no flash of the wrong theme.
 */
export const PREPAINT_SCRIPT = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")d.setAttribute("data-theme",t);var m=document.cookie.match(/(?:^|; )${LOCALE_COOKIE}=(vi|en)/);if(m)d.lang=m[1];}catch(e){}})();`;
