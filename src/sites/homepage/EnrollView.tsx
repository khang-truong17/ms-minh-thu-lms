"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AdmissionFormPage } from "./admissions/AdmissionFormPage";
import { HomepageStateGate } from "./HomepageStateGate";

function EnrollInner() {
  const params = useSearchParams();
  const classId = params.get("classId") ?? "";
  return <AdmissionFormPage mode="enroll" defaultClassId={classId} />;
}

export function EnrollView() {
  return (
    <HomepageStateGate>
      <Suspense fallback={null}>
        <EnrollInner />
      </Suspense>
    </HomepageStateGate>
  );
}
