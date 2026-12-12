// Dashboard "operations" cards (ideas from Sneat's Assignment Progress and Activity Timeline cards).
import type { AuditEventRecord, StudioStudent } from "../mock";

/** shortcut: renewal threshold is a guess (about 3 weeks at 2 sessions/week); owner sets the real rule (D-61). */
export const RENEW_AT_SESSIONS_LEFT = 6;

export interface PackageRow {
  id: string;
  name: string;
  className: string;
  used: number;
  total: number;
  left: number;
  /** 0–100, sessions used */
  pct: number;
  renew: boolean;
}

/** Students' tuition packages, the ones closest to running out first. */
export function packageRows(students: readonly StudioStudent[]): PackageRow[] {
  return students
    .filter((s) => s.sessionsTotal > 0)
    .map((s) => {
      const left = Math.max(0, s.sessionsTotal - s.sessionsUsed);
      return {
        id: s.id,
        name: s.fullName,
        className: s.className,
        used: s.sessionsUsed,
        total: s.sessionsTotal,
        left,
        pct: Math.round((Math.min(s.sessionsUsed, s.sessionsTotal) / s.sessionsTotal) * 100),
        renew: left <= RENEW_AT_SESSIONS_LEFT,
      };
    })
    .sort((a, b) => a.left - b.left);
}

export type AuditTone = "admission" | "grading" | "payment" | "other";

/** Dot colour for the timeline, from the audit action's domain prefix. */
export function auditTone(action: string): AuditTone {
  if (action.startsWith("ADMISSION")) return "admission";
  if (action.startsWith("GRADE")) return "grading";
  if (action.startsWith("PAYMENT")) return "payment";
  return "other";
}

/** Newest first, at most `limit`. */
export function recentAudit(events: readonly AuditEventRecord[], limit = 5): AuditEventRecord[] {
  return [...events].sort((a, b) => b.occurredAt.localeCompare(a.occurredAt)).slice(0, limit);
}
