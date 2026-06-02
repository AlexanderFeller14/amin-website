"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowLeft, Check, ChevronLeft, ChevronRight } from "lucide-react";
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
import { TIMEZONE } from "@/lib/booking/config";
import type { MeetingFormat, SlotOption } from "@/lib/booking/types";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

type T = Dictionary["booking"];
type Step = "format" | "schedule" | "details" | "done";

const pad = (n: number) => String(n).padStart(2, "0");
const DAY = 86_400_000;

function nowYearMonth(): { year: number; month: number } {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit" })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return { year: Number(parts.year), month: Number(parts.month) - 1 };
}

function weekdayHeaders(locale: string): string[] {
  // Monday-first; 2024-01-01 is a Monday.
  const base = Date.UTC(2024, 0, 1);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(base + i * DAY)));
}

function monthTitle(locale: string, year: number, month: number): string {
  return new Intl.DateTimeFormat(locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month, 1, 12)),
  );
}

function dayLongLabel(locale: string, dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}

/** Calendar matrix: weeks of 7 cells, each a day number or null (Monday-first). */
function monthMatrix(year: number, month: number): (number | null)[][] {
  const firstDow = (new Date(Date.UTC(year, month, 1)).getUTCDay() + 6) % 7; // 0 = Mon
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells: (number | null)[] = Array.from({ length: firstDow }, () => null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

export function BookingWidget({ t, locale }: { t: T; locale: Locale }) {
  const [step, setStep] = useState<Step>("format");
  const [format, setFormat] = useState<MeetingFormat | null>(null);

  const [view, setView] = useState(nowYearMonth);
  const [daysByDate, setDaysByDate] = useState<Record<string, SlotOption[]>>({});
  const [durationMin, setDurationMin] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<SlotOption | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    year: "",
    topic: t.detailsStep.topicOptions[0]?.value ?? "",
    message: "",
    consent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    reference: string;
    start: string;
    format: MeetingFormat;
    onlineMeetingUrl: string | null;
  } | null>(null);

  const now = useMemo(() => nowYearMonth(), []);
  const viewIndex = view.year * 12 + view.month;
  const nowIndex = now.year * 12 + now.month;
  const canPrev = viewIndex > nowIndex;
  const canNext = viewIndex < nowIndex + 11;

  const [reloadKey, setReloadKey] = useState(0);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    // Prefetch on mount + on month change (not gated on the step) so the
    // calendar is already filled by the time the client reaches it.
    const from = `${view.year}-${pad(view.month + 1)}-01`;
    const last = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
    const to = `${view.year}-${pad(view.month + 1)}-${pad(last)}`;
    let active = true;
    setLoading(true);
    setLoadError(false);
    fetch(`/api/availability?from=${from}&to=${to}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("availability"))))
      .then((data: { days: { date: string; slots: SlotOption[] }[]; settings: { durationMin: number } }) => {
        if (!active) return;
        const map: Record<string, SlotOption[]> = {};
        for (const d of data.days) map[d.date] = d.slots;
        setDaysByDate(map);
        setDurationMin(data.settings.durationMin);
      })
      .catch(() => {
        if (active) {
          setLoadError(true);
          setDaysByDate({});
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [view.year, view.month, reloadKey]);
  /* eslint-enable react-hooks/set-state-in-effect */

  function chooseFormat(f: MeetingFormat) {
    setFormat(f);
    setStep("schedule");
  }

  function chooseDay(dateKey: string) {
    setSelectedDate(dateKey);
    setSelectedSlot(null);
  }

  async function submit() {
    if (!format || !selectedSlot) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          format,
          start: selectedSlot.start,
          name: form.name,
          email: form.email,
          phone: form.phone,
          birthYear: form.year,
          topic: form.topic,
          message: form.message,
          locale,
          consent: form.consent,
          company: "",
        }),
      });
      if (res.status === 201) {
        const data = (await res.json()) as { booking: typeof result };
        setResult(data.booking);
        setStep("done");
      } else if (res.status === 409) {
        setSubmitError(t.errors.slotTaken);
        setStep("schedule");
        setSelectedSlot(null);
        setReloadKey((k) => k + 1);
      } else {
        setSubmitError(t.errors.generic);
      }
    } catch {
      setSubmitError(t.errors.generic);
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setStep("format");
    setFormat(null);
    setSelectedDate(null);
    setSelectedSlot(null);
    setResult(null);
    setSubmitError(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      year: "",
      topic: t.detailsStep.topicOptions[0]?.value ?? "",
      message: "",
      consent: false,
    });
  }

  const weekdays = useMemo(() => weekdayHeaders(locale), [locale]);
  const daySlots = selectedDate ? (daysByDate[selectedDate] ?? []) : [];
  const detailsValid =
    form.name.trim().length >= 2 &&
    /.+@.+\..+/.test(form.email) &&
    form.consent &&
    (format !== "phone" || form.phone.trim().length > 0);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-baseline justify-between border-b border-line pb-4">
        <span className="font-serif text-[22px] font-normal tracking-[-0.005em]">{t.cardTitle}</span>
        <span className="text-[11px] uppercase tracking-[0.1em] text-ink-muted">{t.cardRef}</span>
      </div>

      {submitError && (
        <p role="alert" className="border border-signal/40 bg-signal/5 px-3 py-2 text-[13px] text-signal">
          {submitError}
        </p>
      )}

      {/* Step: format */}
      {step === "format" && (
        <div className="flex flex-col gap-3">
          <p className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">{t.formatStep.title}</p>
          <div className="flex flex-col gap-2.5">
            {t.formatStep.options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => chooseFormat(opt.value)}
                className="group flex items-center justify-between border border-line px-4 py-3.5 text-left transition-colors hover:border-ink hover:bg-ink/[.03]"
              >
                <span>
                  <span className="block text-[15px] font-medium text-ink">{opt.label}</span>
                  <span className="block text-[12.5px] text-ink-muted">{opt.hint}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-ink-muted transition-colors group-hover:text-ink" strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step: schedule (date + time) */}
      {step === "schedule" && (
        <div className="flex flex-col gap-4">
          <StepBack onClick={reset} label={t.formatLabels[format ?? "online"]} />

          <div className="flex items-center justify-between">
            <span className="font-serif text-[18px] capitalize">{monthTitle(locale, view.year, view.month)}</span>
            <div className="flex gap-1">
              <IconBtn
                disabled={!canPrev}
                ariaLabel={t.dateStep.prev}
                onClick={() => setView((v) => (v.month === 0 ? { year: v.year - 1, month: 11 } : { ...v, month: v.month - 1 }))}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
              </IconBtn>
              <IconBtn
                disabled={!canNext}
                ariaLabel={t.dateStep.next}
                onClick={() => setView((v) => (v.month === 11 ? { year: v.year + 1, month: 0 } : { ...v, month: v.month + 1 }))}
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
              </IconBtn>
            </div>
          </div>

          {/* Calendar */}
          <div>
            <div className="grid grid-cols-7 gap-1 pb-1">
              {weekdays.map((w, i) => (
                <span key={i} className="text-center text-[10px] uppercase tracking-[0.08em] text-ink-muted-2">
                  {w}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {monthMatrix(view.year, view.month)
                .flat()
                .map((day, i) => {
                  if (day === null) return <span key={i} />;
                  const dateKey = `${view.year}-${pad(view.month + 1)}-${pad(day)}`;
                  const has = (daysByDate[dateKey]?.length ?? 0) > 0;
                  const isSelected = selectedDate === dateKey;
                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={loading || !has}
                      onClick={() => chooseDay(dateKey)}
                      aria-pressed={isSelected}
                      className={[
                        "aspect-square text-[13px] tabular-nums transition-colors",
                        isSelected
                          ? "bg-ink text-bone"
                          : loading
                            ? "animate-pulse cursor-default text-ink-muted-2/50"
                            : has
                              ? "text-ink hover:bg-ink/[.06]"
                              : "cursor-default text-ink-muted-2/40",
                      ].join(" ")}
                    >
                      {day}
                    </button>
                  );
                })}
            </div>
            <p className="pt-2 text-[10.5px] text-ink-muted">{t.dateStep.timezoneNote}</p>
          </div>

          {/* Times */}
          <div className="border-t border-line pt-4">
            {loading ? (
              <p className="text-[13px] text-ink-muted">{t.dateStep.loading}</p>
            ) : loadError ? (
              <p className="text-[13px] text-signal">{t.errors.loadFailed}</p>
            ) : !selectedDate ? (
              Object.keys(daysByDate).length === 0 ? (
                <p className="text-[13px] text-ink-muted">{t.dateStep.noSlots}</p>
              ) : (
                <p className="text-[13px] text-ink-muted">{t.dateStep.title}</p>
              )
            ) : (
              <>
                <p className="pb-2 text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
                  {dayLongLabel(locale, selectedDate)}
                </p>
                {daySlots.length === 0 ? (
                  <p className="text-[13px] text-ink-muted">{t.timeStep.none}</p>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4">
                      {daySlots.map((slot) => {
                        const active = selectedSlot?.start === slot.start;
                        return (
                          <button
                            key={slot.start}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={[
                              "border px-2 py-1.5 text-[13px] tabular-nums transition-colors",
                              active ? "border-ink bg-ink text-bone" : "border-line text-ink hover:border-ink",
                            ].join(" ")}
                          >
                            {slot.label}
                          </button>
                        );
                      })}
                    </div>
                    {durationMin && (
                      <p className="pt-2 text-[10.5px] text-ink-muted">
                        {t.timeStep.durationNote.replace("{min}", String(durationMin))}
                      </p>
                    )}
                  </>
                )}
              </>
            )}
          </div>

          {selectedSlot && (
            <div className="flex justify-end">
              <PrimaryBtn onClick={() => setStep("details")}>
                {t.buttons.next}
                <ArrowRight className="ml-2 h-3.5 w-3.5" strokeWidth={1.5} />
              </PrimaryBtn>
            </div>
          )}
        </div>
      )}

      {/* Step: details */}
      {step === "details" && format && selectedSlot && selectedDate && (
        <form
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            if (detailsValid) void submit();
          }}
        >
          <StepBack onClick={() => setStep("schedule")} label={t.detailsStep.title} />

          {/* Summary */}
          <dl className="grid grid-cols-3 gap-3 border border-line px-4 py-3 text-[13px]">
            <SummaryItem label={t.summary.formatLabel} value={t.formatLabels[format]} />
            <SummaryItem label={t.summary.dateLabel} value={dayLongLabel(locale, selectedDate)} />
            <SummaryItem label={t.summary.timeLabel} value={selectedSlot.label} />
          </dl>

          <div className="grid grid-cols-2 gap-4">
            <Field id="bk-name" label={t.detailsStep.nameLabel}>
              <Input
                id="bk-name"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder={t.detailsStep.namePlaceholder}
                required
                autoComplete="name"
              />
            </Field>
            <Field id="bk-year" label={t.detailsStep.yearLabel}>
              <Input
                id="bk-year"
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                inputMode="numeric"
                placeholder={t.detailsStep.yearPlaceholder}
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field id="bk-email" label={t.detailsStep.emailLabel}>
              <Input
                id="bk-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder={t.detailsStep.emailPlaceholder}
                required
                autoComplete="email"
              />
            </Field>
            <Field id="bk-phone" label={t.detailsStep.phoneLabel}>
              <Input
                id="bk-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder={t.detailsStep.phonePlaceholder}
                required={format === "phone"}
                autoComplete="tel"
              />
              {format === "phone" && (
                <span className="text-[10.5px] text-ink-muted">{t.detailsStep.phoneRequiredNote}</span>
              )}
            </Field>
          </div>

          <Field id="bk-topic" label={t.detailsStep.topicLabel}>
            <Select value={form.topic} onValueChange={(v) => setForm((f) => ({ ...f, topic: String(v) }))}>
              <SelectTrigger id="bk-topic" className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {t.detailsStep.topicOptions.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field id="bk-msg" label={t.detailsStep.messageLabel}>
            <Textarea
              id="bk-msg"
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              placeholder={t.detailsStep.messagePlaceholder}
              className="min-h-[80px]"
            />
          </Field>

          <label className="flex items-start gap-2.5 text-[12.5px] leading-[1.5] text-ink-muted">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
              required
              className="mt-0.5 h-4 w-4 shrink-0 accent-ink"
            />
            <span>
              {t.detailsStep.consentPre}
              <a href={`/${locale}/datenschutz`} className="underline hover:text-signal" target="_blank" rel="noreferrer">
                {t.detailsStep.consentLink}
              </a>
              {t.detailsStep.consentPost}
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="max-w-[32ch] text-[10.5px] uppercase leading-[1.6] tracking-[0.06em] text-ink-muted">
              {t.detailsStep.privacy}
            </span>
            <PrimaryBtn type="submit" disabled={!detailsValid || submitting}>
              {submitting ? t.buttons.submitting : t.buttons.submit}
              {!submitting && <ArrowRight className="ml-2 h-3.5 w-3.5" strokeWidth={1.5} />}
            </PrimaryBtn>
          </div>
        </form>
      )}

      {/* Step: done */}
      {step === "done" && result && (
        <div className="flex flex-col gap-4 py-2">
          <span className="inline-flex h-10 w-10 items-center justify-center bg-ink text-bone">
            <Check className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <h3 className="font-serif text-[26px] font-light tracking-[-0.01em]">{t.confirmation.title}</h3>
          <p className="text-[15px] leading-[1.5] text-ink">
            {t.confirmation.body.replace("{email}", form.email)}
          </p>
          <p className="text-[14px] text-ink">
            {result.format === "online" && t.confirmation.onlineLine}
            {result.format === "phone" && t.confirmation.phoneLine}
            {result.format === "office" && t.confirmation.officeLine}
          </p>
          <dl className="flex gap-2 border-t border-line pt-4 text-[13px]">
            <dt className="uppercase tracking-[0.12em] text-ink-muted">{t.confirmation.referenceLabel}:</dt>
            <dd className="tabular-nums">{result.reference}</dd>
          </dl>
          <p className="text-[12.5px] text-ink-muted">{t.confirmation.manageNote}</p>
          <div>
            <button
              type="button"
              onClick={reset}
              className="text-[13px] uppercase tracking-[0.1em] text-ink underline-offset-4 hover:text-signal hover:underline"
            >
              {t.confirmation.addAnother}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
        {label}
      </Label>
      {children}
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <dt className="text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">{label}</dt>
      <dd className="text-[13px] leading-[1.3] text-ink">{value}</dd>
    </div>
  );
}

function StepBack({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 self-start text-[10.5px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
      {label}
    </button>
  );
}

function PrimaryBtn({
  children,
  onClick,
  type = "button",
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="rounded-none bg-ink px-5 py-3.5 text-[13.5px] text-bone hover:bg-green-deep"
    >
      {children}
    </Button>
  );
}

function IconBtn({
  children,
  onClick,
  disabled,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className="flex h-7 w-7 items-center justify-center border border-line text-ink transition-colors hover:border-ink disabled:cursor-default disabled:opacity-30"
    >
      {children}
    </button>
  );
}
