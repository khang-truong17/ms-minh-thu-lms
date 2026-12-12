import assert from "node:assert/strict";
import test from "node:test";
import { ACHIEVEMENT_STATS, formatStat, getVerifiedAchievements, PRODUCT_STATS } from "./statsData.ts";

test("only owner-given achievement numbers ship (D-01, D-31)", () => {
  assert.deepEqual(getVerifiedAchievements(ACHIEVEMENT_STATS).map((s) => `${s.value}${s.suffix ?? ""}`), ["4", "7.0"]);
  assert.equal(
    getVerifiedAchievements([
      { id: "a", value: 10, label: "a", verifiedOn: "2026-12-08" },
      { id: "b", value: 99, label: "b" },
      { id: "c", value: Number.NaN, label: "c", verifiedOn: "2026-12-08" },
    ]).map((s) => s.id).join(),
    "a",
  );
});

test("product stats match the product (3 worlds, 4 skills, 6 mascots)", () => {
  assert.deepEqual(PRODUCT_STATS.map((s) => s.value), [3, 4, 6]);
});

test("Vietnamese number format", () => {
  assert.equal(formatStat(25856), "25.856");
  assert.equal(formatStat(3), "3");
  assert.equal(formatStat(7.5), "7,5");
});
