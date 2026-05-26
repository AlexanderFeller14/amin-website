"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, localeNames, isLocale, type Locale } from "@/lib/i18n/config";

// Swaps the leading locale segment in the current path, keeping the rest
// (e.g. /de/impressum -> /fr/impressum).
function pathForLocale(pathname: string, target: Locale): string {
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = target;
  } else {
    segments.splice(1, 0, target);
  }
  return segments.join("/") || `/${target}`;
}

export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname() || `/${current}`;

  return (
    <span
      className="hidden items-center gap-1.5 sm:flex"
      aria-label={label}
    >
      {locales.map((locale, i) => (
        <span key={locale} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-ink-muted-2">/</span>}
          {locale === current ? (
            <span aria-current="true" className="text-ink">
              {localeNames[locale]}
            </span>
          ) : (
            <Link
              href={pathForLocale(pathname, locale)}
              onClick={() => {
                document.cookie = `NEXT_LOCALE=${locale};path=/;max-age=${60 * 60 * 24 * 365}`;
              }}
              className="text-ink-muted-2 transition-colors hover:text-ink"
            >
              {localeNames[locale]}
            </Link>
          )}
        </span>
      ))}
    </span>
  );
}
