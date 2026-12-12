"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Link2, MessageCircle, Phone, Search } from "lucide-react";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import btnStyles from "@/shared/components/ui/Button.module.css";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import { CONTACT_INFO, FAQS, type FaqCategory, type FaqItem } from "../mock";
import { searchFaqs } from "./faqModel";
import styles from "./Faq.module.css";

const CATEGORIES: readonly FaqCategory[] = ["Tuyển sinh", "Học tập", "Học phí", "Phụ huynh"];

function FaqDetailsItem({
  item,
  copied,
  onCopy,
}: {
  item: FaqItem;
  copied: boolean;
  onCopy: (id: string) => void;
}) {
  const t = useT();
  return (
    <details id={item.id} className={styles.detailsItem}>
      <summary className={styles.summary}>
        <span>
          <T>{item.question}</T>
        </span>
        <ChevronDown size={18} className={styles.chevron} aria-hidden="true" />
      </summary>
      <div className={styles.answerBody}>
        <p className={styles.answerText}>
          <T>{item.answer}</T>
        </p>
        <div className={styles.answerFooter}>
          {item.links && item.links.length > 0 ? (
            <div className={styles.linkRow}>
              {item.links.map((lk) => (
                <Link key={lk.href} href={lk.href} className={homeStyles.strongLink}>
                  → <T>{lk.label}</T>
                </Link>
              ))}
            </div>
          ) : (
            <span />
          )}
          <button
            type="button"
            className={styles.copyBtn}
            aria-label={t("Sao chép liên kết tới câu hỏi này")}
            onClick={() => onCopy(item.id)}
          >
            <Link2 size={14} aria-hidden="true" />
            <span>{copied ? <T>Đã sao chép liên kết</T> : <T>Sao chép liên kết</T>}</span>
          </button>
        </div>
      </div>
    </details>
  );
}

export function FaqHelpCenter() {
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | FaqCategory>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      const el = document.getElementById(id);
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        requestAnimationFrame(() => el.scrollIntoView({ behavior: "auto", block: "start" }));
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  function copyLink(id: string) {
    const url = `${window.location.origin}/faq#${id}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  }

  const byCategory =
    category === "all" ? FAQS : FAQS.filter((f) => f.category === category);
  const filtered = searchFaqs(byCategory, query, t);
  const showGrouped = category === "all" && query.trim() === "";

  return (
    <div className={styles.pageWrap}>
      <section className={styles.hero} aria-labelledby="faq-title">
        <div className={styles.heroText}>
          <div className={styles.badgeRow}>
            <SampleDataBadge />
          </div>
          <h1 id="faq-title" className={styles.heroTitle}>
            <T>Câu hỏi thường gặp</T>
          </h1>
          <p className={styles.heroLead}>
            {t("{n} câu trả lời về tuyển sinh, học tập, học phí và phụ huynh.", {
              n: FAQS.length,
            })}
          </p>
          <div className={styles.searchField}>
            <label htmlFor="faq-search" className={styles.searchLabel}>
              <T>Tìm câu hỏi</T>
            </label>
            <div className={styles.searchInputWrap}>
              <Search size={18} className={styles.searchIcon} aria-hidden="true" />
              <input
                id="faq-search"
                type="search"
                className={styles.searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("Ví dụ: học phí, học thử, online")}
              />
            </div>
          </div>
        </div>
        <div className={styles.heroArt}>
          <Image
            src="/illustrations/storybook/student-thinking.webp"
            alt=""
            width={400}
            height={400}
            unoptimized
          />
        </div>
      </section>

      <div className={styles.chipsRow} role="group" aria-label={t("Nhóm câu hỏi thường gặp")}>
        <button
          type="button"
          className={styles.chip}
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
        >
          {t("Tất cả ({n})", { n: FAQS.length })}
        </button>
        {CATEGORIES.map((cat) => {
          const count = FAQS.filter((f) => f.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              className={styles.chip}
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {`${t(cat)} (${count})`}
            </button>
          );
        })}
      </div>

      <p className={styles.liveCount} aria-live="polite">
        {filtered.length > 0
          ? t("Tìm thấy {n} câu hỏi", { n: filtered.length })
          : t("Không tìm thấy câu hỏi phù hợp")}
      </p>

      {filtered.length === 0 ? (
        <div className={styles.emptyBox}>
          <Image
            src="/illustrations/storybook/mimi-searching.webp"
            alt=""
            width={320}
            height={320}
            unoptimized
            className={styles.emptyArt}
          />
          <h2 className={styles.emptyTitle}>
            <T>Không tìm thấy câu hỏi phù hợp</T>
          </h2>
          <p className={styles.mutedText}>
            <T>Thử từ khóa khác hoặc liên hệ trực tiếp với cô Minh Thư.</T>
          </p>
          <div className={styles.emptyActions}>
            <a
              href={CONTACT_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnStyles.btn} ${btnStyles.primary}`}
            >
              <T>Hỏi cô qua Zalo</T>
            </a>
            <ButtonLink href="/contact" variant="secondary">
              <T>Gửi câu hỏi</T>
            </ButtonLink>
          </div>
        </div>
      ) : showGrouped ? (
        <div className={styles.groupsStack}>
          {CATEGORIES.map((cat) => {
            const items = filtered.filter((f) => f.category === cat);
            if (items.length === 0) return null;
            return (
              <section key={cat} className={styles.groupSection} aria-labelledby={`faq-cat-${cat}`}>
                <h2 id={`faq-cat-${cat}`} className={styles.groupTitle}>
                  <T>{cat}</T>
                </h2>
                <div className={styles.detailsList}>
                  {items.map((f) => (
                    <FaqDetailsItem
                      key={f.id}
                      item={f}
                      copied={copiedId === f.id}
                      onCopy={copyLink}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className={styles.detailsList}>
          {filtered.map((f) => (
            <FaqDetailsItem
              key={f.id}
              item={f}
              copied={copiedId === f.id}
              onCopy={copyLink}
            />
          ))}
        </div>
      )}

      <section className={styles.bottomCard} aria-labelledby="faq-more-heading">
        <h2 id="faq-more-heading" className={styles.groupTitle}>
          <T>Chưa thấy câu trả lời?</T>
        </h2>
        <p className={styles.mutedText}>
          <T>Liên hệ trực tiếp để cô Minh Thư giải đáp theo độ tuổi và mục tiêu của con.</T>
        </p>
        <div className={styles.bottomActions}>
          <a href={CONTACT_INFO.phoneHref} className={styles.actionLink}>
            <Phone size={16} aria-hidden="true" />
            <span>{CONTACT_INFO.phoneDisplay}</span>
          </a>
          <a
            href={CONTACT_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.actionLink}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <T>Nhắn tin qua Zalo</T>
          </a>
          <ButtonLink href="/contact" variant="primary">
            <T>Gửi câu hỏi</T>
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
