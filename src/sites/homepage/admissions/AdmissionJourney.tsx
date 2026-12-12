"use client";

import { ChevronRight, Flag, GraduationCap, Users } from "lucide-react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { ButtonLink } from "@/shared/components/ui/Button";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { Reveal } from "@/shared/motion";
import { ACTOR_LABEL, JOURNEY_STEPS } from "./admissionJourney";
import styles from "./Admissions.module.css";

export function AdmissionJourney({
  openSteps,
  highlightedId,
  headingRefs,
  onToggleStep,
}: {
  openSteps: ReadonlySet<string>;
  highlightedId: string | null;
  headingRefs: React.MutableRefObject<Record<string, HTMLHeadingElement | null>>;
  onToggleStep: (stepId: string, isOpen: boolean) => void;
}) {
  const t = useT();

  return (
    <section className={styles.journeySection} aria-labelledby="admissions-journey-title">
      <h2 id="admissions-journey-title" className={styles.journeyHeading}>
        <T>Hành trình ghi danh · 7 bước</T>
      </h2>

      <ol className={styles.journey}>
        {JOURNEY_STEPS.map((step, idx) => {
          const stepNum = idx + 1;
          const isLast = idx === JOURNEY_STEPS.length - 1;
          const isTeacher = step.actor === "teacher";
          const nextStep = JOURNEY_STEPS[idx + 1];
          const nextIsTeacher = nextStep?.actor === "teacher";
          const hasDetails = step.details.length > 0 || Boolean(step.optional);
          const isHighlighted = highlightedId === step.id;

          return (
            <li key={step.id} id={step.id} className={styles.stepItem}>
              <div className={styles.stepRail} aria-hidden="true">
                <span
                  className={`${styles.stepCircle} ${
                    isLast
                      ? styles.stepCircleEnd
                      : isTeacher
                        ? styles.stepCircleTeacher
                        : ""
                  }`}
                >
                  {isLast ? <Flag size={18} /> : stepNum}
                </span>
                {!isLast && (
                  <span
                    className={`${styles.stepLine} ${nextIsTeacher ? styles.stepLineTeacher : ""}`}
                  />
                )}
              </div>

              <div className={styles.stepCardWrap}>
                <Reveal delayMs={idx * 60}>
                  <article
                    className={`${styles.stepCard} ${
                      isHighlighted ? styles.stepCardHighlight : ""
                    }`}
                  >
                    <div className={isLast ? styles.stepCardEndLayout : undefined}>
                      <div style={{ display: "grid", gap: "var(--space-3)", minWidth: 0 }}>
                        <div className={styles.stepHeader}>
                          <h3
                            ref={(el) => {
                              headingRefs.current[step.id] = el;
                            }}
                            tabIndex={-1}
                            className={styles.stepTitle}
                          >
                            {`${t("Bước")} ${stepNum}: ${t(step.title)}`}
                          </h3>

                          <span
                            className={`${styles.actorChip} ${
                              isTeacher ? styles.actorChipTeacher : ""
                            }`}
                          >
                            {isTeacher ? (
                              <GraduationCap size={14} aria-hidden="true" />
                            ) : (
                              <Users size={14} aria-hidden="true" />
                            )}
                            <T>{ACTOR_LABEL[step.actor]}</T>
                          </span>

                          {step.optional && (
                            <span className={styles.optionalChip}>
                              <T>Có thể bỏ qua</T>
                            </span>
                          )}
                        </div>

                        <p className={styles.stepSummary}>
                          <T>{step.summary}</T>
                        </p>

                        {hasDetails && (
                          <details
                            className={styles.detailsBox}
                            open={openSteps.has(step.id)}
                            onToggle={(e) =>
                              onToggleStep(step.id, e.currentTarget.open)
                            }
                          >
                            <summary className={styles.detailsSummary}>
                              <ChevronRight
                                size={16}
                                className={styles.detailsChevron}
                                aria-hidden="true"
                              />
                              <T>Chi tiết</T>
                            </summary>
                            {step.details.length > 0 && (
                              <ul className={styles.detailsList}>
                                {step.details.map((line) => (
                                  <li key={line}>
                                    <T>{line}</T>
                                  </li>
                                ))}
                              </ul>
                            )}
                            {step.optional && (
                              <p className={styles.detailsOptional}>
                                <T>{step.optional}</T>
                              </p>
                            )}
                          </details>
                        )}

                        {step.actions.length > 0 && (
                          <div className={styles.stepActions}>
                            {step.actions.map((act, actionIdx) => (
                              <ButtonLink
                                key={act.href}
                                href={act.href}
                                variant={actionIdx === 0 ? "primary" : "secondary"}
                              >
                                <T>{act.label}</T>
                              </ButtonLink>
                            ))}
                          </div>
                        )}
                      </div>

                      {isLast && (
                        <div className={styles.stepEndMascot}>
                          <MascotFigure name="mimi" pose="welcome" size={88} />
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
