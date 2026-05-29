"use client";

import { useState } from "react";
import type { ManageStrings } from "@/lib/booking/manage-strings";

export function ManageView({
  token,
  whenText,
  reference,
  initialCancelled,
  strings,
  bookNewHref,
}: {
  token: string;
  whenText: string;
  reference: string;
  initialCancelled: boolean;
  strings: ManageStrings;
  bookNewHref: string;
}) {
  const [cancelled, setCancelled] = useState(initialCancelled);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function cancel() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, action: "cancel" }),
      });
      if (!res.ok) throw new Error("cancel");
      setCancelled(true);
    } catch {
      setError(strings.error);
    } finally {
      setBusy(false);
    }
  }

  if (cancelled) {
    return (
      <div className="flex flex-col gap-3">
        <h1 className="font-serif text-[26px] font-light tracking-[-0.01em]">{strings.cancelledTitle}</h1>
        <p className="text-[15px] leading-[1.5] text-ink">
          {initialCancelled ? strings.alreadyCancelledBody : strings.cancelledBody}
        </p>
        <a
          href={bookNewHref}
          className="self-start text-[12.5px] uppercase tracking-[0.1em] text-ink underline-offset-4 hover:text-signal hover:underline"
        >
          {strings.bookNew}
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="font-serif text-[26px] font-light tracking-[-0.01em]">{strings.title}</h1>
      <p className="text-[15px] leading-[1.5] text-ink">{strings.leadTemplate.replace("{when}", whenText)}</p>
      <dl className="flex gap-2 border-t border-line pt-4 text-[13px]">
        <dt className="uppercase tracking-[0.12em] text-ink-muted">{strings.refLabel}:</dt>
        <dd className="tabular-nums">{reference}</dd>
      </dl>
      {error && <p className="text-[13px] text-signal">{error}</p>}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={cancel}
          disabled={busy}
          className="rounded-none bg-ink px-5 py-3 text-[13.5px] text-bone hover:bg-green-deep disabled:opacity-60"
        >
          {busy ? "…" : strings.cancelCta}
        </button>
        <a href={bookNewHref} className="text-[12.5px] uppercase tracking-[0.1em] text-ink-muted hover:text-ink">
          {strings.bookNew}
        </a>
      </div>
    </div>
  );
}
