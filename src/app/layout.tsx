import type { Metadata } from "next";
import localFont from "next/font/local";
import { SkipLink } from "@/shared/components/a11y/SkipLink";
import { PREPAINT_SCRIPT } from "@/shared/i18n/locale";
import "./globals.css";

// Self-hosted (OFL, Latin + Vietnamese subset): next/font/google failed offline and crashed Turbopack in dev
const display = localFont({ src: "./fonts/Nunito-Variable.woff2", weight: "200 1000", variable: "--nf-display" });
const body = localFont({
  src: [
    { path: "./fonts/BeVietnamPro-400.woff2", weight: "400" },
    { path: "./fonts/BeVietnamPro-500.woff2", weight: "500" },
    { path: "./fonts/BeVietnamPro-600.woff2", weight: "600" },
    { path: "./fonts/BeVietnamPro-700.woff2", weight: "700" },
  ],
  variable: "--nf-body",
});
// preload off: mono is only used in the student/teacher apps, not on marketing pages
const mono = localFont({ src: "./fonts/JetBrainsMono-Variable.woff2", weight: "100 800", variable: "--nf-mono", preload: false });

export const metadata: Metadata = {
  title: { default: "MS. MINH THƯ – English Learning World", template: "%s · MS. MINH THƯ" },
  description: "Lớp tiếng Anh của cô Minh Thư: Thiếu nhi, THCS, IELTS.",
  // demo: keep out of search results until launch (see src/proxy.ts, src/app/robots.ts)
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the pre-paint script sets data-theme and lang before React hydrates
    <html lang="vi" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
