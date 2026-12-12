import assert from "node:assert/strict";
import test from "node:test";
import { fold, searchEntries, type SearchEntry } from "./searchIndex.ts";

const E: SearchEntry[] = [
  { kind: "PAGE", label: "Học phí & REVIEW", href: "/studio/tuition" },
  { kind: "STUDENT", label: "Trần Đức Mạnh", sub: "HS-01 · KIDS-02", href: "/studio/students" },
  { kind: "CLASS", label: "KIDS-02 · Starters", href: "/studio/classes/c1" },
];

test("fold drops tone marks and đ", () => {
  assert.equal(fold("Trần Đức Mạnh"), "tran duc manh");
});

test("search is accent-insensitive, needs every word, ranks prefix first", () => {
  assert.deepEqual(searchEntries(E, "tran duc").map((e) => e.href), ["/studio/students"]);
  assert.deepEqual(searchEntries(E, "hoc phi").map((e) => e.href), ["/studio/tuition"]);
  assert.deepEqual(searchEntries(E, "kids").map((e) => e.kind), ["CLASS", "STUDENT"]);
  assert.deepEqual(searchEntries(E, "kids xyz"), []);
  assert.deepEqual(searchEntries(E, "   "), []);
});
