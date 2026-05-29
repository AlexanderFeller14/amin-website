import { type NextRequest } from "next/server";
import { adminUserIdOrNull } from "@/lib/auth/dal";
import { disconnectCalendar } from "@/lib/calendar/accounts";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!(await adminUserIdOrNull())) return Response.json({ error: "unauthorized" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { provider?: string } | null;
  if (body?.provider !== "google" && body?.provider !== "microsoft") {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }
  await disconnectCalendar(body.provider);
  return Response.json({ ok: true });
}
