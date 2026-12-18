"use client";

import { ArrowRight, BookOpenCheck, CheckCircle2, ExternalLink, MessageCircleHeart, Pause, Play, Sparkles, Target, Users } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { cycleThreeTones } from "@/shared/components/ui/Card";
import { Reveal } from "@/shared/motion";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { CredentialsSection } from "@/sites/landing/LandingTrust";
import { CREDENTIALS, DRAFT_SHOW_EMPTY_FRAMES } from "@/sites/landing/trustData";
import {
  ABOUT_HERO,
  ABOUT_SOURCE_NOTE,
  CLASS_DAY_STEPS,
  CLASS_FACTS,
  CREDENTIAL_CHIPS,
  getAboutPhoto,
  getFeaturedTestimonial,
  LEARNER_OUTCOMES,
  TEACHER_STORY,
  TEACHER_STORY_QUESTIONS,
  TEACHING_PRINCIPLES,
} from "./aboutData";
import styles from "./about/About.module.css";
import { ContactChannels } from "./ContactChannels";
import { HomepageStateGate } from "./HomepageStateGate";
import { CONTACT_INFO, PROGRAMS } from "./mock";

// Same illustration set as the homepage programme cards (Codex T-096 / earlier photo set); labelled "Ảnh minh họa".
const PROGRAM_PHOTOS: Record<string, { src: string; position?: string }> = {
  kids: { src: "/illustrations/photo/hero/play.webp", position: "78% 60%" },
  secondary: { src: "/illustrations/photo/grammar-notebook.webp" },
  ielts: { src: "/illustrations/photo/ielts-prep-desk.webp" },
};

const PRINCIPLE_ICONS = [Users, BookOpenCheck, Target] as const;

/** /about laid out after the Edefy "About" page (docs/03-brand/edefy-reference.md); every fact comes from aboutData.ts. */
/** programme names in the hero lead, Vietnamese and English (the capture group keeps them in split()) */
const PROGRAM_TERMS = /(THCS|Thiếu nhi|IELTS|Lower Secondary|Kids)/;

