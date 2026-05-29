// Shared, framework-agnostic types for the booking domain.

export type MeetingFormat = "online" | "phone" | "office";

export type BookingStatus = "confirmed" | "cancelled";

/** A busy time range that blocks slots (existing booking, time off, calendar event). */
export type BusyInterval = { start: Date; end: Date };

/** Weekly recurring availability, in local wall-clock minutes from midnight. */
export type AvailabilityRule = {
  weekday: number; // ISO: 1 = Monday ... 7 = Sunday
  startMinute: number;
  endMinute: number;
};

/** Runtime scheduling settings (mirrors the `settings` table). */
export type SlotSettings = {
  durationMin: number;
  bufferBeforeMin: number;
  bufferAfterMin: number;
  leadTimeMin: number;
  horizonDays: number;
  slotStepMin: number;
  timezone: string;
};

/** One bookable slot. `start`/`end` are absolute instants (ISO 8601, UTC). */
export type SlotOption = {
  start: string;
  end: string;
  /** Local HH:mm label in the configured timezone, e.g. "14:30". */
  label: string;
};

/** Slots grouped by local calendar day. `date` is "yyyy-MM-dd" in the timezone. */
export type DaySlots = {
  date: string;
  slots: SlotOption[];
};
