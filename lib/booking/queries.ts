import "server-only";
import { and, eq, gt, inArray, isNull, lt, lte, asc } from "drizzle-orm";
import { sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  availabilityRules,
  blockedPeriods,
  bookings,
  settings as settingsTable,
  type Booking,
  type NewBooking,
} from "@/lib/db/schema";
import { DEFAULT_AVAILABILITY, DEFAULT_SETTINGS } from "./config";
import type { AvailabilityRule, BusyInterval, MeetingFormat, SlotSettings } from "./types";

export type EffectiveSettings = SlotSettings & {
  allowedFormats: MeetingFormat[];
  notificationEmail: string | null;
  primaryCalendarProvider: "google" | "microsoft" | null;
};

/** Reads the settings singleton, falling back to defaults before first seed. */
export async function getSettings(): Promise<EffectiveSettings> {
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.id, 1)).limit(1);
  if (!row) {
    return {
      durationMin: DEFAULT_SETTINGS.durationMin,
      bufferBeforeMin: DEFAULT_SETTINGS.bufferBeforeMin,
      bufferAfterMin: DEFAULT_SETTINGS.bufferAfterMin,
      leadTimeMin: DEFAULT_SETTINGS.leadTimeMin,
      horizonDays: DEFAULT_SETTINGS.horizonDays,
      slotStepMin: DEFAULT_SETTINGS.slotStepMin,
      timezone: DEFAULT_SETTINGS.timezone,
      allowedFormats: [...DEFAULT_SETTINGS.allowedFormats],
      notificationEmail: process.env.ADMIN_EMAIL ?? null,
      primaryCalendarProvider: null,
    };
  }
  return {
    durationMin: row.durationMin,
    bufferBeforeMin: row.bufferBeforeMin,
    bufferAfterMin: row.bufferAfterMin,
    leadTimeMin: row.leadTimeMin,
    horizonDays: row.horizonDays,
    slotStepMin: row.slotStepMin,
    timezone: row.timezone,
    allowedFormats: row.allowedFormats,
    notificationEmail: row.notificationEmail,
    primaryCalendarProvider: row.primaryCalendarProvider,
  };
}

/** Reads weekly availability, falling back to defaults before first seed. */
export async function getRules(): Promise<AvailabilityRule[]> {
  const rows = await db.select().from(availabilityRules);
  if (rows.length === 0) return DEFAULT_AVAILABILITY;
  return rows.map((r) => ({
    weekday: r.weekday,
    startMinute: r.startMinute,
    endMinute: r.endMinute,
  }));
}

// Pending and confirmed bookings both occupy the slot (a pending request
// reserves the time until the advisor accepts or rejects it).
const BLOCKING_STATUSES = ["pending", "confirmed"] as const;

/** Busy intervals from pending/confirmed bookings and blocked periods overlapping [from, to). */
export async function getDbBusy(from: Date, to: Date): Promise<BusyInterval[]> {
  const bks = await db
    .select({ start: bookings.startsAt, end: bookings.endsAt })
    .from(bookings)
    .where(and(inArray(bookings.status, [...BLOCKING_STATUSES]), lt(bookings.startsAt, to), gt(bookings.endsAt, from)));

  const blk = await db
    .select({ start: blockedPeriods.startsAt, end: blockedPeriods.endsAt })
    .from(blockedPeriods)
    .where(and(lt(blockedPeriods.startsAt, to), gt(blockedPeriods.endsAt, from)));

  return [...bks, ...blk];
}

/** Thrown when a slot was taken between availability lookup and booking. */
export class BookingConflictError extends Error {
  constructor() {
    super("slot_conflict");
    this.name = "BookingConflictError";
  }
}

/**
 * Creates a booking, serialized via a transaction-scoped advisory lock so two
 * concurrent requests can never both win the same slot (no exclusion constraint
 * needed for a single-advisor calendar).
 */
export async function createBooking(values: Omit<NewBooking, "status">): Promise<Booking> {
  return await db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(4242)`);
    const clash = await tx
      .select({ id: bookings.id })
      .from(bookings)
      .where(
        and(
          inArray(bookings.status, [...BLOCKING_STATUSES]),
          lt(bookings.startsAt, values.endsAt as Date),
          gt(bookings.endsAt, values.startsAt as Date),
        ),
      )
      .limit(1);
    if (clash.length > 0) throw new BookingConflictError();
    // New bookings start as a pending request the advisor must accept.
    const [row] = await tx.insert(bookings).values({ ...values, status: "pending" }).returning();
    return row;
  });
}

/** Accepts a pending booking (-> confirmed). Returns the row, or null if not pending. */
export async function acceptBooking(id: string): Promise<Booking | null> {
  const [row] = await db
    .update(bookings)
    .set({ status: "confirmed", updatedAt: new Date() })
    .where(and(eq(bookings.id, id), eq(bookings.status, "pending")))
    .returning();
  return row ?? null;
}

/** Rejects a pending booking (-> rejected). Returns the row, or null if not pending. */
export async function rejectBooking(id: string): Promise<Booking | null> {
  const [row] = await db
    .update(bookings)
    .set({ status: "rejected", cancelledAt: new Date(), updatedAt: new Date() })
    .where(and(eq(bookings.id, id), eq(bookings.status, "pending")))
    .returning();
  return row ?? null;
}

export async function getBookingByManageToken(token: string): Promise<Booking | null> {
  const [row] = await db.select().from(bookings).where(eq(bookings.manageToken, token)).limit(1);
  return row ?? null;
}

/** Confirmed bookings starting within `withinMs` that have not been reminded yet. */
export async function getBookingsDueForReminder(withinMs = 24 * 60 * 60 * 1000): Promise<Booking[]> {
  const now = new Date();
  const limit = new Date(now.getTime() + withinMs);
  return db
    .select()
    .from(bookings)
    .where(
      and(
        eq(bookings.status, "confirmed"),
        isNull(bookings.reminderSentAt),
        gt(bookings.startsAt, now),
        lte(bookings.startsAt, limit),
      ),
    )
    .orderBy(asc(bookings.startsAt));
}

export async function markReminderSent(id: string): Promise<void> {
  await db.update(bookings).set({ reminderSentAt: new Date() }).where(eq(bookings.id, id));
}

/** Cancels a pending or confirmed booking; returns the row for follow-up. */
export async function cancelBooking(id: string): Promise<Booking | null> {
  const [row] = await db
    .update(bookings)
    .set({ status: "cancelled", cancelledAt: new Date(), updatedAt: new Date() })
    .where(and(eq(bookings.id, id), inArray(bookings.status, [...BLOCKING_STATUSES])))
    .returning();
  return row ?? null;
}

/** Stores calendar sync bookkeeping after the event was created. */
export async function setBookingCalendar(
  id: string,
  data: { provider: "google" | "microsoft"; eventId: string; meetUrl: string | null },
): Promise<void> {
  await db
    .update(bookings)
    .set({
      calendarProvider: data.provider,
      calendarEventId: data.eventId,
      onlineMeetingUrl: data.meetUrl,
      updatedAt: new Date(),
    })
    .where(eq(bookings.id, id));
}
