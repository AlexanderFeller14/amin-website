import { TZDate } from "@date-fns/tz";

/** Absolute instant of local 00:00 on `dateStr` (yyyy-MM-dd) in `tz`. */
export function localDayStart(dateStr: string, tz: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(new TZDate(y, m - 1, d, 0, 0, 0, tz).getTime());
}

/** Absolute instant of local 00:00 on the day AFTER `dateStr` (exclusive end). */
export function localDayEndExclusive(dateStr: string, tz: string): Date {
  const [y, m, d] = dateStr.split("-").map(Number);
  // TZDate normalizes day overflow (e.g. Jan 32 -> Feb 1) correctly.
  return new Date(new TZDate(y, m - 1, d + 1, 0, 0, 0, tz).getTime());
}

/** Parses an <input type="datetime-local"> value ("YYYY-MM-DDTHH:mm") as `tz` wall time. */
export function localDateTimeToUtc(value: string, tz: string): Date {
  const [date, time] = value.split("T");
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = (time ?? "00:00").split(":").map(Number);
  return new Date(new TZDate(y, m - 1, d, hh || 0, mm || 0, 0, tz).getTime());
}
