import { requireAdmin } from "@/lib/auth/dal";
import { getPastBookings, getPendingBookings, getUpcomingBookings } from "@/lib/admin/queries";
import { fmtDateTime } from "@/lib/admin/format";
import type { Booking } from "@/lib/db/schema";
import { acceptBookingAction, cancelBookingAction, rejectBookingAction } from "../actions";

export const dynamic = "force-dynamic";

const FMT: Record<string, string> = { online: "Online", phone: "Telefon", office: "Vor Ort" };
const STATUS_LABEL: Record<string, string> = {
  pending: "ausstehend",
  confirmed: "bestätigt",
  rejected: "abgelehnt",
  cancelled: "storniert",
};

export default async function TerminePage() {
  await requireAdmin("de");
  const [pending, upcoming, past] = await Promise.all([
    getPendingBookings(),
    getUpcomingBookings(),
    getPastBookings(30),
  ]);

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-[32px] font-light tracking-[-0.01em]">Termine</h1>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-signal">Neue Anfragen ({pending.length})</h2>
        {pending.length === 0 ? (
          <p className="text-[14px] text-ink-muted">Keine offenen Anfragen.</p>
        ) : (
          pending.map((b) => <BookingRow key={b.id} b={b} mode="pending" />)
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Bestätigt, kommend ({upcoming.length})</h2>
        {upcoming.length === 0 ? (
          <p className="text-[14px] text-ink-muted">Keine kommenden Termine.</p>
        ) : (
          upcoming.map((b) => <BookingRow key={b.id} b={b} mode="confirmed" />)
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Vergangen / abgelehnt / storniert</h2>
        {past.length === 0 ? (
          <p className="text-[14px] text-ink-muted">Nichts vorhanden.</p>
        ) : (
          past.map((b) => <BookingRow key={b.id} b={b} mode="past" />)
        )}
      </section>
    </div>
  );
}

function BookingRow({ b, mode }: { b: Booking; mode: "pending" | "confirmed" | "past" }) {
  return (
    <div
      className={`flex flex-col gap-1.5 border p-4 ${
        mode === "pending" ? "border-signal/50 bg-signal/[.04]" : "border-line"
      }`}
    >
      <div className="flex flex-wrap justify-between gap-2">
        <span className="font-medium">{fmtDateTime(b.startsAt)}</span>
        <span className="text-[12px] uppercase tracking-[0.1em] text-ink-muted">
          {FMT[b.format]} · {b.reference} · {STATUS_LABEL[b.status] ?? b.status}
        </span>
      </div>
      <div className="text-[14px]">
        {b.name} ·{" "}
        <a className="hover:text-signal" href={`mailto:${b.email}`}>
          {b.email}
        </a>
        {b.phone ? ` · ${b.phone}` : ""}
        {b.birthYear ? ` · ${b.birthYear}` : ""}
      </div>
      {b.topic && <div className="text-[13px] text-ink-muted">Thema: {b.topic}</div>}
      {b.message && <div className="text-[13px] text-ink-muted">{b.message}</div>}
      {b.onlineMeetingUrl && (
        <a className="text-[13px] text-signal hover:underline" href={b.onlineMeetingUrl} target="_blank" rel="noreferrer">
          Meeting-Link
        </a>
      )}

      {mode === "pending" && (
        <div className="mt-1 flex gap-3">
          <form action={acceptBookingAction}>
            <input type="hidden" name="id" value={b.id} />
            <button className="border border-ink bg-ink px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] text-bone hover:bg-green-deep">
              Annehmen
            </button>
          </form>
          <form action={rejectBookingAction}>
            <input type="hidden" name="id" value={b.id} />
            <button className="border border-line px-4 py-1.5 text-[12px] uppercase tracking-[0.1em] text-signal hover:border-signal">
              Ablehnen
            </button>
          </form>
        </div>
      )}

      {mode === "confirmed" && (
        <form action={cancelBookingAction} className="mt-1">
          <input type="hidden" name="id" value={b.id} />
          <button className="text-[12px] uppercase tracking-[0.1em] text-signal hover:underline">Stornieren</button>
        </form>
      )}
    </div>
  );
}
