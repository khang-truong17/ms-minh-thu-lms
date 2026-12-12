import assert from "node:assert/strict";
import test from "node:test";
import { ABOUT_HERO, CLASS_DAY_STEPS, getAboutPhoto, getFeaturedTestimonial, TEACHER_STORY } from "./aboutData.ts";

test("every /about photo is a consented class photo", () => {
  for (const id of [ABOUT_HERO.photoId, ...CLASS_DAY_STEPS.map((s) => s.photoId)]) {
    assert.ok(getAboutPhoto(id), `photo ${id} must exist and be publishable`);
  }
});

test("featured quote is a publishable testimonial with a verbatim pull line", () => {
  const f = getFeaturedTestimonial();
  assert.ok(f?.pull && f.quote.includes(f.pull));
});

test("the team does not write cô Thư's story for her (D-53)", () => {
  assert.equal(TEACHER_STORY.length, 0);
});
