"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Check, MessageCircle, Phone } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { AdmissionForm, type AdmissionMode } from "../AdmissionForm";
import homeStyles from "../Homepage.module.css";
import { CONTACT_INFO } from "../mock";
import { ACTOR_LABEL, JOURNEY_STEPS } from "./admissionJourney";
import styles from "./AdmissionFormPage.module.css";

const MODE_META: Readonly<
  Record<
    AdmissionMode,
    {
      eyebrow: string;
      title: string;
      lead: string;
      art: string;
      stepId: string;
      stepPos: number | null;
    }
  >
> = {
  consultation: {
    eyebrow: "Tuyển sinh · Tư vấn",
    title: "Đăng ký tư vấn lộ trình",
    lead: "Gửi yêu cầu tư vấn lộ trình học tiếng Anh cùng cô Minh Thư.",
    art: "/illustrations/storybook/admissions/consultation.webp",
    stepId: "tu-van",
    stepPos: 1,
  },
  trial: {
    eyebrow: "Tuyển sinh · Học thử",
    title: "Đăng ký buổi học thử",
    lead: "Đăng ký buổi học thử và chọn khung giờ mong muốn.",
    art: "/illustrations/storybook/admissions/trial.webp",
    stepId: "tu-van",
    stepPos: null,
  },
  placement: {
    eyebrow: "Tuyển sinh · Đầu vào",
    title: "Đăng ký kiểm tra đầu vào",
    lead: "Đặt lịch kiểm tra đầu vào để xếp đúng lớp theo trình độ.",
    art: "/illustrations/storybook/admissions/placement-test.webp",
    stepId: "danh-gia",
    stepPos: 2,
  },
  enroll: {
    eyebrow: "Tuyển sinh · Ghi danh",
    title: "Gửi hồ sơ ghi danh lớp học",
    lead: "Chọn lớp học và gửi hồ sơ ghi danh chờ cô Minh Thư duyệt.",
    art: "/illustrations/storybook/admissions/enroll.webp",
    stepId: "ghi-danh",
    stepPos: 3,
  },
};

function PrepareItems({ mode }: { mode: AdmissionMode }) {
  const t = useT();
  const items = [
    "Họ tên và số điện thoại người liên hệ",
    "Thông tin học viên (họ tên, năm sinh, lớp hiện tại)",
    "Khung giờ thuận tiện",
    ...(mode === "placement"
      ? ["Thiết bị ổn định (nếu kiểm tra online)", "Tai nghe"]
      : []),
  ];

  return (
    <div style={{ display: "grid", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
      <ul className={styles.prepList}>
        {items.map((item) => (
          <li key={item} className={styles.prepItem}>
            <Check size={16} className={styles.prepIcon} aria-hidden="true" />
            <span>
              <T>{item}</T>
            </span>
          </li>
        ))}
      </ul>
      {mode === "placement" && (
        <Image
          src="/illustrations/photo/online-study-setup.webp"
          alt={t("Góc học trực tuyến với máy tính bảng và tai nghe")}
          width={600}
          height={400}
          unoptimized
          className={styles.prepPhoto}
        />
      )}
    </div>
  );
}

export function AdmissionFormPage({
  mode,
  defaultClassId = "",
  extraAboveForm,
}: {
  mode: AdmissionMode;
  defaultClassId?: string;
  extraAboveForm?: ReactNode;
}) {
  const t = useT();
  const meta = MODE_META[mode];
  const startIdx = Math.max(
    0,
    JOURNEY_STEPS.findIndex((s) => s.id === meta.stepId),
  );
  const nextSteps = JOURNEY_STEPS.slice(startIdx, startIdx + 3);

  const nextStepsList = (
    <ol className={styles.stepsList}>
      {nextSteps.map((s, idx) => (
        <li key={s.id} className={styles.stepRow}>
          <span className={styles.stepNum} aria-hidden="true">
            {idx + 1}
          </span>
          <div>
            <p className={styles.stepTitle}>
              <T>{s.title}</T>
            </p>
            <p className={styles.stepActor}>
              <T>{ACTOR_LABEL[s.actor]}</T>
            </p>
          </div>
        </li>
      ))}
    </ol>
  );

  return (
    <div className={styles.pageWrap}>
      <div className={styles.positionBar}>
        <span>
          {meta.stepPos !== null ? (
            t("Bước {n} / 7 trong hành trình ghi danh", { n: meta.stepPos })
          ) : (
            <T>Học thử thuộc bước tư vấn</T>
          )}
        </span>
        <Link href="/admissions" className={homeStyles.strongLink}>
          <T>Xem cả hành trình</T> →
        </Link>
      </div>

      <div className={styles.hero}>
        <div className={styles.heroText}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-2)" }}>
            <p className={homeStyles.eyebrow} style={{ margin: 0 }}>
              <T>{meta.eyebrow}</T>
            </p>
            <SampleDataBadge />
          </div>
          <h1 className={homeStyles.pageTitle}>
            <T>{meta.title}</T>
          </h1>
          <p className={homeStyles.pageLead}>
            <T>{meta.lead}</T>
          </p>
        </div>
        <div className={styles.heroArt}>
          <Image src={meta.art} alt="" width={320} height={320} unoptimized />
        </div>
      </div>

      <details className={styles.mobilePrep}>
        <summary className={styles.mobilePrepSummary}>
          <T>Bạn cần chuẩn bị</T>
        </summary>
        <PrepareItems mode={mode} />
      </details>

      <div className={styles.mainGrid}>
        <div className={styles.mainCol}>
          {extraAboveForm}
          <AdmissionForm
            mode={mode}
            defaultClassId={defaultClassId}
            nextSteps={nextStepsList}
          />
        </div>

        <aside className={styles.sideCol} aria-label={t("Hướng dẫn chuẩn bị và hỗ trợ")}>
          <section className={`${styles.sideCard} ${styles.desktopPrep}`} aria-labelledby="prep-heading">
            <h2 id="prep-heading" className={styles.sideTitle}>
              <T>Bạn cần chuẩn bị</T>
            </h2>
            <PrepareItems mode={mode} />
          </section>

          <section className={styles.sideCard} aria-labelledby="after-send-heading">
            <h2 id="after-send-heading" className={styles.sideTitle}>
              <T>Sau khi gửi</T>
            </h2>
            {nextStepsList}
          </section>

          <section className={styles.sideCard} aria-labelledby="quick-ask-heading">
            <h2 id="quick-ask-heading" className={styles.sideTitle}>
              <T>Cần hỏi nhanh?</T>
            </h2>
            <div className={styles.quickLinks}>
              <a href={CONTACT_INFO.phoneHref} className={styles.quickLink}>
                <Phone size={16} aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quickLink}
              >
                <MessageCircle size={16} aria-hidden="true" />
                <T>Nhắn tin qua Zalo</T>
              </a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
