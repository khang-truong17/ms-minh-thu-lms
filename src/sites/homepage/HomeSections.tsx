"use client";

/**
 * Homepage sections laid out after the Edefy template (docs/03-brand/edefy-reference.md: layout only).
 * Colours, type, illustrations and every word stay MS. MINH THƯ's: facts come from the poster data
 * (aboutData.ts), consented photos (galleryData.ts), verbatim testimonials and the credential scans.
 */

import {
  ArrowRight,
  Award,
  BookOpenCheck,
  Compass,
  HeartHandshake,
  Languages,
  MapPin,
  Newspaper,
  Monitor,
  Pause,
  Play,
  Quote,
  Sparkles,
  Star,
  Target,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { getPublishablePhotos, GALLERY_PHOTOS } from "@/shared/components/marketing/galleryData";
import { Reveal } from "@/shared/motion";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";
import { CREDENTIALS, getPublishableCredentials } from "@/sites/landing/trustData";
import { ABOUT_HERO, CLASS_DAY_STEPS, LEARNER_OUTCOMES, TEACHING_PRINCIPLES } from "./aboutData";
import { HonorBoard } from "./HonorBoard.tsx";
import { SAMPLE_HONOR } from "./honorBoard";
import { ARTICLES, TEACHER_PROFILE, type ArticleItem } from "./mock";
import type { Testimonial } from "./testimonials";
import styles from "./HomeSections.module.css";

const PHOTOS = new Map(getPublishablePhotos(GALLERY_PHOTOS).map((p) => [p.id, p]));
const ARTICLE_MASCOT = { "Phương pháp": "mimi", "Kinh nghiệm học": "bobo", "Thông báo": "coco" } as const;

function Kicker({ children }: { children: string }) {
  return (
    <p className={styles.kicker}>
      <Sparkles size={14} aria-hidden="true" />
      <T>{children}</T>
    </p>
  );
}

/* ── Hero dock: one white bar over the scene's bottom edge: class facts on the left, rotating feedback on the right ── */
export function HeroCards({ quotes }: { quotes: readonly Testimonial[] }) {
  return (
    <div className={styles.heroDock}>
      <section className={styles.dockFacts} aria-labelledby="hs01-features">
        <h2 id="hs01-features" className="visually-hidden">
          <T>Điểm nổi bật</T>
        </h2>
        <ul>
          <li>
            <span className={styles.dockIcon} data-tone="pink"><MapPin size={20} aria-hidden="true" /></span>
            <T>Học trực tiếp tại Xã An Phước, Đồng Nai</T>
          </li>
          <li>
            <span className={styles.dockIcon} data-tone="sky"><Monitor size={20} aria-hidden="true" /></span>
            <T>Lớp trực tiếp, Online và kèm 1–1</T>
          </li>
          <li>
            <span className={styles.dockIcon} data-tone="mint"><Users size={20} aria-hidden="true" /></span>
            <span>
              <strong>10–15</strong> <T>học sinh mỗi lớp</T>
            </span>
          </li>
        </ul>
      </section>
      {quotes.length > 0 ? <HeroQuotes quotes={quotes} /> : null}
    </div>
  );
}

const ROTATE_MS = 7000;

/** Short verbatim quotes that take turns in the hero dock; pauses on hover/focus, never moves with reduced motion (WCAG 2.2.2). */
function HeroQuotes({ quotes }: { quotes: readonly Testimonial[] }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const playing = quotes.length > 1 && !paused && !held && !still;
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % quotes.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [playing, quotes.length]);

  const fb = quotes[index % quotes.length];
  return (
    <figure
      className={styles.dockQuote}
      aria-roledescription="carousel"
      aria-label={t("Cảm nhận của học viên")}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      <Quote size={24} aria-hidden="true" className={styles.quoteMark} />
      {/* every quote sits in the same cell so the bar keeps the height of the longest one while they rotate */}
      <div className={styles.quoteStack}>
        {quotes.map((q) =>
          q === fb ? (
            <blockquote key={q.id} className={styles.heroQuote} lang="vi" aria-live={playing ? "off" : "polite"}>
              <p>{q.quote}</p>
            </blockquote>
          ) : (
            <blockquote key={q.id} className={styles.quoteGhost} lang="vi" aria-hidden="true">
              <p>{q.quote}</p>
            </blockquote>
          ),
        )}
      </div>
      <figcaption className={styles.quoteFoot}>
        <span>
          <T>{fb.who}</T>
          {fb.context ? <> · <T>{fb.context}</T></> : null}
        </span>
        <Link href="/achievements" className={styles.textLink}>
          <T>Xem cảm nhận</T> <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </figcaption>
      {quotes.length > 1 ? (
        <div className={styles.quoteNav}>
          {quotes.map((q, i) => (
            <button
              key={q.id}
              type="button"
              className={styles.quoteDot}
              aria-label={t("Cảm nhận {n}", { n: i + 1 })}
              aria-current={i === index || undefined}
              onClick={() => setIndex(i)}
            />
          ))}
          {still ? null : (
            <button
              type="button"
              className={styles.quotePause}
              aria-label={paused ? t("Tiếp tục tự chuyển") : t("Dừng tự chuyển")}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          )}
        </div>
      ) : null}
    </figure>
  );
}

