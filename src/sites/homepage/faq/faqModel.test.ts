import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { FAQS } from "../mock.ts";
import { foldVi, searchFaqs } from "./faqModel.ts";

test("foldVi drops tone marks and đ", () => {
  assert.equal(foldVi("  Học  PHÍ đóng "), "hoc phi dong");
});

test("searchFaqs: unaccented words match, question hits first, empty query = all", () => {
  const items = [
    { question: "Lớp học ở đâu?", answer: "Xã An Phước." },
    { question: "Thanh toán ra sao?", answer: "Học phí đóng theo tháng." },
    { question: "Học phí gồm những gì?", answer: "Tài liệu." },
  ];
  assert.deepEqual(searchFaqs(items, "hoc phi").map((i) => i.question), ["Học phí gồm những gì?", "Thanh toán ra sao?"]);
  assert.equal(searchFaqs(items, "  ").length, 3);
  assert.equal(searchFaqs(items, "hoc zzz").length, 0);
});

test("FAQS: unique ids, every category used, every link points at a real page", () => {
  assert.equal(new Set(FAQS.map((f) => f.id)).size, FAQS.length);
  assert.equal(new Set(FAQS.map((f) => f.category)).size, 4);
  for (const f of FAQS) {
    for (const l of f.links ?? []) {
      const path = l.href.split(/[?#]/)[0];
      assert.ok(existsSync(`src/app/(homepage)${path === "/" ? "" : path}/page.tsx`), `${f.id}: ${l.href}`);
    }
  }
});
