import { type NextRequest } from "next/server";
import { countCredentials, ensureAdminUser, getAdminUser, listCredentials } from "@/lib/auth/queries";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { registrationOptions } from "@/lib/auth/webauthn";
import { setChallenge } from "@/lib/auth/challenge";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { setupToken?: string };

  const count = await countCredentials();
  let user;
  if (count === 0) {
    const setup = process.env.ADMIN_SETUP_TOKEN;
    if (!setup || body.setupToken !== setup) {
      return Response.json({ error: "setup_token" }, { status: 403 });
    }
    user = await ensureAdminUser();
  } else {
    const uid = await adminUserIdOrNull();
    if (!uid) return Response.json({ error: "unauthorized" }, { status: 401 });
    user = await getAdminUser();
    if (!user) return Response.json({ error: "no_admin" }, { status: 400 });
  }

  const existing = await listCredentials(user.id);
  const options = await registrationOptions({ id: user.id, email: user.email }, existing);
  await setChallenge(options.challenge);
  return Response.json(options);
}
