import assert from "node:assert/strict";
import test from "node:test";
import {
  CREDENTIALS,
  FEEDBACK,
  getPublishableFeedback,
  getPublishableCredentials,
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

test("shipped credentials and feedback are real, redacted material", () => {
  assert.equal(getPublishableCredentials(CREDENTIALS).length, CREDENTIALS.length);
  for (const c of CREDENTIALS) {
    assert.ok(c.image.src.startsWith("/images/credentials/") && c.image.alt.length > 40, c.id);
    // public page + public repo: birth date must always be covered on the scan
    assert.ok(c.covered?.includes("ngày sinh"), `${c.id}: date of birth covered`);
  }
  assert.equal(new Set(CREDENTIALS.map((c) => c.id)).size, CREDENTIALS.length);
  assert.equal(getPublishableFeedback(FEEDBACK).length, FEEDBACK.length);
  for (const f of FEEDBACK) assert.ok(f.redacted && f.image && f.image.alt.length > 20, f.id);
});

test("credentials need a provided scan with personal data covered (D-31)", () => {
  const items: Credential[] = [
    { id: "a", tab: "A", title: "A", issuer: "X", image: img, providedOn: "2026-12-13", covered: ["ngày sinh"] },
    { id: "b", tab: "B", title: "B", issuer: "X", image: img, providedOn: "2026-12-13" },
    { id: "c", tab: "C", title: "C", issuer: "X", image: img, covered: [] },
  ];
  assert.deepEqual(getPublishableCredentials(items).map((c) => c.id), ["a"]);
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
