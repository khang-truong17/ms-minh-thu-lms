"use client";

import type { ReactNode } from "react";
import { AdmissionWizard } from "@/shared/components/admissions/AdmissionWizard";
import type { RequestType } from "@/shared/admissions/admissionSchema";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { CLASSES } from "./mock";
import styles from "./Homepage.module.css";

export type AdmissionMode = "consultation" | "trial" | "placement" | "enroll";

const MODE: Record<AdmissionMode, { type: RequestType; section: string; title: string; helper: string }> = {
  consultation: {
    type: "CONSULTATION",
    section: "HS-ADM-CONSULT",
    title: "Đăng ký tư vấn lộ trình học",
    helper: "Cô Minh Thư sẽ liên hệ trao đổi về mục tiêu học tập và gợi ý lớp phù hợp.",
  },
  trial: {
    type: "TRIAL",
    section: "HS-ADM-TRIAL",
    title: "Đăng ký buổi học thử",
    helper: "Chọn khung giờ mong muốn; cô Thư sẽ xác nhận lịch học thử qua điện thoại/Zalo.",
  },
  placement: {
    type: "PLACEMENT",
    section: "HS-ADM-PLACEMENT",
    title: "Đăng ký kiểm tra đầu vào",
    helper: "Đánh giá nhanh năng lực hiện tại để xếp đúng lớp, không cần tạo tài khoản LMS.",
  },
  enroll: {
    type: "ENROLLMENT",
    section: "HS-ADM-ENROLL",
    title: "Gửi hồ sơ ghi danh lớp học",
    helper: "Hồ sơ sẽ chuyển sang trạng thái chờ cô Minh Thư duyệt trước khi kích hoạt tài khoản học viên.",
  },
};

/** CMP-09 on the /admissions pages: the shared admission form with the page's request type fixed (source S02). */
export function AdmissionForm({
  mode,
  defaultClassId = "",
  nextSteps,
}: {
  mode: AdmissionMode;
  defaultClassId?: string;
  nextSteps?: ReactNode;
}) {
  const t = useT();
  const m = MODE[mode];
  const classes =
    mode === "enroll"
      ? CLASSES.map((c) => ({ value: c.id, label: `${t(c.name)} — ${t(c.format)} (${t(c.schedule)})` }))
      : [];
  return (
    <div className={styles.section}>
      <p className={styles.mutedText}>
        <T>{m.helper}</T>
      </p>
      <AdmissionWizard
        fixedType={m.type}
        sourceSite="S02"
        sourceSection={m.section}
        title={m.title}
        classes={classes}
        defaultClassId={defaultClassId}
        nextSteps={nextSteps}
      />
    </div>
  );
}
