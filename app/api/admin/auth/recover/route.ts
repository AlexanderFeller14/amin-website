import { getAdminUser } from "@/lib/auth/queries";
import { signRecoveryToken } from "@/lib/auth/session";
import { appUrl, sendEmail } from "@/lib/email/send";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Sends a magic-link to the admin email so a lost passkey never locks you out.
export async function POST() {
  const user = await getAdminUser();
  if (user) {
    const token = await signRecoveryToken(user.id);
    const link = `${appUrl()}/api/admin/auth/recover/callback?token=${encodeURIComponent(token)}`;
    try {
      await sendEmail({
        to: user.email,
        subject: "Admin-Login wiederherstellen",
        html: `<div style="font-family:Helvetica,Arial,sans-serif;color:#1A170F">
          <p>Klicken Sie hier, um sich anzumelden und einen neuen Passkey zu registrieren:</p>
          <p><a href="${link}">${link}</a></p>
          <p style="color:#766F5C;font-size:13px">Der Link ist 15 Minuten gültig. Falls Sie das nicht waren, ignorieren Sie diese E-Mail.</p>
        </div>`,
      });
    } catch (err) {
      console.error("[auth] recovery email failed", err);
    }
  }
  // Always 200 so the endpoint never reveals whether an admin exists.
  return Response.json({ ok: true });
}
