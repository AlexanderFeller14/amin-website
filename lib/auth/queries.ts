import "server-only";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { adminUsers, passkeyCredentials, type PasskeyCredential } from "@/lib/db/schema";

/** The single admin user, or null before first setup. */
export async function getAdminUser() {
  const [row] = await db.select().from(adminUsers).limit(1);
  return row ?? null;
}

/** Ensures the admin row exists for the configured ADMIN_EMAIL and returns it. */
export async function ensureAdminUser() {
  const existing = await getAdminUser();
  if (existing) return existing;
  const email = process.env.ADMIN_EMAIL;
  if (!email) throw new Error("ADMIN_EMAIL is not set.");
  const [row] = await db.insert(adminUsers).values({ email }).returning();
  return row;
}

export async function listCredentials(userId: string): Promise<PasskeyCredential[]> {
  return db.select().from(passkeyCredentials).where(eq(passkeyCredentials.userId, userId));
}

export async function countCredentials(): Promise<number> {
  const rows = await db.select({ id: passkeyCredentials.id }).from(passkeyCredentials);
  return rows.length;
}

export async function getCredentialById(credentialId: string): Promise<PasskeyCredential | null> {
  const [row] = await db
    .select()
    .from(passkeyCredentials)
    .where(eq(passkeyCredentials.credentialId, credentialId))
    .limit(1);
  return row ?? null;
}

export async function addCredential(data: {
  userId: string;
  credentialId: string;
  publicKey: string;
  counter: number;
  transports: string[] | null;
  deviceName: string | null;
  backedUp: boolean;
}): Promise<void> {
  await db.insert(passkeyCredentials).values(data);
}

export async function bumpCredentialCounter(credentialId: string, counter: number): Promise<void> {
  await db
    .update(passkeyCredentials)
    .set({ counter, lastUsedAt: new Date() })
    .where(eq(passkeyCredentials.credentialId, credentialId));
}
