import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { googleExchangeCode } from "@/lib/calendar/google";
import { setPrimaryProviderIfNone, upsertCalendarAccount } from "@/lib/calendar/accounts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const fail = (e: string) => NextResponse.redirect(new URL(`/de/admin/kalender?error=${e}`, req.url));

  if (!(await adminUserIdOrNull())) {
    return NextResponse.redirect(new URL("/de/admin/login", req.url));
  }

  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const store = await cookies();
  const expected = store.get("oauth_state_google")?.value;
  if (!code || !state || !expected || state !== expected) return fail("oauth");

  try {
    const tokens = await googleExchangeCode(code);
    if (!tokens.refreshToken) return fail("norefresh");
    await upsertCalendarAccount({
      provider: "google",
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
      expiresAt: tokens.expiresAt,
      accountEmail: tokens.email,
      scope: tokens.scope,
    });
    await setPrimaryProviderIfNone("google");
  } catch (err) {
    console.error("[calendar] google exchange failed", err);
    return fail("exchange");
  }

  const res = NextResponse.redirect(new URL("/de/admin/kalender?connected=google", req.url));
  res.cookies.delete("oauth_state_google");
  return res;
}
