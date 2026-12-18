"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { Card, cycleThreeTones } from "@/shared/components/ui/Card";
import { EmptyState } from "@/shared/components/ui/Feedback";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { formatArticleDate } from "./blog/articleModel";
import { HomepageStateGate } from "./HomepageStateGate";
import styles from "./Homepage.module.css";
import { ARTICLES, type ArticleItem } from "./mock";

const CATEGORIES = ["Tất cả", "Phương pháp", "Kinh nghiệm học", "Thông báo"] as const;

function CoverThumb({ article }: { article: ArticleItem }) {
  const t = useT();
  const cover = article.cover;
  if (!cover) return null;

  return (
    <div style={{ borderRadius: "var(--radius-md)", overflow: "hidden", aspectRatio: "3 / 2" }}>
      <Image
        src={cover.src}
        alt={t(cover.alt)}
        width={cover.width}
        height={cover.height}
        unoptimized
        className={cover.eveningSrc ? styles.sceneDay : undefined}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
      {cover.eveningSrc ? (
        <Image
          src={cover.eveningSrc}
          alt={t(cover.alt)}
          width={cover.width}
          height={cover.height}
          unoptimized
          className={styles.sceneEvening}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : null}
    </div>
  );
}

export function ArticleCard({
  article,
  index = 0,
}: {
  article: ArticleItem;
  index?: number;
}) {
  const { locale } = useI18n();
  return (
    <Card tone={cycleThreeTones(index)}>
      <div className={styles.section} style={{ gap: "var(--space-2)" }}>
        <CoverThumb article={article} />
        <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)" }}>
          <span className={styles.pill}>
            <T>{article.category}</T>
          </span>
          <span className={styles.mutedText}>
            <T>{article.readTime}</T>
          </span>
        </div>
        <h2 style={{ fontSize: "var(--text-lg-size)", fontWeight: 800, margin: 0 }}>
          <Link href={`/blog/${article.slug}`} className={styles.strongLink}>
            <T>{article.title}</T>
          </Link>
        </h2>
        <p className={styles.mutedText} style={{ margin: 0 }}>
          <T>{article.excerpt}</T>
        </p>
        <p className={styles.mutedText} style={{ margin: 0, fontVariantNumeric: "tabular-nums" }}>
          {formatArticleDate(article.publishedAt, locale)}
        </p>
      </div>
    </Card>
  );
}

export function BlogListView() {
  const t = useT();
  const { locale } = useI18n();
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("Tất cả");

  const published = [...ARTICLES]
    .filter((a) => a.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

  const visible =
    cat === "Tất cả" ? published : published.filter((a) => a.category === cat);
  const featured = cat === "Tất cả" ? (visible.find((a) => a.featured) ?? visible[0]) : undefined;
  const gridArticles = featured ? visible.filter((a) => a !== featured) : visible;

  return (
    <HomepageStateGate
      emptyTitle="Chưa có bài viết xuất bản"
      emptyMessage="Chuyên mục bài viết hiện chưa có nội dung mới."
      emptyCtaLabel="Khám phá chương trình"
      emptyCtaHref="/programs"
    >
      <div className={styles.pageStack}>
        <div className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}>
              <T>Tin tức & Chia sẻ</T>
            </p>
            <h1 className={styles.pageTitle}>
              <T>Bài viết phương pháp & Thông báo</T>
            </h1>
          </div>
          <SampleDataBadge />
        </div>

        <div
          role="group"
          aria-label={t("Lọc bài viết theo chuyên mục")}
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}
        >
          {CATEGORIES.map((c) => {
            const count =
              c === "Tất cả"
                ? published.length
                : published.filter((a) => a.category === c).length;
            const active = cat === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCat(c)}
                className={styles.pill}
                style={{
                  cursor: "pointer",
                  border: active
                    ? "1px solid var(--color-semantic-action-primary-bg)"
                    : "1px solid color-mix(in srgb, var(--color-semantic-border-default) 30%, transparent)",
                  background: active
                    ? "var(--color-semantic-action-primary-bg)"
                    : "var(--color-semantic-bg-card)",
                  color: active
                    ? "var(--color-semantic-text-on-primary)"
                    : "var(--color-semantic-text-secondary)",
                }}
              >
                {`${t(c)} (${count})`}
              </button>
            );
          })}
        </div>

        {visible.length === 0 ? (
          <EmptyState
            mascot="mimi"
            title={t("Chưa có bài viết trong chuyên mục này")}
            message={t("Cô Minh Thư sẽ sớm cập nhật thêm bài chia sẻ mới.")}
            actionLabel={t("Về trang chủ")}
            actionHref="/"
          />
        ) : (
          <div className={styles.section} style={{ gap: "var(--space-6)" }}>
            {featured && (
              <Card tone="sky">
                <div className={styles.detailLayout} style={{ alignItems: "center" }}>
                  <CoverThumb article={featured} />
                  <div className={styles.section} style={{ gap: "var(--space-3)" }}>
                    <div>
                      <span className={styles.pill}>
                        <T>{featured.category}</T>
                      </span>
                    </div>
                    <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
                      <Link href={`/blog/${featured.slug}`} className={styles.strongLink}>
                        <T>{featured.title}</T>
                      </Link>
                    </h2>
                    <p className={styles.mutedText} style={{ margin: 0 }}>
                      <T>{featured.excerpt}</T>
                    </p>
                    <p
                      className={styles.mutedText}
                      style={{ margin: 0, fontVariantNumeric: "tabular-nums" }}
                    >
                      <T>Cô Minh Thư</T> · {formatArticleDate(featured.publishedAt, locale)} ·{" "}
                      <T>{featured.readTime}</T>
                    </p>
                  </div>
                </div>
              </Card>
            )}

            {gridArticles.length > 0 && (
              <div className={styles.grid3}>
                {gridArticles.map((a, idx) => (
                  <ArticleCard key={a.slug} article={a} index={idx} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </HomepageStateGate>
  );
}
