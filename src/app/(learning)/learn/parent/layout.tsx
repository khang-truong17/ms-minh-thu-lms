import { Suspense } from "react";
import { LocaleGate } from "@/shared/i18n/LocaleGate";
import { ParentShell } from "@/sites/parent/Shell";

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LocaleGate>
        <ParentShell>{children}</ParentShell>
      </LocaleGate>
    </Suspense>
  );
}
