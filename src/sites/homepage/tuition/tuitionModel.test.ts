import assert from "node:assert/strict";
import test from "node:test";
import { TUITION_PLANS } from "../mock.ts";
import { formatVnd, fromPerLesson, groupByProgram, perLesson, scenarios, splitIncludes } from "./tuitionModel.ts";

const plan = (id: string) => TUITION_PLANS.find((p) => p.id === id)!;

test("VND formatting and per-lesson cost", () => {
  assert.equal(formatVnd(1_600_000), "1.600.000 đ");
  assert.equal(perLesson(plan("plan-kids-offline")), 200_000);
  assert.equal(perLesson(plan("plan-kids-online")), 175_000);
  assert.equal(perLesson(plan("plan-ielts-online")), 200_000);
  assert.equal(perLesson(plan("plan-1on1")), null);
});

test("sample label and numeric fee agree", () => {
  for (const p of TUITION_PLANS) {
    assert.match(p.feeLabel, /\(mẫu\)/, p.id);
    if (p.feeVnd != null) assert.ok(p.feeLabel.replace(/\./g, "").includes(String(p.feeVnd)), p.id);
  }
});

test("scenarios: monthly gets 1 and 3 months, course gets 1, quoted gets none", () => {
  assert.deepEqual(scenarios(plan("plan-kids-offline")).map((s) => [s.span, s.lessons, s.total]), [
    ["1 tháng", 8, 1_600_000],
    ["3 tháng", 24, 4_800_000],
  ]);
  assert.equal(scenarios(plan("plan-ielts-online")).length, 1);
  assert.equal(scenarios(plan("plan-1on1")).length, 0);
});

test("program groups: 1–1 separate, Offline before Online", () => {
  const g = groupByProgram(TUITION_PLANS);
  assert.deepEqual(g.map((x) => x.program), ["kids", "secondary", "ielts", "one-to-one"]);
  assert.deepEqual(g[0].plans.map((p) => p.format), ["Offline", "Online"]);
  assert.equal(fromPerLesson(g[0].plans), 175_000);
});

test("shared benefits are pulled out once", () => {
  const { shared, own } = splitIncludes(groupByProgram(TUITION_PLANS)[0].plans);
  assert.deepEqual(shared, ["Báo cáo tiến độ cho phụ huynh"]);
  assert.equal(own.get("plan-kids-offline")!.length, 2);
});
