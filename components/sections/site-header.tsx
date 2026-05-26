import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/language-switcher";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

export function SiteHeader({
  locale,
  t,
}: {
  locale: Locale;
  t: Dictionary["nav"];
}) {
  return (
    <header className="sticky top-0 z-[60] border-b border-line bg-bone/[.88] backdrop-blur">
      <div className="wrap">
        <nav className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-8">
          <Link
            href={`/${locale}`}
            className="font-serif text-[20px] leading-none tracking-[-0.01em]"
            aria-label="Finanz Burrata"
          >
            <span>
              Finanz&nbsp;<em className="italic text-green">Burrata</em>
            </span>
          </Link>

          <ul className="hidden justify-center gap-7 text-[13.5px] md:flex">
            {t.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={`/${locale}${item.href}`}
                  className="group relative py-1 text-ink-2 transition-colors hover:text-ink"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ink transition-transform duration-200 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 text-[11.5px] uppercase tracking-[0.06em] text-ink-muted">
            <LanguageSwitcher current={locale} label={t.language} />
            <Link
              href={`/${locale}#kontakt`}
              className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2.5 text-[12.5px] text-bone transition-colors hover:bg-green-deep hover:border-green-deep"
            >
              {t.appointment}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
