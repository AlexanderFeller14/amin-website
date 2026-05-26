import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import type { Dictionary } from "@/lib/i18n/types";

const NUMBERS = ["01", "02", "03", "04"];

export function Process({ t }: { t: Dictionary["process"] }) {
  const steps = t.steps.map((s, i) => ({ ...s, n: NUMBERS[i] }));
  return (
    <section
      id="prozess"
      className="relative bg-green-deep py-[clamp(72px,10vw,140px)] text-bone"
    >
      <div className="wrap">
        <SectionHead index="03" kicker={t.kicker} variant="dark">
          {t.head.pre}
          <em className="italic text-signal">{t.head.em}</em>
          {t.head.post}
        </SectionHead>

        <div className="grid grid-cols-12 gap-6">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={0.08 * i}
              className="relative col-span-12 flex flex-col gap-5 border-t border-bone/[.22] pt-6 sm:col-span-6 lg:col-span-3"
            >
              <div className="font-serif text-[clamp(56px,6vw,96px)] font-light italic leading-[0.9] tracking-[-0.02em] tabular text-signal">
                {s.n}
              </div>
              <h4 className="font-serif text-[22px] font-normal leading-[1.15] tracking-[-0.01em]">
                {s.title}
              </h4>
              <p className="max-w-[30ch] text-[14px] leading-[1.55] text-bone-2">
                {s.body}
              </p>
              <div className="mt-auto border-t border-bone/[.14] pt-3.5 text-[10.5px] uppercase tracking-[0.1em] text-bone-2">
                {s.dur}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
