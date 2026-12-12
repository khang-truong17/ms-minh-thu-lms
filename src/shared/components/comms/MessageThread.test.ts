import assert from "node:assert/strict";
import { test } from "node:test";
import {
  canSendMessage,
  getSenderModeLabel,
  normalizeDraftMessage,
  sortMessagesChronologically,
} from "./messageThreadLogic.ts";

test("getSenderModeLabel returns Vietnamese role labels", () => {
  assert.equal(getSenderModeLabel("student"), "Học viên");
  assert.equal(getSenderModeLabel("parent"), "Phụ huynh");
  assert.equal(getSenderModeLabel("teacher"), "Giáo viên");
});

test("sortMessagesChronologically orders oldest first without mutating input", () => {
  const input = [
    { id: "2", senderName: "Cô Minh Thư", sender_mode: "teacher" as const, body: "Chào con", createdAt: "2026-12-08T09:05:00Z" },
    { id: "1", senderName: "An", sender_mode: "student" as const, body: "Em chào cô", createdAt: "2026-12-08T09:00:00Z" },
  ];
  const sorted = sortMessagesChronologically(input);
  assert.deepEqual(
    sorted.map((m) => m.id),
    ["1", "2"],
  );
  assert.equal(input[0].id, "2");
});

test("canSendMessage rejects blank drafts or active send state", () => {
  assert.equal(canSendMessage("   ", false), false);
  assert.equal(canSendMessage("Xin chào", true), false);
  assert.equal(canSendMessage(" Xin chào ", false), true);
  assert.equal(normalizeDraftMessage("  Xin chào  "), "Xin chào");
});
