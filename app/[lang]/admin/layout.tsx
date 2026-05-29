import Link from "next/link";
import { verifySession } from "@/lib/auth/dal";
import { LogoutButton } from "@/components/admin/logout-button";

// All admin routes are dynamic (cookies + live data); never prerender them.
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  return (
    <div className="min-h-screen bg-bone text-ink">
      <header className="flex items-center justify-between border-b border-line px-[clamp(20px,4vw,56px)] py-4">
        <Link href="/de/admin" className="font-serif text-[18px] tracking-[-0.01em]">
          Terminbuchung <span className="text-ink-muted">· Admin</span>
        </Link>
        {session && <LogoutButton />}
      </header>
      <div className="mx-auto max-w-[1100px] px-[clamp(20px,4vw,56px)] py-8">{children}</div>
    </div>
  );
}
