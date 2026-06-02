import { TIMEZONE } from "@/lib/booking/config";
import type { Booking } from "@/lib/db/schema";
import type { Locale } from "@/lib/i18n/config";
import { emailStrings } from "./strings";

export type BuiltEmail = { subject: string; html: string; text: string };

const TITLES: Record<
  Locale,
  { confirmed: string; request: string; reminder: string; cancelled: string; rejected: string }
> = {
  de: { confirmed: "Termin bestätigt", request: "Anfrage erhalten", reminder: "Erinnerung", cancelled: "Termin storniert", rejected: "Termin nicht möglich" },
  en: { confirmed: "Appointment confirmed", request: "Request received", reminder: "Reminder", cancelled: "Appointment cancelled", rejected: "Appointment not possible" },
  fr: { confirmed: "Rendez-vous confirmé", request: "Demande reçue", reminder: "Rappel", cancelled: "Rendez-vous annulé", rejected: "Rendez-vous impossible" },
  es: { confirmed: "Cita confirmada", request: "Solicitud recibida", reminder: "Recordatorio", cancelled: "Cita cancelada", rejected: "Cita no posible" },
};

function titles(locale: string) {
  return TITLES[(locale as Locale)] ?? TITLES.de;
}

function formatWhen(d: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: TIMEZONE,
  }).format(d);
}

function layout(headline: string, inner: string): string {
  return `<!doctype html><html><body style="margin:0;background:#EAE2D0;padding:24px;font-family:Georgia,'Times New Roman',serif;color:#1A170F">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center">
    <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;background:#F2EBD8;border:1px solid rgba(26,23,15,0.18)">
      <tr><td style="padding:28px 28px 6px">
        <div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#766F5C;font-family:Arial,Helvetica,sans-serif">Amin Finanzberatung</div>
        <h1 style="margin:8px 0 0;font-size:24px;font-weight:normal;color:#1A170F">${headline}</h1>
      </td></tr>
      <tr><td style="padding:6px 28px 28px;font-size:15px;line-height:1.55">${inner}</td></tr>
    </table>
    <div style="font-size:11px;color:#9B9279;font-family:Arial,Helvetica,sans-serif;padding-top:12px">Bernstrasse 162, 3052 Zollikofen</div>
  </td></tr></table>
</body></html>`;
}

function detail(label: string, value: string): string {
  return `<table role="presentation" width="100%" style="margin:2px 0"><tr>
    <td style="font-family:Arial,Helvetica,sans-serif;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#766F5C;padding:4px 0;width:130px;vertical-align:top">${label}</td>
    <td style="font-size:15px;padding:4px 0;vertical-align:top">${value}</td></tr></table>`;
}

function button(url: string, label: string): string {
  return `<a href="${url}" style="display:inline-block;background:#1A170F;color:#EAE2D0;text-decoration:none;padding:11px 18px;font-family:Arial,Helvetica,sans-serif;font-size:13px">${label}</a>`;
}

export function confirmationEmail(b: Booking, manageUrl: string): BuiltEmail {
  const s = emailStrings(b.locale);
  const when = formatWhen(b.startsAt, b.locale);
  const formatLine = s.formatLine(b);
  const inner = `
    <p style="margin:0 0 14px">${s.greeting(b.name)}</p>
    <p style="margin:0 0 16px">${s.confirmedIntro}</p>
    ${detail(s.whenLabel, when)}
    ${detail(s.formatLabel, formatLine)}
    ${detail(s.refLabel, b.reference)}
    <p style="margin:14px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#766F5C">${s.tzNote}</p>
    <p style="margin:18px 0 18px">${button(manageUrl, s.manageCta)}</p>
    <p style="margin:0;color:#766F5C">${s.signoff}</p>`;
  const text = `${s.greeting(b.name)}\n${s.confirmedIntro}\n\n${s.whenLabel}: ${when}\n${s.formatLabel}: ${formatLine}\n${s.refLabel}: ${b.reference}\n\n${s.manageCta}: ${manageUrl}\n\n${s.signoff}`;
  return { subject: s.confirmSubject(b.reference), html: layout(titles(b.locale).confirmed, inner), text };
}

export function reminderEmail(b: Booking, manageUrl: string): BuiltEmail {
  const s = emailStrings(b.locale);
  const when = formatWhen(b.startsAt, b.locale);
  const formatLine = s.formatLine(b);
  const inner = `
    <p style="margin:0 0 14px">${s.greeting(b.name)}</p>
    <p style="margin:0 0 16px">${s.reminderIntro}</p>
    ${detail(s.whenLabel, when)}
    ${detail(s.formatLabel, formatLine)}
    <p style="margin:18px 0 18px">${button(manageUrl, s.manageCta)}</p>
    <p style="margin:0;color:#766F5C">${s.signoff}</p>`;
  const text = `${s.greeting(b.name)}\n${s.reminderIntro}\n\n${s.whenLabel}: ${when}\n${s.formatLabel}: ${formatLine}\n\n${s.manageCta}: ${manageUrl}\n\n${s.signoff}`;
  return { subject: s.reminderSubject(b.reference), html: layout(titles(b.locale).reminder, inner), text };
}

