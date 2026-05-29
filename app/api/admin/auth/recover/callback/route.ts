import { NextResponse, type NextRequest } from "next/server";
import { buildSessionCookie, verifyRecoveryToken } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token") ?? "";
  const userId = await verifyRecoveryToken(token);
  if (!userId) {
    return NextResponse.redirect(new URL("/de/admin/login?error=recover", req.url));
  }
  const cookie = await buildSessionCookie(userId);
  const res = NextResponse.redirect(new URL("/de/admin", req.url));
  res.cookies.set(cookie.name, cookie.value, cookie.options);
  return res;
}
