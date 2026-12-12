import assert from "node:assert/strict";
import test from "node:test";
import { badgeProgress, classGoalProgress, weekState, weeklyStreak, type WeekRecord } from "./motivation.ts";

test("weekly streak: rest and short weeks pause, never reset", () => {
  const weeks: WeekRecord[] = [
    { label: "a", sessions: 2 },
    { label: "b", sessions: 0, rest: true },
    { label: "c", sessions: 1 },
    { label: "d", sessions: 2 },
    { label: "e", sessions: 0, current: true },
  ];
  assert.equal(weeklyStreak(weeks, 2), 2);
  assert.deepEqual(weeks.map((w) => weekState(w, 2)), ["done", "rest", "short", "done", "current"]);
  assert.equal(weeklyStreak([], 2), 0);
});

test("badge progress caps at target and ignores negatives", () => {
  const rule = { id: "x", title: "x", howTo: "x", metric: "words" as const, target: 10 };
  const base = { words: 0, speaking: 0, homework: 0, weeks: 0, questions: 0, retries: 0 };
  assert.deepEqual(badgeProgress(rule, { ...base, words: 14 }), { earned: true, current: 10, target: 10 });
  assert.deepEqual(badgeProgress(rule, { ...base, words: -3 }), { earned: false, current: 0, target: 10 });
});

test("class goal: percent, next milestone, clamping", () => {
  const goal = { className: "c", target: 600, collected: 438, members: 8, contributors: 7, milestones: [{ at: 200, reward: "a" }, { at: 400, reward: "b" }, { at: 600, reward: "c" }] };
  const p = classGoalProgress(goal);
  assert.equal(p.percent, 73);
  assert.equal(p.next?.reward, "c");
  assert.equal(p.reached.length, 2);
  assert.equal(classGoalProgress({ ...goal, collected: 900 }).percent, 100);
  assert.equal(classGoalProgress({ ...goal, collected: 900 }).next, null);
  assert.equal(classGoalProgress({ ...goal, target: 0 }).percent, 0);
});

test("badge collection: rules decide earned/progress, badges without a rule stay pending", async () => {
  const { badgeCollection, BADGE_COLLECTION, BADGE_RULES, SAMPLE_STATS } = await import("./motivation.ts");
  const all = badgeCollection(BADGE_RULES, SAMPLE_STATS);
  assert.equal(all.length, 30);
  assert.equal(new Set(BADGE_COLLECTION.map((b) => b.id)).size, 30);
  for (const r of BADGE_RULES) assert.ok(BADGE_COLLECTION.some((b) => b.id === r.id), `rule ${r.id} missing from collection`);
  assert.equal(all.filter((e) => e.status === "pending").length, 30 - BADGE_RULES.length);
  const one = badgeCollection(
    [{ id: "a", title: "A", howTo: "", metric: "words", target: 5 }],
    { words: 5, speaking: 0, homework: 0, weeks: 0, questions: 0, retries: 0 },
    [{ id: "a", title: "A" }, { id: "b", title: "B" }],
  );
  assert.deepEqual(one.map((e) => e.status), ["earned", "pending"]);
});
