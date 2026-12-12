export const STAGGER_DEFAULTS = {
  stepMs: 40,
  largeStepMs: 80,
  maxTotalMs: 300,
  maxItems: 7,
  intentDelayMs: 80,
} as const;

export interface StaggerOptions {
  stepMs?: number;
  maxTotalMs?: number;
  maxItems?: number;
  baseDelayMs?: number;
}

/**
 * Computes a bounded stagger delay in milliseconds.
 * Caps item index and total stagger duration so later items never feel late.
 */
export function computeStaggerDelay(index: number, options: StaggerOptions = {}): number {
  const safeIndex = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0;
  const stepMs = Math.max(0, options.stepMs ?? STAGGER_DEFAULTS.stepMs);
  const maxTotalMs = Math.max(0, options.maxTotalMs ?? STAGGER_DEFAULTS.maxTotalMs);
  const maxItems = Math.max(0, options.maxItems ?? STAGGER_DEFAULTS.maxItems);
  const baseDelayMs = Math.max(0, options.baseDelayMs ?? 0);

  const cappedIndex = Math.min(safeIndex, maxItems);
  const staggerMs = Math.min(cappedIndex * stepMs, maxTotalMs);
  return baseDelayMs + staggerMs;
}

/**
 * Returns inline CSS custom property and delay declarations for staggered reveals.
 */
export function getStaggerStyle(index: number, options: StaggerOptions = {}): Record<string, string> {
  const delay = `${computeStaggerDelay(index, options)}ms`;
  return {
    "--motion-delay": delay,
    transitionDelay: delay,
    animationDelay: delay,
  };
}

/**
 * Splits a headline into words with bounded stagger delays for word-by-word reveals.
 */
export function getWordRevealDelays(
  text: string,
  options: StaggerOptions = {},
): Array<{ word: string; delayMs: number }> {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const words = trimmed.split(/\s+/);
  return words.map((word, index) => ({
    word,
    delayMs: computeStaggerDelay(index, options),
  }));
}
