"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { TIMEZONE, MEETING_FORMATS } from "@/lib/booking/config";
import { localDateTimeToUtc } from "@/lib/booking/time";
import type { MeetingFormat } from "@/lib/booking/types";
import {
  addAvailabilityRule,
  addBlockedPeriod,
  cancelBookingById,
  deleteAvailabilityRule,
  deleteBlockedPeriod,
  upsertSettings,
} from "@/lib/admin/queries";
import { acceptBooking, rejectBooking, setBookingCalendar } from "@/lib/booking/queries";
import { syncBookingCancelled, syncBookingCreated } from "@/lib/calendar";
import { sendCancellationEmail, sendConfirmationEmail, sendRejectionEmail } from "@/lib/email/send";

async function guard() {
  if (!(await adminUserIdOrNull())) redirect("/de/admin/login");
}

function minutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export async function cancelBookingAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (id) {
    const booking = await cancelBookingById(id);
    if (booking) {
      await syncBookingCancelled(booking);
      try {
        await sendCancellationEmail(booking);
      } catch (err) {
        console.error("[admin] cancellation email failed", err);
      }
    }
  }
  revalidatePath("/de/admin/termine");
  revalidatePath("/de/admin");
}

export async function acceptBookingAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (id) {
    const booking = await acceptBooking(id);
    if (booking) {
      let confirmed = booking;
      // Now that it is confirmed, create the calendar event (+ meeting link).
      try {
        const cal = await syncBookingCreated(booking);
        if (cal) {
          await setBookingCalendar(booking.id, cal);
          confirmed = {
            ...booking,
            calendarProvider: cal.provider,
            calendarEventId: cal.eventId,
            onlineMeetingUrl: cal.meetUrl,
          };
        }
      } catch (err) {
        console.error("[admin] calendar sync on accept failed", err);
      }
      try {
        await sendConfirmationEmail(confirmed);
      } catch (err) {
        console.error("[admin] confirmation email failed", err);
      }
    }
  }
  revalidatePath("/de/admin/termine");
  revalidatePath("/de/admin");
}

export async function rejectBookingAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (id) {
    const booking = await rejectBooking(id);
    if (booking) {
      try {
        await sendRejectionEmail(booking);
      } catch (err) {
        console.error("[admin] rejection email failed", err);
      }
    }
  }
  revalidatePath("/de/admin/termine");
  revalidatePath("/de/admin");
}

export async function addRuleAction(formData: FormData) {
  await guard();
  const weekday = Number(formData.get("weekday"));
  const start = minutes(String(formData.get("start") ?? "09:00"));
  const end = minutes(String(formData.get("end") ?? "18:00"));
  if (weekday >= 1 && weekday <= 7 && end > start) {
    await addAvailabilityRule(weekday, start, end);
  }
  revalidatePath("/de/admin/verfuegbarkeit");
}

export async function deleteRuleAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (id) await deleteAvailabilityRule(id);
  revalidatePath("/de/admin/verfuegbarkeit");
}

export async function addBlockedAction(formData: FormData) {
  await guard();
  const start = String(formData.get("start") ?? "");
  const end = String(formData.get("end") ?? "");
  const reason = String(formData.get("reason") ?? "").trim() || null;
  if (start && end) {
    const startsAt = localDateTimeToUtc(start, TIMEZONE);
    const endsAt = localDateTimeToUtc(end, TIMEZONE);
    if (endsAt > startsAt) await addBlockedPeriod(startsAt, endsAt, reason);
  }
  revalidatePath("/de/admin/verfuegbarkeit");
}

export async function deleteBlockedAction(formData: FormData) {
  await guard();
  const id = String(formData.get("id") ?? "");
  if (id) await deleteBlockedPeriod(id);
  revalidatePath("/de/admin/verfuegbarkeit");
}

export async function saveSettingsAction(formData: FormData) {
  await guard();
  const num = (k: string, fallback: number) => {
    const n = Number(formData.get(k));
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };
  const formats = formData
    .getAll("formats")
    .map((f) => String(f))
    .filter((f): f is MeetingFormat => (MEETING_FORMATS as readonly string[]).includes(f));
  const primaryRaw = String(formData.get("primary") ?? "");
  const primary = primaryRaw === "google" || primaryRaw === "microsoft" ? primaryRaw : null;
  const email = String(formData.get("notificationEmail") ?? "").trim() || null;

  await upsertSettings({
    durationMin: num("durationMin", 45),
    bufferBeforeMin: num("bufferBeforeMin", 15),
    bufferAfterMin: num("bufferAfterMin", 15),
    leadTimeMin: num("leadTimeHours", 24) * 60,
    horizonDays: num("horizonDays", 60),
    slotStepMin: num("slotStepMin", 30),
    allowedFormats: formats.length ? formats : [...MEETING_FORMATS],
    notificationEmail: email,
    primaryCalendarProvider: primary,
  });
  revalidatePath("/de/admin/einstellungen");
}
