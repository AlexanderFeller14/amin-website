import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getSessionUserId } from "./session";

/** Memoized per-render session check. Returns { userId } or null. */
export const verifySession = cache(async (): Promise<{ userId: string } | null> => {
  const userId = await getSessionUserId();
  return userId ? { userId } : null;
});

/** For admin pages: redirect to the login page when not authenticated. */
export async function requireAdmin(locale = "de"): Promise<{ userId: string }> {
  const session = await verifySession();
  if (!session) redirect(`/${locale}/admin/login`);
  return session;
}

/** For admin route handlers: returns userId or null (caller responds 401). */
export async function adminUserIdOrNull(): Promise<string | null> {
  const session = await verifySession();
  return session?.userId ?? null;
}
