import { getAdminUser, listCredentials } from "@/lib/auth/queries";
import { authenticationOptions } from "@/lib/auth/webauthn";
import { setChallenge } from "@/lib/auth/challenge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST() {
  const user = await getAdminUser();
  if (!user) return Response.json({ error: "no_admin" }, { status: 404 });
  const creds = await listCredentials(user.id);
  if (creds.length === 0) return Response.json({ error: "no_credentials" }, { status: 404 });
  const options = await authenticationOptions(creds);
  await setChallenge(options.challenge);
  return Response.json(options);
}
