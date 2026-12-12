import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formatFileSize,
  isFileTypeAllowed,
  mergePreservedFiles,
  validateUploadCandidates,
} from "./fileUploadLogic.ts";

test("isFileTypeAllowed matches MIME wildcards and extensions", () => {
  assert.equal(isFileTypeAllowed({ name: "photo.png", size: 100, type: "image/png" }, "image/*,.xlsx"), true);
  assert.equal(isFileTypeAllowed({ name: "roster.xlsx", size: 100, type: "" }, "image/*,.xlsx"), true);
  assert.equal(isFileTypeAllowed({ name: "script.exe", size: 100, type: "application/x-msdownload" }, "image/*,.xlsx"), false);
});

test("validateUploadCandidates reports clear size and type errors", () => {
  const result = validateUploadCandidates(
    [
      { name: "ok.png", size: 1024, type: "image/png" },
      { name: "huge.png", size: 6 * 1024 * 1024, type: "image/png" },
      { name: "bad.txt", size: 100, type: "text/plain" },
    ],
    { accept: "image/*,.xlsx", maxSizeBytes: 5 * 1024 * 1024 },
  );

  assert.equal(result.accepted.length, 1);
  assert.equal(result.accepted[0].name, "ok.png");
  assert.equal(result.errors.length, 2);
  assert.match(result.errors[0], /huge\.png/);
  assert.match(result.errors[1], /bad\.txt/);
});

test("mergePreservedFiles keeps existing files on retry without duplicates", () => {
  const existing = [{ name: "a.png", size: 500, type: "image/png" }];
  const incoming = [
    { name: "a.png", size: 500, type: "image/png" },
    { name: "b.xlsx", size: 1200, type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" },
  ];
  const merged = mergePreservedFiles(existing, incoming, true);
  assert.equal(merged.length, 2);
  assert.equal(formatFileSize(1536), "1.5 KB");
});
