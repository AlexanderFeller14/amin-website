import "server-only";
import { and, asc, desc, eq, gte, inArray, lt, or } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  availabilityRules,
  blockedPeriods,
  bookings,
  settings as settingsTable,
  type Booking,
} from "@/lib/db/schema";
import { DEFAULT_SETTINGS } from "@/lib/booking/config";
import type { MeetingFormat } from "@/lib/booking/types";

// ── Bookings ────────────────────────────────────────────────────────────────

/** Pending requests awaiting the advisor's accept/reject decision. */
export async function getPendingBookings(): Promise<Booking[]> {
  return db
    .select()
    .from(bookings)
    .where(eq(bookings.status, "pending"))
    .orderBy(asc(bookings.startsAt));
}

export async function getUpcomingBookings(): Promise<Booking[]> {
  return db
    .select()
    .from(bookings)
    .where(and(eq(bookings.status, "confirmed"), gte(bookings.startsAt, new Date())))
    .orderBy(asc(bookings.startsAt));
}

export async function getPastBookings(limit = 50): Promise<Booking[]> {
  return db
    .select()
    .from(bookings)
    .where(or(lt(bookings.startsAt, new Date()), inArray(bookings.status, ["cancelled", "rejected"])))
    .orderBy(desc(bookings.startsAt))
    .limit(limit);
}

export async function getBooking(id: string): Promise<Booking | null> {
  const [row] = await db.select().from(bookings).where(eq(bookings.id, id)).limit(1);
  return row ?? null;
}

/** Marks a booking cancelled and returns the row (for calendar/email follow-up). */
export async function cancelBookingById(id: string): Promise<Booking | null> {
  const [row] = await db
    .update(bookings)
    .set({ status: "cancelled", cancelledAt: new Date(), updatedAt: new Date() })
    .where(and(eq(bookings.id, id), eq(bookings.status, "confirmed")))
    .returning();
  return row ?? null;
}

// ── Availability rules ───────────────────────────────────────────────────────
export async function listAvailabilityRules() {
  return db.select().from(availabilityRules).orderBy(asc(availabilityRules.weekday), asc(availabilityRules.startMinute));
}

export async function addAvailabilityRule(weekday: number, startMinute: number, endMinute: number) {
  await db.insert(availabilityRules).values({ weekday, startMinute, endMinute });
}

export async function deleteAvailabilityRule(id: string) {
  await db.delete(availabilityRules).where(eq(availabilityRules.id, id));
}

// ── Blocked periods ──────────────────────────────────────────────────────────
export async function listBlockedPeriods() {
  return db.select().from(blockedPeriods).orderBy(asc(blockedPeriods.startsAt));
}

export async function addBlockedPeriod(startsAt: Date, endsAt: Date, reason: string | null) {
  await db.insert(blockedPeriods).values({ startsAt, endsAt, reason });
}

export async function deleteBlockedPeriod(id: string) {
  await db.delete(blockedPeriods).where(eq(blockedPeriods.id, id));
}

// ── Settings ─────────────────────────────────────────────────────────────────
export async function getSettingsRow() {
  const [row] = await db.select().from(settingsTable).where(eq(settingsTable.id, 1)).limit(1);
  return row ?? null;
}

export async function upsertSettings(data: {
  durationMin: number;
  bufferBeforeMin: number;
  bufferAfterMin: number;
  leadTimeMin: number;
  horizonDays: number;
  slotStepMin: number;
  allowedFormats: MeetingFormat[];
  notificationEmail: string | null;
  primaryCalendarProvider: "google" | "microsoft" | null;
}) {
  await db
    .insert(settingsTable)
    .values({ id: 1, timezone: DEFAULT_SETTINGS.timezone, ...data, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settingsTable.id, set: { ...data, updatedAt: new Date() } });
}
