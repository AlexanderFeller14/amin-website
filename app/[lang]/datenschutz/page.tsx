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
    title: dict.meta.datenschutz.title,
    description: dict.meta.datenschutz.description,
  };
}

export default async function DatenschutzPage({
  params,
}: PageProps<"/[lang]/datenschutz">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.datenschutz;

  return (
    <>
      <SiteHeader locale={lang} t={dict.nav} />
      <main id="top">
        <LegalPage
          index="09"
          kicker={t.kicker}
          title={
            <>
              {t.titlePre}
              <em className="italic text-green">{t.titleEm}</em>
            </>
          }
          updated={t.updated}
        >
          <LegalSection title={t.summary.title} number="01">
            <p>{t.summary.body}</p>
          </LegalSection>

          <LegalSection title={t.controller.title} number="02">
            <p>
              {t.controller.address}
              <br />
              {t.controller.emailLabel}{" "}
              <a
                className="underline-link break-all"
                href="mailto:amin.barraza@swisslife-select.ch"
              >
                amin.barraza@swisslife-select.ch
              </a>
              .
            </p>
            <p>{t.controller.body2}</p>
          </LegalSection>

          <LegalSection title={t.legalBasis.title} number="03">
            <p>{t.legalBasis.body}</p>
          </LegalSection>

          <LegalSection title={t.dataTypes.title} number="04">
            <p>{t.dataTypes.intro}</p>
            <ul>
              {t.dataTypes.items.map((item, i) => (
                <li key={i}>
                  <strong>{item.strong}</strong>
                  {item.rest}
                </li>
              ))}
            </ul>
          </LegalSection>

          <LegalSection title={t.purposes.title} number="05">
            <p>{t.purposes.body}</p>
          </LegalSection>

          <LegalSection title={t.sharing.title} number="06">
            {t.sharing.body.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </LegalSection>

          <LegalSection title={t.hosting.title} number="07">
            <p>{t.hosting.body}</p>
          </LegalSection>

          <LegalSection title={t.cookies.title} number="08">
            <p>{t.cookies.body}</p>
          </LegalSection>

          <LegalSection title={t.retention.title} number="09">
            <p>{t.retention.body}</p>
          </LegalSection>

          <LegalSection title={t.rights.title} number="10">
            <p>{t.rights.intro}</p>
            <ul>
              {t.rights.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <p>{t.rights.outro}</p>
          </LegalSection>

          <LegalSection title={t.security.title} number="11">
            <p>{t.security.body}</p>
          </LegalSection>

          <LegalSection title={t.changes.title} number="12">
            <p>{t.changes.body}</p>
          </LegalSection>
        </LegalPage>
      </main>
      <SiteFooter locale={lang} t={dict.footer} nav={dict.nav} />
    </>
  );
}
