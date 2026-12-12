"use client";

import { useT } from "./I18nProvider";
import type { TranslateVars } from "./locale";

/** Translatable text node: <T>Xin chào</T>. Works inside server components too. */
export function T({ children, vars }: { children: string; vars?: TranslateVars }) {
  const t = useT();
  return <>{t(children, vars)}</>;
}
