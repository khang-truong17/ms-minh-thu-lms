// Demo gate: HTTP Basic Auth checked in src/proxy.ts. Any username; the password comes from DEMO_PASSWORD.
// shortcut: one shared password for a client preview, replace with real auth before production (D-19).

export const DEMO_REALM = 'Basic realm="MS. MINH THU demo", charset="UTF-8"';

/** Constant-time string compare (no node:crypto, so it also runs where the proxy is an edge function). */
function safeEqual(a: string, b: string): boolean {
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

/** True when the Authorization header carries the demo password. */
export function isDemoAuthorized(header: string | null, password: string): boolean {
  if (!header?.startsWith("Basic ")) return false;
  let decoded: string;
  try {
    decoded = new TextDecoder().decode(Uint8Array.from(atob(header.slice(6).trim()), (c) => c.charCodeAt(0)));
  } catch {
    return false;
  }
  const sep = decoded.indexOf(":");
  if (sep < 0) return false;
  return safeEqual(decoded.slice(sep + 1), password);
}
