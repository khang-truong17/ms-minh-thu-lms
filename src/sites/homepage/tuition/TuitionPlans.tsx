"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useI18n, useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { getFormatGuide } from "../classFormats";
import { FormatBadge, TONE_CLASS } from "../formats/FormatKit";
import {
  CYCLE_LABEL,
  formatVnd,
  perLesson,
  scenarios,
  splitIncludes,
  type ProgramGroup,
} from "./tuitionModel";
import styles from "./Tuition.module.css";

export function TuitionPlans({ group }: { group: ProgramGroup }) {
  const t = useT();
  const { locale } = useI18n();
  // Vietnamese nouns have no plural; English unit words (lesson, month, course, package) take a plain "s"
  const units = (n: number, vi: string) => (locale === "en" && n !== 1 ? `${t(vi)}s` : t(vi));
  const { shared, own } = splitIncludes(group.plans);
  const allScenarios = group.plans.flatMap((plan) =>
    scenarios(plan).map((sc) => ({ ...sc, format: plan.format })),
  );
  const isSingle = group.plans.length === 1;

  return (
    <div className={styles.panelFade}>
      <div className={`${styles.plansGrid} ${isSingle ? styles.plansGridSingle : ""}`}>
        {group.plans.map((plan) => {
          const guide = getFormatGuide(plan.format);
          const unitCost = perLesson(plan);
          const ownBenefits = own.get(plan.id) ?? [];
          const scheduleHref = `/classes/schedule?f=${encodeURIComponent(
            plan.format,
          )}&p=${encodeURIComponent(plan.programSlug)}`;

          return (
            <article key={plan.id} className={styles.planCard}>
              <div
                className={`${styles.planStrip} ${TONE_CLASS[guide.tone]}`}
                aria-hidden="true"
              />
              <div className={styles.planBody}>
                <div className={styles.planMain}>
                  <div>
                    <FormatBadge format={plan.format} size="sm" />
                  </div>

                  <div className={styles.planPriceBlock}>
                    <div className={styles.priceRow}>
                      {plan.feeVnd != null ? (
                        <>
                          <span className={styles.priceValue}>
                            {formatVnd(plan.feeVnd)}
                          </span>
                          <span className={styles.priceUnit}>
                            {`/ ${t(CYCLE_LABEL[plan.cycle])}`}
                          </span>
                        </>
                      ) : (
                        <span className={styles.priceQuote}>
                          <T>Báo giá theo mục tiêu</T>
                        </span>
                      )}
                      <span className={styles.sampleChip}>
                        <T>mẫu</T>
                      </span>
                    </div>

                    <p className={styles.perLessonLine}>
                      {unitCost != null
                        ? `${plan.sessionsPerCycle} ${units(plan.sessionsPerCycle, "buổi")} · ≈ ${formatVnd(
                            unitCost,
                          )} / ${t("buổi")}`
                        : `${t("Gói")} ${plan.sessionsPerCycle} ${units(plan.sessionsPerCycle, "buổi")}`}
                    </p>
                  </div>

                  {ownBenefits.length > 0 && (
                    <ul className={styles.benefitsList}>
                      {ownBenefits.map((inc) => (
                        <li key={inc} className={styles.benefitItem}>
                          <Check
                            size={16}
                            className={styles.benefitIcon}
                            aria-hidden="true"
                          />
                          <span>
                            <T>{inc}</T>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className={styles.planActions}>
                  {plan.feeVnd != null ? (
                    <ButtonLink href="/admissions/enroll" variant="primary">
                      <T>Ghi danh</T>
                    </ButtonLink>
                  ) : (
                    <ButtonLink href="/admissions/consultation" variant="primary">
                      <T>Hỏi học phí kèm 1–1</T>
                    </ButtonLink>
                  )}
                  <Link href={scheduleHref} className={styles.secondaryLink}>
                    <T>Xem lịch lớp</T>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {shared.length > 0 && (
        <div className={styles.sharedBox}>
          <p className={styles.sharedTitle}>
            <T>Cả hai hình thức đều có:</T>
          </p>
          <ul className={styles.sharedList}>
            {shared.map((item) => (
              <li key={item} className={styles.benefitItem}>
                <Check
                  size={16}
                  className={styles.benefitIcon}
                  aria-hidden="true"
                />
                <span>
                  <T>{item}</T>
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {allScenarios.length > 0 && (
        <div className={styles.sectionBlock}>
          <h3 className={styles.sectionHeading}>
            <T>Ví dụ chi phí</T>
          </h3>
          <table className={styles.miniTable}>
            <caption className={styles.srOnly}>
              <T>Ví dụ chi phí</T>
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  <T>Hình thức</T>
                </th>
                <th scope="col">
                  <T>Thời gian (số buổi)</T>
                </th>
                <th scope="col" className={styles.numCol}>
                  <T>Tổng</T>
                </th>
              </tr>
            </thead>
            <tbody>
              {allScenarios.map((sc) => {
                const [countPart, unitWord] = sc.span.split(" ");
                return (
                  <tr key={`${sc.planId}-${sc.span}`}>
                    <td>
                      <FormatBadge format={sc.format} size="sm" />
                    </td>
                    <td>{`${countPart} ${units(Number(countPart), unitWord)} (${sc.lessons} ${units(sc.lessons, "buổi")})`}</td>
                    <td className={styles.numCol}>{formatVnd(sc.total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={styles.sectionNote}>
            <T>Tính từ học phí mẫu; học phí thực tế cô Minh Thư báo khi xếp lớp.</T>
          </p>
        </div>
      )}
    </div>
  );
}