export function cancellationEmail(b: Booking): BuiltEmail {
  const s = emailStrings(b.locale);
  const when = formatWhen(b.startsAt, b.locale);
  const inner = `
    <p style="margin:0 0 14px">${s.greeting(b.name)}</p>
    <p style="margin:0 0 16px">${s.cancelledIntro}</p>
    ${detail(s.whenLabel, when)}
    ${detail(s.refLabel, b.reference)}
    <p style="margin:18px 0 0;color:#766F5C">${s.signoff}</p>`;
  const text = `${s.greeting(b.name)}\n${s.cancelledIntro}\n\n${s.whenLabel}: ${when}\n${s.refLabel}: ${b.reference}\n\n${s.signoff}`;
  return { subject: s.cancelSubject(b.reference), html: layout(titles(b.locale).cancelled, inner), text };
}

/** Sent to the client right after they submit a request (still pending). */
export function requestReceivedEmail(b: Booking, manageUrl: string): BuiltEmail {
  const s = emailStrings(b.locale);
  const when = formatWhen(b.startsAt, b.locale);
  const inner = `
    <p style="margin:0 0 14px">${s.greeting(b.name)}</p>
    <p style="margin:0 0 16px">${s.requestIntro}</p>
    ${detail(s.whenLabel, when)}
    ${detail(s.formatLabel, s.formatPlain(b.format))}
    ${detail(s.refLabel, b.reference)}
    <p style="margin:14px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#766F5C">${s.tzNote}</p>
    <p style="margin:18px 0 18px">${button(manageUrl, s.withdrawCta)}</p>
    <p style="margin:0;color:#766F5C">${s.signoff}</p>`;
  const text = `${s.greeting(b.name)}\n${s.requestIntro}\n\n${s.whenLabel}: ${when}\n${s.formatLabel}: ${s.formatPlain(b.format)}\n${s.refLabel}: ${b.reference}\n\n${s.withdrawCta}: ${manageUrl}\n\n${s.signoff}`;
  return { subject: s.requestSubject(b.reference), html: layout(titles(b.locale).request, inner), text };
}

/** Sent to the client when the advisor rejects their request. */
export function rejectionEmail(b: Booking, bookUrl: string): BuiltEmail {
  const s = emailStrings(b.locale);
  const when = formatWhen(b.startsAt, b.locale);
  const inner = `
    <p style="margin:0 0 14px">${s.greeting(b.name)}</p>
    <p style="margin:0 0 16px">${s.rejectedIntro}</p>
    ${detail(s.whenLabel, when)}
    ${detail(s.refLabel, b.reference)}
    <p style="margin:18px 0 18px">${button(bookUrl, s.bookNewCta)}</p>
    <p style="margin:0;color:#766F5C">${s.signoff}</p>`;
  const text = `${s.greeting(b.name)}\n${s.rejectedIntro}\n\n${s.whenLabel}: ${when}\n${s.refLabel}: ${b.reference}\n\n${s.bookNewCta}: ${bookUrl}\n\n${s.signoff}`;
  return { subject: s.rejectSubject(b.reference), html: layout(titles(b.locale).rejected, inner), text };
}

/** Internal notification to the advisor about a new pending request (always German). */
export function adminRequestEmail(b: Booking, adminUrl: string): BuiltEmail {
  const when = formatWhen(b.startsAt, "de");
  const rows = [
    detail("Name", b.name),
    detail("E-Mail", b.email),
    b.phone ? detail("Telefon", b.phone) : "",
    b.birthYear ? detail("Geburtsjahr", String(b.birthYear)) : "",
    detail("Zeitpunkt", when),
    detail("Format", b.format),
    b.topic ? detail("Thema", b.topic) : "",
    b.message ? detail("Nachricht", b.message) : "",
    detail("Referenz", b.reference),
  ].join("");
  const inner = `
    <p style="margin:0 0 14px">Eine neue Terminanfrage ist eingegangen. Bitte im Admin annehmen oder ablehnen.</p>
    ${rows}
    <p style="margin:18px 0 0">${button(adminUrl, "Im Admin öffnen")}</p>`;
  const text = `Neue Terminanfrage ${b.reference}\n${b.name} · ${b.email}${b.phone ? " · " + b.phone : ""}\n${when} · ${b.format}\n\nAdmin: ${adminUrl}`;
  return { subject: `Neue Anfrage ${b.reference} (${b.format})`, html: layout("Neue Terminanfrage", inner), text };
}
