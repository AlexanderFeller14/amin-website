import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SiteHeader } from "@/components/sections/site-header";
import { Hero } from "@/components/sections/hero";
import { Ticker } from "@/components/sections/ticker";
import { Problem } from "@/components/sections/problem";
import { Services } from "@/components/sections/services";
import { Process } from "@/components/sections/process";
import { Benefits } from "@/components/sections/benefits";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { SiteFooter } from "@/components/sections/site-footer";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SiteHeader locale={lang} t={dict.nav} />
      <main id="top">
        <Hero t={dict.hero} />
        <Ticker items={dict.ticker} />
        <Problem t={dict.problem} />
        <Services t={dict.services} />
        <Process t={dict.process} />
        <Benefits t={dict.benefits} />
        <Testimonials t={dict.testimonials} />
        <Faq t={dict.faq} />
        <Contact t={dict.contact} booking={dict.booking} locale={lang} />
      </main>
      <SiteFooter locale={lang} t={dict.footer} nav={dict.nav} />
    </>
  );
}
