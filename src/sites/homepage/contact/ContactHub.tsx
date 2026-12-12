"use client";

import Image from "next/image";
import Link from "next/link";
import { Globe, MapPin, MessageCircle, Phone } from "lucide-react";
import { AdmissionWizard } from "@/shared/components/admissions/AdmissionWizard";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { ACTOR_LABEL, JOURNEY_STEPS } from "../admissions/admissionJourney";
import { CONTACT_INFO, FAQS } from "../mock";
import styles from "./Contact.module.css";

const FEATURED_FAQ_IDS = ["faq-12", "faq-6", "faq-11"] as const;

export function ContactHub() {
  const t = useT();
  const c = CONTACT_INFO;

  const consultIdx = JOURNEY_STEPS.findIndex((s) => s.id === "tu-van");
  const nextSteps = JOURNEY_STEPS.slice(
    consultIdx >= 0 ? consultIdx : 0,
    (consultIdx >= 0 ? consultIdx : 0) + 3,
  );
  const featuredFaqs = FEATURED_FAQ_IDS.map((id) => FAQS.find((f) => f.id === id)).filter(
    (f): f is (typeof FAQS)[number] => Boolean(f),
  );

  return (
    <div className={styles.pageWrap}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-2)" }}>
            <p className={homeStyles.eyebrow} style={{ margin: 0 }}>
              <T>Kết nối</T>
            </p>
            <SampleDataBadge />
          </div>
          <h1 className={homeStyles.pageTitle}>
            <T>Liên hệ lớp học cô Minh Thư</T>
          </h1>
          <p className={homeStyles.pageLead}>
            <T>
              Để lại thông tin hoặc mở trang Tuyển sinh để chọn tư vấn, học thử, kiểm tra đầu vào.
            </T>
          </p>
        </div>
        <div className={styles.heroArt}>
          <Image
            src="/illustrations/storybook/teacher-phone.webp"
            alt=""
            width={400}
            height={400}
            unoptimized
          />
        </div>
      </div>

      <section className={styles.channelsGrid} aria-label={t("Kênh liên hệ trực tiếp")}>
        <a href={c.phoneHref} className={styles.channelCard}>
          <span className={styles.channelIcon} aria-hidden="true">
            <Phone size={20} />
          </span>
          <span className={styles.channelText}>
            <span className={styles.channelTitle}>{c.phoneDisplay}</span>
            <span className={styles.channelSub}>
              <T>{c.workingHours}</T>
            </span>
          </span>
        </a>

        <a
          href={c.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.channelCard}
        >
          <span className={styles.channelIcon} aria-hidden="true">
            <MessageCircle size={20} />
          </span>
          <span className={styles.channelText}>
            <span className={styles.channelTitle}>
              <T>Nhắn tin qua Zalo</T>
            </span>
            <span className={styles.channelSub}>
              <T>Gửi ảnh bài tập hoặc câu hỏi</T>
            </span>
          </span>
        </a>

        <a
          href={c.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.channelCard}
        >
          <span className={styles.channelIcon} aria-hidden="true">
            <Globe size={20} />
          </span>
          <span className={styles.channelText}>
            <span className={styles.channelTitle}>English with Ms. Thu</span>
            <span className={styles.channelSub}>
              <T>Xem hoạt động lớp</T>
            </span>
          </span>
        </a>
      </section>

      <div className={styles.mainGrid}>
        <div className={styles.formCol}>
          <AdmissionWizard
            sourceSite="S02"
            sourceSection="HS-CON"
            title="Phiếu đăng ký tư vấn & học thử"
          />
          <p className={styles.formFootnote}>
            <T>Không tạo tài khoản LMS tự động.</T>
          </p>
        </div>

        <aside className={styles.sideCol} aria-label={t("Thông tin hỗ trợ")}>
          <section className={styles.sideCard} aria-labelledby="after-submit-heading">
            <h2 id="after-submit-heading" className={styles.sideTitle}>
              <T>Sau khi bạn gửi</T>
            </h2>
            <ol className={styles.stepsList}>
              {nextSteps.map((step, idx) => (
                <li key={step.id} className={styles.stepRow}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {idx + 1}
                  </span>
                  <div>
                    <p className={styles.stepTitle}>
                      <T>{step.title}</T>
                    </p>
                    <p className={styles.stepActor}>
                      <T>{ACTOR_LABEL[step.actor]}</T>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className={styles.sideCard} aria-labelledby="address-heading">
            <h2 id="address-heading" className={styles.sideTitle}>
              <T>Địa chỉ lớp học</T>
            </h2>
            <div className={styles.addressRow}>
              <MapPin size={18} className={styles.addressIcon} aria-hidden="true" />
              <span>
                <T>{c.address}</T>
              </span>
            </div>
          </section>

          <section className={styles.sideCard} aria-labelledby="common-faq-heading">
            <h2 id="common-faq-heading" className={styles.sideTitle}>
              <T>Câu hỏi hay gặp</T>
            </h2>
            <ul className={styles.faqList}>
              {featuredFaqs.map((f) => (
                <li key={f.id}>
                  <Link href={`/faq#${f.id}`} className={homeStyles.strongLink}>
                    <T>{f.question}</T> →
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
