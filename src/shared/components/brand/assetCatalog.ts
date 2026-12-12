export type MascotName = "mimi" | "bobo" | "pipi" | "lulu" | "fifi" | "coco";
export type MascotVariant = "draft" | "female" | "male";
export type MimiPose = "welcome" | "guidance" | "encouragement" | "celebration";

export type EffectAssetName =
  | "sparkles"
  | "confetti"
  | "hearts"
  | "cloud-puff"
  | "motion-lines"
  | "footprints"
  | "reward-burst"
  | "speech-bubble"
  | "streak-flame";

export type AdventureIllustrationName =
  | "mountain-desktop"
  | "mountain-mobile"
  | "camp"
  | "summit";

export type BadgeAssetName =
  | "collector"
  | "retry"
  | "homework"
  | "voice"
  | "steady"
  | "curious"
  | "listener"
  | "reader"
  | "writer"
  | "storyteller"
  | "spelling"
  | "grammar"
  | "pronunciation"
  | "explorer"
  | "focus"
  | "planner"
  | "prepared"
  | "reviewer"
  | "improver"
  | "brave"
  | "helper"
  | "teammate"
  | "creative"
  | "problem-solver"
  | "finisher"
  | "pathfinder"
  | "bright-start"
  | "patient"
  | "mindful"
  | "dreamer";

export type BadgeTier = "bronze" | "silver" | "gold";

export const BADGE_TIER_ASSETS: Record<
  BadgeAssetName,
  Record<BadgeTier, { src: string; width: number; height: number }>
