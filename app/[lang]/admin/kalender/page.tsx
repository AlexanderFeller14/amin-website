import Link from "next/link";
import { requireAdmin } from "@/lib/auth/dal";
import { listCalendarAccounts } from "@/lib/calendar/accounts";
import { getSettingsRow } from "@/lib/admin/queries";
import { DisconnectButton } from "@/components/admin/disconnect-button";

export const dynamic = "force-dynamic";

const PROVIDERS = [
  { key: "google" as const, name: "Google Calendar", start: "/api/admin/calendar/google/start" },
  { key: "microsoft" as const, name: "Microsoft 365 / Outlook", start: "/api/admin/calendar/microsoft/start" },
];

export default async function KalenderPage({
  searchParams,
}: {
  searchParams: Promise<{ connected?: string; error?: string }>;
}) {
  await requireAdmin("de");
  const [accounts, s, params] = await Promise.all([
    listCalendarAccounts(),
    getSettingsRow(),
    searchParams,
  ]);
  const byProvider = new Map(accounts.map((a) => [a.provider, a]));
  const primary = s?.primaryCalendarProvider ?? null;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-serif text-[32px] font-light tracking-[-0.01em]">Kalender</h1>

      {params.connected && (
        <p className="border border-green/40 bg-green/5 px-3 py-2 text-[13px] text-green">
          {params.connected === "google" ? "Google Calendar" : "Outlook"} verbunden.
        </p>
      )}
      {params.error && (
        <p className="border border-signal/40 bg-signal/5 px-3 py-2 text-[13px] text-signal">
          Verbindung fehlgeschlagen ({params.error}). Bitte erneut versuchen.
        </p>
      )}

      <p className="max-w-[60ch] text-[14px] text-ink-muted">
        Verbundene Kalender werden auf Belegung geprüft, damit keine Doppelbuchungen entstehen. Neue Termine werden im
        primären Kalender eingetragen (bei Online-Terminen mit Meeting-Link).
      </p>

      <div className="flex flex-col gap-3">
        {PROVIDERS.map((p) => {
          const acc = byProvider.get(p.key);
          return (
            <div key={p.key} className="flex flex-wrap items-center justify-between gap-3 border border-line p-4">
              <div>
                <span className="block text-[15px] font-medium">
                  {p.name}
                  {primary === p.key && (
                    <span className="ml-2 text-[10px] uppercase tracking-[0.12em] text-signal">primär</span>
                  )}
                </span>
                <span className="block text-[13px] text-ink-muted">
                  {acc ? `Verbunden${acc.accountEmail ? `: ${acc.accountEmail}` : ""}` : "Nicht verbunden"}
                </span>
              </div>
              {acc ? (
                <DisconnectButton provider={p.key} />
              ) : (
                <a href={p.start} className="border border-ink bg-ink px-4 py-2 text-[12px] uppercase tracking-[0.1em] text-bone hover:bg-green-deep">
                  Verbinden
                </a>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-[12.5px] text-ink-muted">
        Den primären Kalender wählen Sie unter{" "}
        <Link href="/de/admin/einstellungen" className="underline hover:text-ink">
          Einstellungen
        </Link>
        .
      </p>
    </div>
  );
}
