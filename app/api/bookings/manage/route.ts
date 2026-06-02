import { type NextRequest } from "next/server";
import { cancelBooking, getBookingByManageToken } from "@/lib/booking/queries";
import { syncBookingCancelled } from "@/lib/calendar";
import { sendCancellationEmail } from "@/lib/email/send";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Public cancel via the unguessable manage token (no login).
export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { token?: string; action?: string } | null;
  if (!body?.token || body.action !== "cancel") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  const booking = await getBookingByManageToken(body.token);
  if (!booking) return Response.json({ error: "not_found" }, { status: 404 });
  // Allow withdrawing a still-pending request as well as cancelling a confirmed one.
  if (booking.status !== "pending" && booking.status !== "confirmed") {
    return Response.json({ ok: true, status: "cancelled" });
  }

  const cancelled = await cancelBooking(booking.id);
  if (cancelled) {
    try {
      await syncBookingCancelled(cancelled);
    } catch (err) {
      console.error("[manage] calendar cancel failed", err);
    }
    try {
      await sendCancellationEmail(cancelled);
    } catch (err) {
      console.error("[manage] cancellation email failed", err);
    }
  }
  return Response.json({ ok: true, status: "cancelled" });
}
