import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import {
  ACHIEVEMENTS_SEED,
  ADVENTURE_STAGES,
  MASCOTS,
  PLAYGROUND_QUESTIONS,
  PROGRAM_WORLDS,
  SKILL_TABS,
  TEACHING_FORMATS,
  checkPlaygroundAnswer,
  getConsentedAchievements,
  parseLandingState,
} from "./landingData.ts";

test("landingData defines 6 DRAFT mascots, 3 programs, 4 skills, 4 adventure stages, and 3 formats", () => {
  assert.equal(MASCOTS.length, 6);
  assert.ok(MASCOTS.every((m) => m.isDraft && m.imageSrc.startsWith("/characters/draft/")));
  assert.equal(PROGRAM_WORLDS.length, 3);
  assert.equal(SKILL_TABS.length, 4);
  assert.equal(ADVENTURE_STAGES.length, 4);
  assert.equal(TEACHING_FORMATS.length, 3);
});

test("getConsentedAchievements hides unconsented items and returns empty when none consented (BR-PRO-005)", () => {
  assert.deepEqual(getConsentedAchievements(ACHIEVEMENTS_SEED), []);
  const mixed = [
    { id: "1", studentLabel: "HS A", program: "Kids", summary: "Tốt", hasConsent: false },
    { id: "2", studentLabel: "HS B", program: "IELTS", summary: "Đạt mục tiêu", hasConsent: true },
  ];
  const filtered = getConsentedAchievements(mixed);
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0]?.id, "2");
});

test("checkPlaygroundAnswer validates mock answers without external state", () => {
  const q1 = PLAYGROUND_QUESTIONS[0];
  assert.ok(q1);
  assert.equal(checkPlaygroundAnswer(q1, q1.correctOptionId), true);
  assert.equal(checkPlaygroundAnswer(q1, "wrong-option"), false);
});

test("parseLandingState parses ?state= safely", () => {
  assert.equal(parseLandingState(undefined), "default");
  assert.equal(parseLandingState("loading"), "loading");
  assert.equal(parseLandingState("empty"), "empty");
  assert.equal(parseLandingState("error"), "error");
  assert.equal(parseLandingState("forbidden"), "forbidden");
  assert.equal(parseLandingState("unknown"), "default");
  assert.equal(parseLandingState(["error"]), "error");
});

test("LandingRevealObserver guards dynamic gsap import behind prefersReducedMotion()", () => {
  const src = readFileSync(join(import.meta.dirname, "LandingRevealObserver.tsx"), "utf8");
  const reducedIdx = src.indexOf("prefersReducedMotion()");
  const importIdx = src.indexOf('import("gsap")');
  assert.ok(reducedIdx !== -1, "prefersReducedMotion() check must be present");
  assert.ok(importIdx !== -1, 'dynamic import("gsap") must be present');
  assert.ok(reducedIdx < importIdx, "prefersReducedMotion() must run before dynamic gsap import");
});

test("Landing.module.css contains zero hardcoded hex colors", () => {
  const css = readFileSync(join(import.meta.dirname, "Landing.module.css"), "utf8");
  const hexMatches = css.match(/#[0-9a-fA-F]{3,8}\b/g);
  assert.equal(hexMatches, null);
});
