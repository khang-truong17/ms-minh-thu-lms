import assert from "node:assert/strict";
import { test } from "node:test";
import {
  clampSeekTime,
  clampVolume,
  formatMediaTime,
  isSignedUrlExpired,
  resolveMediaKeyAction,
} from "./mediaPlayerLogic.ts";

test("formatMediaTime formats seconds, minutes, and hours", () => {
  assert.equal(formatMediaTime(0), "0:00");
  assert.equal(formatMediaTime(65), "1:05");
  assert.equal(formatMediaTime(3661), "1:01:01");
  assert.equal(formatMediaTime(-5), "0:00");
});

test("clampSeekTime and clampVolume stay within bounds", () => {
  assert.equal(clampSeekTime(-10, 120), 0);
  assert.equal(clampSeekTime(150, 120), 120);
  assert.equal(clampSeekTime(42, 120), 42);
  assert.equal(clampVolume(1.4), 1);
  assert.equal(clampVolume(-0.2), 0);
  assert.equal(clampVolume(0.55), 0.55);
});

test("isSignedUrlExpired detects expired or near-expiry signed URLs", () => {
  const now = Date.parse("2026-12-08T10:00:00Z");
  assert.equal(isSignedUrlExpired(undefined, now), false);
  assert.equal(isSignedUrlExpired("2026-12-08T09:59:00Z", now), true);
  assert.equal(isSignedUrlExpired("2026-12-08T10:00:03Z", now, 5000), true);
  assert.equal(isSignedUrlExpired("2026-12-08T10:05:00Z", now, 5000), false);
});

test("resolveMediaKeyAction maps keyboard shortcuts", () => {
  assert.deepEqual(resolveMediaKeyAction(" "), { type: "toggle_play" });
  assert.deepEqual(resolveMediaKeyAction("ArrowRight"), { type: "seek_delta", deltaSeconds: 5 });
  assert.deepEqual(resolveMediaKeyAction("ArrowLeft"), { type: "seek_delta", deltaSeconds: -5 });
  assert.deepEqual(resolveMediaKeyAction("m"), { type: "toggle_mute" });
  assert.equal(resolveMediaKeyAction("q"), null);
});
