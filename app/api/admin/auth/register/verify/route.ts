import { type NextRequest } from "next/server";
import { addCredential, countCredentials, ensureAdminUser, getAdminUser } from "@/lib/auth/queries";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { verifyRegistration } from "@/lib/auth/webauthn";
import { clearChallenge, getChallenge } from "@/lib/auth/challenge";
import { createSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as
    | { response?: unknown; deviceName?: unknown }
    | null;
  if (!body?.response) return Response.json({ error: "bad_request" }, { status: 400 });

  // Adding another passkey while already set up requires an active session.
  if ((await countCredentials()) > 0) {
    if (!(await adminUserIdOrNull())) return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const challenge = await getChallenge();
  if (!challenge) return Response.json({ error: "no_challenge" }, { status: 400 });

  const user = (await getAdminUser()) ?? (await ensureAdminUser());

  let verification;
  try {
    verification = await verifyRegistration(body.response as never, challenge);
  } catch (err) {
    console.error("[auth] registration verify failed", err);
    return Response.json({ error: "verify_failed" }, { status: 400 });
  }
  if (!verification.verified || !verification.registrationInfo) {
    return Response.json({ error: "not_verified" }, { status: 400 });
  }

  const cred = verification.registrationInfo.credential;
  await addCredential({
    userId: user.id,
    credentialId: cred.id,
    publicKey: Buffer.from(cred.publicKey).toString("base64url"),
    counter: cred.counter,
    transports: cred.transports ?? null,
    deviceName: typeof body.deviceName === "string" ? body.deviceName : null,
    backedUp: verification.registrationInfo.credentialBackedUp,
  });
  await clearChallenge();
  await createSession(user.id);
  return Response.json({ verified: true });
}
