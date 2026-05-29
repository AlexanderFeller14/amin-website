import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { microsoftAuthUrl } from "@/lib/calendar/microsoft";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!(await adminUserIdOrNull())) {
    return NextResponse.redirect(new URL("/de/admin/login", req.url));
  }
  const state = randomBytes(16).toString("base64url");
  const res = NextResponse.redirect(microsoftAuthUrl(state));
  res.cookies.set("oauth_state_microsoft", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 600,
  });
  return res;
}
