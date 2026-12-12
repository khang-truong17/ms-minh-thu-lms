import assert from "node:assert/strict";
import test from "node:test";
import {
  CREDENTIALS,
  FEEDBACK,
  getPublishableFeedback,
  getVerifiedCredentials,
  isFeedbackPublishable,
  safeVerifyUrl,
  type Credential,
  type FeedbackItem,
} from "./trustData.ts";

// Test fixtures only: never rendered on the page.
const img = { src: "/x.png", width: 10, height: 10, alt: "x" };
const fb = (over: Partial<FeedbackItem>): FeedbackItem => ({
  id: "f",
  role: "parent",
  authorLabel: "Phụ huynh",
  image: img,
  redacted: true,
  consent: { guardian: true, child: "not-required" },
  ...over,
});

test("shipped lists start empty: no invented credentials or feedback", () => {
  assert.equal(CREDENTIALS.length, 0);
  assert.equal(getPublishableFeedback(FEEDBACK).length, FEEDBACK.length);
  for (const f of FEEDBACK) assert.ok(f.redacted && f.image && f.image.alt.length > 20, f.id);
});

test("only credentials checked against the original are shown (D-31)", () => {
  const items: Credential[] = [
    { id: "a", title: "A", issuer: "X", image: img, verifiedOn: "2026-12-10" },
    { id: "b", title: "B", issuer: "X", image: img },
  ];
  assert.deepEqual(getVerifiedCredentials(items).map((c) => c.id), ["a"]);
});

test("feedback needs guardian consent, child consent for students, and redacted images", () => {
  assert.equal(isFeedbackPublishable(fb({})), true);
  assert.equal(isFeedbackPublishable(fb({ consent: { guardian: false, child: "not-required" } })), false);
  assert.equal(isFeedbackPublishable(fb({ role: "student", consent: { guardian: true, child: false } })), false);
  assert.equal(isFeedbackPublishable(fb({ role: "student", consent: { guardian: true, child: true } })), true);
  assert.equal(isFeedbackPublishable(fb({ redacted: false })), false);
  assert.equal(isFeedbackPublishable(fb({ image: undefined, quote: undefined })), false);
  assert.equal(isFeedbackPublishable(fb({ image: undefined, quote: "Con tiến bộ", redacted: false })), true);
});

test("role filter", () => {
  const items = [fb({ id: "p" }), fb({ id: "s", role: "student", consent: { guardian: true, child: true } })];
  assert.deepEqual(getPublishableFeedback(items, "student").map((f) => f.id), ["s"]);
  assert.deepEqual(getPublishableFeedback(items).map((f) => f.id), ["p", "s"]);
});

test("verify links: https only", () => {
  assert.equal(safeVerifyUrl("https://verify.example.org/abc"), "https://verify.example.org/abc");
  assert.equal(safeVerifyUrl("http://verify.example.org"), null);
  assert.equal(safeVerifyUrl("javascript:alert(1)"), null);
  assert.equal(safeVerifyUrl("not a url"), null);
  assert.equal(safeVerifyUrl(undefined), null);
});
