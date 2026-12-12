import assert from "node:assert/strict";
import { test } from "node:test";
import { projectScheduleItems, type ScheduleItem } from "./scheduleListLogic.ts";

const SAMPLE_ITEMS: ScheduleItem[] = [
  {
    id: "sch-1",
    title: "Starters Unit 4 — Speaking",
    type: "class",
    dateLabel: "10/12/2026",
    timeRange: "18:00 – 19:00",
    status: "upcoming",
    teacherName: "Cô Minh Thư",
    meeting_url: "https://meet.example.com/starters-4",
  },
];

test("projectScheduleItems includes meetingUrl when parentReadOnly is false", () => {
  const projected = projectScheduleItems(SAMPLE_ITEMS, false);
  assert.equal(projected[0].meetingUrl, "https://meet.example.com/starters-4");
});

test("projectScheduleItems strips meetingUrl when parentReadOnly is true", () => {
  const projected = projectScheduleItems(SAMPLE_ITEMS, true);
  assert.equal(projected[0].meetingUrl, undefined);
});
