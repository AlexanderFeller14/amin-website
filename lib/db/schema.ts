// Drizzle schema for the booking system (PostgreSQL / Neon).
//
// Conventions:
// - All instants are stored as `timestamptz` (UTC under the hood); the app
//   reasons about local time in Europe/Zurich via the slot engine.
// - `settings` and the calendar accounts are effectively singletons (one
//   advisor), but availability and bookings are normal multi-row tables.

import {
  pgTable,
  pgEnum,
  uuid,
  integer,
  text,
  timestamp,
  boolean,
  jsonb,
  bigint,
  index,
} from "drizzle-orm/pg-core";
import type { MeetingFormat } from "@/lib/booking/types";

export const meetingFormat = pgEnum("meeting_format", ["online", "phone", "office"]);
export const bookingStatus = pgEnum("booking_status", ["pending", "confirmed", "rejected", "cancelled"]);
export const calendarProvider = pgEnum("calendar_provider", ["google", "microsoft"]);

/** Single-row table (id = 1) holding tunable scheduling settings. */
export const settings = pgTable("settings", {
  id: integer("id").primaryKey().default(1),
  durationMin: integer("duration_min").notNull(),
  bufferBeforeMin: integer("buffer_before_min").notNull(),
  bufferAfterMin: integer("buffer_after_min").notNull(),
  leadTimeMin: integer("lead_time_min").notNull(),
  horizonDays: integer("horizon_days").notNull(),
  slotStepMin: integer("slot_step_min").notNull(),
  allowedFormats: jsonb("allowed_formats").$type<MeetingFormat[]>().notNull(),
  notificationEmail: text("notification_email"),
  timezone: text("timezone").notNull(),
  /** Which connected calendar receives newly created events. */
  primaryCalendarProvider: calendarProvider("primary_calendar_provider"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Recurring weekly working hours. weekday: 1 = Mon ... 7 = Sun (ISO). */
export const availabilityRules = pgTable("availability_rules", {
  id: uuid("id").primaryKey().defaultRandom(),
  weekday: integer("weekday").notNull(),
  startMinute: integer("start_minute").notNull(), // local minutes from midnight
  endMinute: integer("end_minute").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** One-off blocked ranges: holidays, time off, manually blocked slots. */
export const blockedPeriods = pgTable(
  "blocked_periods",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    reason: text("reason"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("blocked_periods_range_idx").on(t.startsAt, t.endsAt)],
);

export const bookings = pgTable(
  "bookings",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    /** Short human-facing reference, e.g. "AB-7QK3". */
    reference: text("reference").notNull().unique(),
    format: meetingFormat("format").notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    durationMin: integer("duration_min").notNull(),

    // Client details
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    birthYear: integer("birth_year"),
    topic: text("topic"),
    message: text("message"),
    locale: text("locale").notNull(),

    status: bookingStatus("status").notNull(),
    /** Opaque token used for the public cancel/reschedule link (no login). */
    manageToken: text("manage_token").notNull().unique(),

    // Calendar sync bookkeeping
    calendarProvider: calendarProvider("calendar_provider"),
    calendarEventId: text("calendar_event_id"),
    onlineMeetingUrl: text("online_meeting_url"),

    reminderSentAt: timestamp("reminder_sent_at", { withTimezone: true }),
    cancelledAt: timestamp("cancelled_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    index("bookings_starts_at_idx").on(t.startsAt),
    index("bookings_status_idx").on(t.status),
  ],
);

/**
 * Connected calendar accounts (Google and/or Microsoft). One row per provider.
 * Tokens are stored encrypted at rest (see lib/calendar/crypto).
 */
export const calendarAccounts = pgTable("calendar_accounts", {
  id: uuid("id").primaryKey().defaultRandom(),
  provider: calendarProvider("provider").notNull().unique(),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }),
  calendarId: text("calendar_id").notNull().default("primary"),
  accountEmail: text("account_email"),
  scope: text("scope"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

/** The single admin (Amin). Email comes from ADMIN_EMAIL on first setup. */
export const adminUsers = pgTable("admin_users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** WebAuthn / passkey credentials registered by the admin. */
export const passkeyCredentials = pgTable(
  "passkey_credentials",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    credentialId: text("credential_id").notNull().unique(), // base64url
    publicKey: text("public_key").notNull(), // base64url
    counter: bigint("counter", { mode: "number" }).notNull().default(0),
    transports: jsonb("transports").$type<string[]>(),
    deviceName: text("device_name"),
    backedUp: boolean("backed_up").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    lastUsedAt: timestamp("last_used_at", { withTimezone: true }),
  },
  (t) => [index("passkey_user_idx").on(t.userId)],
);

export type Settings = typeof settings.$inferSelect;
export type AvailabilityRuleRow = typeof availabilityRules.$inferSelect;
export type BlockedPeriod = typeof blockedPeriods.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
export type CalendarAccount = typeof calendarAccounts.$inferSelect;
export type AdminUser = typeof adminUsers.$inferSelect;
export type PasskeyCredential = typeof passkeyCredentials.$inferSelect;
