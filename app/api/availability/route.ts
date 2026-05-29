import { type NextRequest } from "next/server";
import { getRules, getSettings, getDbBusy } from "@/lib/booking/queries";
import { getCalendarBusy } from "@/lib/calendar";
import { computeAvailability } from "@/lib/booking/slots";
import { localDayStart, localDayEndExclusive } from "@/lib/booking/time";
import { MAX_RANGE_DAYS } from "@/lib/booking/config";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const preferredRegion = ["fra1", "arn1"];
export const maxDuration = 30;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 86_400_000;

// GET /api/availability?from=2026-06-01&to=2026-06-30
// Returns bookable slots grouped by local day for the requested window.
export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const from = sp.get("from");
  const to = sp.get("to");
  if (!from || !to || !DATE_RE.test(from) || !DATE_RE.test(to)) {
    return Response.json({ error: "invalid_range" }, { status: 400 });
  }

  try {
    const settings = await getSettings();
    const tz = settings.timezone;
    const rangeStart = localDayStart(from, tz);
    const rangeEnd = localDayEndExclusive(to, tz);
    if (rangeEnd <= rangeStart) {
      return Response.json({ error: "invalid_range" }, { status: 400 });
    }
    if ((rangeEnd.getTime() - rangeStart.getTime()) / DAY_MS > MAX_RANGE_DAYS) {
      return Response.json({ error: "range_too_large" }, { status: 400 });
    }

    const [rules, dbBusy, calendarBusy] = await Promise.all([
      getRules(),
      getDbBusy(rangeStart, rangeEnd),
      getCalendarBusy(rangeStart, rangeEnd),
    ]);

    const days = computeAvailability({
      rangeStart,
      rangeEnd,
      now: new Date(),
      rules,
      busy: [...dbBusy, ...calendarBusy],
      settings,
    });

    return Response.json({
      days,
      settings: {
        durationMin: settings.durationMin,
        timezone: tz,
        allowedFormats: settings.allowedFormats,
      },
    });
  } catch (err) {
    console.error("[availability] failed", err);
    return Response.json({ error: "server_error" }, { status: 500 });
  }
}
