import assert from "node:assert/strict";
import { test } from "node:test";
import { TESTIMONIALS } from "../testimonials.ts";
import { testimonialsForProgram } from "./programTestimonials.ts";

test("testimonialsForProgram returns only IELTS testimonial for ielts", () => {
  const res = testimonialsForProgram("ielts", TESTIMONIALS);
  assert.equal(res.length, 1);
  assert.equal(res[0].id, "fb-ielts");
  assert.equal(res[0].context, "Lớp IELTS");
});

test("testimonialsForProgram returns empty for kids and secondary when no matching context exists", () => {
  assert.deepEqual(testimonialsForProgram("kids", TESTIMONIALS), []);
  assert.deepEqual(testimonialsForProgram("secondary", TESTIMONIALS), []);
});
