import assert from "node:assert/strict";
import test from "node:test";
import {
  filterHomeworkByTab,
  filterParentFeedback,
  filterPublishedGrades,
  filterSentReports,
  projectParentSchedule,
  resolveViewState,
  summarizeAttendance,
} from "./logic.ts";
import {
  mockAttendanceRecords,
  mockGrades,
  mockHomeworkItems,
  mockReports,
  mockScheduleItems,
  mockTeacherFeedback,
} from "./mock.ts";

test("resolveViewState supports loading, empty, error, forbidden and defaults to success", () => {
  assert.equal(resolveViewState("loading"), "loading");
  assert.equal(resolveViewState("empty"), "empty");
  assert.equal(resolveViewState("error"), "error");
  assert.equal(resolveViewState("forbidden"), "forbidden");
  assert.equal(resolveViewState(null), "success");
  assert.equal(resolveViewState("unknown"), "success");
});

test("projectParentSchedule strips every meeting_url per D-38", () => {
  const projected = projectParentSchedule(mockScheduleItems);
  assert.equal(projected.length, mockScheduleItems.length);
  for (const item of projected) {
    assert.equal(item.meetingUrl, undefined);
  }
});

test("summarizeAttendance counts PRESENT, LATE, ABSENT, EXCUSED", () => {
  const counts = summarizeAttendance(mockAttendanceRecords);
  assert.deepEqual(counts, {
    PRESENT: 3,
    LATE: 1,
    ABSENT: 0,
    EXCUSED: 1,
  });
});

test("filterHomeworkByTab separates todo, submitted, and graded items", () => {
  assert.equal(filterHomeworkByTab(mockHomeworkItems, "todo").length, 2);
  assert.equal(filterHomeworkByTab(mockHomeworkItems, "submitted").length, 1);
  assert.equal(filterHomeworkByTab(mockHomeworkItems, "graded").length, 2);
});

test("filterPublishedGrades excludes DRAFT grades", () => {
  const published = filterPublishedGrades(mockGrades);
  assert.equal(published.length, 3);
  assert.ok(published.every((g) => g.status === "PUBLISHED"));
});

test("filterParentFeedback excludes internal feedback with visible_to_parent=false", () => {
  const visible = filterParentFeedback(mockTeacherFeedback);
  assert.equal(visible.length, 2);
  assert.ok(visible.every((f) => f.visible_to_parent));
});

test("filterSentReports excludes DRAFT reports and filters by kind", () => {
  const allSent = filterSentReports(mockReports, "ALL");
  assert.equal(allSent.length, 2);
  assert.ok(allSent.every((r) => r.status === "SENT"));

  const weekly = filterSentReports(mockReports, "STUDENT_WEEKLY");
  assert.equal(weekly.length, 1);
  assert.equal(weekly[0]?.kind, "STUDENT_WEEKLY");

  const monthly = filterSentReports(mockReports, "STUDENT_MONTHLY");
  assert.equal(monthly.length, 1);
  assert.equal(monthly[0]?.kind, "STUDENT_MONTHLY");
});
