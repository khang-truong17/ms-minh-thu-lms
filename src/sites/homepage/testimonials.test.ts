import assert from "node:assert/strict";
import test from "node:test";
import { TESTIMONIALS, getPublishableTestimonials, type Testimonial } from "./testimonials.ts";

test("testimonials: only consented, pull line must be verbatim from the quote, no names", () => {
  const base = TESTIMONIALS[0];
  assert.equal(getPublishableTestimonials([{ ...base, consent: { ...base.consent, publish: false } }]).length, 0);
  assert.equal(getPublishableTestimonials([{ ...base, pull: "câu không có trong lời nhận xét" } as Testimonial]).length, 0);
  assert.equal(getPublishableTestimonials(TESTIMONIALS).length, TESTIMONIALS.length);
  assert.equal(new Set(TESTIMONIALS.map((t) => t.id)).size, TESTIMONIALS.length);
  // names seen in the source screenshots must never leak into the site; base64 keeps them out of the public repo text
  const banned = new RegExp(Buffer.from("QW1iZXJ8WeG6v258VGjGoXxIdeG7s25o", "base64").toString("utf8"));
  for (const t of TESTIMONIALS) assert.doesNotMatch(t.quote, banned);
});
