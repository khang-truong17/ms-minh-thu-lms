import assert from "node:assert/strict";
import { test } from "node:test";
import { nextSortState, sortRows } from "./datatable.logic.ts";

test("nextSortState cycles asc -> desc -> null", () => {
  const s1 = nextSortState(null, "name");
  assert.deepEqual(s1, { key: "name", direction: "asc" });

  const s2 = nextSortState(s1, "name");
  assert.deepEqual(s2, { key: "name", direction: "desc" });

  const s3 = nextSortState(s2, "name");
  assert.equal(s3, null);

  const s4 = nextSortState(s1, "score");
  assert.deepEqual(s4, { key: "score", direction: "asc" });
});

test("sortRows sorts numbers and Vietnamese strings without mutating input", () => {
  const rows = [
    { id: 1, name: "Bình", score: 8 },
    { id: 2, name: "An", score: 10 },
    { id: 3, name: "Châu", score: 6 },
  ];

  const byScoreAsc = sortRows(rows, { key: "score", direction: "asc" }, (r) => r.score);
  assert.deepEqual(
    byScoreAsc.map((r) => r.id),
    [3, 1, 2],
  );

  const byNameDesc = sortRows(rows, { key: "name", direction: "desc" }, (r) => r.name);
  assert.deepEqual(
    byNameDesc.map((r) => r.name),
    ["Châu", "Bình", "An"],
  );

  assert.deepEqual(
    rows.map((r) => r.id),
    [1, 2, 3],
  );
});
