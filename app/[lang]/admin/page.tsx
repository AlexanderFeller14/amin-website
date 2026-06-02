import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { getPendingBookings, getUpcomingBookings } from "@/lib/admin/queries";
import { fmtDateTime } from "@/lib/admin/format";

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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="border border-line px-4 py-5 hover:border-ink">
            <span className="block text-[15px] font-medium">{l.label}</span>
            <span className="block text-[12px] text-ink-muted">{l.hint}</span>
          </Link>
        ))}
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Nächste Termine</h2>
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
