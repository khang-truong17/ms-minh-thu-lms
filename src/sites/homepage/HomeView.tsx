"use client";

import { ArrowRight, Check, ChevronDown, ChevronUp, GraduationCap, MapPin, MessageCircleHeart, Monitor, Quote } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ClassGallery } from "@/shared/components/marketing/ClassGallery";
import { HighlightsShowcase } from "@/shared/components/marketing/HighlightsShowcase";
import { PhotoCta } from "@/shared/components/marketing/PhotoCta";
import { PhotoStack } from "@/shared/components/marketing/PhotoStack";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { StatusBanner } from "@/shared/components/ui/StatusBanner";
import { Reveal } from "@/shared/motion";
import { HomeMotivation } from "./HomeMotivation";
import { HomepageStateGate } from "./HomepageStateGate";
import { TESTIMONIALS, getPublishableTestimonials } from "./testimonials";
import {
  ARTICLES,
  CLASSES,
  FAQS,
  PROGRAMS,
  TEACHER_PROFILE,
  TUITION_PLANS,
} from "./mock";
import styles from "./Homepage.module.css";
import { T } from "@/shared/i18n/T";
import { useT } from "@/shared/i18n/I18nProvider";

const HERO_ALT = "Tranh vẽ cô giáo chỉ con đường làm bằng sách lên đồi, ba bạn nhỏ, lớn dần theo từng chặng, đang bước lên.";
const ARTICLE_MASCOT = { "Phương pháp": "mimi", "Kinh nghiệm học": "bobo", "Thông báo": "coco" } as const;

const PROGRAM_PHOTOS: Record<string, { src: string; position?: string }> = {
  kids: { src: "/illustrations/photo/hero/play.webp", position: "78% 60%" },
  secondary: { src: "/illustrations/photo/grammar-notebook.webp" },
  ielts: { src: "/illustrations/photo/ielts-prep-desk.webp" },
};