> = {
  "collector": {
    bronze: { src: "/illustrations/draft/badges/collector-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/collector-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/collector-gold.svg", width: 120, height: 140 },
  },
  "retry": {
    bronze: { src: "/illustrations/draft/badges/retry-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/retry-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/retry-gold.svg", width: 120, height: 140 },
  },
  "homework": {
    bronze: { src: "/illustrations/draft/badges/homework-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/homework-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/homework-gold.svg", width: 120, height: 140 },
  },
  "voice": {
    bronze: { src: "/illustrations/draft/badges/voice-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/voice-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/voice-gold.svg", width: 120, height: 140 },
  },
  "steady": {
    bronze: { src: "/illustrations/draft/badges/steady-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/steady-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/steady-gold.svg", width: 120, height: 140 },
  },
  "curious": {
    bronze: { src: "/illustrations/draft/badges/curious-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/curious-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/curious-gold.svg", width: 120, height: 140 },
  },
  "listener": {
    bronze: { src: "/illustrations/draft/badges/listener-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/listener-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/listener-gold.svg", width: 120, height: 140 },
  },
  "reader": {
    bronze: { src: "/illustrations/draft/badges/reader-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/reader-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/reader-gold.svg", width: 120, height: 140 },
  },
  "writer": {
    bronze: { src: "/illustrations/draft/badges/writer-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/writer-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/writer-gold.svg", width: 120, height: 140 },
  },
  "storyteller": {
    bronze: { src: "/illustrations/draft/badges/storyteller-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/storyteller-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/storyteller-gold.svg", width: 120, height: 140 },
  },
  "spelling": {
    bronze: { src: "/illustrations/draft/badges/spelling-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/spelling-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/spelling-gold.svg", width: 120, height: 140 },
  },
  "grammar": {
    bronze: { src: "/illustrations/draft/badges/grammar-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/grammar-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/grammar-gold.svg", width: 120, height: 140 },
  },
  "pronunciation": {
    bronze: { src: "/illustrations/draft/badges/pronunciation-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/pronunciation-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/pronunciation-gold.svg", width: 120, height: 140 },
  },
  "explorer": {
    bronze: { src: "/illustrations/draft/badges/explorer-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/explorer-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/explorer-gold.svg", width: 120, height: 140 },
  },
  "focus": {
    bronze: { src: "/illustrations/draft/badges/focus-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/focus-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/focus-gold.svg", width: 120, height: 140 },
  },
  "planner": {
    bronze: { src: "/illustrations/draft/badges/planner-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/planner-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/planner-gold.svg", width: 120, height: 140 },
  },
  "prepared": {
    bronze: { src: "/illustrations/draft/badges/prepared-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/prepared-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/prepared-gold.svg", width: 120, height: 140 },
  },
  "reviewer": {
    bronze: { src: "/illustrations/draft/badges/reviewer-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/reviewer-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/reviewer-gold.svg", width: 120, height: 140 },
  },
  "improver": {
    bronze: { src: "/illustrations/draft/badges/improver-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/improver-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/improver-gold.svg", width: 120, height: 140 },
  },
  "brave": {
    bronze: { src: "/illustrations/draft/badges/brave-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/brave-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/brave-gold.svg", width: 120, height: 140 },
  },
  "helper": {
    bronze: { src: "/illustrations/draft/badges/helper-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/helper-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/helper-gold.svg", width: 120, height: 140 },
  },
  "teammate": {
    bronze: { src: "/illustrations/draft/badges/teammate-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/teammate-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/teammate-gold.svg", width: 120, height: 140 },
  },
  "creative": {
    bronze: { src: "/illustrations/draft/badges/creative-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/creative-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/creative-gold.svg", width: 120, height: 140 },
  },
  "problem-solver": {
    bronze: { src: "/illustrations/draft/badges/problem-solver-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/problem-solver-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/problem-solver-gold.svg", width: 120, height: 140 },
  },
  "finisher": {
    bronze: { src: "/illustrations/draft/badges/finisher-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/finisher-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/finisher-gold.svg", width: 120, height: 140 },
  },
  "pathfinder": {
    bronze: { src: "/illustrations/draft/badges/pathfinder-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/pathfinder-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/pathfinder-gold.svg", width: 120, height: 140 },
  },
  "bright-start": {
    bronze: { src: "/illustrations/draft/badges/bright-start-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/bright-start-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/bright-start-gold.svg", width: 120, height: 140 },
  },
  "patient": {
    bronze: { src: "/illustrations/draft/badges/patient-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/patient-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/patient-gold.svg", width: 120, height: 140 },
  },
  "mindful": {
    bronze: { src: "/illustrations/draft/badges/mindful-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/mindful-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/mindful-gold.svg", width: 120, height: 140 },
  },
  "dreamer": {
    bronze: { src: "/illustrations/draft/badges/dreamer-bronze.svg", width: 120, height: 140 },
    silver: { src: "/illustrations/draft/badges/dreamer-silver.svg", width: 120, height: 140 },
    gold: { src: "/illustrations/draft/badges/dreamer-gold.svg", width: 120, height: 140 },
  },
};

/** Default tier for consumers that have not selected a rank yet. */
export const BADGE_ASSETS = {
  "collector": BADGE_TIER_ASSETS["collector"].bronze,
  "retry": BADGE_TIER_ASSETS["retry"].bronze,
  "homework": BADGE_TIER_ASSETS["homework"].bronze,
  "voice": BADGE_TIER_ASSETS["voice"].bronze,
  "steady": BADGE_TIER_ASSETS["steady"].bronze,
  "curious": BADGE_TIER_ASSETS["curious"].bronze,
  "listener": BADGE_TIER_ASSETS["listener"].bronze,
  "reader": BADGE_TIER_ASSETS["reader"].bronze,
  "writer": BADGE_TIER_ASSETS["writer"].bronze,
  "storyteller": BADGE_TIER_ASSETS["storyteller"].bronze,
  "spelling": BADGE_TIER_ASSETS["spelling"].bronze,
  "grammar": BADGE_TIER_ASSETS["grammar"].bronze,
  "pronunciation": BADGE_TIER_ASSETS["pronunciation"].bronze,
  "explorer": BADGE_TIER_ASSETS["explorer"].bronze,
  "focus": BADGE_TIER_ASSETS["focus"].bronze,
  "planner": BADGE_TIER_ASSETS["planner"].bronze,
  "prepared": BADGE_TIER_ASSETS["prepared"].bronze,
  "reviewer": BADGE_TIER_ASSETS["reviewer"].bronze,
  "improver": BADGE_TIER_ASSETS["improver"].bronze,
  "brave": BADGE_TIER_ASSETS["brave"].bronze,
  "helper": BADGE_TIER_ASSETS["helper"].bronze,
  "teammate": BADGE_TIER_ASSETS["teammate"].bronze,
  "creative": BADGE_TIER_ASSETS["creative"].bronze,
  "problem-solver": BADGE_TIER_ASSETS["problem-solver"].bronze,
  "finisher": BADGE_TIER_ASSETS["finisher"].bronze,
  "pathfinder": BADGE_TIER_ASSETS["pathfinder"].bronze,
  "bright-start": BADGE_TIER_ASSETS["bright-start"].bronze,
  "patient": BADGE_TIER_ASSETS["patient"].bronze,
  "mindful": BADGE_TIER_ASSETS["mindful"].bronze,
  "dreamer": BADGE_TIER_ASSETS["dreamer"].bronze,
} satisfies Record<BadgeAssetName, { src: string; width: number; height: number }>;

