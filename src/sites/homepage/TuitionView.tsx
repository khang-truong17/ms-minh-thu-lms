"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarClock, ChevronRight, Link2, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { SampleDataBadge } from "@/shared/components/brand/SampleDataBadge";
import { ButtonLink } from "@/shared/components/ui/Button";
import { Tabs, type TabItem } from "@/shared/components/ui/Tabs";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { FormatBadge } from "./formats/FormatKit";
import { HomepageStateGate } from "./HomepageStateGate";
import { FAQS, TUITION_PLANS } from "./mock";
import { PaymentSteps } from "./tuition/PaymentSteps";
import styles from "./tuition/Tuition.module.css";
import { TuitionPlans } from "./tuition/TuitionPlans";
import {
  CYCLE_LABEL,
  formatVnd,
  fromPerLesson,
  groupByProgram,
  perLesson,
} from "./tuition/tuitionModel";

const FACTS = [
  { icon: CalendarClock, text: "Đóng theo tháng hoặc theo khóa" },
  { icon: ShieldCheck, text: "Chỉ đóng sau khi cô Minh Thư duyệt hồ sơ" },
  { icon: Link2, text: "Đóng qua đường dẫn riêng gửi cho gia đình" },
] as const;

const TUITION_FAQ = FAQS.find(
  (f) => f.question === "Học phí được thu theo chu kỳ nào và thanh toán ra sao?",
);

export function TuitionView() {
  const t = useT();
  const groups = useMemo(() => groupByProgram(TUITION_PLANS), []);
  const validPrograms = useMemo(() => new Set(groups.map((g) => g.program)), [groups]);

  const [hydrated, setHydrated] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string>(
    groups[0]?.program ?? "kids",
  );

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const p = new URLSearchParams(window.location.search).get("p");
      if (p && validPrograms.has(p as (typeof groups)[number]["program"])) {
        setSelectedProgram(p);
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [validPrograms, groups]);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams(window.location.search);
    params.set("p", selectedProgram);
    const qs = params.toString();
    const nextUrl = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(null, "", nextUrl);
  }, [hydrated, selectedProgram]);

  const tabItems: TabItem[] = groups.map((group) => {
    const minCost = fromPerLesson(group.plans);
    return {
      value: group.program,
      label: (
        <span className={styles.tabLabelStack}>
          <span className={styles.tabName}>
            <T>{group.name}</T>
          </span>
          <span className={styles.tabSub}>
            {minCost != null
              ? `${t("từ")} ${formatVnd(minCost)}/${t("buổi")}`
              : t("báo giá riêng")}
          </span>
        </span>
      ),
      content: <TuitionPlans group={group} />,
    };
  });

  return (
    <HomepageStateGate>
      <div className={styles.pageStack}>
        <div className={styles.heroRow}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              <T>Học phí</T>
            </h1>
            <p className={styles.heroLead}>
              <T>
                Học phí rõ ràng theo từng chương trình và hình thức học, quy ra từng buổi để gia đình dễ so sánh.
              </T>
            </p>
          </div>
          <div className={styles.heroSide}>
            <SampleDataBadge />
            <Image
              src="/illustrations/storybook/study-kit.webp"
              alt=""
              width={112}
              height={112}
              className={styles.heroArt}
            />
          </div>
        </div>

        <ul className={styles.factsStrip} aria-label={t("Nguyên tắc thu học phí")}>
          {FACTS.map(({ icon: Icon, text }) => (
            <li key={text} className={styles.factItem}>
              <Icon size={20} className={styles.factIcon} aria-hidden="true" />
              <span>
                <T>{text}</T>
              </span>
            </li>
          ))}
        </ul>

        <Tabs
          items={tabItems}
          value={selectedProgram}
          onValueChange={setSelectedProgram}
          ariaLabel={t("Chọn chương trình học phí")}
        />

        <PaymentSteps />

        <details className={styles.detailsBox}>
          <summary className={styles.detailsSummary}>
            <ChevronRight
              size={18}
              className={styles.detailsChevron}
              aria-hidden="true"
            />
            <T>Xem bảng so sánh tất cả gói</T>
          </summary>

          <div
            className={styles.tableScroll}
            tabIndex={0}
            role="region"
            aria-label={t("Bảng so sánh học phí")}
          >
            <table className={styles.compareTable}>
              <caption className={styles.srOnly}>
                <T>Bảng so sánh học phí tất cả các gói</T>
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <T>Chương trình</T>
                  </th>
                  <th scope="col">
                    <T>Hình thức</T>
                  </th>
                  <th scope="col">
                    <T>Chu kỳ</T>
                  </th>
                  <th scope="col" className={styles.numCol}>
                    <T>Học phí (mẫu)</T>
                  </th>
                  <th scope="col" className={styles.numCol}>
                    {`≈ / ${t("buổi")}`}
                  </th>
                </tr>
              </thead>
              <tbody>
                {TUITION_PLANS.map((plan) => {
                  const unit = perLesson(plan);
                  return (
                    <tr key={plan.id}>
                      <td>
                        <strong>
                          <T>{plan.programName}</T>
                        </strong>
                      </td>
                      <td>
                        <FormatBadge format={plan.format} size="sm" />
                      </td>
                      <td>
                        <T>{plan.billingCycle}</T>
                      </td>
                      <td className={styles.numCol}>
                        {plan.feeVnd != null
                          ? `${formatVnd(plan.feeVnd)} / ${t(CYCLE_LABEL[plan.cycle])}`
                          : t("Báo giá theo mục tiêu")}
                      </td>
                      <td className={styles.numCol}>
                        {unit != null ? formatVnd(unit) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </details>

        {TUITION_FAQ && (
          <details className={styles.detailsBox}>
            <summary className={styles.detailsSummary}>
              <ChevronRight
                size={18}
                className={styles.detailsChevron}
                aria-hidden="true"
              />
              <T>{TUITION_FAQ.question}</T>
            </summary>
            <p className={styles.faqAnswer}>
              <T>{TUITION_FAQ.answer}</T>
            </p>
          </details>
        )}

        <div className={styles.bottomCta}>
          <ButtonLink href="/admissions/consultation" variant="primary">
            <T>Hỏi cô về học phí</T>
          </ButtonLink>
          <ButtonLink href="/admissions" variant="secondary">
            <T>Xem cả hành trình ghi danh</T>
          </ButtonLink>
        </div>
      </div>
    </HomepageStateGate>
  );
}
