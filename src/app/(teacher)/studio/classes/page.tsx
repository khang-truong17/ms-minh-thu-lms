import type { Metadata } from "next";
import { Suspense } from "react";
import { ClassManagementView } from "@/sites/teacher/classes/ClassManagementView";
import { StudioLoadingSkeleton, StudioStateGate } from "@/sites/teacher/components/StudioStateGate";

export const metadata: Metadata = { title: "Teacher Studio · Quản lý lớp học" };

export default function ClassesPage() {
  return (
    <Suspense fallback={<StudioLoadingSkeleton />}>
      <StudioStateGate
        emptyTitle="Chưa có lớp học nào"
        emptyMessage="Chưa có lớp học nào được tạo."
      >
        <ClassManagementView />
      </StudioStateGate>
    </Suspense>
  );
}