/* ── Mission: one large centred statement; lines brighten as they scroll into view ── */
export function MissionStatement() {
  const t = useT();
  const words = `${t(ABOUT_HERO.motto)}. ${t(ABOUT_HERO.lead)}`.split(" ");
  return (
    <Reveal as="section" className={styles.mission} aria-labelledby="hs-mission-title">
      <h2 id="hs-mission-title" className={styles.kickerCenter}>
        <Sparkles size={14} aria-hidden="true" />
        <T>Về lớp học</T>
      </h2>
      <p className={styles.missionText}>
        {words.map((w, i) => (
          <span key={i} className={styles.word}>
            {w}{" "}
          </span>
        ))}
      </p>
    </Reveal>
  );
}

/* ── Proof: illustration with fact chips + principles card, then the credential strip ── */
export function ProofSplit() {
  const icons = [Users, BookOpenCheck, Target, Languages];
  const points = [...TEACHING_PRINCIPLES, LEARNER_OUTCOMES[1]];
  const credentials = getPublishableCredentials(CREDENTIALS);
  return (
    <Reveal as="section" variant="fade" className={styles.proof} aria-labelledby="hs-proof-title">
      <h2 id="hs-proof-title" className="visually-hidden">
        <T>Vì sao chọn lớp cô Minh Thư</T>
      </h2>
      <div className={styles.proofGrid}>
        <figure className={styles.proofPhoto}>
          <Image src="/illustrations/photo/hero/brand.webp" alt="" fill sizes="(max-width: 899px) 100vw, 45vw" className={styles.cover} style={{ objectPosition: "82% 50%" }} />
          <span className={styles.illoTag} aria-hidden="true">
            <T>Ảnh minh họa</T>
          </span>
          <ul className={styles.statChips}>
            <li>
              <strong><CountUp value="7.0" /></strong>
              <span><T>IELTS Academic của cô Minh Thư</T></span>
            </li>
            <li>
              <strong><CountUp value="10–15" /></strong>
              <span><T>học sinh mỗi lớp</T></span>
            </li>
          </ul>
        </figure>
        <div className={styles.principles}>
          <MascotFigure name="lulu" size={88} className={styles.principlesMascot} />
          <ul className={styles.iconList}>
            {points.map((p, i) => {
              const Icon = icons[i] ?? Target;
              return (
                <li key={p}>
                  <Icon size={18} aria-hidden="true" />
                  <T>{p}</T>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {credentials.length > 0 ? (
        <Reveal variant="fade" className={styles.credStrip}>
          <p className={styles.credLabel}>
            <T>Bằng cấp & chứng chỉ của cô</T>
          </p>
          <CredentialMarquee credentials={credentials} />
          <Link href="/about#ls-16" className={styles.textLink}>
            <T>Xem bản chụp chứng chỉ</T> <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Reveal>
      ) : null}
    </Reveal>
  );
}

/** Counts every number in `value` up from 0 the first time it is seen; screen readers get the final value only. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now() + 450; // wait for the chip to fade in
        const tick = (now: number) => {
          const p = Math.min(1, Math.max(0, (now - start) / 1400));
          const k = 1 - (1 - p) ** 3;
          setShown(value.replace(/\d+(?:\.\d+)?/g, (n) => (Number(n) * k).toFixed(n.split(".")[1]?.length ?? 0)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);
  return (
    <span ref={ref} className={styles.countUp}>
      <span aria-hidden="true">{shown}</span>
      {/* reserves the final width so the chip does not jitter while counting */}
      <span aria-hidden="true" className={styles.countGhost}>{value}</span>
      <span className="visually-hidden">{value}</span>
    </span>
  );
}

/* issuer logos, as published by each issuer (official sites; IELTS from Wikimedia Commons) */
const ISSUER_LOGO: Record<string, { src: string; width: number; height: number }> = {
  ielts: { src: "/images/credentials/issuers/ielts.svg", width: 778, height: 293 },
  "cu-nhan": { src: "/images/credentials/issuers/uef.webp", width: 137, height: 96 },
  tesol: { src: "/images/credentials/issuers/ussh.webp", width: 148, height: 96 },
  nvsp: { src: "/images/credentials/issuers/hpu2.webp", width: 96, height: 96 },
  itm: { src: "/images/credentials/issuers/tse.webp", width: 305, height: 96 },
};

/** Endless logo strip (Edefy ticker), owner's choice: always moving, no pause button; static under reduced motion. */
function CredentialMarquee({ credentials }: { credentials: ReturnType<typeof getPublishableCredentials> }) {
  const t = useT();
  const row = (copy: boolean) => (
    <ul className={styles.credList} aria-hidden={copy || undefined}>
      {credentials.map((c) => {
        const logo = ISSUER_LOGO[c.id];
        return (
          <li key={c.id}>
            {logo ? (
              <span className={styles.credLogo}>
                <Image src={logo.src} alt={copy ? "" : `${t(c.tab)} – ${c.issuer}`} width={logo.width} height={logo.height} unoptimized />
              </span>
            ) : (
              <>
                <Award size={18} aria-hidden="true" />
                <T>{c.tab}</T>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className={styles.credViewport}>
      <div className={styles.credTrack}>
        {row(false)}
        {/* four identical copies keep a 2560px-wide screen covered while the track moves one copy */}
        {row(true)}
        {row(true)}
        {row(true)}
      </div>
    </div>
  );
}

/* ── Why: the weekly-motivation panel beside the three pillars ── */
const PILLARS = [
  { title: "Lộ trình theo 3 thế giới", body: "Thiếu nhi, THCS (6–9) và IELTS trong lớp 1–1 hoặc nhóm nhỏ 10–15 học sinh.", Icon: Compass },
  { title: "Học sinh động qua 4 kỹ năng", body: "Kết hợp bài trên lớp với Flashcard, Mini Games và luyện tập tại nhà.", Icon: Sparkles },
  { title: "Phụ huynh đồng hành rõ ràng", body: "Theo dõi chuyên cần, bài tập, điểm số và nhận xét từ cô Thư hàng tuần.", Icon: HeartHandshake },
] as const;

export function PillarsWhy() {
  return (
    <>
      <Reveal as="section" className={styles.why} aria-labelledby="hs-why-title">
        <div className={styles.whyHead}>
          <Kicker>Học cùng cô và trên LMS</Kicker>
          <h2 id="hs-why-title" className={styles.bigTitle}>
            <T>Ba trụ cột tại lớp học cô Minh Thư</T>
          </h2>
        </div>
        <ol className={styles.pillarList}>
          {PILLARS.map(({ title, body, Icon }) => (
            <li key={title}>
              <span className={styles.pillarIcon} aria-hidden="true">
                <Icon size={20} />
              </span>
              <div>
                <h3 className={styles.pillarTitle}><T>{title}</T></h3>
                <p className={styles.pillarBody}><T>{body}</T></p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      {/* its own tinted block, so the weekly honor board never reads as part of the pillars */}
      <Reveal className={styles.motivationBlock}>
        <HonorBoard snapshot={SAMPLE_HONOR} className={styles.whyPanel} />
      </Reveal>
    </>
  );
}

/* ── Dark band: a class session with cô Thư, one real photo per step ── */
export function ClassDayBand() {
  const t = useT();
  return (
    <Reveal as="section" className={styles.band} aria-labelledby="hs04-title">
      <div className={styles.bandHead}>
        <div>
          <Kicker>Về cô Minh Thư</Kicker>
          <h2 id="hs04-title" className={styles.bigTitle}>
            <T>Một buổi học cùng cô</T>
          </h2>
        </div>
        <div className={styles.bandTeacher}>
          <Image src="/images/teacher/ms-minh-thu-avatar.webp" alt={t("Ảnh đại diện cô Minh Thư")} width={56} height={56} className={styles.avatar} />
          <p>
            <strong><T>{TEACHER_PROFILE.name}</T></strong>
            <span><T>{TEACHER_PROFILE.verifiedSummary}</T></span>
          </p>
          <Link href="/about" className={styles.bandLink}>
            <T>Xem hồ sơ cô Minh Thư</T> <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <ol className={styles.bandCards}>
        {CLASS_DAY_STEPS.map((step) => {
          const photo = PHOTOS.get(step.photoId);
          if (!photo) return null;
          return (
            <li key={step.photoId} className={styles.bandCard}>
              <Image src={photo.image.src} alt={t(photo.image.alt)} fill sizes="(max-width: 699px) 85vw, (max-width: 1099px) 45vw, 25vw" className={styles.cover} />
              <div className={styles.glass}>
                <h3 className={styles.glassTitle}><T>{step.title}</T></h3>
                <p className={styles.glassBody}><T>{step.body}</T></p>
              </div>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}

/* ── Testimonials: an illustrated card with the featured line, verbatim quotes beside it ── */
export function TestimonialWall({ featured, others }: { featured?: Testimonial; others: readonly Testimonial[] }) {
  if (!featured) return null;
  return (
    <Reveal as="section" className={styles.wall} aria-labelledby="hs06-title">
      <div className={styles.centerHead}>
        <Kicker>Cảm nhận</Kicker>
        <h2 id="hs06-title" className={styles.bigTitle}>
          <T>Học viên & phụ huynh nói gì về lớp cô Thư</T>
        </h2>
        <p className={styles.lead}>
          <T>Trích nguyên văn tin nhắn gửi cô, người gửi đã đồng ý đăng và được ẩn tên.</T>
        </p>
      </div>
      <div className={styles.wallGrid}>
        {/* decorative stage: a transparent cut-out shown whole, never cropped by cover */}
        <span className={styles.wallFeature} aria-hidden="true">
          <span className={styles.wallArt}>
            <Image src="/illustrations/storybook/teacher-encouraging.webp" alt="" fill sizes="(max-width: 899px) 60vw, 25vw" className={styles.wallArtImg} />
          </span>
        </span>
        <ul className={styles.wallList}>
          <li>
            <figure className={`${styles.wallCard} ${styles.wallCardFeatured}`}>
              <Quote size={28} aria-hidden="true" className={styles.quoteMark} />
              <blockquote className={styles.wallPull} lang="vi">
                <p>“{featured.pull ?? featured.quote}”</p>
              </blockquote>
              <figcaption className={styles.quoteWho}>
                <T>{featured.who}</T>
                {featured.context ? <span> · <T>{featured.context}</T></span> : null}
              </figcaption>
            </figure>
          </li>
          {others.map((fb) => (
            <li key={fb.id}>
              <figure className={styles.wallCard}>
                <Quote size={22} aria-hidden="true" className={styles.quoteMark} />
                <blockquote className={styles.wallQuote} lang="vi">
                  <p>{fb.quote}</p>
                </blockquote>
                <figcaption className={styles.quoteWho}>
                  <T>{fb.who}</T>
                  {fb.context ? <span> · <T>{fb.context}</T></span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
      <Link href="/achievements" className={`${styles.textLink} ${styles.centerLink}`}>
        <T>Đọc toàn bộ cảm nhận</T> <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </Reveal>
  );
}

/* ── Articles as event-style cards: cover, date chip, light caption panel ── */
/** the article's cover (day/evening scene) or, without one, its category mascot on a tinted tile */
function ArticleArt({ article, sizes, mascotSize }: { article: ArticleItem; sizes: string; mascotSize: number }) {
  if (!article.cover) {
    return (
      <span className={styles.articleMascot} data-cat={article.category}>
        <MascotFigure name={ARTICLE_MASCOT[article.category]} size={mascotSize} />
      </span>
    );
  }
  const { src, eveningSrc } = article.cover;
  return (
    <>
      <Image src={src} alt="" fill sizes={sizes} className={`${styles.cover} ${eveningSrc ? styles.sceneDay : ""}`} unoptimized />
      {eveningSrc ? <Image src={eveningSrc} alt="" fill sizes={sizes} className={`${styles.cover} ${styles.sceneEvening}`} unoptimized /> : null}
    </>
  );
}

const formatDate = (iso: string) => iso.split("-").reverse().join("/");

/* ── News: one featured story (pinned by cô Thư, else the newest) beside the latest posts ── */
export function ArticleCards() {
  const t = useT();
  const published = ARTICLES.filter((a) => a.published).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const featured = published.find((a) => a.featured) ?? published[0];
  if (!featured) return null;
  const latest = published.filter((a) => a !== featured).slice(0, 4);
  return (
    <Reveal as="section" className={styles.articles} aria-labelledby="hs07-title">
      <div className={styles.rowHead}>
        <div>
          <Kicker>Bài viết & Chia sẻ</Kicker>
          <h2 id="hs07-title" className={styles.bigTitle}>
            <T>Bài viết & Chia sẻ mới nhất</T>
          </h2>
        </div>
        <Link href="/blog" className={styles.textLink}>
          <T>Xem tất cả bài viết</T> <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <div className={styles.newsGrid}>
        <article className={`${styles.articleCard} ${styles.articleFeatured}`} aria-labelledby="hs07-featured">
          <ArticleArt article={featured} sizes="(max-width: 899px) 100vw, 60vw" mascotSize={160} />
          <span className={styles.featuredChip}>
            <Star size={14} aria-hidden="true" />
            <T>Tin nổi bật</T>
          </span>
          <div className={styles.glass}>
            <p className={styles.articleMeta}>
              <T>{featured.category}</T> · <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time> · <T>{featured.readTime}</T>
            </p>
            <h3 id="hs07-featured" className={styles.featuredTitle}>
              <Link href={`/blog/${featured.slug}`} className={styles.coverLink}>
                <T>{featured.title}</T>
              </Link>
            </h3>
            <p className={styles.glassBody}><T>{featured.excerpt}</T></p>
            <span className={styles.pillGhost} aria-hidden="true">
              {t("Đọc bài viết")} <ArrowRight size={14} />
            </span>
          </div>
        </article>

        {latest.length > 0 ? (
          <section className={styles.newsList} aria-labelledby="hs07-latest">
            <h3 id="hs07-latest" className={styles.newsListTitle}>
              <Newspaper size={18} aria-hidden="true" />
              <T>Tin mới</T>
            </h3>
            <ol className={styles.newsRows}>
              {latest.map((a) => (
                <li key={a.slug} className={styles.newsRow}>
                  <span className={styles.newsThumb}>
                    <ArticleArt article={a} sizes="120px" mascotSize={56} />
                  </span>
                  <div className={styles.newsBody}>
                    <p className={styles.articleMeta}>
                      <T>{a.category}</T> · <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
                    </p>
                    <h4 className={styles.newsTitle}>
                      <Link href={`/blog/${a.slug}`} className={styles.coverLink}>
                        <T>{a.title}</T>
                      </Link>
                    </h4>
                    <p className={styles.newsExcerpt}><T>{a.excerpt}</T></p>
                    <p className={styles.articleMeta}><T>{a.readTime}</T></p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </div>
    </Reveal>
  );
}
