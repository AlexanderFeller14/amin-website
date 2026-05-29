import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { type Locale } from "@/lib/i18n/config";

// Temporary "coming soon" state: the real client testimonials are not in yet.
// The original card layout + fake data are preserved in git history and in the
// dictionaries (testimonials.items), so restoring real voices later is easy.
const PLACEHOLDER: Record<Locale, { kicker: string; pre: string; em: string; post: string; body: string }> = {
  de: {
    kicker: "Kundenstimmen",
    pre: "Echte Stimmen folgen ",
    em: "in Kürze",
    post: ".",
    body: "Hier erscheinen bald echte Rückmeldungen von Mandantinnen und Mandanten.",
  },
  en: {
    kicker: "Client voices",
    pre: "Real testimonials are ",
    em: "coming soon",
    post: ".",
    body: "Genuine feedback from clients will appear here soon.",
  },
  fr: {
    kicker: "Témoignages",
    pre: "De vrais témoignages arrivent ",
    em: "bientôt",
    post: ".",
    body: "De véritables retours de clients apparaîtront ici prochainement.",
  },
  es: {
    kicker: "Opiniones",
    pre: "Las opiniones reales llegan ",
    em: "pronto",
    post: ".",
    body: "Aquí aparecerán pronto comentarios reales de clientes.",
  },
};

export function Testimonials({ locale }: { locale: Locale }) {
  const p = PLACEHOLDER[locale] ?? PLACEHOLDER.de;
  return (
    <section id="stimmen" className="relative bg-paper py-[clamp(72px,10vw,140px)]">
      <span className="deckle-top" aria-hidden="true" />
      <span className="deckle-bottom" aria-hidden="true" />

      <div className="wrap">
        <SectionHead index="05" kicker={p.kicker}>
          {p.pre}
          <em className="italic text-green">{p.em}</em>
          {p.post}
        </SectionHead>

        <div className="grid grid-cols-12">
          <Reveal
            as="div"
            className="col-span-12 border border-line bg-paper px-8 py-14 text-center shadow-[0_1px_0_rgba(26,23,15,.05),0_12px_32px_-22px_rgba(26,23,15,.35)] lg:col-span-8 lg:col-start-3"
          >
            <p className="mx-auto max-w-[46ch] font-serif text-[clamp(18px,1.8vw,24px)] font-light italic leading-[1.45] text-ink-muted">
              {p.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
