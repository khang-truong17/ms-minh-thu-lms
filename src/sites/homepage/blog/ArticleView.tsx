"use client";

import Image from "next/image";
import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { ArticleCard } from "../BlogListView";
import { HomepageStateGate } from "../HomepageStateGate";
import homepageStyles from "../Homepage.module.css";
import { ARTICLES, type ArticleItem } from "../mock";
import styles from "./Article.module.css";
import { ArticleBody } from "./ArticleBody";
import {
  formatArticleDate,
  relatedArticles,
  tableOfContents,
  TOC_MIN_SECTIONS,
} from "./articleModel";
import { ArticleShare } from "./ArticleShare";
import { ArticleToc } from "./ArticleToc";

export function ArticleView({
  article,
  fileSizes,
}: {
  article: ArticleItem;
  fileSizes: Readonly<Record<string, number>>;
}) {
  const { locale } = useI18n();
  const t = useT();
  const toc = tableOfContents(article.body);
  const showToc = toc.length >= TOC_MIN_SECTIONS;
  const related = relatedArticles(article, ARTICLES, 2);
  const cover = article.cover;

  const consultCard = (
    <Card tone="sky">
      <div className={homepageStyles.section} style={{ gap: "var(--space-3)" }}>
        <h2 className={homepageStyles.sectionTitle}>
          <T>Cần tư vấn lộ trình?</T>
        </h2>
        <p className={homepageStyles.mutedText} style={{ margin: 0 }}>
          <T>Đặt lịch trao đổi hoặc học thử để cô Minh Thư hỗ trợ trực tiếp.</T>
        </p>
        <ButtonLink href="/admissions/consultation" variant="primary">
          <T>Đăng ký tư vấn</T>
        </ButtonLink>
        <ButtonLink href="/blog" variant="secondary">
          <T>Xem bài viết khác</T>
        </ButtonLink>
      </div>
    </Card>
  );

  return (
    <HomepageStateGate>
      <div className={styles.pageWrap}>
        <nav className={homepageStyles.breadcrumb} aria-label={t("Đường dẫn")}>
          <Link href="/" className={homepageStyles.strongLink}>
            <T>Trang chủ</T>
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog" className={homepageStyles.strongLink}>
            <T>Bài viết</T>
          </Link>
          <span aria-hidden="true">/</span>
          <span>
            <T>{article.category}</T>
          </span>
        </nav>

        <div className={styles.layout}>
          <article className={styles.articleCol}>
            <header className={styles.articleHeader}>
              <div className={styles.badgeRow}>
                <span className={homepageStyles.pill}>
                  <T>{article.category}</T>
                </span>
                <SampleDataBadge />
              </div>

              <h1 className={styles.title}>
                <T>{article.title}</T>
              </h1>

              <p className={styles.lead}>
                <T>{article.excerpt}</T>
              </p>

              <div className={styles.byline}>
                <Image
                  src="/images/teacher/ms-minh-thu-avatar.webp"
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                  className={styles.avatar}
                />
                <Link href="/about" className={styles.authorLink}>
                  <T>Cô Minh Thư</T>
                </Link>
                <span aria-hidden="true">·</span>
                <time dateTime={article.publishedAt}>
                  {formatArticleDate(article.publishedAt, locale)}
                </time>
                {article.updatedAt && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      <T>Cập nhật</T>{" "}
                      <time dateTime={article.updatedAt}>
                        {formatArticleDate(article.updatedAt, locale)}
                      </time>
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span>
                  <T>{article.readTime}</T>
                </span>
              </div>
            </header>

            {cover && (
              <figure className={styles.coverFigure}>
                <Image
                  src={cover.src}
                  alt={t(cover.alt)}
                  width={cover.width}
                  height={cover.height}
                  preload
                  unoptimized
                  className={styles.coverDay}
                />
                {cover.eveningSrc && (
                  <Image
                    src={cover.eveningSrc}
                    alt={t(cover.alt)}
                    width={cover.width}
                    height={cover.height}
                    unoptimized
                    className={styles.coverEvening}
                  />
                )}
              </figure>
            )}

            {showToc && (
              <div className={styles.tocMobileWrap}>
                <ArticleToc entries={toc} variant="mobile" />
              </div>
            )}

            <ArticleBody body={article.body} fileSizes={fileSizes} />

            <ArticleShare />
          </article>

          <aside className={styles.sidebarDesktop} aria-label={t("Mục lục và tư vấn")}>
            {showToc && <ArticleToc entries={toc} variant="desktop" />}
            {consultCard}
          </aside>
        </div>

        <div className={styles.mobileCtaWrap}>{consultCard}</div>

        {related.length > 0 && (
          <section
            className={styles.relatedSection}
            aria-labelledby="related-articles-title"
          >
            <h2 id="related-articles-title" className={styles.relatedHeading}>
              <T>Bài viết liên quan</T>
            </h2>
            <div className={styles.relatedGrid}>
              {related.map((item, idx) => (
                <ArticleCard key={item.slug} article={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>
    </HomepageStateGate>
  );
}
