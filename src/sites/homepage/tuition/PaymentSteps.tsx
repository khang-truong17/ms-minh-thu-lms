"use client";

import Link from "next/link";
import { T } from "@/shared/i18n/T";
import { JOURNEY_STEPS } from "../admissions/admissionJourney";
import styles from "./Tuition.module.css";

const PAYMENT_STEP_IDS = ["duyet", "hoc-phi", "tai-khoan"] as const;

const PAYMENT_STEPS = PAYMENT_STEP_IDS.map((id) =>
  JOURNEY_STEPS.find((s) => s.id === id),
).filter((s): s is NonNullable<typeof s> => Boolean(s));

export function PaymentSteps() {
  return (
    <section className={styles.sectionBlock} aria-labelledby="tuition-payment-steps">
      <h2 id="tuition-payment-steps" className={styles.sectionHeading}>
        <T>Học phí đóng thế nào</T>
      </h2>
      <ol className={styles.payStepsGrid}>
        {PAYMENT_STEPS.map((step, idx) => (
          <li key={step.id} className={styles.payStepCard}>
            <div className={styles.payStepHead}>
              <span className={styles.payStepNum} aria-hidden="true">
                {idx + 1}
              </span>
              <Link href={`/admissions#${step.id}`} className={styles.payStepLink}>
                <T>{step.title}</T>
              </Link>
            </div>
            <p className={styles.payStepSummary}>
              <T>{step.summary}</T>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