export function AboutView() {
  const t = useT();
  const featuredQuote = getFeaturedTestimonial();
  const [stripPaused, setStripPaused] = useState(false);
  const steps = CLASS_DAY_STEPS.map((step) => ({ ...step, photo: getAboutPhoto(step.photoId) })).filter((s) => s.photo);

  return (
    <HomepageStateGate>
      <div className={styles.page}>
        {/* A1: speaker-poster hero — warm stage, her owner-approved cut-out portrait (D-65), oversized name */}
        <section className={styles.poster} aria-labelledby="about-hero-title">
          <div className={styles.posterCopy}>
            <h1 id="about-hero-title" className={styles.posterName}>
              <span className={styles.posterHonorific}>{ABOUT_HERO.posterHonorific}</span>{" "}
              <span className={styles.posterSurname}>{ABOUT_HERO.posterName}</span>
            </h1>
            <span className={styles.posterRule} aria-hidden="true" />
            <p className={styles.posterRole}>
              <Sparkles size={18} aria-hidden="true" className={styles.posterRoleIcon} />
              <T>{ABOUT_HERO.eyebrow}</T>
            </p>
            <ul className={styles.posterCreds} aria-label={t("Điểm nổi bật chuyên môn")}>
              {CREDENTIAL_CHIPS.map((chip) => (
                <li key={chip.label}>
                  <strong>
                    <T>{chip.value}</T>
                  </strong>
                  <span>
                    <T>{chip.label}</T>
                  </span>
                </li>
              ))}
            </ul>
            <p className={styles.posterLead}>
              {/* the three programmes are marked in the brand tone order (pink, mint, sky) as they appear */}
              {t(ABOUT_HERO.lead)
                .split(PROGRAM_TERMS)
                .map((part, i) =>
                  i % 2 ? (
                    <mark key={i} className={styles.leadMark} data-tone={cycleThreeTones((i - 1) / 2)}>
                      {part}
                    </mark>
                  ) : (
                    part
                  ),
                )}
            </p>
            <div className={styles.posterActions}>
              <Link href="/admissions/consultation" className={styles.posterCta}>
                <T>Đặt lịch tư vấn</T>
              </Link>
              <a href={CONTACT_INFO.zaloUrl} target="_blank" rel="noopener noreferrer" className={styles.posterGhost}>
                <span>
                  <T>Nhắn Zalo</T>
                </span>
                <ExternalLink size={16} aria-hidden="true" />
                <span className="visually-hidden">
                  {" "}
                  <T>(mở tab mới)</T>
                </span>
              </a>
            </div>
            <p className={styles.posterSource}>
              <T>{ABOUT_SOURCE_NOTE}</T>
            </p>
          </div>
          <figure className={styles.posterFigure}>
            <span className={styles.posterGlow} aria-hidden="true" />
            <span className={styles.posterFrame}>
              <Image
                src="/images/teacher/ms-minh-thu-poster.webp"
                alt={t("Ảnh đại diện cô Minh Thư")}
                fill
                priority
                sizes="(max-width: 454px) 66vw, (max-width: 899px) 300px, 500px"
                className={styles.posterPhoto}
              />
            </span>
          </figure>
        </section>

        {/* A2: "Một buổi học cùng cô" as a strip of real, consented class photos with glass captions */}
        {steps.length > 0 ? (
          <Reveal as="section" aria-labelledby="about-a2-title">
            <div className={styles.edStripHead}>
              <h2 id="about-a2-title" className={styles.edKicker}>
                <T>Một buổi học cùng cô</T>
              </h2>
              {/* WCAG 2.2.2: moving content needs a pause control, not only hover */}
              <button
                type="button"
                className={styles.edStripToggle}
                aria-pressed={stripPaused}
                aria-label={t(stripPaused ? "Tiếp tục" : "Tạm dừng")}
                onClick={() => setStripPaused((p) => !p)}
              >
                {stripPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
            </div>
            {/* marquee like the template: the list runs twice for a seamless loop; the copy is hidden from AT */}
            <div className={styles.edMarquee}>
            <ol
              className={`${styles.edStrip}${stripPaused ? ` ${styles.edStripPaused}` : ""}`}
              tabIndex={0}
              aria-labelledby="about-a2-title"
            >
              {[...steps, ...steps].map((step, i) => {
                const copy = i >= steps.length;
                return (
                <li key={`${step.photoId}-${i}`} className={styles.edStripCard} aria-hidden={copy || undefined}>
                  <Image
                    src={step.photo!.image.src}
                    alt={copy ? "" : t(step.photo!.image.alt)}
                    fill
                    sizes="(max-width: 767px) 78vw, (max-width: 999px) 260px, (max-width: 1461px) 26vw, 380px"
                    className={styles.edCover}
                  />
                  <div className={styles.edGlass}>
                    <h3 className={styles.edGlassTitle}>
                      <T>{step.title}</T>
                    </h3>
                    <p className={styles.edGlassText}>
                      <T>{step.body}</T>
                    </p>
                  </div>
                </li>
                );
              })}
            </ol>
            </div>
          </Reveal>
        ) : null}

        {/* A3: the class motto as one large statement, then her own story (D-53: never written by the team) */}
        <Reveal as="section" className={styles.edStatement} aria-labelledby="about-a3-title">
          <h2 id="about-a3-title" className={styles.edKicker}>
            <T>Phương châm của lớp</T>
          </h2>
          {/* one line per part of the motto; the dash stays for screen readers only */}
          <p className={styles.edStatementText}>
            {t(ABOUT_HERO.motto)
              .split(/\s+[–-]\s+/)
              .map((part, i) => (
                <span key={part} className={styles.edStatementLine}>
                  {i > 0 ? <span className="visually-hidden">– </span> : null}
                  {part}
                </span>
              ))}
          </p>
          {TEACHER_STORY.length > 0 ? (
            <div className={styles.storyParagraphs}>
              {TEACHER_STORY.map((para) => (
                <p key={para} className={styles.sectionLead}>
                  <T>{para}</T>
                </p>
              ))}
            </div>
          ) : DRAFT_SHOW_EMPTY_FRAMES ? (
            <div className={styles.storyDraftCard}>
              <div className={styles.storyDraftHead}>
                <h3 className={styles.stepTitle}>
                  <T>Câu chuyện của cô</T>
                </h3>
                <SampleDataBadge />
              </div>
              <p className={styles.sectionLead}>
                <T>Chờ cô Thư viết</T> — <T>Đội dự án không viết thay cô. Mục này sẽ hiển thị lời chia sẻ trực tiếp của cô Thư theo 4 câu hỏi dưới đây (D-53):</T>
              </p>
              <ol className={styles.questionList}>
                {TEACHER_STORY_QUESTIONS.map((q) => (
                  <li key={q}>
                    <T>{q}</T>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}
        </Reveal>

        {/* A4: split — illustration with credential chips, outcomes list with hairlines */}
        <Reveal as="section" className={styles.edSplit} aria-labelledby="about-a4-title">
          <figure className={styles.edSplitFigure}>
            <Image
              src="/illustrations/photo/hero/brand.webp"
              alt=""
              fill
              sizes="(max-width: 899px) 100vw, 45vw"
              className={styles.edCover}
              style={{ objectPosition: "78% 50%" }}
            />
            <span className={styles.edPhotoLabel} aria-hidden="true">
              <T>Ảnh minh họa</T>
            </span>
            <ul className={styles.edChips} aria-label={t("Điểm nổi bật chuyên môn")}>
              {CREDENTIAL_CHIPS.map((chip) => (
                <li key={chip.label} className={styles.edChip}>
                  <strong>
                    <T>{chip.value}</T>
                  </strong>{" "}
                  <T>{chip.label}</T>
                </li>
              ))}
            </ul>
          </figure>
          <div className={styles.edSplitCopy}>
            <p className={styles.edKicker}>
              <T>Cách cô dạy</T>
            </p>
            <h2 id="about-a4-title" className={styles.edBigTitle}>
              <T>Học tại đây bạn sẽ được</T>
            </h2>
            <ul className={styles.edLineList}>
              {LEARNER_OUTCOMES.map((outcome) => (
                <li key={outcome}>
                  <CheckCircle2 size={20} className={styles.outcomeIcon} aria-hidden="true" />
                  <span>
                    <T>{outcome}</T>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* A5: dark band with the three programmes (evening tone in dark mode, never inverted) */}
        <Reveal as="section" className={styles.edBand} aria-labelledby="about-a5-title">
          <div className={styles.edBandHead}>
            <div>
              <p className={`${styles.edKicker} ${styles.edBandKicker}`}>
                <T>Chương trình học</T>
              </p>
              <h2 id="about-a5-title" className={styles.edBandTitle}>
                <T>Ba chương trình</T>
              </h2>
            </div>
            <Link href="/programs" className={styles.edBandLink}>
              <T>So sánh lộ trình</T>
            </Link>
          </div>
          <ul className={styles.edBandGrid}>
            {PROGRAMS.map((program) => {
              const photo = PROGRAM_PHOTOS[program.slug] ?? PROGRAM_PHOTOS.kids;
              return (
                <li key={program.slug} className={styles.edBandCard}>
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 899px) 100vw, 33vw"
                    className={styles.edCover}
                    style={photo.position ? { objectPosition: photo.position } : undefined}
                  />
                  <span className={styles.edPhotoLabel} aria-hidden="true">
                    <T>Ảnh minh họa</T>
                  </span>
                  <div className={styles.edGlass}>
                    <h3 className={styles.edGlassTitle}>
                      <T>{program.shortName}</T>
                    </h3>
                    <p className={styles.edGlassText}>
                      <T>{program.ageRange}</T>
                    </p>
                    <Link href={`/programs/${program.slug}`} className={styles.edGlassLink}>
                      <span>{t("Xem chi tiết {name}", { name: t(program.shortName) })}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* A6: principles list with icon discs, beside a verbatim parent message (D-51) */}
        <Reveal as="section" className={styles.edValues} aria-labelledby="about-a6-title">
          <div>
            <p className={styles.edKicker}>
              <T>Nguyên tắc của lớp</T>
            </p>
            <h2 id="about-a6-title" className={styles.edBigTitle}>
              <T>Điều cô giữ trong mỗi buổi học</T>
            </h2>
            <ul className={styles.edValueList}>
              {TEACHING_PRINCIPLES.map((principle, idx) => {
                const Icon = PRINCIPLE_ICONS[idx % PRINCIPLE_ICONS.length];
                return (
                  <li key={principle}>
                    <span className={styles.edValueIcon} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className={styles.edValueTag}>{t("Nguyên tắc {n}", { n: idx + 1 })}</span>
                      <span className={styles.edValueText}>
                        <T>{principle}</T>
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          {featuredQuote ? (
            <figure className={styles.edQuotePanel}>
              <Image
                src="/illustrations/storybook/teacher-encouraging.webp"
                alt=""
                fill
                sizes="(max-width: 899px) 100vw, 45vw"
                className={styles.edQuoteArt}
              />
              <div className={styles.edQuoteCard}>
                <h3 className={styles.edValueTag}>
                  <MessageCircleHeart size={14} aria-hidden="true" /> <T>Lời nhắn thật</T>
                </h3>
                <blockquote className={styles.edQuoteText} lang="vi">
                  “{featuredQuote.pull ?? featuredQuote.quote}”
                </blockquote>
                <figcaption className={styles.quoteWho}>
                  <T>{featuredQuote.who}</T>
                  {featuredQuote.context ? (
                    <>
                      {" · "}
                      <T>{featuredQuote.context}</T>
                    </>
                  ) : null}
                </figcaption>
                <Link href="/welcome#ls-17" prefetch={false} className={styles.moreLink}>
                  <T>Xem thêm lời nhắn</T>
                </Link>
              </div>
            </figure>
          ) : null}
        </Reveal>

        {/* A7: credentials (verified only, D-31) */}
        <CredentialsSection items={CREDENTIALS} />

        {/* A8: where and when */}
        <Reveal as="section" aria-labelledby="about-a8-title">
          <div className={styles.sectionHeader}>
            <h2 id="about-a8-title" className={styles.sectionTitle}>
              <T>Lớp ở đâu, khi nào</T>
            </h2>
          </div>
          <div className={styles.factsGrid}>
            <dl className={styles.factsList}>
              {CLASS_FACTS.map((fact) => (
                <div key={fact.label} className={styles.factRow}>
                  <dt className={styles.factTerm}>
                    <T>{fact.label}</T>
                  </dt>
                  <dd className={styles.factVal}>
                    <T>{fact.value}</T>
                  </dd>
                </div>
              ))}
            </dl>
            <div style={{ display: "grid", gap: "var(--space-4)" }}>
              <ContactChannels titleAs="h3" />
              <div>
                <ButtonLink href="/contact" variant="primary">
                  <T>Đăng ký tư vấn & học thử</T>
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </HomepageStateGate>
  );
}
