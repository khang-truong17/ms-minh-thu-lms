import assert from "node:assert/strict";
import test from "node:test";
import { isDemoAuthorized } from "./demoAuth.ts";

const basic = (user: string, pass: string) =>
  "Basic " + btoa(String.fromCharCode(...new TextEncoder().encode(`${user}:${pass}`)));

test("isDemoAuthorized accepts the right password with any username", () => {
  assert.equal(isDemoAuthorized(basic("khach", "s3cret"), "s3cret"), true);
  assert.equal(isDemoAuthorized(basic("", "s3cret"), "s3cret"), true);
});

test("isDemoAuthorized handles Vietnamese passwords and colons in the password", () => {
  assert.equal(isDemoAuthorized(basic("a", "cô Thư:2026"), "cô Thư:2026"), true);
});

test("isDemoAuthorized rejects wrong, missing or malformed credentials", () => {
  assert.equal(isDemoAuthorized(basic("a", "s3cre"), "s3cret"), false);
  assert.equal(isDemoAuthorized(basic("a", "s3cretX"), "s3cret"), false);
  assert.equal(isDemoAuthorized(null, "s3cret"), false);
  assert.equal(isDemoAuthorized("Bearer abc", "s3cret"), false);
  assert.equal(isDemoAuthorized("Basic %%%not-base64", "s3cret"), false);
  assert.equal(isDemoAuthorized("Basic " + btoa("nocolon"), "s3cret"), false);
});
