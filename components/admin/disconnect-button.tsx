"use client";

import { useState } from "react";

export function DisconnectButton({ provider }: { provider: "google" | "microsoft" }) {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await fetch("/api/admin/calendar/disconnect", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ provider }),
        }).catch(() => {});
        window.location.reload();
      }}
      className="text-[12px] uppercase tracking-[0.1em] text-signal hover:underline"
    >
      {busy ? "…" : "Trennen"}
    </button>
  );
}
