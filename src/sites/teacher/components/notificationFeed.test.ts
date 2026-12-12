import assert from "node:assert/strict";
import test from "node:test";
import { buildFeed, minutesAgo, pendingByHref, relativeTime } from "./notificationFeed.ts";

test("feed is newest first and splits action items from sent notices", () => {
  const feed = buildFeed();
  assert.ok(feed.length > 0);
  for (let i = 1; i < feed.length; i++) assert.ok(feed[i - 1].at >= feed[i].at);
  assert.ok(feed.some((f) => f.important));
  assert.ok(feed.filter((f) => f.kind === "SENT").every((f) => !f.important));
  assert.equal(new Set(feed.map((f) => f.id)).size, feed.length);
});

test("relative time buckets", () => {
  const SAMPLE_NOW = "2026-12-08 18:00";
  assert.equal(minutesAgo("2026-12-08 17:40", SAMPLE_NOW), 20);
  assert.equal(minutesAgo("2026-12-06 09:30", SAMPLE_NOW), 2 * 24 * 60 + 8 * 60 + 30);
  assert.deepEqual(relativeTime(0), { text: "Vừa xong", vars: {} });
  assert.deepEqual(relativeTime(20), { text: "{n} phút trước", vars: { n: 20 } });
  assert.deepEqual(relativeTime(150), { text: "{n} giờ trước", vars: { n: 2 } });
  assert.deepEqual(relativeTime(3 * 24 * 60), { text: "{n} ngày trước", vars: { n: 3 } });
});

test("sidebar counts equal the important items in the bell", () => {
  const feed = buildFeed();
  const counts = pendingByHref(feed);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  assert.equal(total, feed.filter((f) => f.important).length);
});
