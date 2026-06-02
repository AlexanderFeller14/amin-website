import { type NextRequest } from "next/server";
import { bookingInputSchema } from "@/lib/booking/validation";
import {
  BookingConflictError,
  createBooking,
  getDbBusy,
  getRules,
  getSettings,
} from "@/lib/booking/queries";
import { getCalendarBusy } from "@/lib/calendar";
import { isSlotBookable } from "@/lib/booking/slots";
import { bookingReference, manageToken } from "@/lib/booking/ids";
import { sendRequestEmails } from "@/lib/email/send";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const preferredRegion = ["fra1", "arn1"];
export const maxDuration = 60;

const DAY_MS = 86_400_000;

// POST /api/bookings  — creates a booking after re-validating the slot.
export async function POST(request: NextRequest) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success, create nothing.
  if (raw && typeof raw === "object" && "company" in raw && Boolean((raw as Record<string, unknown>).company)) {
    return Response.json({ ok: true, booking: null });
  }

  const parsed = bookingInputSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json({ error: "validation", issues: parsed.error.flatten() }, { status: 422 });
  }
  const input = parsed.data;

  try {
    const settings = await getSettings();
    if (!settings.allowedFormats.includes(input.format)) {
      return Response.json({ error: "format_not_allowed" }, { status: 422 });
    }

    const start = new Date(input.start);
    const end = new Date(start.getTime() + settings.durationMin * 60_000);

    // Re-validate against live availability (defends against stale/forged slots).
    const rangeStart = new Date(start.getTime() - DAY_MS);
    const rangeEnd = new Date(start.getTime() + DAY_MS);
    const [rules, dbBusy, calendarBusy] = await Promise.all([
      getRules(),
      getDbBusy(rangeStart, rangeEnd),
      getCalendarBusy(rangeStart, rangeEnd),
    ]);
    const bookable = isSlotBookable(input.start, {
      now: new Date(),
      rules,
      busy: [...dbBusy, ...calendarBusy],
      settings,
    });
    if (!bookable) return Response.json({ error: "slot_unavailable" }, { status: 409 });

    const token = manageToken();
    let booking;
    try {
      booking = await createBooking({
        reference: bookingReference(),
        format: input.format,
        startsAt: start,
        endsAt: end,
        durationMin: settings.durationMin,
        name: input.name,
        email: input.email,
        phone: input.phone ?? null,
        birthYear: input.birthYear ?? null,
        topic: input.topic ?? null,
        message: input.message ?? null,
        locale: input.locale,
        manageToken: token,
      });
    } catch (err) {
      if (err instanceof BookingConflictError) {
        return Response.json({ error: "slot_unavailable" }, { status: 409 });
      }
      throw err;
    }

    // No calendar event yet: the advisor must accept the request first. Send the
    // "request received" mail to the client and a "new request" mail to the admin.
    try {
      await sendRequestEmails(booking, { notificationEmail: settings.notificationEmail });
    } catch (err) {
      console.error("[bookings] request email failed", err);
    }

    return Response.json(
      {
        ok: true,
        booking: {
          reference: booking.reference,
          start: booking.startsAt.toISOString(),
          end: booking.endsAt.toISOString(),
          format: booking.format,
          onlineMeetingUrl: booking.onlineMeetingUrl ?? null,
        },
      },
      { status: 201 },
    );
  } catch (err) {
    console.error("[bookings] create failed", err);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
