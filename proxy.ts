import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale, type Locale } from "@/lib/i18n/config";

const COOKIE = "NEXT_LOCALE";
const SESSION = "admin_session";
const LOCALE_PREFIX = /^\/(de|en|fr|es)(?=\/|$)/;

function stripLocale(pathname: string): string {
  return pathname.replace(LOCALE_PREFIX, "") || "/";
}

// Pick the best locale from the cookie, then the Accept-Language header,
// falling back to the default. Kept dependency-free on purpose.
function resolveLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(COOKIE)?.value;
  if (cookie && (locales as readonly string[]).includes(cookie)) {
    return cookie as Locale;
  }

  const header = request.headers.get("accept-language");
  if (header) {
    const wanted = header
      .split(",")
      .map((part) => {
        const [tag, q] = part.trim().split(";q=");
        return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
      })
      .sort((a, b) => b.q - a.q);

    for (const { tag } of wanted) {
      const base = tag.split("-")[0];
      const match = locales.find((l) => l === base);
      if (match) return match;
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Optimistic admin gate. Real verification happens in the admin pages and
  // route handlers; here we only do a fast cookie-presence redirect.
  const stripped = stripLocale(pathname);
  if (stripped === "/admin" || stripped.startsWith("/admin/")) {
    const isLogin = stripped === "/admin/login" || stripped.startsWith("/admin/login/");
    if (!isLogin && !request.cookies.get(SESSION)) {
      const match = pathname.match(LOCALE_PREFIX);
      const locale = match ? match[1] : defaultLocale;
      const url = request.nextUrl.clone();
      url.pathname = `/${locale}/admin/login`;
      url.search = "";
      return NextResponse.redirect(url);
    }
    // Authenticated (or login page): if a locale prefix is missing, fall through
    // to the locale logic below so /admin becomes /de/admin.
  }

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return;

  const locale = resolveLocale(request);
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;

  const response = NextResponse.redirect(url);
  response.cookies.set(COOKIE, locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  return response;
}

export const config = {
  // Run on everything except Next internals, the API, and files with an extension
  // (portrait.jpeg, favicon.ico, robots.txt, ...).
  matcher: ["/((?!_next/static|_next/image|api|.*\\..*).*)"],
};
