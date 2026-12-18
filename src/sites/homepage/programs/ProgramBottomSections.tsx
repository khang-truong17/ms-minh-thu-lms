"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ClipboardCheck,
  MessageSquare,
  Phone,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { getPublishablePhotos, GALLERY_PHOTOS } from "@/shared/components/marketing/galleryData";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { CONTACT_INFO, FAQS, PROGRAMS, type ProgramItem } from "../mock";
import { TESTIMONIALS } from "../testimonials";
import { PROGRAM_ART } from "./programArt";
import { programTone } from "./programModel";
import { testimonialsForProgram } from "./programTestimonials";
import styles from "./Programs.module.css";

const KIDS_PHOTO_IDS = new Set([
  "dap-tay-tu-vung",
  "doc-truyen-cung-co",
  "tieng-anh-1-1-to-mau",
]);

const PARENT_TILES = [
  { key: "Lịch học", Icon: CalendarDays },
  { key: "Chuyên cần", Icon: UserCheck },
  { key: "Bài tập", Icon: ClipboardCheck },
  { key: "Nhắn cô", Icon: MessageSquare },
] as const;

export function ProgramBottomSections({ program }: { program: ProgramItem }) {
  const t = useT();
  const tone = programTone(program.slug);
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
      {/* Chapter 4: Ở lớp & ở nhà (mosaic gallery + parent tracking + conditional testimonials) */}
      <section id="o-lop" className={styles.chapterSection} aria-labelledby="prog-parent-title">
        <div className={styles.chapterHead}>
          <p className={styles.chapterKicker} data-tone={tone}>
            <Sparkles size={14} aria-hidden="true" />
            <T>Ở lớp & ở nhà</T>
          </p>
          <h2 id="prog-parent-title" className={styles.chapterTitle}>
            {program.slug === "ielts" ? (
              <T>Theo dõi tiến bộ</T>
            ) : (
              <T>Phụ huynh theo dõi thế nào</T>
            )}
          </h2>
          <p className={styles.mutedText}>
            <T>
              Mỗi phụ huynh có chế độ Phụ huynh riêng trên LMS để xem lịch học, điểm chuyên cần, kết quả bài tập và trao đổi với cô Minh Thư.
            </T>
          </p>
        </div>

        <div className={styles.tiles4}>
          {PARENT_TILES.map(({ key, Icon }) => (
            <div key={key} className={styles.glanceCell}>
              <Icon size={18} className={styles.checkIcon} aria-hidden="true" />
              <p className={styles.glanceValue}>
                <T>{key}</T>
              </p>
            </div>
          ))}
        </div>

        {kidsPhotos.length > 0 && (
          <div className={styles.section} aria-labelledby="prog-gallery-title">
            <h3 id="prog-gallery-title" className={styles.subTitle}>
              <T>Hình ảnh lớp học</T>
            </h3>
            <div className={styles.mosaicGrid}>
              {kidsPhotos.map((photo, idx) => (
                <figure
                  key={photo.id}
                  className={`${styles.mosaicItem} ${idx === 0 ? styles.mosaicLead : ""}`}
                >
                  <Image
                    src={photo.image.src}
                    alt={t(photo.image.alt)}
                    width={photo.image.width}
                    height={photo.image.height}
                    loading="eager"
                    unoptimized
                    className={styles.mosaicImg}
                  />
                  <figcaption className={styles.mutedText}>
                    <T>{photo.caption}</T>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div>
              <Link href="/gallery" className={homeStyles.strongLink}>
                <T>Xem thư viện ảnh</T> →
              </Link>
            </div>
          </div>
        )}

        {quotes.length > 0 ? (
          <div className={styles.section} aria-labelledby="prog-quotes-title">
            <h3 id="prog-quotes-title" className={styles.subTitle}>
              <T>Học viên nói gì</T>
            </h3>
            <div className={styles.cards2}>
              {quotes.map((q) => (
                <blockquote key={q.id} className={styles.quoteBox} lang="vi">
                  <p className={styles.quoteText}>“{q.quote}”</p>
                  <footer className={styles.metaSource}>
                    {q.who}
                    {q.context ? ` · ${q.context}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <Link href="/achievements" className={homeStyles.strongLink}>
              <T>Đọc cảm nhận của học viên</T> →
            </Link>
          </div>
        )}
      </section>

      {/* Chapter 5: Bắt đầu & Hỏi đáp (tinted band) */}
      <section
        id="hoi-dap"
        className={`${styles.chapterSection} ${styles.chapterTinted}`}
        data-tone={tone}
        aria-labelledby="prog-start-title"
      >
        <div className={styles.chapterHead}>
          <p className={styles.chapterKicker} data-tone={tone}>
            <Sparkles size={14} aria-hidden="true" />
            <T>Bắt đầu</T>
          </p>
          <h2 id="prog-start-title" className={styles.chapterTitle}>
            <T>Bắt đầu thế nào</T>
          </h2>
        </div>

        <ol className={styles.stepperGrid}>
          {startSteps.map((step, idx) => (
            <li key={step} className={styles.stepperCard}>
              <span className={styles.unitNum} data-tone={tone} aria-hidden="true">
                {idx + 1}
              </span>
              <p className={styles.glanceValue}>
                <T>{step}</T>
              </p>
            </li>
          ))}
        </ol>

        <div>
          <a href={CONTACT_INFO.phoneHref} className={homeStyles.strongLink}>
            <Phone size={16} aria-hidden="true" style={{ verticalAlign: "text-bottom" }} />{" "}
            {t("Gọi {phone}", { phone: CONTACT_INFO.phoneDisplay })}
          </a>
        </div>

        <div className={styles.section} aria-labelledby="prog-faq-title">
          <h3 id="prog-faq-title" className={styles.subTitle}>
            <T>Câu hỏi thường gặp</T>
          </h3>
          <div className={styles.faqGrid}>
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
          <div>
            <Link href="/faq" className={homeStyles.strongLink}>
              <T>Xem tất cả câu hỏi</T> →
            </Link>
          </div>
        </div>

        <div className={styles.section} aria-labelledby="prog-other-title">
          <h3 id="prog-other-title" className={styles.subTitle}>
            <T>Chương trình khác</T>
          </h3>
          <div className={styles.cards2}>
            {otherPrograms.map((other) => {
              const otherTone = programTone(other.slug);
              const otherArt = PROGRAM_ART[other.slug];
              return (
                <article key={other.slug} className={`${styles.twoLayerCard} ${styles.detailOtherCard}`} data-tone={otherTone}>
                  <div className={styles.twoLayerMedia} aria-hidden="true">
                    <span className={styles.twoLayerArt}>
                      <Image
                        src={otherArt.day}
                        alt=""
                        width={960}
                        height={640}
                        loading="eager"
                        unoptimized
                        className={styles.twoLayerDay}
                      />
                      <Image
                        src={otherArt.evening}
                        alt=""
                        width={960}
                        height={640}
                        loading="eager"
                        unoptimized
                        className={styles.twoLayerEvening}
                      />
                    </span>
                  </div>
                  <div className={styles.twoLayerBody}>
                    <div>
                      <span className={homeStyles.pill}>
                        <T>{other.ageRange}</T>
                      </span>
                    </div>
                    <h4 className={styles.subTitle}>
                      <T>{other.name}</T>
                    </h4>
                    <div className={styles.twoLayerAction}>
                      <ButtonLink href={`/programs/${other.slug}`} variant="outline">
                        <T>Xem chương trình</T>
                        <ArrowRight size={15} aria-hidden="true" />
                        <span className={styles.srOnly}>
                          {" "}
                          <T>{other.name}</T>
                        </span>
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
