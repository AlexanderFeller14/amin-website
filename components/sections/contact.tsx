import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { Blob } from "@/components/blob";
import { BookingWidget } from "@/components/booking/booking-widget";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

export function Contact({
  t,
  booking,
  locale,
}: {
  t: Dictionary["contact"];
  booking: Dictionary["booking"];
  locale: Locale;
}) {
  const META: { lbl: string; val: React.ReactNode }[] = [
    {
      lbl: t.meta.locationLabel,
      val: (
        <>
          Bernstrasse 162
          <br />
          3052 Zollikofen
          <br />
          <span className="mt-1 inline-block text-[14px] text-bone-2">{t.meta.locationExtra}</span>
        </>
      ),
    },
    {
      lbl: t.meta.phoneLabel,
      val: (
        <a className="hover:text-signal" href="tel:+41764674002">
          +41&nbsp;76&nbsp;467&nbsp;40&nbsp;02
        </a>
      ),
    },
    {
      lbl: t.meta.emailLabel,
      val: (
        <a className="break-words hover:text-signal" href="mailto:amin.barraza@swisslife-select.ch">
          amin.barraza
          <wbr />
          @swisslife-select.ch
        </a>
      ),
    },
    {
      lbl: t.meta.hoursLabel,
      val: (
        <>
          {t.meta.hoursLine1}
          <br />
          {t.meta.hoursLine2}
        </>
      ),
    },
  ];

  return (
    <section
      id="kontakt"
      className="relative overflow-hidden bg-green-deep py-[clamp(72px,10vw,140px)] text-bone"
    >
      <Blob variant="warm" className="-top-20 -right-24 h-[580px] w-[580px] opacity-60 blur-[60px]" />

      <div className="wrap relative z-[2]">
        <SectionHead index="07" kicker={t.kicker} variant="dark">
          {t.head.pre}
          <em className="italic text-signal">{t.head.em}</em>
          {t.head.post}
        </SectionHead>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 flex flex-col gap-12 md:col-span-5">
            <Reveal
              as="p"
              className="font-serif text-[clamp(28px,3vw,42px)] font-light italic leading-[1.15] tracking-[-0.015em] text-bone"
            >
              {t.lead}
            </Reveal>

            <Reveal delay={0.08}>
              <span className="signature" style={{ color: "var(--signal)" }}>
                Amin Barraza
                <small className="mt-2 block rotate-[3deg] font-sans text-[10px] font-medium not-italic uppercase tracking-[0.12em] text-bone-2">
                  {t.signatureRole}
                </small>
              </span>
            </Reveal>

            <div className="grid grid-cols-2 gap-8 border-t border-bone/[.18] pt-6">
              {META.map((m, i) => (
                <Reveal key={m.lbl} delay={0.05 * i} className="flex flex-col gap-1.5">
                  <span className="text-[10.5px] uppercase tracking-[0.12em] text-bone-2">{m.lbl}</span>
                  <span className="text-[17px] leading-[1.4] text-bone">{m.val}</span>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal
            as="div"
            delay={0.15}
            className="col-span-12 bg-bone px-6 py-10 text-ink md:col-span-6 md:col-start-7 md:px-10 md:py-11"
          >
            <BookingWidget t={booking} locale={locale} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
