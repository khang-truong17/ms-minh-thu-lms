import { Suspense } from "react";
import { LocaleGate } from "@/shared/i18n/LocaleGate";
import { StudioShell } from "@/sites/teacher/Shell";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LocaleGate>
        <StudioShell>{children}</StudioShell>
      </LocaleGate>
    </Suspense>
  );
}
