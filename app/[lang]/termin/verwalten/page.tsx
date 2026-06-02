import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { ManageView } from "@/components/booking/manage-view";
import { getBookingByManageToken } from "@/lib/booking/queries";
import { manageStrings } from "@/lib/booking/manage-strings";
import { TIMEZONE } from "@/lib/booking/config";

export const dynamic = "force-dynamic";

export default async function ManagePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ token?: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const { token } = await searchParams;
  const dict = await getDictionary(lang);
  const s = manageStrings(lang);

  const booking = token ? await getBookingByManageToken(token) : null;
  const whenText = booking
    ? new Intl.DateTimeFormat(lang, {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: TIMEZONE,
      }).format(booking.startsAt)
    : "";

  return (
    <>
      <SiteHeader locale={lang} t={dict.nav} />
      <main id="top">
        <section className="relative overflow-hidden bg-green-deep py-[clamp(72px,10vw,140px)] text-bone">
          <div className="wrap relative z-[2]">
            <div className="mx-auto max-w-[520px] bg-bone px-6 py-10 text-ink md:px-10 md:py-11">
              {booking ? (
                <ManageView
                  token={token ?? ""}
                  whenText={whenText}
                  reference={booking.reference}
                  initialCancelled={booking.status !== "pending" && booking.status !== "confirmed"}
                  strings={s}
                  bookNewHref={`/${lang}/termin`}
                />
              ) : (
                <div className="flex flex-col gap-3">
                  <h1 className="font-serif text-[26px] font-light tracking-[-0.01em]">{s.invalidTitle}</h1>
                  <p className="text-[15px] leading-[1.5] text-ink">{s.invalidBody}</p>
                  <a
                    href={`/${lang}/termin`}
                    className="self-start text-[12.5px] uppercase tracking-[0.1em] text-ink underline-offset-4 hover:text-signal hover:underline"
                  >
                    {s.bookNew}
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={lang} t={dict.footer} nav={dict.nav} />
    </>
  );
}
