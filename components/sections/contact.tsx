"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/section-head";
import { Blob } from "@/components/blob";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Dictionary } from "@/lib/i18n/types";

export function Contact({ t }: { t: Dictionary["contact"] }) {
  const [sent, setSent] = useState(false);

  const META: { lbl: string; val: React.ReactNode }[] = [
    {
      lbl: t.meta.locationLabel,
      val: (
        <>
          Bernstrasse 162
          <br />
          3052 Zollikofen
          <br />
          <span className="mt-1 inline-block text-[14px] text-bone-2">
            {t.meta.locationExtra}
          </span>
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
        <a
          className="break-words hover:text-signal"
          href="mailto:amin.barraza@swisslife-select.ch"
        >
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
      <Blob
        variant="warm"
        className="-top-20 -right-24 h-[580px] w-[580px] opacity-60 blur-[60px]"
      />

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
                <Reveal
                  key={m.lbl}
                  delay={0.05 * i}
                  className="flex flex-col gap-1.5"
                >
                  <span className="text-[10.5px] uppercase tracking-[0.12em] text-bone-2">
                    {m.lbl}
                  </span>
                  <span className="text-[17px] leading-[1.4] text-bone">
                    {m.val}
                  </span>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal
            as="div"
            delay={0.15}
            className="col-span-12 bg-bone px-6 py-10 text-ink md:col-span-6 md:col-start-7 md:px-10 md:py-11"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="flex flex-col gap-5"
            >
              <div className="flex items-baseline justify-between border-b border-line pb-4">
                <span className="font-serif text-[22px] font-normal tracking-[-0.005em]">
                  {t.form.title}
                </span>
                <span className="text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  {t.form.ref}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field id="name" label={t.form.nameLabel}>
                  <Input
                    id="name"
                    placeholder={t.form.namePlaceholder}
                    required
                    autoComplete="name"
                  />
                </Field>
                <Field id="year" label={t.form.yearLabel}>
                  <Input
                    id="year"
                    inputMode="numeric"
                    placeholder={t.form.yearPlaceholder}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field id="email" label={t.form.emailLabel}>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder={t.form.emailPlaceholder}
                    autoComplete="email"
                  />
                </Field>
                <Field id="phone" label={t.form.phoneLabel}>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+41 79 ___ __ __"
                    autoComplete="tel"
                  />
                </Field>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Field id="topic" label={t.form.topicLabel}>
                  <Select defaultValue={t.form.topicOptions[0].value}>
                    <SelectTrigger id="topic" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {t.form.topicOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field id="when" label={t.form.whenLabel}>
                  <Select defaultValue={t.form.whenOptions[0].value}>
                    <SelectTrigger id="when" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {t.form.whenOptions.map((opt) => (
                        <SelectItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              <Field id="msg" label={t.form.msgLabel}>
                <Textarea
                  id="msg"
                  placeholder={t.form.msgPlaceholder}
                  className="min-h-[88px]"
                />
              </Field>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="max-w-[32ch] text-[10.5px] uppercase leading-[1.6] tracking-[0.06em] text-ink-muted">
                  {t.form.privacy}
                </span>
                <Button
                  type="submit"
                  className="rounded-none bg-ink px-5 py-3.5 text-[13.5px] text-bone hover:bg-green-deep"
                >
                  {sent ? t.form.sent : t.form.submit}
                  {!sent && (
                    <ArrowRight className="ml-2 h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label
        htmlFor={id}
        className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
