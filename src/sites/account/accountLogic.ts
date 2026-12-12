import type { SampleAccount, SessionItem } from "./mock";

export type AccountViewState = "normal" | "loading" | "empty" | "error" | "forbidden";

const VALID_VIEW_STATES = new Set<AccountViewState>([
  "normal",
  "loading",
  "empty",
  "error",
  "forbidden",
]);

export function parseAccountViewState(raw: string | null | undefined): AccountViewState {
  if (!raw) return "normal";
  return VALID_VIEW_STATES.has(raw as AccountViewState) ? (raw as AccountViewState) : "normal";
}

export function validateLogin(
  username: string,
  password: string,
): { username?: string; password?: string } {
  const errors: { username?: string; password?: string } = {};
  if (!username.trim()) {
    errors.username = "Vui lòng nhập tên đăng nhập";
  }
  if (!password) {
    errors.password = "Vui lòng nhập mật khẩu";
  }
  return errors;
}

export function validatePasswordPair(
  password: string,
  confirm: string,
  minLength = 8,
): { password?: string; confirm?: string } {
  const errors: { password?: string; confirm?: string } = {};
  if (!password) {
    errors.password = "Vui lòng nhập mật khẩu mới";
  } else if (password.length < minLength) {
    errors.password = `Mật khẩu cần ít nhất ${minLength} ký tự`;
  }
  if (!confirm) {
    errors.confirm = "Vui lòng nhập lại mật khẩu mới";
  } else if (password && confirm !== password) {
    errors.confirm = "Mật khẩu xác nhận không khớp";
  }
  return errors;
}

export function validateForgotIdentifier(identifier: string): string | undefined {
  if (!identifier.trim()) {
    return "Vui lòng nhập tên đăng nhập hoặc email";
  }
  return undefined;
}

export function validateParentPin(pin: string): string | undefined {
  const cleaned = pin.trim();
  if (!cleaned) {
    return "Vui lòng nhập mã xác thực phụ huynh";
  }
  if (cleaned.length < 4) {
    return "Mã xác thực cần ít nhất 4 ký tự";
  }
  return undefined;
}

/** WCAG 3.3.8: allow pasting PIN/OTP and extract digits cleanly. */
export function normalizePinPaste(pasted: string, maxLength = 6): string {
  return pasted.replace(/\D+/g, "").slice(0, maxLength);
}

export interface LockoutState {
  failedCount: number;
  lockedUntilMs: number | null;
  remainingAttempts: number;
}

export function nextLockoutState(
  previousFailedCount: number,
  nowMs: number,
  maxAttempts = 5,
  lockMinutes = 15,
): LockoutState {
  const failedCount = previousFailedCount + 1;
  if (failedCount >= maxAttempts) {
    return {
      failedCount,
      lockedUntilMs: nowMs + lockMinutes * 60_000,
      remainingAttempts: 0,
    };
  }
  return {
    failedCount,
    lockedUntilMs: null,
    remainingAttempts: maxAttempts - failedCount,
  };
}

export function formatLockoutRemaining(lockedUntilMs: number, nowMs: number): string {
  const diffMs = Math.max(0, lockedUntilMs - nowMs);
  const totalSeconds = Math.ceil(diffMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes} phút ${String(seconds).padStart(2, "0")} giây`;
}

/**
 * Revoking an `auth` session also revokes any child `parent` sessions
 * referencing it via `parentOfAuthId` (spec R-S03-08 AC).
 */
export function revokeSessionCascade(
  sessions: readonly SessionItem[],
  targetId: string,
): SessionItem[] {
  return sessions.filter(
    (s) => s.id !== targetId && s.parentOfAuthId !== targetId,
  );
}

export function revokeOtherSessions(sessions: readonly SessionItem[]): SessionItem[] {
  return sessions.filter((s) => s.isCurrent);
}

export type LoginResult =
  | { kind: "ok"; account: SampleAccount; redirectTo: string }
  | { kind: "wrong" }
  | { kind: "pending"; account: SampleAccount }
  | { kind: "locked"; account: SampleAccount }
  | { kind: "deactivated"; account: SampleAccount };

/**
 * Sample login (R-S03-01). Same message for unknown user and wrong password, so usernames cannot be probed.
 * A blocked account is only revealed after the right password.
 */
export function resolveLogin(accounts: readonly SampleAccount[], username: string, password: string, samplePassword: string): LoginResult {
  const account = accounts.find((a) => a.username.toLowerCase() === username.trim().toLowerCase());
  if (!account || password !== samplePassword) return { kind: "wrong" };
  if (account.status === "PENDING_ACTIVATION") return { kind: "pending", account };
  if (account.status === "LOCKED") return { kind: "locked", account };
  if (account.status === "DEACTIVATED") return { kind: "deactivated", account };
  return { kind: "ok", account, redirectTo: account.redirectTo };
}
