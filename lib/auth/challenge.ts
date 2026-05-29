import "server-only";
import { cookies } from "next/headers";

const CHALLENGE_COOKIE = "webauthn_chl";

export async function setChallenge(value: string): Promise<void> {
  const store = await cookies();
  store.set(CHALLENGE_COOKIE, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 300, // 5 minutes
  });
}

export async function getChallenge(): Promise<string | null> {
  const store = await cookies();
  return store.get(CHALLENGE_COOKIE)?.value ?? null;
}

export async function clearChallenge(): Promise<void> {
  const store = await cookies();
  store.delete(CHALLENGE_COOKIE);
}
