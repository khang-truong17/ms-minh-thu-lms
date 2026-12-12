import assert from "node:assert/strict";
import test from "node:test";
import {
  EXPORT_COLUMNS,
  emptyAdmission,
  formatVnTime,
  normalizePhoneVN,
  toExportRows,
  toRecord,
  validateAdmission,
  type AdmissionInput,
} from "./admissionSchema.ts";
import { buildXlsx, colName, crc32, xmlEscape } from "./xlsx.ts";

const now = new Date("2026-12-09T07:30:00Z");

/** sample data only, labelled: not a real family */
const filled: AdmissionInput = {
  ...emptyAdmission("TRIAL"),
  contactName: "Phụ huynh Mẫu",
  relationship: "MOTHER",
  phone: "0903 112 456",
  studentName: "Bé Mẫu",
  birthYear: "2017",
  grade: "4",
  program: "KIDS",
  level: "BASIC",
  goals: ["COMMUNICATION", "SCHOOL"],
  format: "OFFLINE",
  slots: ["SATURDAY"],
  message: "=HYPERLINK(\"http://x\")",
  consentAdmission: true,
};

test("normalizePhoneVN accepts local and +84 forms, rejects landline-length and junk", () => {
  assert.equal(normalizePhoneVN("0903 112 456"), "+84903112456");
  assert.equal(normalizePhoneVN("+84 903-112-456"), "+84903112456");
  assert.equal(normalizePhoneVN("84903112456"), "+84903112456");
  assert.equal(normalizePhoneVN("0203112456"), null);
  assert.equal(normalizePhoneVN("090311245"), null);
  assert.equal(normalizePhoneVN("abc"), null);
});

test("validateAdmission: empty form lists every required field; filled form passes", () => {
  const e = validateAdmission(emptyAdmission("TRIAL"), { now });
  for (const k of ["contactName", "relationship", "phone", "studentName", "birthYear", "grade", "program", "level", "format", "slots", "consentAdmission"])
    assert.ok(k in e, k);
  assert.deepEqual(validateAdmission(filled, { now }), {});
});

test("validateAdmission: conditional rules", () => {
  assert.ok(validateAdmission({ ...filled, birthYear: "2025" }, { now }).birthYear, "too young");
  assert.ok(validateAdmission({ ...filled, preferredContact: "EMAIL" }, { now }).email, "email needed for email contact");
  assert.ok(validateAdmission({ ...filled, program: "IELTS", targetBand: "9.5" }, { now }).targetBand);
  assert.equal(validateAdmission({ ...filled, program: "IELTS", targetBand: "6.5" }, { now }).targetBand, undefined);
  assert.equal(validateAdmission({ ...filled, requestType: "CONSULTATION", slots: [] }, { now }).slots, undefined);
  assert.ok(validateAdmission({ ...filled, requestType: "ENROLLMENT" }, { now, needsClass: true }).classId);
  assert.equal(validateAdmission({ ...filled, relationship: "SELF", studentName: "" }, { now }).studentName, undefined);
});

test("toRecord + toExportRows: one column per header, phone in E.164, consent stamped", () => {
  const r = toRecord(filled, { site: "S01", section: "LS-13" }, now);
  assert.equal(r.phone, "+84903112456");
  assert.equal(r.birthYear, 2017);
  assert.equal(r.consentAt, now.toISOString());
  assert.match(r.referenceCode, /^S01-TRI-261209-/);
  const rows = toExportRows([r]);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].length, EXPORT_COLUMNS.length);
  assert.equal(rows[1].length, EXPORT_COLUMNS.length);
  assert.equal(rows[1][1], "2026-12-09 14:30");
  assert.ok(rows[1].includes("Giao tiếp tự tin; Học tốt môn Anh ở trường"));
  assert.equal(formatVnTime("not a date"), "not a date");
});

test("xlsx helpers", () => {
  assert.equal(crc32(new TextEncoder().encode("hello")), 0x3610a686);
  assert.deepEqual([0, 25, 26, 701, 702].map(colName), ["A", "Z", "AA", "ZZ", "AAA"]);
  assert.equal(xmlEscape('a<b & "c"\u0001'), "a&lt;b &amp; &quot;c&quot;");
});

test("buildXlsx: zip with the workbook parts; formulas stay text", () => {
  const r = toRecord(filled, { site: "S01", section: "LS-13" }, now);
  const bytes = buildXlsx("Phiếu đăng ký", toExportRows([r]), EXPORT_COLUMNS.map((c) => c.width));
  assert.deepEqual([...bytes.slice(0, 4)], [0x50, 0x4b, 0x03, 0x04]);
  const text = new TextDecoder().decode(bytes);
  for (const part of ["[Content_Types].xml", "_rels/.rels", "xl/workbook.xml", "xl/styles.xml", "xl/worksheets/sheet1.xml"]) assert.ok(text.includes(part), part);
  assert.ok(text.includes('t="inlineStr"><is><t xml:space="preserve">=HYPERLINK(&quot;http://x&quot;)</t>'));
  assert.ok(!text.includes("<f>"));
  assert.ok(text.includes("Phiếu đăng ký"));
});
