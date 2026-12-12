import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono, Nunito } from "next/font/google";
import { SkipLink } from "@/shared/components/a11y/SkipLink";
import { PREPAINT_SCRIPT } from "@/shared/i18n/locale";
import "./globals.css";

const display = Nunito({ subsets: ["latin", "vietnamese"], weight: ["700", "800"], variable: "--nf-display" });
const body = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--nf-body",
});
const mono = JetBrains_Mono({ subsets: ["latin", "vietnamese"], weight: ["500"], variable: "--nf-mono" });

export const metadata: Metadata = {
  title: { default: "MS. MINH THƯ – English Learning World", template: "%s · MS. MINH THƯ" },
  description: "Lớp tiếng Anh của cô Minh Thư: Thiếu nhi, THCS, IELTS.",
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
