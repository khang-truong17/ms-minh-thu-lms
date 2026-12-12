import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  formatLockoutRemaining,
  nextLockoutState,
  normalizePinPaste,
  parseAccountViewState,
  resolveLogin,
  revokeOtherSessions,
  revokeSessionCascade,
  validateForgotIdentifier,
  validateLogin,
  validateParentPin,
  validatePasswordPair,
} from "./accountLogic.ts";
import { SAMPLE_PASSWORD, sampleAccounts, sampleActivateToken, sampleResetToken, sampleSessions } from "./mock.ts";

describe("accountLogic", () => {
  it("parses valid ?state query values and falls back to normal", () => {
    assert.equal(parseAccountViewState(null), "normal");
    assert.equal(parseAccountViewState("loading"), "loading");
    assert.equal(parseAccountViewState("empty"), "empty");
    assert.equal(parseAccountViewState("error"), "error");
    assert.equal(parseAccountViewState("forbidden"), "forbidden");
    assert.equal(parseAccountViewState("unknown"), "normal");
  });

  it("validates login fields", () => {
    assert.deepEqual(validateLogin("", ""), {
      username: "Vui lòng nhập tên đăng nhập",
      password: "Vui lòng nhập mật khẩu",
    });
    assert.deepEqual(validateLogin("minhan.hs", "secret"), {});
  });

  it("validates password pair length and match", () => {
    assert.equal(
      validatePasswordPair("1234", "1234").password,
      "Mật khẩu cần ít nhất 8 ký tự",
    );
    assert.equal(
      validatePasswordPair("12345678", "12345679").confirm,
      "Mật khẩu xác nhận không khớp",
    );
    assert.deepEqual(validatePasswordPair("12345678", "12345678"), {});
  });

  it("validates forgot-password identifier and parent PIN", () => {
    assert.ok(validateForgotIdentifier("   "));
    assert.equal(validateForgotIdentifier("minhan.hs"), undefined);
    assert.ok(validateParentPin(""));
    assert.ok(validateParentPin("12"));
    assert.equal(validateParentPin("246810"), undefined);
  });

  it("normalizes pasted PIN/OTP strings", () => {
    assert.equal(normalizePinPaste(" 24-68 10\n", 6), "246810");
    assert.equal(normalizePinPaste("12345678", 6), "123456");
  });

  it("locks parent verification for 15 minutes after 5 failed attempts", () => {
    const now = 1_000_000;
    const fourth = nextLockoutState(3, now);
    assert.equal(fourth.lockedUntilMs, null);
    assert.equal(fourth.remainingAttempts, 1);

    const fifth = nextLockoutState(4, now);
    assert.equal(fifth.failedCount, 5);
    assert.equal(fifth.remainingAttempts, 0);
    assert.equal(fifth.lockedUntilMs, now + 15 * 60_000);
    assert.equal(formatLockoutRemaining(fifth.lockedUntilMs!, now), "15 phút 00 giây");
  });

  it("revokes child parent_sessions when revoking parent auth_session", () => {
    const remaining = revokeSessionCascade(sampleSessions, "sess-auth-ipad");
    assert.deepEqual(
      remaining.map((s) => s.id),
      ["sess-auth-current"],
    );
  });

  it("revokes all non-current sessions", () => {
    const remaining = revokeOtherSessions(sampleSessions);
    assert.equal(remaining.length, 1);
    assert.equal(remaining[0]?.isCurrent, true);
  });
});

describe("sample accounts", () => {
  const login = (u: string, p = SAMPLE_PASSWORD) => resolveLogin(sampleAccounts, u, p, SAMPLE_PASSWORD);

  it("covers every role and account state, usernames unique", () => {
    const names = sampleAccounts.map((a) => a.username.toLowerCase());
    assert.equal(new Set(names).size, names.length);
    for (const s of ["ACTIVE", "PENDING_ACTIVATION", "LOCKED", "DEACTIVATED"]) assert.ok(sampleAccounts.some((a) => a.status === s), s);
    assert.equal(sampleAccounts.filter((a) => a.role === "teacher_admin" && a.status === "ACTIVE").length, 1, "C-02: one active admin");
    assert.ok(sampleAccounts.some((a) => a.mustChangePassword));
    assert.ok(sampleAccounts.some((a) => a.guardian === null), "adult learner without guardian");
  });

  it("routes each state", () => {
    assert.deepEqual([login("cothu.gv").kind, login("COTHU.GV ").kind], ["ok", "ok"]);
    const t = login("cothu.gv");
    assert.equal(t.kind === "ok" && t.redirectTo, "/studio");
    const s = login("minhan.hs");
    assert.equal(s.kind === "ok" && s.redirectTo, "/auth/choose-mode");
    const r = login("tanphat.hs");
    assert.equal(r.kind === "ok" && r.redirectTo, `/auth/reset-password?token=${sampleResetToken.token}`);
    assert.equal(login("ducmanh.hs").kind, "pending");
    assert.equal(login("minhanh.hv").kind, "locked");
    assert.equal(login("giabao.hs").kind, "deactivated");
  });

  it("wrong password and unknown user look the same, even for blocked accounts", () => {
    assert.equal(login("cothu.gv", "sai").kind, "wrong");
    assert.equal(login("khongco.hs").kind, "wrong");
    assert.equal(login("minhanh.hv", "sai").kind, "wrong");
  });

  it("activation and reset tokens point at the matching accounts", () => {
    assert.equal(sampleAccounts.find((a) => a.username === sampleActivateToken.username)?.status, "PENDING_ACTIVATION");
    assert.equal(sampleAccounts.find((a) => a.username === sampleResetToken.username)?.mustChangePassword, true);
  });
});
