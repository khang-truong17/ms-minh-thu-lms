"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { translate, type Locale, type TranslateVars } from "./locale";

interface I18nValue {
  locale: Locale;
  t: (text: string, vars?: TranslateVars) => string;
}

// Outside a provider (sites not translated yet) everything stays Vietnamese.
const I18nContext = createContext<I18nValue>({ locale: "vi", t: (text, vars) => translate("vi", text, vars) });

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = useCallback((text: string, vars?: TranslateVars) => translate(locale, text, vars), [locale]);
  const value = useMemo(() => ({ locale, t }), [locale, t]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

export function useT() {
  return useContext(I18nContext).t;
}
