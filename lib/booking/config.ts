// Central configuration for the booking system.
//
// These are the DEFAULTS used to seed the database. Once seeded, the admin can
// change working hours, durations and lead times in the admin area, so treat
// everything here as the initial state, not the single source of truth at runtime.

import type { MeetingFormat } from "./types";

/** All times in the booking system are reasoned about in this zone. */
export const TIMEZONE = "Europe/Zurich";

/** The three formats a client can pick when booking. */
export const MEETING_FORMATS = ["online", "phone", "office"] as const satisfies readonly MeetingFormat[];

/** Office location for the "in person" format (kept out of i18n, it is an address). */
export const OFFICE = {
  line1: "Bernstrasse 162",
  line2: "3052 Zollikofen",
  maps: "https://maps.google.com/?q=Bernstrasse+162+3052+Zollikofen",
} as const;

/** Default scheduling settings. Persisted into the `settings` row on first run. */
export const DEFAULT_SETTINGS = {
  /** Length of a single appointment, in minutes. */
  durationMin: 45,
  /** Quiet time kept free before and after every appointment. */
  bufferBeforeMin: 15,
  bufferAfterMin: 15,
  /** A client cannot book a slot that starts sooner than this (in minutes). 24h. */
  leadTimeMin: 24 * 60,
  /** How far into the future bookings are offered, in days. */
  horizonDays: 60,
  /** Granularity at which candidate start times are generated, in minutes. */
  slotStepMin: 30,
  /** Which formats are offered. */
  allowedFormats: MEETING_FORMATS,
  timezone: TIMEZONE,
} as const;

/**
 * Default weekly working hours, used to seed `availability_rules`.
 * weekday: 1 = Monday ... 7 = Sunday (ISO). Minutes are local wall-clock
 * minutes from midnight in TIMEZONE.
 */
export const DEFAULT_AVAILABILITY: { weekday: number; startMinute: number; endMinute: number }[] = [
  { weekday: 1, startMinute: 9 * 60, endMinute: 18 * 60 },
  { weekday: 2, startMinute: 9 * 60, endMinute: 18 * 60 },
  { weekday: 3, startMinute: 9 * 60, endMinute: 18 * 60 },
  { weekday: 4, startMinute: 9 * 60, endMinute: 18 * 60 },
  { weekday: 5, startMinute: 9 * 60, endMinute: 17 * 60 },
];

/** Hard cap so a malicious/buggy request can never ask for an unbounded range. */
export const MAX_RANGE_DAYS = 92;
