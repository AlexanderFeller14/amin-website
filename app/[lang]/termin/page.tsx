import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { BookingWidget } from "@/components/booking/booking-widget";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: `${dict.booking.cardTitle} · Amin Finanzberatung`,
    description: dict.contact.lead,
  };
}

export default async function TerminPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} t={dict.nav} />
      <main id="top">
        <section className="relative overflow-hidden bg-green-deep py-[clamp(72px,10vw,140px)] text-bone">
          <div className="wrap relative z-[2]">
            <div className="mx-auto max-w-[560px] bg-bone px-6 py-10 text-ink md:px-10 md:py-11">
              <BookingWidget t={dict.booking} locale={lang} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter locale={lang} t={dict.footer} nav={dict.nav} />
    </>
  );
}
