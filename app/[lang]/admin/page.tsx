import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { getPendingBookings, getUpcomingBookings } from "@/lib/admin/queries";
import { fmtDateTime } from "@/lib/admin/format";
import type { Booking } from "@/lib/db/schema";
import { acceptBookingAction, rejectBookingAction } from "./actions";

export const dynamic = "force-dynamic";

const FMT: Record<string, string> = { online: "Online", phone: "Telefon", office: "Vor Ort" };

export default async function AdminDashboardPage() {
  await requireAdmin("de");
  const [pending, upcoming] = await Promise.all([getPendingBookings(), getUpcomingBookings()]);
  const links = [
    { href: "/de/admin/termine", label: "Termine", hint: `${pending.length} offen · ${upcoming.length} bestätigt` },
    { href: "/de/admin/verfuegbarkeit", label: "Verfügbarkeit", hint: "Arbeitszeiten & Sperren" },
    { href: "/de/admin/einstellungen", label: "Einstellungen", hint: "Dauer, Puffer, Vorlauf" },
    { href: "/de/admin/kalender", label: "Kalender", hint: "Google & Outlook" },
  ];

  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-[32px] font-light tracking-[-0.01em]">Übersicht</h1>

      {/* Open requests, actionable right here on the landing page. */}
      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-signal">Neue Anfragen ({pending.length})</h2>
        {pending.length === 0 ? (
          <p className="text-[14px] text-ink-muted">Keine offenen Anfragen.</p>
        ) : (
          pending.map((b) => <PendingRequest key={b.id} b={b} />)
        )}
      </section>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="border border-line px-4 py-5 hover:border-ink">
            <span className="block text-[15px] font-medium">{l.label}</span>
            <span className="block text-[12px] text-ink-muted">{l.hint}</span>
          </Link>
        ))}
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Nächste bestätigte Termine</h2>
        {upcoming.length === 0 ? (
          <p className="text-[14px] text-ink-muted">Keine kommenden Termine.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {upcoming.slice(0, 6).map((b) => (
              <li key={b.id} className="flex justify-between gap-4 border border-line px-4 py-3 text-[14px]">
                <span>{fmtDateTime(b.startsAt)}</span>
                <span className="text-ink-muted">
                  {b.name} · {FMT[b.format]}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function PendingRequest({ b }: { b: Booking }) {
  return (
    <div className="flex flex-col gap-1.5 border border-signal/50 bg-signal/[.04] p-4">
      <div className="flex flex-wrap justify-between gap-2">
        <span className="font-medium">{fmtDateTime(b.startsAt)}</span>
        <span className="text-[12px] uppercase tracking-[0.1em] text-ink-muted">
          {FMT[b.format]} · {b.reference}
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
    </div>
  );
}
