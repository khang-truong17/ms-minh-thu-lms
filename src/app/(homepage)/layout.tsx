import { Suspense } from "react";
import { LocaleGate } from "@/shared/i18n/LocaleGate";
import { ClosingCta } from "@/sites/homepage/ClosingCta";
import { HomepageFooter } from "@/sites/homepage/HomepageFooter";
import { HomepageHeader } from "@/sites/homepage/HomepageHeader";
import styles from "@/sites/homepage/Homepage.module.css";

export default function HomepageLayout({ children }: { children: React.ReactNode }) {
  // language comes from a cookie, so the site renders per request inside this boundary (D-46)
  return (
    <Suspense fallback={null}>
      <LocaleGate>
      <Suspense fallback={<header style={{ minHeight: 72 }} />}>
        <HomepageHeader />
      </Suspense>
      <main id="main" className={`container ${styles.main}`}>
        {children}
      </main>
      <ClosingCta />
      <HomepageFooter />
      </LocaleGate>
    </Suspense>
  );
}
