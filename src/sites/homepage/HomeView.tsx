"use client";

import { ArrowRight, MessageCircleHeart } from "lucide-react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ClassGallery } from "@/shared/components/marketing/ClassGallery";
import { PhotoCta } from "@/shared/components/marketing/PhotoCta";
import { PhotoStack } from "@/shared/components/marketing/PhotoStack";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Reveal } from "@/shared/motion";
import { ClassBoard } from "./ClassBoard";
import { ArticleCards, ClassDayBand, HeroCards, MissionStatement, PillarsWhy, ProofSplit, TestimonialWall } from "./HomeSections";
import { HomepageStateGate } from "./HomepageStateGate";
import { TESTIMONIALS, getPublishableTestimonials } from "./testimonials";
import { CLASSES, CONTACT_INFO, FAQS, PROGRAMS, RUNNING_CLASSES } from "./mock";
import styles from "./Homepage.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const HERO_ALT = "Tranh vẽ cô giáo chỉ con đường làm bằng sách lên đồi, ba bạn nhỏ, lớn dần theo từng chặng, đang bước lên.";

const PROGRAM_PHOTOS: Record<string, { src: string; position?: string }> = {
  kids: { src: "/illustrations/photo/hero/play.webp", position: "78% 60%" },
  secondary: { src: "/illustrations/photo/grammar-notebook.webp" },
  ielts: { src: "/illustrations/photo/ielts-prep-desk.webp" },
};

/** HS-02 story: what each programme does on the child's path; title drops the grade note the age pill already shows */
const JOURNEY_STAGE: Record<string, { verb: string; title: string }> = {
  kids: { verb: "Xây nền", title: "Tiếng Anh Thiếu nhi" },
  secondary: { verb: "Vững kiến thức", title: "Tiếng Anh THCS" },
  ielts: { verb: "Đạt band mục tiêu", title: "Luyện thi IELTS" },
};

/** characters: a quote longer than this would overflow the hero card */
const HERO_QUOTE_MAX = 180;

/** HS-01 scene art: phones (<900px) get the 9:16 storybook frame with open sky on top (T-111), so only one size downloads. */
function HeroScene({ name, alt, className }: { name: "hero-day" | "hero-evening"; alt: string; className: string }) {
  const base = "/illustrations/storybook/home/";
  const { props } = getImageProps({ src: `${base}${name}.webp`, alt, fill: true, sizes: "(max-width: 899px) 100vw, 1760px", fetchPriority: "high", loading: "eager", unoptimized: true });
  return (
    <picture>
      <source media="(max-width: 899px)" srcSet={`${base}${name}-mobile.webp`} />
      <img {...props} alt={alt} className={className} />
    </picture>
  );
}

