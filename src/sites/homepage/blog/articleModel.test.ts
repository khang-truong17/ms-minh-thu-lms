import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { ARTICLES } from "../mock.ts";
import {
  articleAssetPaths,
  formatArticleDate,
  formatDuration,
  headingId,
  relatedArticles,
  tableOfContents,
} from "./articleModel.ts";

test("headingId strips Vietnamese marks and đ", () => {
  assert.equal(headingId("Sau buổi kiểm tra"), "sau-buoi-kiem-tra");
  assert.equal(headingId("Đọc & Viết — phần 2?"), "doc-viet-phan-2");
});

test("tableOfContents makes duplicate ids unique in order", () => {
  const toc = tableOfContents([
    { type: "h2", text: "Ôn tập" },
    { type: "p", text: "x" },
    { type: "h2", text: "Ôn tập" },
  ]);
  assert.deepEqual(toc.map((e) => e.id), ["on-tap", "on-tap-2"]);
});

test("relatedArticles: same category first, then newest, never itself", () => {
  const a = { slug: "a", category: "X", publishedAt: "2026-01-01", published: true };
  const b = { slug: "b", category: "Y", publishedAt: "2026-03-01", published: true };
  const c = { slug: "c", category: "X", publishedAt: "2026-02-01", published: true };
  const d = { slug: "d", category: "X", publishedAt: "2026-04-01", published: false };
  assert.deepEqual(relatedArticles(a, [a, b, c, d]).map((x) => x.slug), ["c", "b"]);
});

test("formatArticleDate and formatDuration", () => {
  assert.equal(formatArticleDate("2026-12-01", "vi"), "1 tháng 12, 2026");
  assert.equal(formatArticleDate("2026-12-01", "en"), "1 December 2026");
  assert.equal(formatDuration(24), "0:24");
  assert.equal(formatDuration(75), "1:15");
});

test("every image, video, caption track and file an article uses exists in public/", () => {
  const missing = ARTICLES.flatMap((a) => articleAssetPaths(a.body, a.cover)).filter(
    (p) => !existsSync(join("public", p)),
  );
  assert.deepEqual(missing, []);
});
