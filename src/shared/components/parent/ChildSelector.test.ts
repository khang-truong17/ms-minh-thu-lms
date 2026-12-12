import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveChildSelectorMode, resolveSelectedChild } from "./childSelectorLogic.ts";

const CHILDREN = [
  { id: "c1", displayName: "Bé Bông", programLabel: "Kids Starters" },
  { id: "c2", displayName: "Minh Anh", programLabel: "Teen Movers" },
];

test("resolveChildSelectorMode distinguishes empty, single, and multi-child", () => {
  assert.equal(resolveChildSelectorMode([]), "empty");
  assert.equal(resolveChildSelectorMode([CHILDREN[0]]), "single");
  assert.equal(resolveChildSelectorMode(CHILDREN), "multi");
});

test("resolveSelectedChild falls back to first child when id is missing", () => {
  assert.equal(resolveSelectedChild([], "c1"), null);
  assert.equal(resolveSelectedChild(CHILDREN)?.id, "c1");
  assert.equal(resolveSelectedChild(CHILDREN, "c2")?.id, "c2");
  assert.equal(resolveSelectedChild(CHILDREN, "unknown")?.id, "c1");
});