export const MASCOT_NAMES: readonly MascotName[] = [
  "mimi",
  "bobo",
  "pipi",
  "lulu",
  "fifi",
  "coco",
] as const;

export const EFFECT_ASSETS: Record<
  EffectAssetName,
  { src: string; width: number; height: number; durationMs: number }
> = {
  sparkles: { src: "/illustrations/draft/effects/sparkles.svg", width: 240, height: 240, durationMs: 1200 },
  confetti: { src: "/illustrations/draft/effects/confetti.svg", width: 240, height: 240, durationMs: 1200 },
  hearts: { src: "/illustrations/draft/effects/hearts.svg", width: 240, height: 240, durationMs: 1200 },
  "cloud-puff": { src: "/illustrations/draft/effects/cloud-puff.svg", width: 240, height: 150, durationMs: 1200 },
  "motion-lines": { src: "/illustrations/draft/effects/motion-lines.svg", width: 240, height: 240, durationMs: 1200 },
  footprints: { src: "/illustrations/draft/effects/footprints.svg", width: 240, height: 240, durationMs: 1200 },
  "reward-burst": { src: "/illustrations/draft/effects/reward-burst.svg", width: 240, height: 240, durationMs: 1200 },
  "speech-bubble": { src: "/illustrations/draft/effects/speech-bubble.svg", width: 240, height: 180, durationMs: 1200 },
  "streak-flame": { src: "/illustrations/draft/effects/streak-flame.svg", width: 120, height: 150, durationMs: 1200 },
};

export const ADVENTURE_ILLUSTRATIONS: Record<
  AdventureIllustrationName,
  { src: string; width: number; height: number }
> = {
  "mountain-desktop": { src: "/illustrations/draft/adventure/mountain-desktop.svg", width: 1000, height: 700 },
  "mountain-mobile": { src: "/illustrations/draft/adventure/mountain-mobile.svg", width: 480, height: 640 },
  camp: { src: "/illustrations/draft/adventure/camp.svg", width: 160, height: 160 },
  summit: { src: "/illustrations/draft/adventure/summit.svg", width: 160, height: 160 },
};

/**
 * Resolves the SVG asset path for a draft mascot from Codex's asset kit (`D-18` pending).
 * Backward compatible with `variant = "draft"` (`<name>-draft.svg`).
 */
export function resolveMascotSrc({
  name,
  variant = "draft",
  pose = "welcome",
}: {
  name: MascotName;
  variant?: MascotVariant;
  pose?: MimiPose;
}): string {
  if (name === "mimi" && pose !== "welcome") {
    return variant === "draft"
      ? `/characters/draft/mimi-${pose}.svg`
      : `/characters/draft/mimi-${pose}-${variant}.svg`;
  }
  return `/characters/draft/${name}-${variant}.svg`;
}
