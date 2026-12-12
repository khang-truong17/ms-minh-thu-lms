import type { ReactNode } from "react";
import { MascotFigure } from "@/shared/components/brand/MascotFigure";
import { Button, ButtonLink } from "./Button";
import styles from "./Feedback.module.css";

export interface EmptyStateProps {
  mascot?: "mimi" | "coco";
  title?: ReactNode;
  message: ReactNode;
  action?: ReactNode;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  className?: string;
}

/**
 * CMP-08. EmptyState with Mimi/Coco draft mascot + 1 sentence + 1 CTA.
 */
export function EmptyState({
  mascot = "mimi",
  title,
  message,
  action,
  actionLabel,
  actionHref,
  onAction,
  className = "",
}: EmptyStateProps) {
  let cta: ReactNode = action ?? null;
  if (!cta && actionLabel) {
    if (actionHref) {
      cta = (
        <ButtonLink href={actionHref} variant="primary">
          {actionLabel}
        </ButtonLink>
      );
    } else if (onAction) {
      cta = (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      );
    }
  }

  return (
    <div className={`${styles.emptyState} ${className}`}>
      <MascotFigure name={mascot} size={72} />
      {title ? <h3 className={styles.emptyTitle}>{title}</h3> : null}
      <p className={styles.emptyMessage}>{message}</p>
      {cta ? <div className={styles.emptyAction}>{cta}</div> : null}
    </div>
  );
}

const RADIUS_CLASS = {
  sm: styles.radiusSm,
  md: styles.radiusMd,
  lg: styles.radiusLg,
  xl: styles.radiusXl,
  pill: styles.radiusPill,
} as const;

export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: keyof typeof RADIUS_CLASS;
  label?: string;
  className?: string;
}

/**
 * CMP-08. Fixed-dimension Skeleton placeholder to prevent CLS.
 */
export function Skeleton({
  width = "100%",
  height = 20,
  radius = "md",
  label,
  className = "",
}: SkeletonProps) {
  return (
    <span
      className={`${styles.skeleton} ${RADIUS_CLASS[radius]} ${className}`}
      style={{ width, height }}
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