export function HomeView() {
  const t = useT();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  // 1–1 coaching has no opening date, so it stays on the schedule page only
  const openClasses = CLASSES.filter((c) => c.startsOn);
  const testimonials = getPublishableTestimonials(TESTIMONIALS);
  // quotes short enough to show whole take turns in the hero card (verbatim, never cut); the longer ones go to the wall
  const heroQuotes = testimonials.slice(1).filter((fb) => fb.quote.length <= HERO_QUOTE_MAX);
  const wallQuotes = testimonials.slice(1).filter((fb) => fb.quote.length > HERO_QUOTE_MAX).slice(0, 2);

  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        {/* HS-01: scene hero — storybook hill fills the frame, copy sits on the calm sky (day/evening follow the theme) */}
        <section className={styles.heroStage} aria-labelledby="hs01-title">
          <span className={styles.heroArt}>
            <HeroScene name="hero-day" alt={t(HERO_ALT)} className={styles.sceneDay} />
            <HeroScene name="hero-evening" alt={t(HERO_ALT)} className={styles.sceneEvening} />
          </span>
          <div className={styles.heroCopy}>
            <div className={styles.heroBadges}>
              <span className={styles.pill}><T>Cổng thông tin & Tuyển sinh</T></span>
              <SampleDataBadge />
            </div>
            <h1 id="hs01-title" className={styles.heroTitle}>
              <T>Lớp tiếng Anh cô Minh Thư — Vững nền tảng, tự tin tiến bước</T>
            </h1>
            <p className={styles.heroLead}>
              <T>Chương trình Thiếu nhi, THCS (lớp 6–9) và luyện thi IELTS theo lộ trình rõ ràng, kết hợp lớp học trực tiếp/trực tuyến và hệ thống ôn tập LMS.</T>
            </p>
            <div className={`${styles.heroActions} ${styles.heroCtas}`}>
              <ButtonLink href="/admissions/consultation" variant="primary">
                <T>Đặt lịch tư vấn</T>
              </ButtonLink>
              <ButtonLink href="/programs" variant="outline">
                <T>Xem chương trình</T>
              </ButtonLink>
            </div>
          </div>
        </section>

        <HeroCards quotes={heroQuotes} />

        <MissionStatement />

        <ProofSplit />

        {/* HS-02: Ba chương trình — sticky intro + stacking photo cards (Edefy layout) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs02-title">
          <PhotoStack
            intro={
              <div className={styles.journey}>
                <p className={styles.journeyKicker}><T>Một lộ trình, ba chặng</T></p>
                <h2 id="hs02-title" className={styles.sectionTitle}>
                  <T>Ba chương trình đào tạo</T>
                </h2>
                <p className={styles.journeyLead}>
                  <T>
                    Lộ trình liền mạch theo từng độ tuổi, kết hợp lớp học cùng cô Minh Thư và ôn tập có hướng dẫn trên LMS.
                  </T>
                </p>
                {/* the story: each programme is the next stage as the child grows */}
                <ol className={styles.journeySteps}>
                  {PROGRAMS.map((p, i) => (
                    <li key={p.slug} className={styles.journeyStep} data-tone={p.tone}>
                      <span className={styles.journeyDot} aria-hidden="true">{i + 1}</span>
                      <div className={styles.journeyBody}>
                        <p className={styles.journeyStage}>
                          {t("Chặng {n}", { n: i + 1 })} · <T>{JOURNEY_STAGE[p.slug]?.verb ?? ""}</T>
                        </p>
                        <Link href={`/programs/${p.slug}`} className={styles.journeyTitle}>
                          <T>{JOURNEY_STAGE[p.slug]?.title ?? p.name}</T>
                        </Link>
                        <p className={styles.journeyMeta}>
                          <span className={styles.journeyAge}><T>{p.ageRange}</T></span>
                          <span><T>{p.highlights[0]}</T></span>
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className={styles.journeyFoot}>
                  <Link href="/programs" className={styles.strongLink}>
                    <T>So sánh lộ trình</T> <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <p className={styles.mutedText}>
                    <T>Chưa chắc con hợp chặng nào?</T>{" "}
                    <Link href="/admissions/consultation" className={styles.strongLink}>
                      <T>Đặt lịch tư vấn</T>
                    </Link>
                  </p>
                </div>
              </div>
            }
            items={PROGRAMS.map((program) => ({
              id: program.slug,
              photo: PROGRAM_PHOTOS[program.slug] ?? PROGRAM_PHOTOS.kids,
              eyebrow: program.ageRange,
              title: program.name,
              summary: program.goal,
              href: `/programs/${program.slug}`,
              ctaLabel: "Xem chi tiết {name}",
              ctaVars: { name: t(program.shortName) },
            }))}
          />
        </Reveal>

        <PillarsWhy />

        {/* HS-03: lớp sắp khai giảng & đang học (hook + cards + CTA) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs03-title">
          <ClassBoard upcoming={openClasses} running={RUNNING_CLASSES} />
        </Reveal>


        {/* HS-04: Về cô Thư: a class session, one consented photo per step (Edefy dark band) */}
        <ClassDayBand />

        {/* HS-06: verbatim, consented, name hidden */}
        <TestimonialWall featured={testimonials[0]} others={wallQuotes} />

        <ArticleCards />

        {/* HS-GAL: Thư viện ảnh lớp học (D-49) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs-gallery-title">
          <ClassGallery headingId="hs-gallery-title" />
        </Reveal>

        {/* HS-08: FAQ ngắn: tinted intro panel with a way to ask, numbered questions beside it */}
        <Reveal as="section" className={styles.faqBlock} aria-labelledby="hs08-title">
          <div className={styles.faqIntro}>
            <p className={styles.journeyKicker}><T>Phụ huynh hay hỏi</T></p>
            <h2 id="hs08-title" className={styles.sectionTitle}>
              <T>Câu hỏi thường gặp</T>
            </h2>
            <p className={styles.faqLead}>
              <T>Những điều phụ huynh và học viên thường hỏi trước khi vào lớp.</T>
            </p>
            <div className={styles.faqAsk}>
              <p className={styles.faqAskTitle}>
                <MessageCircleHeart size={20} aria-hidden="true" />
                <T>Vẫn còn thắc mắc?</T>
              </p>
              <p className={styles.faqAskText}>
                <T>Nhắn cô Thư hoặc đặt lịch tư vấn, cô sẽ trả lời trực tiếp.</T>
              </p>
              <div className={styles.faqAskActions}>
                <ButtonLink href="/admissions/consultation" variant="primary">
                  <T>Đặt lịch tư vấn</T>
                </ButtonLink>
                <a href={CONTACT_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className={styles.strongLink}>
                  <T>Nhắn Zalo</T>
                  <span className="visually-hidden"> (mở tab mới)</span>
                </a>
              </div>
            </div>
            <Link href="/faq" className={styles.strongLink}>
              <T>Xem toàn bộ FAQ</T> <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ol className={styles.faqList}>
            {FAQS.slice(0, 4).map((faq, i) => {
              const isOpen = openFaqId === faq.id;
              return (
                <li key={faq.id} className={styles.faqItem} data-open={isOpen || undefined}>
                  <h3 className={styles.faqQ}>
                    <button
                      type="button"
                      className={styles.faqTrigger}
                      aria-expanded={isOpen}
                      aria-controls={`faq-a-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    >
                      <span className={styles.faqNum} aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.faqText}><T>{faq.question}</T></span>
                      <span className={styles.faqIcon} aria-hidden="true">
                        <span className={styles.faqBarH} />
                        <span className={styles.faqBarV} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-a-${faq.id}`}
                    className={styles.faqPanel}
                    aria-hidden={!isOpen}
                    inert={!isOpen || undefined}
                  >
                    <div className={styles.faqPanelInner}>
                      <div className={styles.faqA}>
                        <T>{faq.answer}</T>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* HS-09 + HS-10: CTA tuyển sinh & lối vào Landing (prefetch={false}) over a full photo (Edefy layout) */}
        <Reveal>
          <PhotoCta photo="/illustrations/photo/hero/consult.webp">
            <h2 className={styles.sectionTitle}><T>Ba mẹ đã sẵn sàng bắt đầu lộ trình phù hợp?</T></h2>
            <p style={{ margin: 0 }}>
              <T>Đặt lịch tư vấn, đăng ký học thử hoặc kiểm tra đầu vào cùng cô Minh Thư.</T>
            </p>
            <div className={styles.heroActions} style={{ marginTop: 0 }}>
              <ButtonLink href="/admissions" variant="primary">
                <T>Đi tới cổng tuyển sinh</T>
              </ButtonLink>
              <ButtonLink href="/preview" variant="accent">
                <T>Xem thử bài học mẫu</T>
              </ButtonLink>
            </div>
            <Link href="/welcome" prefetch={false} className={styles.landingLink}>
              <T>Khám phá English World →</T>
            </Link>
          </PhotoCta>
        </Reveal>
      </div>
    </HomepageStateGate>
  );
}
