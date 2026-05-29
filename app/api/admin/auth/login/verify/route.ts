import { type NextRequest } from "next/server";
import { bumpCredentialCounter, getCredentialById } from "@/lib/auth/queries";
import { verifyAuthentication } from "@/lib/auth/webauthn";
import { clearChallenge, getChallenge } from "@/lib/auth/challenge";
import { createSession } from "@/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as { response?: { id?: string } } | null;
  if (!body?.response?.id) return Response.json({ error: "bad_request" }, { status: 400 });

  const challenge = await getChallenge();
  if (!challenge) return Response.json({ error: "no_challenge" }, { status: 400 });

  const cred = await getCredentialById(body.response.id);
  if (!cred) return Response.json({ error: "unknown_credential" }, { status: 400 });

  let verification;
  try {
    verification = await verifyAuthentication(body.response as never, challenge, cred);
  } catch (err) {
    console.error("[auth] authentication verify failed", err);
    return Response.json({ error: "verify_failed" }, { status: 401 });
  }
  if (!verification.verified) return Response.json({ error: "not_verified" }, { status: 401 });

  await bumpCredentialCounter(cred.credentialId, verification.authenticationInfo.newCounter);
  await clearChallenge();
  await createSession(cred.userId);
  return Response.json({ verified: true });
}
