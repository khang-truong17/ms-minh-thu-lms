import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";
import {
  STAGGER_DEFAULTS,
  computeStaggerDelay,
  getStaggerStyle,
  getWordRevealDelays,
} from "./stagger.ts";

test("computeStaggerDelay computes bounded stagger in ms", () => {
  assert.equal(computeStaggerDelay(0), 0);
  assert.equal(computeStaggerDelay(1), STAGGER_DEFAULTS.stepMs);
  assert.equal(computeStaggerDelay(3), 120);
  assert.equal(computeStaggerDelay(-5), 0);
  assert.equal(computeStaggerDelay(Number.NaN), 0);
});

test("computeStaggerDelay caps by maxItems and maxTotalMs", () => {
  assert.equal(computeStaggerDelay(10), 280);
  assert.equal(computeStaggerDelay(10, { maxItems: 20, maxTotalMs: 300 }), 300);
  assert.equal(computeStaggerDelay(2, { baseDelayMs: 150, stepMs: 110, maxTotalMs: 500 }), 370);
});

test("getStaggerStyle returns CSS variable and delay properties", () => {
  assert.deepEqual(getStaggerStyle(2), {
    "--motion-delay": "80ms",
    transitionDelay: "80ms",
    animationDelay: "80ms",
  });
});

test("getWordRevealDelays splits text and assigns bounded delays", () => {
  assert.deepEqual(getWordRevealDelays("   "), []);
  assert.deepEqual(getWordRevealDelays("English  Learning   World", { baseDelayMs: 150, stepMs: 110, maxTotalMs: 400 }), [
    { word: "English", delayMs: 150 },
    { word: "Learning", delayMs: 260 },
    { word: "World", delayMs: 370 },
  ]);
});

test("tokens.css contains expanded motion tokens from tokens.json", () => {
  const root = process.cwd();
  const tokensCss = readFileSync(resolve(root, "src/shared/design-system/tokens.css"), "utf8");
  const requiredVars = [
    "--duration-stagger: 40ms;",
    "--duration-micro: 80ms;",
    "--duration-quick: 150ms;",
    "--duration-enter: 250ms;",
    "--duration-exit: 150ms;",
    "--duration-hero-word: 700ms;",
    "--duration-hero-scene: 1400ms;",
    "--distance-micro: 4px;",
    "--distance-base: 8px;",
    "--distance-medium: 12px;",
    "--scale-large: 0.96;",
    "--scale-hero-scene-from: 1.12;",
    "--ease-standard: cubic-bezier(0.22, 1, 0.36, 1);",
    "--ease-enter: cubic-bezier(0.22, 1, 0.36, 1);",
    "--ease-exit: cubic-bezier(0.4, 0, 1, 1);",
    "--ease-bounce-soft: cubic-bezier(0.34, 1.56, 0.64, 1);",
    "--ease-bounce-strong: cubic-bezier(0.34, 3.85, 0.64, 1);",
    "--ease-hero: cubic-bezier(0.44, 0, 0.15, 1);",
    "--stagger-step: 40ms;",
    "--stagger-max-total: 300ms;",
  ];
  for (const decl of requiredVars) {
    assert.ok(tokensCss.includes(decl), `Missing declaration in tokens.css: ${decl}`);
  }
});

test("motion.module.css uses only compositor-friendly properties and respects reduced motion", () => {
  const root = process.cwd();
  const css = readFileSync(resolve(root, "src/shared/motion/motion.module.css"), "utf8");
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.doesNotMatch(css, /transition:\s*all\b/);
  assert.doesNotMatch(css, /\b(width|height|top|left)\s*:/);
});
