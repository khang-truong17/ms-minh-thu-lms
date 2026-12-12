"use client";

import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { getPublishableTestimonials, TESTIMONIALS, type Testimonial } from "../testimonials";
import styles from "./Proof.module.css";

type WhoFilter = "all" | Testimonial["who"];

const FILTERS: readonly { value: WhoFilter; label: string }[] = [
  { value: "all", label: "Tất cả" },
  { value: "Lời học viên", label: "Học viên" },
  { value: "Lời phụ huynh", label: "Phụ huynh" },
];

export function AchievementsHub() {
  const t = useT();
  const [whoFilter, setWhoFilter] = useState<WhoFilter>("all");
  const all = getPublishableTestimonials(TESTIMONIALS);

  const featured = all.find((item) => Boolean(item.pull));
  const showFeatured =
    featured && (whoFilter === "all" || featured.who === whoFilter);
  const rest = all
    .filter((item) => item.id !== featured?.id)
    .filter((item) => whoFilter === "all" || item.who === whoFilter);

  return (
    <div className={styles.pageWrap}>
      <div className={homeStyles.pageHeader}>
        <div>
          <p className={homeStyles.eyebrow}>
            <T>Ghi nhận tiến bộ</T>
          </p>
          <h1 className={homeStyles.pageTitle}>
            <T>Thành tích & cảm nhận</T>
          </h1>
          <p className={homeStyles.pageLead}>
            <T>Lời của học viên và phụ huynh gửi cô Thư, đăng nguyên văn và đã ẩn tên.</T>
          </p>
        </div>
      </div>

      <div className={styles.chipsRow} role="group" aria-label={t("Lọc cảm nhận")}>
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            className={styles.chip}
            aria-pressed={whoFilter === f.value}
            onClick={() => setWhoFilter(f.value)}
          >
            <T>{f.label}</T>
          </button>
        ))}
      </div>

      {showFeatured && (
        <section className={styles.featured} aria-label={t("Cảm nhận nổi bật")}>
          <div>
            <blockquote className={styles.featuredQuote} lang="vi">
              “{featured.pull}”
            </blockquote>
            <p className={styles.quoteMeta} lang="vi">
              {featured.who}
              {featured.context ? ` · ${featured.context}` : ""}
            </p>
          </div>
          <div className={styles.featuredArt}>
            <Image
              src="/illustrations/storybook/student-proud.webp"
              alt=""
              width={320}
              height={320}
              unoptimized
            />
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <div className={styles.masonry}>
          {rest.map((item) => (
            <blockquote key={item.id} className={styles.masonryCard} lang="vi">
              <p className={styles.quoteBody}>“{item.quote}”</p>
              <footer className={styles.quoteMeta}>
                {item.who}
                {item.context ? ` · ${item.context}` : ""}
              </footer>
            </blockquote>
          ))}
        </div>
      )}

      <section className={styles.pendingBox} aria-labelledby="pending-achievements-title">
        <Image
          src="/illustrations/storybook/reward-medal.webp"
          alt=""
          width={240}
          height={240}
          unoptimized
          className={styles.pendingArt}
        />
        <div>
          <h2 id="pending-achievements-title" className={styles.sectionTitle}>
            <T>Thành tích học viên</T>
          </h2>
          <p className={styles.mutedText}>
            <T>
              Cô Thư đang tổng hợp thành tích của học viên. Thành tích chỉ được đăng khi học viên và phụ huynh đồng ý.
            </T>
          </p>
        </div>
      </section>

      <div>
        <ButtonLink href="/admissions/trial" variant="primary">
          <T>Đăng ký học thử</T>
        </ButtonLink>
      </div>
    </div>
  );
}
