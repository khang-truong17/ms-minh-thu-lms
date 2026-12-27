import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { HERO_SLIDES, parsePreviewDate, pickHeroSlides, stepIndex, vietnamToday, type HeroSlide } from "./heroSlides.ts";

const ids = (s: HeroSlide[]) => s.map((x) => x.id);

test("holiday slide is shown first inside its window, evergreen after", () => {
  assert.deepEqual(ids(pickHeroSlides(HERO_SLIDES, "2026-12-08")), ["christmas-2026", "brand", "play", "consult"]);
  assert.deepEqual(ids(pickHeroSlides(HERO_SLIDES, "2027-02-06")), ["tet-2027", "brand", "play", "consult"]);
});

test("window bounds are inclusive and slides disappear after the event", () => {
  assert.equal(pickHeroSlides(HERO_SLIDES, "2026-12-01")[0].id, "christmas-2026");
  assert.equal(pickHeroSlides(HERO_SLIDES, "2026-12-26")[0].id, "christmas-2026");
  assert.deepEqual(ids(pickHeroSlides(HERO_SLIDES, "2026-12-27")), ["brand", "play", "consult"]);
});

test("no date (loading/fallback) shows evergreen only", () => {
  assert.deepEqual(ids(pickHeroSlides(HERO_SLIDES, null)), ["brand", "play", "consult"]);
});

test("every slide is well formed and its hero photo exists in public/", () => {
  assert.equal(new Set(HERO_SLIDES.map((s) => s.id)).size, HERO_SLIDES.length);
  for (const s of HERO_SLIDES) {
    assert.equal(Boolean(s.startsOn), Boolean(s.endsOn), s.id);
    if (s.startsOn) assert.ok(s.startsOn <= s.endsOn!, s.id);
    assert.ok(/^[^*]*(\*[^*]+\*[^*]*)?$/.test(s.title), `${s.id}: at most one *highlight* pair`);
    assert.ok(s.photo.src.startsWith("/illustrations/photo/hero/"), s.id);
    assert.ok(s.photo.alt.trim().length > 0, s.id);
    assert.ok(existsSync(join("public", s.photo.src)), `missing photo for ${s.id}: ${s.photo.src}`);
    if (s.photo.mobileSrc) assert.ok(existsSync(join("public", s.photo.mobileSrc)), `missing mobile photo for ${s.id}: ${s.photo.mobileSrc}`);
  }
});

test("preview date accepts only real YYYY-MM-DD dates", () => {
  assert.equal(parsePreviewDate("2027-02-06"), "2027-02-06");
  assert.equal(parsePreviewDate(["2026-11-20"]), "2026-11-20");
  assert.equal(parsePreviewDate("2027-02-30"), null);
  assert.equal(parsePreviewDate("tomorrow"), null);
  assert.equal(parsePreviewDate(undefined), null);
});

test("vietnamToday uses UTC+7 and stepIndex wraps", () => {
  assert.equal(vietnamToday(new Date("2026-12-08T18:00:00Z")), "2026-12-09");
  assert.equal(stepIndex(0, -1, 4), 3);
  assert.equal(stepIndex(3, 1, 4), 0);
  assert.equal(stepIndex(0, 1, 0), 0);
});
