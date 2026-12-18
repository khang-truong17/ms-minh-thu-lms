import type { ProgramSlug } from "../mock";

export const PROGRAM_ART: Readonly<Record<ProgramSlug, { day: string; evening: string }>> = {
  kids: {
    day: "/illustrations/storybook/programs/kids-day.webp",
    evening: "/illustrations/storybook/programs/kids-evening.webp",
  },
  secondary: {
    day: "/illustrations/storybook/programs/secondary-day.webp",
    evening: "/illustrations/storybook/programs/secondary-evening.webp",
  },
  ielts: {
    day: "/illustrations/storybook/programs/ielts-day.webp",
    evening: "/illustrations/storybook/programs/ielts-evening.webp",
  },
};
