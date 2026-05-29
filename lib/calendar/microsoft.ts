import "server-only";
import type { CalendarAccount } from "@/lib/db/schema";
import type { BusyInterval } from "@/lib/booking/types";
import type { CalendarProvider } from "./types";
import { decryptToken } from "./crypto";
import { updateAccessToken } from "./accounts";

const GRAPH = "https://graph.microsoft.com/v1.0";
const SCOPES = "offline_access Calendars.ReadWrite User.Read openid email profile";

function tenant(): string {
  return process.env.MICROSOFT_TENANT_ID || "common";
}

function tokenEndpoint(): string {
  return `https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/token`;
}

function env() {
  const { MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, MICROSOFT_REDIRECT_URI } = process.env;
  if (!MICROSOFT_CLIENT_ID || !MICROSOFT_CLIENT_SECRET || !MICROSOFT_REDIRECT_URI) {
    throw new Error("Microsoft OAuth env vars are not set.");
  }
  return { MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, MICROSOFT_REDIRECT_URI };
}

export function microsoftAuthUrl(state: string): string {
  const { MICROSOFT_CLIENT_ID, MICROSOFT_REDIRECT_URI } = env();
  const params = new URLSearchParams({
    client_id: MICROSOFT_CLIENT_ID,
    response_type: "code",
    redirect_uri: MICROSOFT_REDIRECT_URI,
    response_mode: "query",
    scope: SCOPES,
    state,
  });
  return `https://login.microsoftonline.com/${tenant()}/oauth2/v2.0/authorize?${params.toString()}`;
}

type TokenResponse = {
  access_token: string;
  refresh_token?: string;
  expires_in: number;
  scope?: string;
};

async function postToken(body: Record<string, string>): Promise<TokenResponse> {
  const res = await fetch(tokenEndpoint(), {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(body).toString(),
  });
  if (!res.ok) throw new Error(`Microsoft token error ${res.status}: ${await res.text()}`);
  return (await res.json()) as TokenResponse;
}

export async function microsoftExchangeCode(
  code: string,
): Promise<{ accessToken: string; refreshToken: string; expiresAt: Date; scope: string | null; email: string | null }> {
  const { MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, MICROSOFT_REDIRECT_URI } = env();
  const token = await postToken({
    client_id: MICROSOFT_CLIENT_ID,
    client_secret: MICROSOFT_CLIENT_SECRET,
    grant_type: "authorization_code",
    code,
    redirect_uri: MICROSOFT_REDIRECT_URI,
    scope: SCOPES,
  });
  let email: string | null = null;
  try {
    const me = await fetch(`${GRAPH}/me`, { headers: { Authorization: `Bearer ${token.access_token}` } });
    if (me.ok) {
      const data = (await me.json()) as { mail?: string; userPrincipalName?: string };
      email = data.mail ?? data.userPrincipalName ?? null;
    }
  } catch {
    // optional
  }
  return {
    accessToken: token.access_token,
    refreshToken: token.refresh_token ?? "",
    expiresAt: new Date(Date.now() + token.expires_in * 1000),
    scope: token.scope ?? null,
    email,
  };
}

/** Returns a valid access token, refreshing (and persisting) if near expiry. */
async function accessTokenFor(account: CalendarAccount): Promise<string> {
  const skewMs = 60_000;
  if (account.expiresAt && account.expiresAt.getTime() > Date.now() + skewMs) {
    return decryptToken(account.accessToken);
  }
  const { MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET } = env();
  const token = await postToken({
    client_id: MICROSOFT_CLIENT_ID,
    client_secret: MICROSOFT_CLIENT_SECRET,
    grant_type: "refresh_token",
    refresh_token: decryptToken(account.refreshToken),
    scope: SCOPES,
  });
  await updateAccessToken("microsoft", token.access_token, new Date(Date.now() + token.expires_in * 1000));
  return token.access_token;
}

async function graph(
  account: CalendarAccount,
  method: string,
  path: string,
  body?: unknown,
  headers?: Record<string, string>,
): Promise<Response> {
  const token = await accessTokenFor(account);
  return fetch(`${GRAPH}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

/** Graph echoes UTC times without a zone suffix; parse them as UTC. */
function parseGraphTime(dt: string): Date {
  return new Date(/[zZ]|[+-]\d{2}:?\d{2}$/.test(dt) ? dt : `${dt}Z`);
}

function utcLocalString(d: Date): string {
  // "YYYY-MM-DDTHH:mm:ss" in UTC, paired with timeZone: "UTC".
  return d.toISOString().slice(0, 19);
}

export const microsoftProvider: CalendarProvider = {
  async getBusy(account, from, to): Promise<BusyInterval[]> {
    if (!account.accountEmail) return [];
    const res = await graph(
      account,
      "POST",
      "/me/calendar/getSchedule",
      {
        schedules: [account.accountEmail],
        startTime: { dateTime: utcLocalString(from), timeZone: "UTC" },
        endTime: { dateTime: utcLocalString(to), timeZone: "UTC" },
        availabilityViewInterval: 30,
      },
      { Prefer: 'outlook.timezone="UTC"' },
    );
    if (!res.ok) throw new Error(`Microsoft getSchedule ${res.status}: ${await res.text()}`);
    const data = (await res.json()) as {
      value?: { scheduleItems?: { status?: string; start: { dateTime: string }; end: { dateTime: string } }[] }[];
    };
    const items = data.value?.[0]?.scheduleItems ?? [];
    return items
      .filter((i) => i.status && i.status !== "free")
      .map((i) => ({ start: parseGraphTime(i.start.dateTime), end: parseGraphTime(i.end.dateTime) }));
  },

  async createEvent(account, input) {
    const res = await graph(account, "POST", "/me/events", {
      subject: input.summary,
      body: { contentType: "text", content: input.description },
      start: { dateTime: utcLocalString(input.startsAt), timeZone: "UTC" },
      end: { dateTime: utcLocalString(input.endsAt), timeZone: "UTC" },
      ...(input.location ? { location: { displayName: input.location } } : {}),
      attendees: [
        { emailAddress: { address: input.attendeeEmail, name: input.attendeeName }, type: "required" },
      ],
      ...(input.online ? { isOnlineMeeting: true, onlineMeetingProvider: "teamsForBusiness" } : {}),
    });
    if (!res.ok) throw new Error(`Microsoft create event ${res.status}: ${await res.text()}`);
    const ev = (await res.json()) as { id: string; onlineMeeting?: { joinUrl?: string } };
    return { eventId: ev.id, meetUrl: ev.onlineMeeting?.joinUrl ?? null };
  },

  async deleteEvent(account, eventId) {
    const res = await graph(account, "DELETE", `/me/events/${encodeURIComponent(eventId)}`);
    if (!res.ok && res.status !== 404) {
      throw new Error(`Microsoft delete event ${res.status}: ${await res.text()}`);
    }
  },
};
