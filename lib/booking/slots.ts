// Pure, timezone-correct slot computation. No DB, no Next, no I/O: this is the
// heart of the booking system and is unit-testable in isolation.
//
// All wall-clock reasoning happens in `settings.timezone` (Europe/Zurich) using
// date-fns v4's TZDate, which keeps DST transitions honest. Inputs and outputs
// at the boundary are absolute instants (UTC Date / ISO strings).

import { TZDate } from "@date-fns/tz";
import { addDays } from "date-fns";
import type {
  AvailabilityRule,
  BusyInterval,
  DaySlots,
  SlotOption,
  SlotSettings,
} from "./types";

const MIN = 60_000;
const DAY = 86_400_000;

const pad = (n: number) => String(n).padStart(2, "0");

/** ISO weekday (1 = Monday ... 7 = Sunday) of a TZDate in its own timezone. */
function isoWeekday(d: TZDate): number {
  const wd = d.getDay(); // 0 = Sun ... 6 = Sat, evaluated in the TZDate's zone
  return wd === 0 ? 7 : wd;
}

/** Half-open interval overlap test: [a1,a2) overlaps [b1,b2). */
function overlaps(a1: number, a2: number, b1: number, b2: number): boolean {
  return a1 < b2 && b1 < a2;
}

export type ComputeArgs = {
  /** Start of the window the client is looking at (e.g. first of a month). */
  rangeStart: Date;
  /** End of the window (e.g. last of a month). */
  rangeEnd: Date;
  /** Current instant; slots before now + leadTime are excluded. */
  now: Date;
  rules: AvailabilityRule[];
  /** Busy intervals from existing bookings, blocked periods and calendars. */
  busy: BusyInterval[];
  settings: SlotSettings;
};

/**
 * Returns bookable slots grouped by local calendar day. A slot is offered only
 * if the appointment plus its before/after buffers fits entirely in free time,
 * starts at or after now + leadTime, and falls within the booking horizon.
 */
export function computeAvailability(args: ComputeArgs): DaySlots[] {
  const { rules, busy, settings, now } = args;
  const tz = settings.timezone;
  const {
    durationMin,
    bufferBeforeMin,
    bufferAfterMin,
    leadTimeMin,
    horizonDays,
    slotStepMin,
  } = settings;

  const durationMs = durationMin * MIN;
  const earliest = Math.max(args.rangeStart.getTime(), now.getTime() + leadTimeMin * MIN);
  const horizonLimit = now.getTime() + horizonDays * DAY;
  const rangeEndMs = Math.min(args.rangeEnd.getTime(), horizonLimit);
  if (earliest > rangeEndMs) return [];

  const rulesByDay = new Map<number, AvailabilityRule[]>();
  for (const r of rules) {
    const list = rulesByDay.get(r.weekday);
    if (list) list.push(r);
    else rulesByDay.set(r.weekday, [r]);
  }

  const busyRanges = busy.map((b) => [b.start.getTime(), b.end.getTime()] as const);

  const days: DaySlots[] = [];

  // Start at local midnight of the earliest in-range day, then walk day by day.
  const anchor = new TZDate(earliest, tz);
  let cursor = new TZDate(anchor.getFullYear(), anchor.getMonth(), anchor.getDate(), 0, 0, 0, tz);

  while (cursor.getTime() <= rangeEndMs) {
    const dayRules = rulesByDay.get(isoWeekday(cursor));
    if (dayRules && dayRules.length) {
      const y = cursor.getFullYear();
      const mo = cursor.getMonth();
      const d = cursor.getDate();
      const dateKey = `${y}-${pad(mo + 1)}-${pad(d)}`;
      const seen = new Set<number>();
      const slots: SlotOption[] = [];

      for (const rule of dayRules) {
        for (let m = rule.startMinute; m + durationMin <= rule.endMinute; m += slotStepMin) {
          const startMs = new TZDate(y, mo, d, Math.floor(m / 60), m % 60, 0, tz).getTime();
          if (startMs < earliest || startMs > rangeEndMs) continue;
          if (seen.has(startMs)) continue;

          const endMs = startMs + durationMs;
          const blockStart = startMs - bufferBeforeMin * MIN;
          const blockEnd = endMs + bufferAfterMin * MIN;

          let free = true;
          for (const [bs, be] of busyRanges) {
            if (overlaps(blockStart, blockEnd, bs, be)) {
              free = false;
              break;
            }
          }
          if (!free) continue;

          seen.add(startMs);
          const local = new TZDate(startMs, tz);
          slots.push({
            start: new Date(startMs).toISOString(),
            end: new Date(endMs).toISOString(),
            label: `${pad(local.getHours())}:${pad(local.getMinutes())}`,
          });
        }
      }

      if (slots.length) {
        slots.sort((a, b) => a.start.localeCompare(b.start));
        days.push({ date: dateKey, slots });
      }
    }
    cursor = addDays(cursor, 1);
  }

  return days;
}

/**
 * Validates that a specific instant is still a legal slot start given the same
 * inputs. Used server-side at booking time to defend against stale/forged slots
 * and double-booking, independent of what the client sent.
 */
export function isSlotBookable(startIso: string, args: Omit<ComputeArgs, "rangeStart" | "rangeEnd">): boolean {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime())) return false;
  const dayStart = new Date(start.getTime() - DAY);
  const dayEnd = new Date(start.getTime() + DAY);
  const days = computeAvailability({ ...args, rangeStart: dayStart, rangeEnd: dayEnd });
  const target = start.toISOString();
  return days.some((day) => day.slots.some((s) => s.start === target));
}
