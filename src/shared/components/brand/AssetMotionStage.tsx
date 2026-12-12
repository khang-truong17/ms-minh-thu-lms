"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/shared/motion";
import { EFFECT_ASSETS, type EffectAssetName } from "./assetCatalog";
import { EffectAsset } from "./EffectAsset";
import styles from "./AssetMotionStage.module.css";

/**
 * Interactive stage for Codex's T-023 mascot & effect assets.
 *
 * Contract (`public/illustrations/draft/effects/README.md`):
 * - Never autoplays on mount (`triggerKey === 0` stays static).
 * - Increment `triggerKey` (> 0) after a user action or learning event to play once (<= 1200ms).
 * - Automatically disables animation under `prefers-reduced-motion` or when `disabled` is true (e.g. Exam Center).
 */
export function AssetMotionStage({
  children,
  effect,
  effectSize = 120,
  triggerKey = 0,
  motionMode = "hop",
  floatEffect = false,
  paused = false,
  disabled = false,
  className,
}: {
  children: ReactNode;
  effect?: EffectAssetName;
  effectSize?: number;
  triggerKey?: number;
  motionMode?: "hop" | "wave";
  floatEffect?: boolean;
  paused?: boolean;
  disabled?: boolean;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const isReduced = prefersReduced || disabled;
  const [completedTriggerKey, setCompletedTriggerKey] = useState(0);
  const running = triggerKey > 0 && !isReduced && completedTriggerKey !== triggerKey;

  useEffect(() => {
    if (triggerKey <= 0 || isReduced) return;
    const duration = effect ? EFFECT_ASSETS[effect].durationMs : 1200;
    const timer = window.setTimeout(() => setCompletedTriggerKey(triggerKey), duration);
    return () => window.clearTimeout(timer);
  }, [triggerKey, isReduced, effect]);

  const classes = [
    styles.stage,
    running && !isReduced ? styles.isRunning : "",
    paused ? styles.isPaused : "",
    motionMode === "wave" ? styles.motionWave : "",
    floatEffect ? styles.motionFloat : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      data-reduced-motion={isReduced ? "true" : undefined}
    >
      <div className={styles.mascotSlot}>{children}</div>
      {effect ? (
        <div className={styles.effectSlot} aria-hidden="true">
          <EffectAsset name={effect} size={effectSize} />
        </div>
      ) : null}
    </div>
  );
}
