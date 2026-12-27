import assert from "node:assert/strict";
import test from "node:test";
import {
  SAMPLE_HONOR,
  defaultHonorCategoryId,
  formatUpdatedTime,
  initials,
  isHonorEmpty,
  layoutSlots,
  leaders,
  nextHonorTabIndex,
  topScorers,
  type HonorCategory,
  type HonorStudent,
} from "./honorBoard.ts";

const STUDENTS: HonorStudent[] = [
  { id: "s1", name: "Nguyễn Gia Hân (mẫu)", program: "kids" },
  { id: "s2", name: "Trần Bảo An (mẫu)", program: "kids" },
  { id: "s3", name: "Lê Minh Khang (mẫu)", program: "thcs" },
  { id: "s4", name: "Phạm Thảo Vy (mẫu)", program: "ielts" },
  { id: "s5", name: "Võ Đức Anh (mẫu)", program: "thcs" },
  { id: "s6", name: "Đặng Ánh Dương (mẫu)", program: "kids" },
];

test("topScorers sorts descending, ties alphabetically by Vietnamese name, and marks tied", () => {
  const cat: HonorCategory = {
    id: "speak",
    title: "Nói",
    unit: "điểm",
    icon: "mic",
    scores: [
      { studentId: "s3", score: 45 },
      { studentId: "s1", score: 45 },
      { studentId: "s2", score: 40 },
    ],
  };

  const res = topScorers(cat, STUDENTS, 5);
  assert.equal(res.rows.length, 3);
  assert.equal(res.moreCount, 0);
  // "Lê Minh Khang" < "Nguyễn Gia Hân" in vi locale
  assert.equal(res.rows[0].student.id, "s3");
  assert.equal(res.rows[1].student.id, "s1");
  assert.equal(res.rows[0].place, 1);
  assert.equal(res.rows[1].place, 1);
  assert.equal(res.rows[0].tied, true);
  assert.equal(res.rows[1].tied, true);
  assert.equal(res.rows[2].place, 3);
  assert.equal(res.rows[2].tied, false);
});

test("topScorers filters invalid scores, <= 0, unknown studentId, and keeps highest duplicate", () => {
  const cat: HonorCategory = {
    id: "listen",
    title: "Nghe",
    unit: "điểm",
    icon: "ear",
    scores: [
      { studentId: "s1", score: 0 },
      { studentId: "s2", score: -5 },
      { studentId: "s3", score: Number.NaN },
      { studentId: "unknown-id", score: 99 },
      { studentId: "s4", score: 30 },
      { studentId: "s4", score: 42 },
    ],
  };

  const res = topScorers(cat, STUDENTS, 5);
  assert.equal(res.rows.length, 1);
  assert.equal(res.rows[0].student.id, "s4");
  assert.equal(res.rows[0].score, 42);
  assert.equal(res.rows[0].tied, false);
});

test("topScorers slices to limit and computes moreCount accurately", () => {
  const cat: HonorCategory = {
    id: "all",
    title: "Nghe",
    unit: "điểm",
    icon: "ear",
    scores: STUDENTS.map((s, i) => ({ studentId: s.id, score: 50 - i })),
  };

  const res = topScorers(cat, STUDENTS, 5);
  assert.equal(res.rows.length, 5);
  assert.equal(res.moreCount, 1);
});

test("topScorers handles empty category", () => {
  const cat: HonorCategory = {
    id: "empty",
    title: "Mini Games",
    unit: "điểm",
    icon: "game",
    scores: [],
  };

  const res = topScorers(cat, STUDENTS, 5);
  assert.deepEqual(res, { rows: [], moreCount: 0 });
});

test("initials strips (mẫu), keeps Vietnamese characters, and handles single or multi-word names", () => {
  assert.equal(initials("Nguyễn Gia Hân (mẫu)"), "GH");
  assert.equal(initials("Đặng Ánh Dương (mẫu)"), "ÁD");
  assert.equal(initials("An (mẫu)"), "A");
  assert.equal(initials("  "), "?");
});

test("formatUpdatedTime formats ISO string to HH:mm in +07:00", () => {
  assert.equal(formatUpdatedTime("2026-12-17T08:15:00+07:00"), "08:15");
  assert.equal(formatUpdatedTime("invalid"), "--:--");
});

test("SAMPLE_HONOR includes ~12 students, a tie, an empty category, and a >5 category", () => {
  assert.equal(SAMPLE_HONOR.students.length, 12);
  assert.equal(isHonorEmpty(SAMPLE_HONOR), false);

  const emptyCats = SAMPLE_HONOR.categories.filter((c) => topScorers(c, SAMPLE_HONOR.students, 5).rows.length === 0);
  const overflowCats = SAMPLE_HONOR.categories.filter((c) => topScorers(c, SAMPLE_HONOR.students, 5).moreCount > 0);
  const tiedCats = SAMPLE_HONOR.categories.filter((c) =>
    topScorers(c, SAMPLE_HONOR.students, 5).rows.some((r) => r.tied),
  );

  assert.ok(emptyCats.length >= 1);
  assert.ok(overflowCats.length >= 1);
  assert.ok(tiedCats.length >= 1);
});

