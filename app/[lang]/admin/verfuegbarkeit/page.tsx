import { requireAdmin } from "@/lib/auth/dal";
import { listAvailabilityRules, listBlockedPeriods } from "@/lib/admin/queries";
import { WEEKDAYS, fmtDateTime, minToHHMM } from "@/lib/admin/format";
import { addBlockedAction, addRuleAction, deleteBlockedAction, deleteRuleAction } from "../actions";

export const dynamic = "force-dynamic";

const input = "h-9 border border-line bg-transparent px-2.5 text-[14px] outline-none focus:border-ink";
const btn = "border border-ink bg-ink px-4 py-2 text-[12px] uppercase tracking-[0.1em] text-bone hover:bg-green-deep";
const del = "text-[12px] uppercase tracking-[0.1em] text-signal hover:underline";

export default async function VerfuegbarkeitPage() {
  await requireAdmin("de");
  const [rules, blocked] = await Promise.all([listAvailabilityRules(), listBlockedPeriods()]);

  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-serif text-[32px] font-light tracking-[-0.01em]">Verfügbarkeit</h1>

      {/* Weekly working hours */}
      <section className="flex flex-col gap-4">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Wöchentliche Arbeitszeiten</h2>
        <div className="flex flex-col gap-2">
          {rules.length === 0 ? (
            <p className="text-[14px] text-ink-muted">Noch keine Zeiten. Standard: Mo bis Fr.</p>
          ) : (
            rules.map((r) => (
              <div key={r.id} className="flex items-center justify-between border border-line px-4 py-2.5 text-[14px]">
                <span>
                  <strong className="font-medium">{WEEKDAYS[r.weekday]}</strong> · {minToHHMM(r.startMinute)} bis{" "}
                  {minToHHMM(r.endMinute)}
                </span>
                <form action={deleteRuleAction}>
                  <input type="hidden" name="id" value={r.id} />
                  <button className={del}>Entfernen</button>
                </form>
              </div>
            ))
          )}
        </div>

        <form action={addRuleAction} className="flex flex-wrap items-end gap-3 border-t border-line pt-4">
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Tag
            <select name="weekday" className={input} defaultValue="1">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <option key={d} value={d}>
                  {WEEKDAYS[d]}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Von
            <input type="time" name="start" defaultValue="09:00" className={input} />
          </label>
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Bis
            <input type="time" name="end" defaultValue="18:00" className={input} />
          </label>
          <button className={btn}>Hinzufügen</button>
        </form>
      </section>

      {/* Blocked periods */}
      <section className="flex flex-col gap-4">
        <h2 className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">Sperrzeiten / Ferien</h2>
        <div className="flex flex-col gap-2">
          {blocked.length === 0 ? (
            <p className="text-[14px] text-ink-muted">Keine Sperrzeiten.</p>
          ) : (
            blocked.map((b) => (
              <div key={b.id} className="flex items-center justify-between border border-line px-4 py-2.5 text-[14px]">
                <span>
                  {fmtDateTime(b.startsAt)} bis {fmtDateTime(b.endsAt)}
                  {b.reason ? ` · ${b.reason}` : ""}
                </span>
                <form action={deleteBlockedAction}>
                  <input type="hidden" name="id" value={b.id} />
                  <button className={del}>Entfernen</button>
                </form>
              </div>
            ))
          )}
        </div>

        <form action={addBlockedAction} className="flex flex-wrap items-end gap-3 border-t border-line pt-4">
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Von
            <input type="datetime-local" name="start" className={input} required />
          </label>
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Bis
            <input type="datetime-local" name="end" className={input} required />
          </label>
          <label className="flex flex-col gap-1 text-[11px] uppercase tracking-[0.1em] text-ink-muted">
            Grund (opt.)
            <input type="text" name="reason" className={input} placeholder="Ferien" />
          </label>
          <button className={btn}>Sperren</button>
        </form>
      </section>
    </div>
  );
}
