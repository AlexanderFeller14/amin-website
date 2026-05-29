import "server-only";
import type { Booking } from "@/lib/db/schema";
import { getSettings } from "@/lib/booking/queries";
import { OFFICE } from "@/lib/booking/config";
import type { BusyInterval } from "@/lib/booking/types";
import type { CalendarEventInput, CalendarProvider } from "./types";
import { getCalendarAccount, listCalendarAccounts } from "./accounts";

type ProviderName = "google" | "microsoft";

// Lazy provider resolution keeps the (heavy) googleapis import out of the
// booking hot path until a Google account is actually connected.
async function getProvider(name: ProviderName): Promise<CalendarProvider | null> {
  try {
    if (name === "google") return (await import("./google")).googleProvider;
    if (name === "microsoft") return (await import("./microsoft")).microsoftProvider;
  } catch (err) {
    console.error(`[calendar] failed to load provider ${name}`, err);
  }
  return null;
}

/** Busy intervals across all connected calendars (best-effort, never throws). */
export async function getCalendarBusy(from: Date, to: Date): Promise<BusyInterval[]> {
  const accounts = await listCalendarAccounts();
  const out: BusyInterval[] = [];
  for (const account of accounts) {
    const impl = await getProvider(account.provider);
    if (!impl) continue;
    try {
      out.push(...(await impl.getBusy(account, from, to)));
    } catch (err) {
      console.error(`[calendar] getBusy via ${account.provider} failed`, err);
    }
  }
  return out;
}

export type CalendarSyncResult = {
  provider: ProviderName;
  eventId: string;
  meetUrl: string | null;
} | null;

function buildEventInput(booking: Booking, timezone: string): CalendarEventInput {
  const parts = [`Format: ${booking.format}`];
  if (booking.phone) parts.push(`Telefon: ${booking.phone}`);
  if (booking.topic) parts.push(`Thema: ${booking.topic}`);
  if (booking.message) parts.push(`Nachricht: ${booking.message}`);
  parts.push(`E-Mail: ${booking.email}`, `Referenz: ${booking.reference}`);

  return {
    startsAt: booking.startsAt,
    endsAt: booking.endsAt,
    summary: `Erstgespräch mit ${booking.name}`,
    description: parts.join("\n"),
    attendeeEmail: booking.email,
    attendeeName: booking.name,
    location: booking.format === "office" ? `${OFFICE.line1}, ${OFFICE.line2}` : undefined,
    online: booking.format === "online",
    timezone,
  };
}

/** Creates the calendar event for a new booking in the primary calendar. */
export async function syncBookingCreated(booking: Booking): Promise<CalendarSyncResult> {
  const settings = await getSettings();
  const target = settings.primaryCalendarProvider;
  if (!target) return null;
  const impl = await getProvider(target);
  if (!impl) return null;

  const account = await getCalendarAccount(target);
  if (!account) return null;

  const result = await impl.createEvent(account, buildEventInput(booking, settings.timezone));
  return { provider: target, eventId: result.eventId, meetUrl: result.meetUrl };
}

/** Removes the calendar event for a cancelled booking (best-effort). */
export async function syncBookingCancelled(booking: Booking): Promise<void> {
  if (!booking.calendarProvider || !booking.calendarEventId) return;
  const impl = await getProvider(booking.calendarProvider);
  if (!impl) return;
  const account = await getCalendarAccount(booking.calendarProvider);
  if (!account) return;
  try {
    await impl.deleteEvent(account, booking.calendarEventId);
  } catch (err) {
    console.error(`[calendar] deleteEvent via ${booking.calendarProvider} failed`, err);
  }
}
