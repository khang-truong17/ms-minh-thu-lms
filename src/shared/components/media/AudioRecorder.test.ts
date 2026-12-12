import assert from "node:assert/strict";
import { test } from "node:test";
import { formatRecordingDuration, isAudioFileCandidate } from "./audioRecorderLogic.ts";

test("formatRecordingDuration formats mm:ss", () => {
  assert.equal(formatRecordingDuration(0), "00:00");
  assert.equal(formatRecordingDuration(9), "00:09");
  assert.equal(formatRecordingDuration(75), "01:15");
});

test("isAudioFileCandidate accepts audio MIME types and extensions", () => {
  assert.equal(isAudioFileCandidate({ name: "speaking.webm", type: "audio/webm" }), true);
  assert.equal(isAudioFileCandidate({ name: "voice.m4a", type: "" }), true);
  assert.equal(isAudioFileCandidate({ name: "notes.pdf", type: "application/pdf" }), false);
});
