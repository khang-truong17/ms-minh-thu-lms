import { NextResponse, type NextRequest } from "next/server";
import { DEMO_REALM, isDemoAuthorized } from "@/shared/demoAuth";

// Runs on every request (no matcher), so public/ photos and credential scans sit behind the password too.
export function proxy(request: NextRequest) {
  const password = process.env.DEMO_PASSWORD;
  if (password && !isDemoAuthorized(request.headers.get("authorization"), password)) {
    return new NextResponse("Bản demo cần mật khẩu.", {
      status: 401,
      headers: { "WWW-Authenticate": DEMO_REALM, "X-Robots-Tag": "noindex, nofollow" },
    });
  }
  const res = NextResponse.next();
  // shortcut: whole site is noindex while it is a demo; remove at launch together with robots.ts and layout metadata
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  return res;
}
