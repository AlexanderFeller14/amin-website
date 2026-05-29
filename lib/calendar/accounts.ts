import "server-only";
import { eq, isNull, and, ne } from "drizzle-orm";
import { db } from "@/lib/db";
import { calendarAccounts, settings as settingsTable, type CalendarAccount } from "@/lib/db/schema";
import { DEFAULT_SETTINGS } from "@/lib/booking/config";
import { encryptToken } from "./crypto";

type Provider = "google" | "microsoft";

export async function getCalendarAccount(provider: Provider): Promise<CalendarAccount | null> {
  const [row] = await db.select().from(calendarAccounts).where(eq(calendarAccounts.provider, provider)).limit(1);
  return row ?? null;
}

export async function listCalendarAccounts(): Promise<CalendarAccount[]> {
  return db.select().from(calendarAccounts);
}

export async function upsertCalendarAccount(data: {
  provider: Provider;
  accessToken: string; // plaintext, encrypted here
  refreshToken: string; // plaintext, encrypted here
  expiresAt: Date | null;
  calendarId?: string;
  accountEmail: string | null;
  scope: string | null;
}): Promise<void> {
  const values = {
    provider: data.provider,
    accessToken: encryptToken(data.accessToken),
    refreshToken: encryptToken(data.refreshToken),
    expiresAt: data.expiresAt,
    calendarId: data.calendarId ?? "primary",
    accountEmail: data.accountEmail,
    scope: data.scope,
    updatedAt: new Date(),
  };
  await db
    .insert(calendarAccounts)
    .values(values)
    .onConflictDoUpdate({ target: calendarAccounts.provider, set: values });
}

export async function updateAccessToken(provider: Provider, accessToken: string, expiresAt: Date | null): Promise<void> {
  await db
    .update(calendarAccounts)
    .set({ accessToken: encryptToken(accessToken), expiresAt, updatedAt: new Date() })
    .where(eq(calendarAccounts.provider, provider));
}

/** Makes `provider` the primary calendar if none is set yet. */
export async function setPrimaryProviderIfNone(provider: Provider): Promise<void> {
  const updated = await db
    .update(settingsTable)
    .set({ primaryCalendarProvider: provider, updatedAt: new Date() })
    .where(and(eq(settingsTable.id, 1), isNull(settingsTable.primaryCalendarProvider)))
    .returning({ id: settingsTable.id });

  if (updated.length === 0) {
    // No settings row yet: create one (with defaults) carrying the primary.
    await db
      .insert(settingsTable)
      .values({
        id: 1,
        durationMin: DEFAULT_SETTINGS.durationMin,
        bufferBeforeMin: DEFAULT_SETTINGS.bufferBeforeMin,
        bufferAfterMin: DEFAULT_SETTINGS.bufferAfterMin,
        leadTimeMin: DEFAULT_SETTINGS.leadTimeMin,
        horizonDays: DEFAULT_SETTINGS.horizonDays,
        slotStepMin: DEFAULT_SETTINGS.slotStepMin,
        allowedFormats: [...DEFAULT_SETTINGS.allowedFormats],
        timezone: DEFAULT_SETTINGS.timezone,
        primaryCalendarProvider: provider,
      })
      .onConflictDoNothing();
  }
}

export async function disconnectCalendar(provider: Provider): Promise<void> {
  await db.delete(calendarAccounts).where(eq(calendarAccounts.provider, provider));
  // If it was primary, fall back to any remaining account, else null.
  const [remaining] = await db
    .select({ provider: calendarAccounts.provider })
    .from(calendarAccounts)
    .where(ne(calendarAccounts.provider, provider))
    .limit(1);
  await db
    .update(settingsTable)
    .set({ primaryCalendarProvider: remaining?.provider ?? null, updatedAt: new Date() })
    .where(eq(settingsTable.primaryCalendarProvider, provider));
}
