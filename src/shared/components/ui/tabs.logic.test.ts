import assert from "node:assert/strict";
import { test } from "node:test";
import { getNextTabIndex, type TabLogicItem } from "./tabs.logic.ts";

const items: TabLogicItem[] = [
  { value: "overview" },
  { value: "schedule", disabled: true },
  { value: "tuition" },
  { value: "faq" },
];

test("getNextTabIndex moves right and skips disabled tabs", () => {
  assert.equal(getNextTabIndex(items, 0, "ArrowRight"), 2);
  assert.equal(getNextTabIndex(items, 2, "ArrowRight"), 3);
  assert.equal(getNextTabIndex(items, 3, "ArrowRight"), 0);
});

test("getNextTabIndex moves left, wraps, and skips disabled tabs", () => {
  assert.equal(getNextTabIndex(items, 2, "ArrowLeft"), 0);
  assert.equal(getNextTabIndex(items, 0, "ArrowLeft"), 3);
});

test("getNextTabIndex handles Home and End", () => {
  assert.equal(getNextTabIndex(items, 3, "Home"), 0);
  assert.equal(getNextTabIndex(items, 0, "End"), 3);
  assert.equal(getNextTabIndex([{ value: "a", disabled: true }, { value: "b" }], 1, "Home"), 1);
  assert.equal(getNextTabIndex([{ value: "a" }, { value: "b", disabled: true }], 0, "End"), 0);
});

test("getNextTabIndex supports vertical orientation and ignores unrelated keys", () => {
  assert.equal(getNextTabIndex(items, 0, "ArrowDown", "vertical"), 2);
  assert.equal(getNextTabIndex(items, 2, "ArrowUp", "vertical"), 0);
  assert.equal(getNextTabIndex(items, 2, "Enter"), 2);
  assert.equal(getNextTabIndex([], 0, "ArrowRight"), -1);
});
