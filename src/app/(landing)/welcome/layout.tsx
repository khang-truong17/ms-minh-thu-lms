import { Suspense } from "react";
import { LocaleGate } from "@/shared/i18n/LocaleGate";

/** S01 Landing frame. GSAP may only be imported under src/sites/landing (DESIGN_SYSTEM §motion). Language: D-46. */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LocaleGate>
        <main id="main">{children}</main>
      </LocaleGate>
    </Suspense>
  );
}
