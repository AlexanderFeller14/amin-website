import { countCredentials, getAdminUser } from "@/lib/auth/queries";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const admin = await getAdminUser();
    const credentials = admin ? await countCredentials() : 0;
    return Response.json({ hasAdmin: Boolean(admin), hasCredentials: credentials > 0 });
  } catch {
    return Response.json({ hasAdmin: false, hasCredentials: false, dbError: true });
  }
}
