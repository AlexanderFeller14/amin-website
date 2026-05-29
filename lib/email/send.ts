import "server-only";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Resend } from "resend";
import type { Booking } from "@/lib/db/schema";
import { bookingIcs } from "./ics";
import {
  adminNotificationEmail,
  cancellationEmail,
  confirmationEmail,
  reminderEmail,
} from "./templates";

export type Attachment = { filename: string; content: string | Buffer; contentType?: string };

function resend(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  return key ? new Resend(key) : null;
}

function fromAddress(): string {
  return process.env.EMAIL_FROM ?? "Amin Barraza <onboarding@resend.dev>";
}

function fromEmailBare(): string {
  const m = fromAddress().match(/<([^>]+)>/);
  return m ? m[1] : fromAddress();
}

export function appUrl(): string {
  return (process.env.APP_URL ?? "http://localhost:3000").replace(/\/$/, "");
}

function manageUrlFor(booking: Booking): string {
  return `${appUrl()}/${booking.locale}/termin/verwalten?token=${encodeURIComponent(booking.manageToken)}`;
}

export async function sendEmail(opts: {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  attachments?: Attachment[];
}): Promise<void> {
  const client = resend();
  if (!client) {
    console.log(`[email] (no RESEND_API_KEY) -> ${opts.to}: ${opts.subject}`);
    // Dev convenience: save the rendered email as an openable HTML file.
    try {
      const dir = join(process.cwd(), ".email-outbox");
      mkdirSync(dir, { recursive: true });
      const safe = `${opts.to}-${opts.subject}`.replace(/[^a-z0-9]+/gi, "-").slice(0, 70);
      const file = join(dir, `${Date.now()}-${safe}.html`);
      writeFileSync(file, opts.html, "utf8");
      console.log(`[email] preview saved -> ${file}`);
    } catch (err) {
      console.error("[email] outbox write failed", err);
    }
    return;
  }
  const { error } = await client.emails.send({
    from: fromAddress(),
    to: opts.to,
    subject: opts.subject,
    html: opts.html,
    text: opts.text,
    replyTo: opts.replyTo,
    attachments: opts.attachments,
  });
  if (error) throw new Error(`Resend error: ${JSON.stringify(error)}`);
}

/** Confirmation to the client (with .ics) plus the internal notification. */
export async function sendBookingEmails(
  booking: Booking,
  opts: { notificationEmail?: string | null } = {},
): Promise<void> {
  const conf = confirmationEmail(booking, manageUrlFor(booking));
  const ics = bookingIcs(booking, { method: "PUBLISH", organizer: fromEmailBare() });
  await sendEmail({
    to: booking.email,
    subject: conf.subject,
    html: conf.html,
    text: conf.text,
    attachments: [{ filename: "termin.ics", content: Buffer.from(ics, "utf8"), contentType: "text/calendar" }],
  });

  if (opts.notificationEmail) {
    const adm = adminNotificationEmail(booking);
    await sendEmail({
      to: opts.notificationEmail,
      subject: adm.subject,
      html: adm.html,
      text: adm.text,
      replyTo: booking.email,
    });
  }
}

export async function sendReminderEmail(booking: Booking): Promise<void> {
  const mail = reminderEmail(booking, manageUrlFor(booking));
  await sendEmail({ to: booking.email, subject: mail.subject, html: mail.html, text: mail.text });
}

export async function sendCancellationEmail(booking: Booking): Promise<void> {
  const mail = cancellationEmail(booking);
  const ics = bookingIcs(booking, { method: "CANCEL", organizer: fromEmailBare() });
  await sendEmail({
    to: booking.email,
    subject: mail.subject,
    html: mail.html,
    text: mail.text,
    attachments: [{ filename: "termin.ics", content: Buffer.from(ics, "utf8"), contentType: "text/calendar" }],
  });
}
