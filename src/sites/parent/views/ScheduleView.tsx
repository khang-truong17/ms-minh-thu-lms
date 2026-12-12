"use client";

import { ScheduleListView } from "@/shared/components/schedule/ScheduleListView";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import { mockScheduleItems } from "../mock";

/** R-S04B-02 · Lịch học của con (/learn/parent/schedule). D-38: strictly parentReadOnly (no meeting_url). */
export function ScheduleView() {
  const t = useT();
  return (
    <ParentPageFrame
      title="Lịch học của con"
      subtitle="Danh sách buổi học và lịch kiểm tra sắp tới theo tuần/tháng."
    >
      <ParentStateGate
        emptyTitle="Chưa có lịch học"
        emptyMessage="Con chưa có buổi học nào được xếp lịch trong tuần này."
        emptyActionLabel="Về tổng quan"
        emptyActionHref="/learn/parent"
      >
        <StatusBanner kind="info">
          <T>
            Chế độ phụ huynh chỉ hiển thị thời gian, phòng/hình thức và trạng thái buổi học (không hiển thị đường dẫn vào lớp trực tuyến).
          </T>
        </StatusBanner>
        <Card tone="sky">
          <ScheduleListView
            title={t("Buổi học & lịch kiểm tra sắp tới")}
            items={mockScheduleItems}
            parentReadOnly
            emptyMessage={t("Con chưa có buổi học nào được xếp lịch trong tuần này.")}
          />
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
