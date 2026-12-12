"use client";

import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef } from "react";
import styles from "./motion.module.css";
import { computeStaggerDelay, type StaggerOptions } from "./stagger";
import { useReducedMotion } from "./useReducedMotion";

export type RevealVariant = "rise" | "fade" | "scale" | "word";
export type RevealTag = "div" | "section" | "article" | "li" | "span";

export interface RevealProps {
  children: ReactNode;
  as?: RevealTag;
  variant?: RevealVariant;
  staggerIndex?: number;
  staggerOptions?: StaggerOptions;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  style?: CSSProperties;
  "aria-labelledby"?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  rise: styles.reveal,
  fade: `${styles.reveal} ${styles.revealFade}`,
  scale: `${styles.reveal} ${styles.revealScale}`,
  word: styles.revealWord,
};

/**
 * Progressive reveal wrapper using `data-reveal` + `IntersectionObserver` (`once: true`).
 * Renders `data-reveal="visible"` on SSR so content remains readable if JS fails or reduced-motion is enabled.
 */
export function Reveal({
  children,
  as: Tag = "div",
  variant = "rise",
  staggerIndex,
  staggerOptions,
  delayMs,
  threshold = 0.12,
  rootMargin = "0px 0px -24px 0px",
  className,
  style,
  "aria-labelledby": ariaLabelledBy,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion || typeof IntersectionObserver !== "function") {
      el.dataset.reveal = "visible";
      return;
    }

    const rect = el.getBoundingClientRect();
    const inViewport = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
    if (inViewport) {
      el.dataset.reveal = "visible";
      return;
    }

    el.dataset.reveal = "pending";
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = "visible";
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, threshold, rootMargin]);

  const computedDelay =
    staggerIndex !== undefined
      ? computeStaggerDelay(staggerIndex, staggerOptions)
      : delayMs !== undefined
        ? Math.max(0, delayMs)
        : undefined;

  const mergedStyle: CSSProperties | undefined =
    computedDelay !== undefined || style
      ? ({
          ...(computedDelay !== undefined ? { "--motion-delay": `${computedDelay}ms` } : {}),
          ...style,
        } as CSSProperties)
      : undefined;

  const combinedClass = className ? `${VARIANT_CLASS[variant]} ${className}` : VARIANT_CLASS[variant];

  return (
    <Tag
      ref={ref as never}
      data-reveal="visible"
      aria-labelledby={ariaLabelledBy}
      className={combinedClass}
      style={mergedStyle}
    >
      {children}
    </Tag>
  );
}
