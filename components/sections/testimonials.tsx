import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { Avatar } from "@/components/avatar";
import type { Dictionary } from "@/lib/i18n/types";

const STATIC = [
  { initials: "AK", tone: "green" as const, tilt: "rotate-[-0.4deg]" },
  { initials: "TS", tone: "warm" as const, tilt: "rotate-[0.3deg]" },
  { initials: "HM", tone: "ink" as const, tilt: "rotate-[-0.2deg]" },
];

export function Testimonials({ t }: { t: Dictionary["testimonials"] }) {
  const testis = STATIC.map((s, i) => ({ ...s, ...t.items[i] }));
  return (
    <section
      id="stimmen"
      className="relative bg-paper py-[clamp(72px,10vw,140px)]"
    >
      <span className="deckle-top" aria-hidden="true" />
      <span className="deckle-bottom" aria-hidden="true" />

      <div className="wrap">
        <SectionHead index="05" kicker={t.kicker}>
          {t.head.pre}
          <em className="italic text-green">{t.head.em}</em>
          {t.head.post}
        </SectionHead>

        <div className="grid grid-cols-12 gap-6">
          {testis.map((item, i) => (
            <Reveal
              key={item.name}
              delay={0.1 * i}
              as="article"
              className={`col-span-12 flex min-h-[380px] flex-col gap-6 border border-line bg-paper px-8 pb-7 pt-9 shadow-[0_1px_0_rgba(26,23,15,.05),0_12px_32px_-22px_rgba(26,23,15,.35)] sm:col-span-6 lg:col-span-4 ${item.tilt}`}
            >
              <p className="relative font-serif text-[clamp(20px,1.6vw,26px)] font-light italic leading-[1.32] tracking-[-0.008em] text-ink">
                <span
                  aria-hidden="true"
                  className="mb-4 block h-6 font-serif text-[64px] not-italic leading-[0.5] text-green"
                >
                  &ldquo;
                </span>
                {item.quote}
              </p>

              <div className="mt-auto flex items-end justify-between gap-3 border-t border-line-soft pt-4">
                <div className="flex items-center gap-3.5">
                  <Avatar initials={item.initials} tone={item.tone} />
                  <div>
                    <div className="text-[14px] font-medium">{item.name}</div>
                    <div className="mt-1 text-[10.5px] uppercase tracking-[0.08em] leading-[1.5] text-ink-muted">
                      {item.meta.map((m, j) => (
                        <div key={j}>{m}</div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-[24px] font-light italic leading-none tracking-[-0.01em] tabular text-green">
                    {item.saved}
                  </div>
                  <div className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.1em] text-ink-muted">
                    {item.savedLbl}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
