import assert from "node:assert/strict";
import test from "node:test";
import { boardWithTry, rankWeekly, SAMPLE_LEADERS, TRY_ENTRY } from "./leaderboardData.ts";

test("rankWeekly: most stars first, ties share a rank and sort by name", () => {
  const r = rankWeekly([
    { id: "a", name: "Bé Dâu", avatar: "fifi", stars: 10 },
    { id: "b", name: "Bé An", avatar: "mimi", stars: 20 },
    { id: "c", name: "Bé Cún", avatar: "bobo", stars: 10 },
    { id: "d", name: "Bé Gạo", avatar: "pipi", stars: 5 },
  ]);
  assert.deepEqual(r.map((e) => [e.name, e.rank]), [["Bé An", 1], ["Bé Cún", 2], ["Bé Dâu", 2], ["Bé Gạo", 4]]);
});

test("rankWeekly: invalid star counts become 0 and input is not mutated", () => {
  const input = [
    { id: "a", name: "A", avatar: "mimi" as const, stars: Number.NaN },
    { id: "b", name: "B", avatar: "mimi" as const, stars: -4 },
    { id: "c", name: "C", avatar: "mimi" as const, stars: 3.7 },
  ];
  const r = rankWeekly(input);
  assert.deepEqual(r.map((e) => [e.name, e.stars, e.rank]), [["C", 3, 1], ["A", 0, 2], ["B", 0, 2]]);
  assert.ok(Number.isNaN(input[0].stars));
  assert.equal(rankWeekly([]).length, 0);
});

test("sample leaders are labelled as sample data", () => {
  assert.ok(SAMPLE_LEADERS.every((e) => e.name.includes("(mẫu)")));
});

test("boardWithTry: the visitor's child climbs as stars are added", () => {
  const rankOf = (stars: number) => boardWithTry(SAMPLE_LEADERS, stars).find((e) => e.id === TRY_ENTRY.id)?.rank;
  assert.equal(boardWithTry(SAMPLE_LEADERS, 0).length, SAMPLE_LEADERS.length + 1);
  assert.equal(rankOf(TRY_ENTRY.stars), SAMPLE_LEADERS.length + 1);
  assert.equal(rankOf(60), 1);
});
