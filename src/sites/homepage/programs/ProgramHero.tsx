"use client";

import Image from "next/image";
import Link from "next/link";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { dayMonth } from "../calendar/calendarModel";
import { FormatBadge } from "../formats/FormatKit";
import homeStyles from "../Homepage.module.css";
import type { ProgramItem } from "../mock";
import { PROGRAM_ART } from "./programArt";
import { programTone, rangeText, type ProgramFacts } from "./programModel";
import styles from "./Programs.module.css";

export function ProgramHero({
  program,
  facts,
}: {
  program: ProgramItem;
  facts: ProgramFacts;
}) {
  const t = useT();
  const tone = programTone(program.slug);
  const art = PROGRAM_ART[program.slug];
  const sessions = rangeText(facts.sessionsPerWeek);
  const minutes = rangeText(facts.minutesPerSession);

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

      <section className={styles.detailHero} data-tone={tone} aria-labelledby="prog-hero-title">
        <div className={styles.detailHeroSplit}>
          <div className={styles.detailHeroText}>
            <div>
              <span className={styles.detailAgePill}>
                <T>{program.ageRange}</T>
              </span>
            </div>
            <h1 id="prog-hero-title" className={styles.detailHeroTitle}>
              <T>{program.name}</T>
            </h1>
            <p className={styles.detailHeroLead}>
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

          <div className={styles.detailHeroMedia} aria-hidden="true">
            <Image
              src={art.day}
              alt=""
              width={960}
              height={640}
              priority
              loading="eager"
              unoptimized
              className={`${styles.detailHeroImg} ${styles.twoLayerDay}`}
            />
            <Image
              src={art.evening}
              alt=""
              width={960}
              height={640}
              priority
              loading="eager"
              unoptimized
              className={`${styles.detailHeroImg} ${styles.twoLayerEvening}`}
            />
          </div>
        </div>

        <div className={styles.detailGlanceBar}>
          <div className={styles.glanceGrid}>
            <div className={styles.glanceCell}>
              <span className={styles.glanceLabel}>
                <T>Độ tuổi</T>
              </span>
              <p className={styles.glanceValue}>
                <T>{program.ageRange}</T>
              </p>
            </div>

            {sessions && minutes && (
              <div className={styles.glanceCell}>
                <span className={styles.glanceLabel}>
                  <T>Nhịp học</T>
                </span>
                <p className={styles.glanceValue}>
                  {t("{sessions} buổi/tuần · {minutes} phút/buổi", { sessions, minutes })}
                </p>
              </div>
            )}

            {facts.formats.length > 0 && (
              <div className={styles.glanceCell}>
                <span className={styles.glanceLabel}>
                  <T>Hình thức</T>
                </span>
                <div className={styles.badgeWrap}>
                  {facts.formats.map((f) => (
                    <FormatBadge key={f} format={f} size="sm" />
                  ))}
                </div>
              </div>
            )}

            {facts.nextStart && (
              <div className={styles.glanceCell}>
                <span className={styles.glanceLabel}>
                  <T>Khai giảng gần nhất</T>
                </span>
                <p className={`${styles.glanceValue} ${styles.num}`}>
                  {`${dayMonth(facts.nextStart)}/${facts.nextStart.slice(0, 4)}`}
                </p>
              </div>
            )}
          </div>

          <div className={styles.sampleNote}>
            <span className={styles.mutedText}>
              <T>Lịch học theo dữ liệu mẫu</T>
            </span>
            <SampleDataBadge />
          </div>
        </div>
      </section>
    </>
  );
}