export function HomeView() {
  const t = useT();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);

  const openClasses = CLASSES.slice(0, 5);
  const testimonials = getPublishableTestimonials(TESTIMONIALS);
  const latestArticles = ARTICLES.filter((a) => a.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);
  const summaryTuition = [
    TUITION_PLANS.find((t) => t.id === "plan-kids-offline"),
    TUITION_PLANS.find((t) => t.id === "plan-sec-offline"),
    TUITION_PLANS.find((t) => t.id === "plan-ielts-online"),
  ].filter(Boolean);

  return (
    <HomepageStateGate>
      <div className={`${styles.pageStack} ${styles.homeWide}`}>
        {/* HS-01: scene hero — storybook hill fills the frame, copy sits on the calm sky (day/evening follow the theme) */}
        <section className={styles.heroStage} aria-labelledby="hs01-title">
          <span className={styles.heroArt}>
            <Image src="/illustrations/storybook/home/hero-day.webp" alt={t(HERO_ALT)} fill sizes="(max-width: 899px) 100vw, 1760px" priority unoptimized className={styles.sceneDay} />
            <Image src="/illustrations/storybook/home/hero-evening.webp" alt={t(HERO_ALT)} fill sizes="(max-width: 899px) 100vw, 1760px" unoptimized className={styles.sceneEvening} />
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
              <ButtonLink href="/programs" variant="primary">
                <T>Xem chương trình</T>
              </ButtonLink>
              <ButtonLink href="/classes/schedule" variant="accentSky">
                <T>Lớp đang tuyển</T>
              </ButtonLink>
              <ButtonLink href="/auth/login" variant="outline">
                <T>Đăng nhập</T>
              </ButtonLink>
            </div>
            <p className={styles.heroNote}>
              <T>Không hỗ trợ tự đăng ký tài khoản LMS. Phụ huynh/học viên đặt lịch tư vấn hoặc ghi danh để cô Thư duyệt lớp phù hợp.</T>
            </p>
          </div>
          <ul className={styles.heroFacts}>
            <li><GraduationCap size={20} aria-hidden="true" /><T>{TEACHER_PROFILE.verifiedSummary}</T></li>
            <li><MapPin size={20} aria-hidden="true" /><T>Học trực tiếp tại Xã An Phước, Đồng Nai</T></li>
            <li><Monitor size={20} aria-hidden="true" /><T>Lớp trực tiếp, Online và kèm 1–1</T></li>
          </ul>
        </section>

        {/* HS-MOT rail sits beside the rest of the page (sticky ≥1200px); placed first so it follows the hero on small screens */}
        <div className={styles.withRail}>
        <HomeMotivation className={styles.railCol} />
        <div className={styles.mainCol}>
        <HighlightsShowcase />

        {/* HS-02: Ba chương trình — sticky intro + stacking photo cards (Edefy layout) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs02-title">
          <PhotoStack
            intro={
              <div className={styles.section} style={{ gap: "var(--space-4)" }}>
                <h2 id="hs02-title" className={styles.sectionTitle}>
                  <T>Ba chương trình đào tạo</T>
                </h2>
                <p className={styles.mutedText} style={{ margin: 0, lineHeight: 1.65 }}>
                  <T>
                    Lộ trình liền mạch theo từng độ tuổi, kết hợp lớp học cùng cô Minh Thư và ôn tập có hướng dẫn trên LMS.
                  </T>
                </p>
                <ul className={styles.listClean} style={{ display: "grid", gap: "var(--space-2)" }}>
                  {PROGRAMS.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/programs/${p.slug}`} className={styles.strongLink}>
                        <T>{p.name}</T>
                      </Link>
                      <span className={styles.mutedText}> · <T>{p.ageRange}</T></span>
                    </li>
                  ))}
                </ul>
                <div>
                  <Link href="/programs" className={styles.strongLink}>
                    <T>So sánh lộ trình</T> →
                  </Link>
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

        {/* HS-03: Lớp sắp khai giảng */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs03-title">
          <div className={styles.sectionHeader}>
            <h2 id="hs03-title" className={styles.sectionTitle}>
              <T>Lớp sắp khai giảng</T>
            </h2>
            <Link href="/classes/schedule" className={styles.strongLink}>
              <T>Xem toàn bộ lịch học</T>
            </Link>
          </div>

          {openClasses.length === 0 ? (
            <Card>
              <p style={{ margin: "0 0 var(--space-3)" }}><T>Hiện chưa có lớp mở mới trong tuần này.</T></p>
              <ButtonLink href="/admissions/consultation" variant="primary">
                <T>Đăng ký tư vấn</T>
              </ButtonLink>
            </Card>
          ) : (
            <Card tone="sky">
              <div className={styles.tableScroll}>
                <table className={styles.compareTable}>
                  <thead>
                    <tr>
                      <th><T>Tên lớp</T></th>
                      <th><T>Hình thức</T></th>
                      <th><T>Lịch học</T></th>
                      <th><T>Sĩ số</T></th>
                      <th><T>Hành động</T></th>
                    </tr>
                  </thead>
                  <tbody>
                    {openClasses.map((cls) => (
                      <tr key={cls.id}>
                        <td>
                          <Link href={`/classes/${cls.slug}`} className={styles.strongLink}>
                            <T>{cls.name}</T>
                          </Link>
                        </td>
                        <td><T>{cls.format}</T></td>
                        <td><T>{cls.schedule}</T></td>
                        <td>
                          {cls.seatsTaken}/{cls.seatsTotal}
                        </td>
                        <td>
                          <ButtonLink href={`/admissions/enroll?classId=${cls.id}`} variant="accentSky">
                            <T>Đăng ký</T>
                          </ButtonLink>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </Reveal>


        {/* HS-04: Về cô Thư (chỉ nội dung đã xác minh D-31) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs04-title">
          <div className={styles.sectionHeader}>
            <h2 id="hs04-title" className={styles.sectionTitle}>
              <T>Về cô Minh Thư</T>
            </h2>
            <Link href="/about" className={styles.strongLink}>
              <T>Xem chi tiết</T>
            </Link>
          </div>
          <Card tone="pink">
            <div className={styles.grid2} style={{ alignItems: "center" }}>
              <div style={{ display: "grid", gap: "var(--space-3)" }}>
                <h3 style={{ fontSize: "var(--text-xl-size)", fontWeight: 800 }}>
                  <T>{TEACHER_PROFILE.name}</T> — <T>{TEACHER_PROFILE.role}</T>
                </h3>
                <p style={{ margin: 0 }}><T>{TEACHER_PROFILE.philosophy}</T></p>
                <StatusBanner kind="info"><T>{TEACHER_PROFILE.verifiedSummary}</T></StatusBanner>
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <Image
                  src="/images/teacher/ms-minh-thu-avatar.webp"
                  alt={t("Ảnh đại diện cô Minh Thư")}
                  width={160}
                  height={160}
                  className={styles.teacherAvatar}
                />
              </div>
            </div>
          </Card>
        </Reveal>

        {/* HS-05: Học phí — bảng so sánh một mặt phẳng (cẩm nang VIBE-009/FE-006: giá + kỳ thu + điều kiện rõ ràng) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs05-title">
          <div className={styles.sectionHeader}>
            <h2 id="hs05-title" className={styles.sectionTitle}>
              <T>Học phí tham khảo</T>
            </h2>
            <Link href="/tuition" className={styles.strongLink}>
              <T>Xem bảng học phí đầy đủ</T>
            </Link>
          </div>
          <div className={styles.priceBoard}>
            <ul className={styles.priceCols}>
              {summaryTuition.map((plan, idx) => {
                if (!plan) return null;
                // shortcut: fee/sessions parsed from mock labels, swap for numeric API fields when T-060 backend lands
                const vnd = Number(plan.feeLabel.replace(/\D/g, ""));
                const sessions = Number(plan.billingCycle.match(/(\d+) buổi/)?.[1] ?? 0);
                const FormatIcon = plan.format === "Online" ? Monitor : MapPin;
                return (
                  <li key={plan.id} className={styles.priceCol} data-tone={cycleThreeTones(idx)}>
                    <div className={styles.priceHead}>
                      <h3 className={styles.priceName}><T>{plan.programName}</T></h3>
                      <span className={styles.formatTag}>
                        <FormatIcon size={14} aria-hidden="true" />
                        <T>{plan.format}</T>
                      </span>
                    </div>
                    {vnd > 0 ? (
                      <p className={styles.priceFigure}>
                        {vnd.toLocaleString("vi-VN")} <span className={styles.priceUnit}>đ</span>
                      </p>
                    ) : (
                      <p className={styles.priceFigure}><T>{plan.feeLabel}</T></p>
                    )}
                    <p className={styles.priceCycle}>
                      <T>{plan.billingCycle}</T>
                      {vnd > 0 && sessions > 0 ? (
                        <span className={styles.perSession}>
                          {t("≈ {price} đ / buổi", { price: Math.round(vnd / sessions).toLocaleString("vi-VN") })}
                        </span>
                      ) : null}
                    </p>
                    <ul className={styles.priceIncludes} aria-label={t("Đã bao gồm")}>
                      {plan.includes.map((inc) => (
                        <li key={inc}>
                          <Check size={16} aria-hidden="true" />
                          <T>{inc}</T>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
            <p className={styles.priceNote}>
              <T>Giá mẫu để tham khảo, chưa phải báo giá. Học phí chính thức được cô Minh Thư xác nhận khi tư vấn xếp lớp.</T>
            </p>
          </div>
        </Reveal>

        {/* HS-06: Lời nhận xét thật (nguyên văn, đã đồng ý đăng, ẩn tên) — 1 trích dẫn nổi bật + lưới so le (cẩm nang VIBE-056/055) */}
        {testimonials.length > 0 ? (
          <Reveal as="section" className={styles.section} aria-labelledby="hs06-title">
            <div className={styles.sectionHeader}>
              <div>
                <h2 id="hs06-title" className={styles.sectionTitle}>
                  <T>Học viên & phụ huynh nói gì về lớp cô Thư</T>
                </h2>
                <p className={styles.fbIntro}>
                  <MessageCircleHeart size={16} aria-hidden="true" />
                  <T>Trích nguyên văn tin nhắn gửi cô, người gửi đã đồng ý đăng và được ẩn tên.</T>
                </p>
              </div>
              <Link href="/achievements" className={styles.strongLink}>
                <T>Thành tích học viên</T>
              </Link>
            </div>
            <div className={styles.fbWrap}>
              {testimonials.slice(0, 1).map((fb) => (
                <figure key={fb.id} className={styles.fbFeatured}>
                  {fb.pull ? (
                    <p className={styles.fbPull} lang="vi" aria-hidden="true">
                      “{fb.pull}”
                    </p>
                  ) : null}
                  <div className={styles.fbFeaturedBody}>
                    <blockquote className={styles.fbQuote} lang="vi">
                      <p>{fb.quote}</p>
                    </blockquote>
                    <figcaption className={styles.fbWho}>
                      <T>{fb.who}</T>
                      {fb.context ? <span> · <T>{fb.context}</T></span> : null}
                    </figcaption>
                  </div>
                </figure>
              ))}
              <ul className={styles.fbMasonry}>
                {testimonials.slice(1).map((fb) => (
                  <li key={fb.id}>
                    <figure className={styles.fbCard}>
                      <Quote size={20} aria-hidden="true" className={styles.fbMark} />
                      <blockquote className={styles.fbQuote} lang="vi">
                        <p>{fb.quote}</p>
                      </blockquote>
                      <figcaption className={styles.fbWho}>
                        <T>{fb.who}</T>
                        {fb.context ? <span> · <T>{fb.context}</T></span> : null}
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ) : null}

        {/* HS-07: Bài viết — bố cục tạp chí (VIBE-081): bài mới nhất nổi bật + danh sách theo ngày */}
        {latestArticles.length > 0 ? (
          <Reveal as="section" className={styles.section} aria-labelledby="hs07-title">
            <div className={styles.sectionHeader}>
              <h2 id="hs07-title" className={styles.sectionTitle}>
                <T>Bài viết & Chia sẻ mới nhất</T>
              </h2>
              <Link href="/blog" className={styles.strongLink}>
                <T>Xem tất cả bài viết</T>
              </Link>
            </div>
            <div className={styles.mag}>
              {latestArticles.slice(0, 1).map((article) => (
                <article key={article.slug} className={styles.magLead}>
                  {article.cover ? (
                    <div className={styles.magCoverImage}>
                      <Image src={article.cover.src} alt={t(article.cover.alt)} width={article.cover.width} height={article.cover.height} unoptimized className={article.cover.eveningSrc ? styles.sceneDay : undefined} />
                      {article.cover.eveningSrc && (
                        <Image src={article.cover.eveningSrc} alt={t(article.cover.alt)} width={article.cover.width} height={article.cover.height} unoptimized className={styles.sceneEvening} />
                      )}
                      <span className={styles.pill}><T>{article.category}</T></span>
                    </div>
                  ) : (
                    <div className={styles.magCover} data-cat={article.category}>
                      <span className={styles.pill}><T>{article.category}</T></span>
                      <MascotFigure name={ARTICLE_MASCOT[article.category]} size={96} />
                    </div>
                  )}
                  <div className={styles.magBody}>
                    <p className={styles.magMeta}>
                      <time dateTime={article.publishedAt}>{article.publishedAt.split("-").reverse().join("/")}</time>
                      {" · "}
                      <T>{article.readTime}</T>
                    </p>
                    <h3 className={styles.magLeadTitle}>
                      <Link href={`/blog/${article.slug}`} className={styles.magLink}>
                        <T>{article.title}</T>
                      </Link>
                    </h3>
                    <p className={styles.magExcerpt}><T>{article.excerpt}</T></p>
                    <span className={styles.magMore} aria-hidden="true">
                      <T>Đọc bài viết</T> <ArrowRight size={16} />
                    </span>
                  </div>
                </article>
              ))}
              <ol className={styles.magList}>
                {latestArticles.slice(1).map((article) => (
                  <li key={article.slug}>
                    <article className={styles.magRow}>
                      <time className={styles.magDate} dateTime={article.publishedAt}>
                        <span className={styles.magDay}>{article.publishedAt.slice(8)}</span>
                        <span>{article.publishedAt.slice(5, 7)}/{article.publishedAt.slice(0, 4)}</span>
                      </time>
                      <div className={styles.magRowBody}>
                        <p className={styles.magMeta}>
                          <T>{article.category}</T>
                          {" · "}
                          <T>{article.readTime}</T>
                        </p>
                        <h3 className={styles.magRowTitle}>
                          <Link href={`/blog/${article.slug}`} className={styles.magLink}>
                            <T>{article.title}</T>
                          </Link>
                        </h3>
                        <p className={styles.magExcerpt}><T>{article.excerpt}</T></p>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        ) : null}

        {/* HS-GAL: Thư viện ảnh lớp học (D-49) */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs-gallery-title">
          <ClassGallery headingId="hs-gallery-title" />
        </Reveal>

        {/* HS-08: FAQ ngắn */}
        <Reveal as="section" className={styles.section} aria-labelledby="hs08-title">
          <div className={styles.sectionHeader}>
            <h2 id="hs08-title" className={styles.sectionTitle}>
              <T>Câu hỏi thường gặp</T>
            </h2>
            <Link href="/faq" className={styles.strongLink}>
              <T>Xem toàn bộ FAQ</T>
            </Link>
          </div>
          <div className={styles.accordionList}>
            {FAQS.slice(0, 4).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className={styles.accordionItem}>
                  <button
                    type="button"
                    className={styles.accordionTrigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  >
                    <span><T>{faq.question}</T></span>
                    {isOpen ? <ChevronUp size={18} aria-hidden="true" /> : <ChevronDown size={18} aria-hidden="true" />}
                  </button>
                  {isOpen ? <div className={styles.accordionBody}><T>{faq.answer}</T></div> : null}
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* HS-09 + HS-10: CTA tuyển sinh & lối vào Landing (prefetch={false}) over a full photo (Edefy layout) */}
        <Reveal>
          <PhotoCta photo="/illustrations/photo/hero/consult.webp">
            <h2 className={styles.sectionTitle}><T>Sẵn sàng bắt đầu lộ trình phù hợp?</T></h2>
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
        </div>
      </div>
    </HomepageStateGate>
  );
}
