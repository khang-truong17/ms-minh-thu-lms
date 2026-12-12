import { cookies } from "next/headers";
import type { ReactNode } from "react";
import { I18nProvider } from "./I18nProvider";
import { LOCALE_COOKIE, parseLocale } from "./locale";

/** Reads the language cookie on the server. Render inside <Suspense> (cookies() is request data under Cache Components). */
export async function LocaleGate({ children }: { children: ReactNode }) {
  const locale = parseLocale((await cookies()).get(LOCALE_COOKIE)?.value);
  return <I18nProvider locale={locale}>{children}</I18nProvider>;
}
