"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/auth/logout", { method: "POST" }).catch(() => {});
        window.location.href = "/de/admin/login";
      }}
      className="text-[11px] uppercase tracking-[0.12em] text-ink-muted hover:text-ink"
    >
      Abmelden
    </button>
  );
}
