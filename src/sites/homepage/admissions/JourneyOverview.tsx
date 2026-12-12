"use client";

import { useT } from "@/shared/i18n/I18nProvider";
import { JOURNEY_STEPS } from "./admissionJourney";
import styles from "./Admissions.module.css";

export function JourneyOverview({
  activeId,
  onJumpToStep,
}: {
  activeId: string;
  onJumpToStep: (stepId: string) => void;
}) {
  const t = useT();
  const total = JOURNEY_STEPS.length;

  return (
    <nav className={styles.overviewNav} aria-label={t("Các bước tuyển sinh")}>
      <ol className={styles.overviewList}>
        {JOURNEY_STEPS.map((step, idx) => {
          const stepNum = idx + 1;
          const isCurrent = activeId === step.id;
          const isTeacher = step.actor === "teacher";
          const shortLabel = t(step.short);

          return (
            <li key={step.id} className={styles.overviewItem}>
              <a
                href={`#${step.id}`}
                title={shortLabel}
                className={styles.overviewLink}
                aria-current={isCurrent ? "step" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToStep(step.id);
                }}
              >
                <span
                  className={`${styles.overviewNum} ${isTeacher ? styles.overviewNumTeacher : ""}`}
                  aria-hidden="true"
                >
                  {stepNum}
                </span>
                <span className={styles.overviewShort}>{shortLabel}</span>
                <span className={styles.srOnly}>
                  {`${t("Bước")} ${stepNum}/${total}: ${shortLabel}`}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
