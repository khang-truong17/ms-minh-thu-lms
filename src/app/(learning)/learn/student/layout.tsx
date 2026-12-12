import { Suspense } from "react";
import { LocaleGate } from "@/shared/i18n/LocaleGate";
import { StudentShell } from "@/sites/student/Shell";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <LocaleGate>
        <StudentShell>{children}</StudentShell>
      </LocaleGate>
    </Suspense>
  );
}
