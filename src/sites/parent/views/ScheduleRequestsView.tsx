"use client";

import { CalendarX2 } from "lucide-react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { T } from "@/shared/i18n/T";
import { ParentPageFrame, ParentStateGate } from "../components/ParentStateGate";
import styles from "../parent.module.css";

/** R-S04B-10 · Xin nghỉ / Đổi lịch (/learn/parent/schedule-requests). V1.5 placeholder / 404 notice per spec (D-20a). */
export function ScheduleRequestsView() {
  return (
    <ParentPageFrame
      title="Xin nghỉ / Đổi lịch"
      subtitle="Tính năng dự kiến mở ở giai đoạn V1.5 (D-20a)."
    >
      <ParentStateGate
        emptyTitle="Chưa có yêu cầu"
        emptyMessage="Chưa có yêu cầu xin nghỉ hoặc đổi lịch nào."
      >
        <Card>
          <div className={styles.stack}>
            <StatusBanner kind="warning">
              <strong><T>404 — Tính năng chưa mở ở phiên bản MVP.</T></strong>{" "}
              <T>
                Chức năng gửi đơn xin nghỉ hoặc đổi lịch trực tuyến sẽ được phát hành ở giai đoạn V1.5 (D-20a).
              </T>
            </StatusBanner>
            <p className={styles.cardBody}>
              <CalendarX2 size={18} aria-hidden="true" style={{ verticalAlign: "text-bottom", marginRight: 8 }} />
              <T>
                Trong thời gian chờ V1.5, phụ huynh vui lòng nhắn tin trực tiếp cho cô Minh Thư khi cần xin nghỉ hoặc đổi lịch buổi học cho con.
              </T>
            </p>
            <div className={styles.actionsRow}>
              <ButtonLink href="/learn/parent/messages" variant="primary">
                <T>Nhắn tin cô Thư</T>
              </ButtonLink>
              <ButtonLink href="/learn/parent/schedule" variant="outline">
                <T>Xem lịch học của con</T>
              </ButtonLink>
            </div>
          </div>
        </Card>
      </ParentStateGate>
    </ParentPageFrame>
  );
}
