import assert from "node:assert/strict";
import test from "node:test";
import type { AuditEventRecord, StudioStudent } from "../mock.ts";
import { RENEW_AT_SESSIONS_LEFT, auditTone, packageRows, recentAudit } from "./ops.ts";

const s = (id: string, used: number, total: number) =>
  ({ id, fullName: id, className: "C", sessionsUsed: used, sessionsTotal: total }) as StudioStudent;

test("packages sort by sessions left and flag renewals", () => {
  const rows = packageRows([s("a", 8, 24), s("b", 15, 16), s("c", 30, 24), s("d", 0, 0)]);
  assert.deepEqual(rows.map((r) => r.id), ["c", "b", "a"]);
  assert.equal(rows[0].left, 0);
  assert.equal(rows[0].pct, 100);
  assert.equal(rows[1].renew, 1 <= RENEW_AT_SESSIONS_LEFT);
  assert.equal(rows[2].renew, false);
});

test("audit tone and newest-first", () => {
  assert.equal(auditTone("PAYMENT_FLAGGED_REVIEW"), "payment");
  assert.equal(auditTone("BACKUP_DONE"), "other");
  const e = (id: string, at: string) => ({ id, occurredAt: at }) as AuditEventRecord;
  assert.deepEqual(recentAudit([e("x", "2026-12-07 10:00:00"), e("y", "2026-12-08 09:00:00")], 1).map((r) => r.id), ["y"]);
});
