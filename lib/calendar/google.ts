import "server-only";
import { randomUUID } from "node:crypto";
import { google } from "googleapis";
import type { OAuth2Client } from "google-auth-library";
import type { CalendarAccount } from "@/lib/db/schema";
import type { CalendarProvider } from "./types";
import { decryptToken } from "./crypto";
import { updateAccessToken } from "./accounts";

const SCOPES = [
  "https://www.googleapis.com/auth/calendar",
  "openid",
  "email",
];

export function googleOAuthClient(): OAuth2Client {
  const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI } = process.env;
  if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET || !GOOGLE_REDIRECT_URI) {
    throw new Error("Google OAuth env vars are not set.");
  }
  return new google.auth.OAuth2(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI);
}

export function googleAuthUrl(state: string): string {
  return googleOAuthClient().generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: SCOPES,
    state,
  });
}

export async function googleExchangeCode(
  code: string,
): Promise<{ accessToken: string; refreshToken: string; expiresAt: Date | null; scope: string | null; email: string | null }> {
  const client = googleOAuthClient();
  const { tokens } = await client.getToken(code);
  client.setCredentials(tokens);
  let email: string | null = null;
  try {
    const me = await google.oauth2({ version: "v2", auth: client }).userinfo.get();
    email = me.data.email ?? null;
  } catch {
    // userinfo is optional
  }
  return {
    accessToken: tokens.access_token ?? "",
    refreshToken: tokens.refresh_token ?? "",
    expiresAt: tokens.expiry_date ? new Date(tokens.expiry_date) : null,
    scope: tokens.scope ?? null,
    email,
  };
}

function clientFor(account: CalendarAccount): OAuth2Client {
  const client = googleOAuthClient();
  client.setCredentials({
    access_token: decryptToken(account.accessToken),
    refresh_token: decryptToken(account.refreshToken),
    expiry_date: account.expiresAt ? account.expiresAt.getTime() : undefined,
  });
  // Persist tokens refreshed under the hood.
  client.on("tokens", (tokens) => {
    if (tokens.access_token) {
      void updateAccessToken(
        "google",
        tokens.access_token,
        tokens.expiry_date ? new Date(tokens.expiry_date) : null,
      ).catch((err) => console.error("[google] token persist failed", err));
    }
  });
  return client;
}

export const googleProvider: CalendarProvider = {
  async getBusy(account, from, to) {
    const cal = google.calendar({ version: "v3", auth: clientFor(account) });
    const res = await cal.freebusy.query({
      requestBody: {
        timeMin: from.toISOString(),
        timeMax: to.toISOString(),
        items: [{ id: account.calendarId }],
      },
    });
    const entry = res.data.calendars?.[account.calendarId];
    return (entry?.busy ?? [])
      .filter((b) => b.start && b.end)
      .map((b) => ({ start: new Date(b.start as string), end: new Date(b.end as string) }));
  },

  async createEvent(account, input) {
    const cal = google.calendar({ version: "v3", auth: clientFor(account) });
    const res = await cal.events.insert({
      calendarId: account.calendarId,
      conferenceDataVersion: input.online ? 1 : 0,
      sendUpdates: "all",
      requestBody: {
        summary: input.summary,
        description: input.description,
        location: input.location,
        start: { dateTime: input.startsAt.toISOString(), timeZone: input.timezone },
        end: { dateTime: input.endsAt.toISOString(), timeZone: input.timezone },
        attendees: [{ email: input.attendeeEmail, displayName: input.attendeeName }],
        ...(input.online
          ? {
              conferenceData: {
                createRequest: {
                  requestId: randomUUID(),
                  conferenceSolutionKey: { type: "hangoutsMeet" },
                },
              },
            }
          : {}),
      },
    });
    const ev = res.data;
    const meetUrl =
      ev.hangoutLink ??
      ev.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ??
      null;
    return { eventId: ev.id ?? "", meetUrl };
  },

  async deleteEvent(account, eventId) {
    const cal = google.calendar({ version: "v3", auth: clientFor(account) });
    await cal.events.delete({ calendarId: account.calendarId, eventId, sendUpdates: "all" });
  },
};
