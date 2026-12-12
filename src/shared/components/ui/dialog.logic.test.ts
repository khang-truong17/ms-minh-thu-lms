import assert from "node:assert/strict";
import { test } from "node:test";
import { FOCUSABLE_SELECTOR, getWrappedFocusIndex } from "./dialog.logic.ts";

test("getWrappedFocusIndex wraps forward and backward inside focus trap", () => {
  assert.equal(getWrappedFocusIndex(3, 0, false), 1);
  assert.equal(getWrappedFocusIndex(3, 2, false), 0);
  assert.equal(getWrappedFocusIndex(3, 0, true), 2);
  assert.equal(getWrappedFocusIndex(3, 2, true), 1);
});

test("getWrappedFocusIndex handles empty or out-of-range focus", () => {
  assert.equal(getWrappedFocusIndex(0, 0, false), -1);
  assert.equal(getWrappedFocusIndex(3, -1, false), 0);
  assert.equal(getWrappedFocusIndex(3, -1, true), 2);
});

test("FOCUSABLE_SELECTOR excludes disabled and hidden inputs", () => {
  assert.match(FOCUSABLE_SELECTOR, /button:not\(\[disabled\]\)/);
  assert.match(FOCUSABLE_SELECTOR, /input:not\(\[disabled\]\):not\(\[type="hidden"\]\)/);
});
