"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useT } from "@/shared/i18n/I18nProvider";
import { T } from "@/shared/i18n/T";
import { useReducedMotion } from "@/shared/motion";
import { CLASS_DAY_STEPS, getAboutPhoto } from "../aboutData";
import styles from "./About.module.css";

/**
 * A2 (SCR-029 Scrollytelling): sticky photo on desktop follows the step in view;
 * stays linearly readable without JS or under reduced motion.
 */
export function ClassDaySteps() {
  const t = useT();
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (reduced || typeof IntersectionObserver === "undefined") return;
    const nodes = itemRefs.current.filter((el): el is HTMLDivElement => el !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number((visible.target as HTMLElement).dataset.stepIndex);
        if (!Number.isNaN(idx)) setActiveIndex(idx);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.25, 0.6] },
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [reduced]);

  const activeStep = CLASS_DAY_STEPS[activeIndex] ?? CLASS_DAY_STEPS[0];
  const activePhoto = getAboutPhoto(activeStep.photoId);

  return (
    <div className={styles.storyGrid}>
      <div className={styles.stickyStage}>
        {activePhoto ? (
          <figure className={styles.stageFrame}>
            <Image
              src={activePhoto.image.src}
              alt={t(activePhoto.image.alt)}
              width={activePhoto.image.width}
              height={activePhoto.image.height}
              sizes="(max-width: 900px) 100vw, 48vw"
              className={styles.stageImg}
            />
            <figcaption className={styles.stageCaption}>
              <span className={styles.stageStepTag}>
                {t("Bước {n}/{total}", { n: activeIndex + 1, total: CLASS_DAY_STEPS.length })}
              </span>
              <span className={styles.stageTitle}>
                <T>{activeStep.title}</T>
              </span>
            </figcaption>
          </figure>
        ) : null}
      </div>

      <ol className={styles.stepList}>
        {CLASS_DAY_STEPS.map((step, idx) => {
          const isCurrent = idx === activeIndex;
          const stepPhoto = getAboutPhoto(step.photoId);
          return (
            <li key={step.photoId}>
              {/* a plain block, not a button: the step holds a heading, a photo and a paragraph; scrolling drives the sticky photo */}
              <div
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-step-index={idx}
                aria-current={isCurrent ? "step" : undefined}
                className={`${styles.stepCard} ${isCurrent ? styles.stepCardActive : ""}`}
              >
                <div className={styles.stepTop}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {idx + 1}
                  </span>
                  <h3 className={styles.stepTitle}>
                    <T>{step.title}</T>
                  </h3>
                </div>
                {stepPhoto ? (
                  <div className={styles.stepInlineMedia}>
                    <Image
                      src={stepPhoto.image.src}
                      alt={t(stepPhoto.image.alt)}
                      width={stepPhoto.image.width}
                      height={stepPhoto.image.height}
                      sizes="100vw"
                      className={styles.stepInlineImg}
                    />
                  </div>
                ) : null}
                <p className={styles.stepBody}>
                  <T>{step.body}</T>
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
