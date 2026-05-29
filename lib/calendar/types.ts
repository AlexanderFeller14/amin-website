import type { BusyInterval } from "@/lib/booking/types";
import type { CalendarAccount } from "@/lib/db/schema";

export type CalendarEventInput = {
  startsAt: Date;
  endsAt: Date;
  summary: string;
  description: string;
  attendeeEmail: string;
  attendeeName: string;
  /** Physical location (office address) for in-person meetings. */
  location?: string;
  /** When true the provider should attach an online meeting (Meet / Teams). */
  online: boolean;
  timezone: string;
};

export type CalendarEventResult = {
  eventId: string;
  /** Join URL for the online meeting, if one was created. */
  meetUrl: string | null;
};

/** A calendar backend (Google Calendar or Microsoft Graph). */
export interface CalendarProvider {
  getBusy(account: CalendarAccount, from: Date, to: Date): Promise<BusyInterval[]>;
  createEvent(account: CalendarAccount, input: CalendarEventInput): Promise<CalendarEventResult>;
  deleteEvent(account: CalendarAccount, eventId: string): Promise<void>;
}
