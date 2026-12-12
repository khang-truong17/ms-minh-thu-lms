import assert from "node:assert/strict";
import { test } from "node:test";
import { moveItem, moveItemByOffset } from "./reorder.logic.ts";

test("moveItem reorders immutably", () => {
  const original = ["a", "b", "c", "d"];
  assert.deepEqual(moveItem(original, 0, 2), ["b", "c", "a", "d"]);
  assert.deepEqual(moveItem(original, 3, 1), ["a", "d", "b", "c"]);
  assert.deepEqual(original, ["a", "b", "c", "d"]);
});

test("moveItem ignores out-of-bounds or no-op moves", () => {
  const original = ["a", "b", "c"];
  assert.deepEqual(moveItem(original, -1, 1), original);
  assert.deepEqual(moveItem(original, 0, 5), original);
  assert.deepEqual(moveItem(original, 1, 1), original);
});

test("moveItemByOffset supports keyboard up (-1) and down (+1)", () => {
  const original = ["first", "second", "third"];
  assert.deepEqual(moveItemByOffset(original, 1, -1), ["second", "first", "third"]);
  assert.deepEqual(moveItemByOffset(original, 1, 1), ["first", "third", "second"]);
  assert.deepEqual(moveItemByOffset(original, 0, -1), original);
  assert.deepEqual(moveItemByOffset(original, 2, 1), original);
});
