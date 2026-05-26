import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";
import { LegalPage, LegalSection } from "@/components/sections/legal-page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    title: dict.meta.impressum.title,
    description: dict.meta.impressum.description,
  };
}

export default async function ImpressumPage({
  params,
}: PageProps<"/[lang]/impressum">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.impressum;

  return (
    <>
      <SiteHeader locale={lang} t={dict.nav} />
      <main id="top">
        <LegalPage
          index="08"
          kicker={t.kicker}
          title={
            <>
              {t.titlePre}
              <em className="italic text-green">{t.titleEm}</em>
            </>
          }
          updated={t.updated}
        >
          <LegalSection title={t.provider.title} number="01">
            <p>
              {t.provider.lines.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < t.provider.lines.length - 1 && <br />}
                </span>
              ))}
            </p>
            <p>
              {t.provider.phoneLabel}{" "}
              <a className="underline-link" href="tel:+41764674002">
                +41 76 467 40 02
              </a>
              <br />
              {t.provider.emailLabel}{" "}
              <a
                className="underline-link break-all"
                href="mailto:amin.barraza@swisslife-select.ch"
              >
                amin.barraza@swisslife-select.ch
              </a>
            </p>
          </LegalSection>

          <LegalSection title={t.activity.title} number="02">
            <p>{t.activity.body}</p>
          </LegalSection>

          <LegalSection title={t.supervision.title} number="03">
            <p>
              {t.supervision.body.map((line, i) => (
                <span key={i}>
                  {line}
                  {i < t.supervision.body.length - 1 && <br />}
                </span>
              ))}
            </p>
          </LegalSection>

          <LegalSection title={t.responsibility.title} number="04">
            <p>{t.responsibility.body}</p>
          </LegalSection>

          <LegalSection title={t.liabilityContent.title} number="05">
            <p>{t.liabilityContent.body}</p>
          </LegalSection>

          <LegalSection title={t.liabilityLinks.title} number="06">
            <p>{t.liabilityLinks.body}</p>
          </LegalSection>

          <LegalSection title={t.copyright.title} number="07">
            <p>{t.copyright.body}</p>
          </LegalSection>

          <LegalSection title={t.law.title} number="08">
            <p>{t.law.body}</p>
          </LegalSection>
        </LegalPage>
      </main>
      <SiteFooter locale={lang} t={dict.footer} nav={dict.nav} />
    </>
  );
}
