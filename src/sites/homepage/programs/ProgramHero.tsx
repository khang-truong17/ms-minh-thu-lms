"use client";

import Link from "next/link";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import homeStyles from "../Homepage.module.css";
import type { ProgramItem } from "../mock";
import { ProgramIllustration } from "./programArt";
import styles from "./Programs.module.css";

export function ProgramHero({ program }: { program: ProgramItem }) {
  const t = useT();
  return (
    <>
      <nav aria-label={t("Đường dẫn")} className={homeStyles.breadcrumb}>
        <Link href="/" className={homeStyles.strongLink}>
          <T>Trang chủ</T>
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/programs" className={homeStyles.strongLink}>
          <T>Chương trình</T>
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">
          <T>{program.shortName}</T>
        </span>
      </nav>

      <section className={styles.hero} aria-labelledby="prog-hero-title">
        <div className={styles.heroText}>
          <div>
            <span className={homeStyles.pill}>
              <T>{program.ageRange}</T>
            </span>
          </div>
          <h1 id="prog-hero-title" className={styles.heroTitle}>
            <T>{program.name}</T>
          </h1>
          <p className={styles.heroLead}>
            <T>{program.goal}</T>
          </p>
          <div className={styles.ctaRow}>
            <ButtonLink
              href={`/admissions/placement-test?program=${program.slug}`}
              variant="primary"
            >
              <T>Đặt lịch kiểm tra đầu vào</T>
            </ButtonLink>
            <ButtonLink
              href={`/admissions/trial?program=${program.slug}`}
              variant="accent"
            >
              <T>Đăng ký học thử</T>
            </ButtonLink>
          </div>
        </div>
        <div className={styles.heroArt}>
          <ProgramIllustration slug={program.slug} />
        </div>
      </section>
    </>
  );
}
