import Link from "next/link";
import { Suspense } from "react";
import { DisplayControls } from "@/shared/i18n/DisplayControls";
import { LocaleGate } from "@/shared/i18n/LocaleGate";

/** S03 Account Center frame: brand link back to the public site, centred content. */
export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LocaleGate>
        <div style={{ minHeight: "100vh", background: "var(--color-semantic-bg-subtle)" }}>
          <header
            style={{
              position: "sticky",
              top: 0,
              zIndex: "var(--z-sticky)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              padding: "16px clamp(16px, 4vw, 40px)",
              background: "color-mix(in srgb, var(--color-semantic-bg-subtle) 85%, transparent)",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid var(--color-semantic-decorative-mint)",
            }}
          >
            <Link
              href="/"
              style={{
                fontFamily: "var(--nf-display)",
                fontWeight: 800,
                fontSize: 18,
                color: "var(--color-semantic-text-brand-strong)",
                textDecoration: "none",
              }}
            >
              MS. MINH THƯ
            </Link>
            <DisplayControls />
          </header>
          <main id="main" className="container" style={{ paddingBottom: 48 }}>
            {children}
          </main>
        </div>
      </LocaleGate>
    </Suspense>
  );
}
