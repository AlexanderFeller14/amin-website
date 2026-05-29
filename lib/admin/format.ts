import { TIMEZONE } from "@/lib/booking/config";

/** German weekday names indexed by ISO weekday (1 = Monday ... 7 = Sunday). */
export const WEEKDAYS = ["", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

export function fmtDateTime(d: Date): string {
  return new Intl.DateTimeFormat("de-CH", { dateStyle: "full", timeStyle: "short", timeZone: TIMEZONE }).format(d);
}

export function fmtDate(d: Date): string {
  return new Intl.DateTimeFormat("de-CH", { dateStyle: "medium", timeZone: TIMEZONE }).format(d);
}

export function fmtTime(d: Date): string {
  return new Intl.DateTimeFormat("de-CH", { hour: "2-digit", minute: "2-digit", timeZone: TIMEZONE }).format(d);
}

export function minToHHMM(m: number): string {
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}
