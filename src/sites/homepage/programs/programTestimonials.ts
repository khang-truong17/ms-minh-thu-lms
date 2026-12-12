// T-080: pure filter for program-specific testimonials. Quotes stay verbatim in Vietnamese (lang="vi").
import type { ProgramSlug } from "../mock";
import { getPublishableTestimonials, type Testimonial } from "../testimonials.ts";

const PROGRAM_CONTEXTS: Readonly<Record<ProgramSlug, readonly string[]>> = {
  kids: [],
  secondary: [],
  ielts: ["Lớp IELTS"],
};

export function testimonialsForProgram(
  slug: ProgramSlug,
  items: readonly Testimonial[],
): Testimonial[] {
  const allowed = PROGRAM_CONTEXTS[slug];
  if (allowed.length === 0) return [];
  return getPublishableTestimonials(items).filter(
    (item) => Boolean(item.context && allowed.includes(item.context)),
  );
}
