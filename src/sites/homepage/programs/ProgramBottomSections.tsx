"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { getPublishablePhotos, GALLERY_PHOTOS } from "@/shared/components/marketing/galleryData";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { CONTACT_INFO, FAQS, PROGRAMS, type ProgramItem } from "../mock";
import { TESTIMONIALS } from "../testimonials";
import { testimonialsForProgram } from "./programTestimonials";
import styles from "./Programs.module.css";

const KIDS_PHOTO_IDS = new Set([
  "dap-tay-tu-vung",
  "doc-truyen-cung-co",
  "tieng-anh-1-1-to-mau",
]);

export function ProgramBottomSections({ program }: { program: ProgramItem }) {
  const t = useT();
  const quotes = testimonialsForProgram(program.slug, TESTIMONIALS);
  const kidsPhotos =
    program.slug === "kids"
      ? getPublishablePhotos(GALLERY_PHOTOS)
          .filter((p) => KIDS_PHOTO_IDS.has(p.id))
          .slice(0, 3)
      : [];

  const faqIds =
    program.slug === "ielts"
      ? ["faq-6", "faq-7", "faq-10", "faq-11"]
      : ["faq-6", "faq-7", "faq-9", "faq-11"];
  const faqs = faqIds
    .map((id) => FAQS.find((f) => f.id === id))
    .filter((f): f is (typeof FAQS)[number] => Boolean(f));

  const otherPrograms = PROGRAMS.filter((p) => p.slug !== program.slug);

  const startSteps = [
    "Kiểm tra đầu vào (Nghe, Đọc, Viết và trao đổi ngắn)",
    "Cô Thư tư vấn lớp phù hợp",
    "Ghi danh và nhận đường dẫn thanh toán",
  ] as const;

  return (
    <>
      <section className={styles.section} aria-labelledby="prog-quotes-title">
        <h2 id="prog-quotes-title" className={styles.sectionTitle}>
          <T>Học viên nói gì</T>
        </h2>
        {quotes.length > 0 ? (
          quotes.map((q) => (
            <blockquote key={q.id} className={styles.quoteBox} lang="vi">
              <p className={styles.quoteText}>“{q.quote}”</p>
              <footer className={styles.metaSource}>
                {q.who}
                {q.context ? ` · ${q.context}` : ""}
              </footer>
            </blockquote>
          ))
        ) : (
          <Link href="/achievements" className={homeStyles.strongLink}>
            <T>Đọc cảm nhận của học viên</T> →
          </Link>
        )}
      </section>

      {kidsPhotos.length > 0 && (
        <section className={styles.section} aria-labelledby="prog-gallery-title">
          <h2 id="prog-gallery-title" className={styles.sectionTitle}>
            <T>Hình ảnh lớp học</T>
          </h2>
          <div className={styles.cards3}>
            {kidsPhotos.map((photo) => (
              <figure key={photo.id} className={styles.photoCard}>
                <Image
                  src={photo.image.src}
                  alt={t(photo.image.alt)}
                  width={photo.image.width}
                  height={photo.image.height}
                  unoptimized
                  className={styles.photoImg}
                />
                <figcaption className={styles.mutedText}>
                  <T>{photo.caption}</T>
                </figcaption>
              </figure>
            ))}
          </div>
          <Link href="/gallery" className={homeStyles.strongLink}>
            <T>Xem thư viện ảnh</T> →
          </Link>
        </section>
      )}

      <section className={styles.section} aria-labelledby="prog-faq-title">
        <h2 id="prog-faq-title" className={styles.sectionTitle}>
          <T>Câu hỏi thường gặp</T>
        </h2>
        <div className={styles.section} style={{ gap: "var(--space-2)" }}>
          {faqs.map((f) => (
            <details key={f.id} className={styles.detailsItem}>
              <summary className={styles.summary}>
                <span>
                  <T>{f.question}</T>
                </span>
                <ChevronDown size={18} className={styles.checkIcon} aria-hidden="true" />
              </summary>
              <div className={styles.detailsBody}>
                <T>{f.answer}</T>
              </div>
            </details>
          ))}
        </div>
        <Link href="/faq" className={homeStyles.strongLink}>
          <T>Xem tất cả câu hỏi</T> →
        </Link>
      </section>

      <section className={styles.section} aria-labelledby="prog-start-title">
        <h2 id="prog-start-title" className={styles.sectionTitle}>
          <T>Bắt đầu thế nào</T>
        </h2>
        <ol className={styles.unitList}>
          {startSteps.map((step, idx) => (
            <li key={step} className={styles.unitRow}>
              <span className={styles.unitNum} aria-hidden="true">
                {idx + 1}
              </span>
              <p className={styles.glanceValue}>
                <T>{step}</T>
              </p>
            </li>
          ))}
        </ol>
        <div className={styles.ctaRow}>
          <ButtonLink
            href={`/admissions/placement-test?program=${program.slug}`}
            variant="primary"
          >
            <T>Đặt lịch kiểm tra đầu vào</T>
          </ButtonLink>
          <a href={CONTACT_INFO.phoneHref} className={homeStyles.strongLink}>
            <Phone size={16} aria-hidden="true" style={{ verticalAlign: "text-bottom" }} />{" "}
            {t("Gọi {phone}", { phone: CONTACT_INFO.phoneDisplay })}
          </a>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="prog-other-title">
        <h2 id="prog-other-title" className={styles.sectionTitle}>
          <T>Chương trình khác</T>
        </h2>
        <div className={styles.cards2}>
          {otherPrograms.map((other) => (
            <article key={other.slug} className={styles.infoCard}>
              <span className={homeStyles.pill}>
                <T>{other.ageRange}</T>
              </span>
              <h3 className={styles.subTitle}>
                <T>{other.name}</T>
              </h3>
              <Link href={`/programs/${other.slug}`} className={homeStyles.strongLink}>
                <T>Xem chương trình</T>
                <span className={styles.srOnly}>
                  {" "}
                  <T>{other.name}</T>
                </span>{" "}
                →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
