import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "admin_session";
const ALG = "HS256";

function key(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error("SESSION_SECRET is not set.");
  return new TextEncoder().encode(secret);
}

async function sign(payload: Record<string, unknown>, expires: string): Promise<string> {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime(expires)
    .sign(key());
}

const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: 7 * 24 * 60 * 60,
};

/** Builds the session cookie value + options (for setting on a NextResponse). */
export async function buildSessionCookie(userId: string) {
  const value = await sign({ userId }, "7d");
  return { name: SESSION_COOKIE, value, options: SESSION_COOKIE_OPTIONS };
}

/** Issues the admin session cookie (httpOnly, 7 days). */
export async function createSession(userId: string): Promise<void> {
  const { name, value, options } = await buildSessionCookie(userId);
  const store = await cookies();
  store.set(name, value, options);
}

export async function deleteSession(): Promise<void> {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Reads and verifies the admin session cookie. Returns the userId or null. */
export async function getSessionUserId(): Promise<string | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: [ALG] });
    return typeof payload.userId === "string" ? payload.userId : null;
  } catch {
    return null;
  }
}

/** Signs a short-lived magic-link recovery token. */
export async function signRecoveryToken(userId: string): Promise<string> {
  return sign({ userId, purpose: "recover" }, "15m");
}

export async function verifyRecoveryToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: [ALG] });
    if (payload.purpose !== "recover" || typeof payload.userId !== "string") return null;
    return payload.userId;
  } catch {
    return null;
  }
}
