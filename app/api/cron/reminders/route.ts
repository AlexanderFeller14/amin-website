import { type NextRequest } from "next/server";
import { getBookingsDueForReminder, markReminderSent } from "@/lib/booking/queries";
import { sendReminderEmail } from "@/lib/email/send";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Triggered hourly by an external cron (cron-job.org). Authorize with the
// CRON_SECRET as a Bearer token or ?key= query parameter.
function authorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  if (req.headers.get("authorization") === `Bearer ${secret}`) return true;
  if (req.nextUrl.searchParams.get("key") === secret) return true;
  return false;
}

async function run(req: NextRequest) {
  if (!authorized(req)) return Response.json({ error: "unauthorized" }, { status: 401 });
  const due = await getBookingsDueForReminder();
  let sent = 0;
  for (const booking of due) {
    try {
      await sendReminderEmail(booking);
      await markReminderSent(booking.id);
      sent++;
    } catch (err) {
      console.error(`[cron] reminder failed for ${booking.reference}`, err);
    }
  }
  return Response.json({ ok: true, due: due.length, sent });
}

export async function GET(req: NextRequest) {
  return run(req);
}
export async function POST(req: NextRequest) {
  return run(req);
}
