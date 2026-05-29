import type { Booking } from "@/lib/db/schema";
import { OFFICE } from "@/lib/booking/config";

function icsTime(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function esc(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** Builds an iCalendar string for a booking (METHOD: PUBLISH, or CANCEL). */
export function bookingIcs(booking: Booking, opts: { method?: "PUBLISH" | "CANCEL"; organizer?: string } = {}): string {
  const method = opts.method ?? "PUBLISH";
  const summary = `Erstgespräch · Amin Finanzberatung`;
  const locationLines: string[] = [];
  if (booking.format === "office") locationLines.push(`${OFFICE.line1}, ${OFFICE.line2}`);
  if (booking.format === "online" && booking.onlineMeetingUrl) locationLines.push(booking.onlineMeetingUrl);

  const description =
    booking.format === "phone"
      ? "Telefongespräch. Sie werden zur vereinbarten Zeit angerufen."
      : booking.format === "online"
        ? `Online-Videocall.${booking.onlineMeetingUrl ? ` Link: ${booking.onlineMeetingUrl}` : ""}`
        : "Persönliches Treffen vor Ort.";

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Amin Finanzberatung//Terminbuchung//DE",
    "CALSCALE:GREGORIAN",
    `METHOD:${method}`,
    "BEGIN:VEVENT",
    `UID:${booking.reference}@amin-booking`,
    `DTSTAMP:${icsTime(new Date())}`,
    `DTSTART:${icsTime(booking.startsAt)}`,
    `DTEND:${icsTime(booking.endsAt)}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    ...(locationLines.length ? [`LOCATION:${esc(locationLines.join(" "))}`] : []),
    ...(opts.organizer ? [`ORGANIZER:mailto:${opts.organizer}`] : []),
    `ATTENDEE;CN=${esc(booking.name)}:mailto:${booking.email}`,
    `STATUS:${method === "CANCEL" ? "CANCELLED" : "CONFIRMED"}`,
    method === "CANCEL" ? "SEQUENCE:1" : "SEQUENCE:0",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}
