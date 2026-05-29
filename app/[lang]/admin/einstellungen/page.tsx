import { requireAdmin } from "@/lib/auth/dal";
import { getSettingsRow } from "@/lib/admin/queries";
import { listCalendarAccounts } from "@/lib/calendar/accounts";
import { DEFAULT_SETTINGS, MEETING_FORMATS } from "@/lib/booking/config";
import { saveSettingsAction } from "../actions";

export const dynamic = "force-dynamic";

const input = "h-9 w-full border border-line bg-transparent px-2.5 text-[14px] outline-none focus:border-ink";
const btn = "border border-ink bg-ink px-5 py-2.5 text-[12px] uppercase tracking-[0.1em] text-bone hover:bg-green-deep";
const FORMAT_LABEL: Record<string, string> = { online: "Online", phone: "Telefon", office: "Vor Ort" };

export default async function EinstellungenPage() {
  await requireAdmin("de");
  const [s, accounts] = await Promise.all([getSettingsRow(), listCalendarAccounts()]);

  const v = {
    durationMin: s?.durationMin ?? DEFAULT_SETTINGS.durationMin,
    bufferBeforeMin: s?.bufferBeforeMin ?? DEFAULT_SETTINGS.bufferBeforeMin,
    bufferAfterMin: s?.bufferAfterMin ?? DEFAULT_SETTINGS.bufferAfterMin,
    leadTimeHours: Math.round((s?.leadTimeMin ?? DEFAULT_SETTINGS.leadTimeMin) / 60),
    horizonDays: s?.horizonDays ?? DEFAULT_SETTINGS.horizonDays,
    slotStepMin: s?.slotStepMin ?? DEFAULT_SETTINGS.slotStepMin,
    allowedFormats: (s?.allowedFormats ?? [...DEFAULT_SETTINGS.allowedFormats]) as string[],
    notificationEmail: s?.notificationEmail ?? process.env.ADMIN_EMAIL ?? "",
    primary: s?.primaryCalendarProvider ?? "",
  };
  const connected = new Set(accounts.map((a) => a.provider));

  const numField = (name: string, label: string, value: number, suffix: string) => (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
        {label} {suffix ? `(${suffix})` : ""}
      </span>
      <input type="number" name={name} defaultValue={value} min={0} className={input} />
    </label>
  );

  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-serif text-[32px] font-light tracking-[-0.01em]">Einstellungen</h1>

      <form action={saveSettingsAction} className="flex flex-col gap-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {numField("durationMin", "Termindauer", v.durationMin, "Min")}
          {numField("slotStepMin", "Slot-Raster", v.slotStepMin, "Min")}
          {numField("leadTimeHours", "Vorlaufzeit", v.leadTimeHours, "Std")}
          {numField("bufferBeforeMin", "Puffer davor", v.bufferBeforeMin, "Min")}
          {numField("bufferAfterMin", "Puffer danach", v.bufferAfterMin, "Min")}
          {numField("horizonDays", "Buchungshorizont", v.horizonDays, "Tage")}
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">Angebotene Formate</legend>
          <div className="flex flex-wrap gap-4">
            {MEETING_FORMATS.map((f) => (
              <label key={f} className="flex items-center gap-2 text-[14px]">
                <input type="checkbox" name="formats" value={f} defaultChecked={v.allowedFormats.includes(f)} className="h-4 w-4 accent-ink" />
                {FORMAT_LABEL[f]}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="flex flex-col gap-1.5">
          <span className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">Benachrichtigungs-E-Mail</span>
          <input type="email" name="notificationEmail" defaultValue={v.notificationEmail} className={input} />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">Primärer Kalender (Termine eintragen)</span>
          <select name="primary" defaultValue={v.primary ?? ""} className={input}>
            <option value="">Keiner</option>
            <option value="google">Google{connected.has("google") ? "" : " (nicht verbunden)"}</option>
            <option value="microsoft">Outlook{connected.has("microsoft") ? "" : " (nicht verbunden)"}</option>
          </select>
        </label>

        <div>
          <button className={btn}>Speichern</button>
        </div>
      </form>
    </div>
  );
}