test("leaders splits single #1 leader, tied #1 co-leaders (max 3), and empty rows", () => {
  const singleCat: HonorCategory = {
    id: "single",
    title: "Nghe",
    unit: "điểm",
    icon: "ear",
    scores: [
      { studentId: "s1", score: 48 },
      { studentId: "s2", score: 45 },
      { studentId: "s3", score: 42 },
    ],
  };
  const singleRes = leaders(topScorers(singleCat, STUDENTS, 5).rows);
  assert.equal(singleRes.lead.length, 1);
  assert.equal(singleRes.lead[0].student.id, "s1");
  assert.equal(singleRes.rest.length, 2);

  const tiedCat: HonorCategory = {
    id: "tied",
    title: "Nói",
    unit: "điểm",
    icon: "mic",
    scores: [
      { studentId: "s1", score: 47 },
      { studentId: "s2", score: 47 },
      { studentId: "s3", score: 45 },
    ],
  };
  const tiedRes = leaders(topScorers(tiedCat, STUDENTS, 5).rows);
  assert.equal(tiedRes.lead.length, 2);
  assert.deepEqual(
    tiedRes.lead.map((r) => r.student.id),
    ["s2", "s1"].sort((a, b) =>
      STUDENTS.find((s) => s.id === a)!.name.localeCompare(STUDENTS.find((s) => s.id === b)!.name, "vi"),
    ),
  );
  assert.equal(tiedRes.rest.length, 1);
  assert.equal(tiedRes.rest[0].student.id, "s3");

  const emptyRes = leaders([]);
  assert.deepEqual(emptyRes, { lead: [], rest: [] });
});

function rowSums(spans: number[], target: number): number[] {
  const sums: number[] = [];
  let cur = 0;
  for (const s of spans) {
    cur += s;
    if (cur >= target) {
      sums.push(cur);
      cur = 0;
    }
  }
  if (cur > 0) sums.push(cur);
  return sums;
}

test("layoutSlots assigns feature, tall, wide, standard, mini and packs every row to 12 cols in stable order", () => {
  const slots = layoutSlots(SAMPLE_HONOR.categories, SAMPLE_HONOR.students);
  assert.deepEqual(
    slots.map((s) => s.category.id),
    SAMPLE_HONOR.categories.map((c) => c.id),
  );
  assert.equal(slots.find((s) => s.category.id === "weekly-badges")?.slot, "feature");
  assert.equal(slots.find((s) => s.category.id === "weekly-streak")?.slot, "tall");
  assert.equal(slots.find((s) => s.category.id === "speaking")?.slot, "wide");
  assert.equal(slots.find((s) => s.category.id === "minigames")?.slot, "mini");

  assert.deepEqual(
    slots.map((s) => s.span),
    [7, 5, 6, 6, 4, 4, 4, 12, 12],
  );
  assert.ok(rowSums(slots.map((s) => s.span), 12).every((sum) => sum === 12));
  assert.ok(rowSums(slots.map((s) => s.tabletSpan), 6).every((sum) => sum === 6));
});

test("layoutSlots leaves no holes for fewer or more than 9 categories", () => {
  const few = layoutSlots(SAMPLE_HONOR.categories.slice(0, 4), SAMPLE_HONOR.students);
  assert.ok(rowSums(few.map((s) => s.span), 12).every((sum) => sum === 12));

  const many = layoutSlots(
    [
      ...SAMPLE_HONOR.categories,
      { id: "extra-1", title: "Extra 1", unit: "điểm", icon: "ear", scores: [{ studentId: "st-01", score: 10 }] },
      { id: "extra-2", title: "Extra 2", unit: "điểm", icon: "book", scores: [{ studentId: "st-02", score: 12 }] },
    ],
    SAMPLE_HONOR.students,
  );
  assert.ok(rowSums(many.map((s) => s.span), 12).every((sum) => sum === 12));
  assert.ok(rowSums(many.map((s) => s.tabletSpan), 6).every((sum) => sum === 6));
});

test("defaultHonorCategoryId returns first category id or null", () => {
  assert.equal(defaultHonorCategoryId(SAMPLE_HONOR.categories), "weekly-badges");
  assert.equal(defaultHonorCategoryId([]), null);
});

test("nextHonorTabIndex wraps ArrowLeft/ArrowRight and handles Home/End", () => {
  assert.equal(nextHonorTabIndex(0, "ArrowRight", 9), 1);
  assert.equal(nextHonorTabIndex(8, "ArrowRight", 9), 0);
  assert.equal(nextHonorTabIndex(0, "ArrowLeft", 9), 8);
  assert.equal(nextHonorTabIndex(4, "ArrowLeft", 9), 3);
  assert.equal(nextHonorTabIndex(5, "Home", 9), 0);
  assert.equal(nextHonorTabIndex(2, "End", 9), 8);
  assert.equal(nextHonorTabIndex(2, "Enter", 9), null);
  assert.equal(nextHonorTabIndex(0, "ArrowRight", 0), null);
});
