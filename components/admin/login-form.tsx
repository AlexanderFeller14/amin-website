"use client";

import { useEffect, useState } from "react";
import { startAuthentication, startRegistration } from "@simplewebauthn/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Status = { hasAdmin: boolean; hasCredentials: boolean } | null;

export function AdminLoginForm() {
  const [status, setStatus] = useState<Status>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [setupToken, setSetupToken] = useState("");
  const [recoverSent, setRecoverSent] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth/status")
      .then((r) => r.json())
      .then(setStatus)
      .catch(() => setStatus({ hasAdmin: false, hasCredentials: false }));
  }, []);

  async function login() {
    setBusy(true);
    setError(null);
    try {
      const optRes = await fetch("/api/admin/auth/login/options", { method: "POST" });
      if (!optRes.ok) throw new Error("options");
      const optionsJSON = await optRes.json();
      const response = await startAuthentication({ optionsJSON });
      const verifyRes = await fetch("/api/admin/auth/login/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response }),
      });
      if (!verifyRes.ok) throw new Error("verify");
      window.location.href = "/de/admin";
    } catch {
      setError("Anmeldung fehlgeschlagen. Bitte erneut versuchen.");
      setBusy(false);
    }
  }

  async function register() {
    setBusy(true);
    setError(null);
    try {
      const optRes = await fetch("/api/admin/auth/register/options", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ setupToken }),
      });
      if (!optRes.ok) {
        setError(optRes.status === 403 ? "Setup-Token ungültig." : "Fehler beim Einrichten.");
        setBusy(false);
        return;
      }
      const optionsJSON = await optRes.json();
      const response = await startRegistration({ optionsJSON });
      const verifyRes = await fetch("/api/admin/auth/register/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ response, deviceName: navigator.userAgent.slice(0, 60) }),
      });
      if (!verifyRes.ok) throw new Error("verify");
      window.location.href = "/de/admin";
    } catch {
      setError("Registrierung fehlgeschlagen. Bitte erneut versuchen.");
      setBusy(false);
    }
  }

  async function recover() {
    setBusy(true);
    await fetch("/api/admin/auth/recover", { method: "POST" }).catch(() => {});
    setRecoverSent(true);
    setBusy(false);
  }

  return (
    <div className="flex flex-col gap-5 border border-line bg-paper px-6 py-8">
      <div>
        <h1 className="font-serif text-[28px] font-light tracking-[-0.01em]">Admin</h1>
        <p className="text-[13px] text-ink-muted">Terminbuchung verwalten</p>
      </div>

      {error && (
        <p role="alert" className="border border-signal/40 bg-signal/5 px-3 py-2 text-[13px] text-signal">
          {error}
        </p>
      )}

      {status === null ? (
        <p className="text-[13px] text-ink-muted">Lädt…</p>
      ) : status.hasCredentials ? (
        <>
          <Button
            type="button"
            onClick={login}
            disabled={busy}
            className="rounded-none bg-ink px-5 py-3.5 text-[13.5px] text-bone hover:bg-green-deep"
          >
            {busy ? "Moment…" : "Mit Passkey anmelden"}
          </Button>
          {recoverSent ? (
            <p className="text-[12.5px] text-ink-muted">
              Falls ein Konto existiert, wurde ein Anmeldelink per E-Mail gesendet.
            </p>
          ) : (
            <button
              type="button"
              onClick={recover}
              disabled={busy}
              className="self-start text-[12.5px] text-ink-muted underline-offset-4 hover:text-ink hover:underline"
            >
              Passkey verloren? Link per E-Mail anfordern
            </button>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-[13px] text-ink-muted">
            Erste Einrichtung: Setup-Token eingeben und einen Passkey registrieren.
          </p>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="setup" className="text-[10.5px] uppercase tracking-[0.12em] text-ink-muted">
              Setup-Token
            </Label>
            <Input
              id="setup"
              type="password"
              value={setupToken}
              onChange={(e) => setSetupToken(e.target.value)}
              autoComplete="off"
            />
          </div>
          <Button
            type="button"
            onClick={register}
            disabled={busy || setupToken.length === 0}
            className="rounded-none bg-ink px-5 py-3.5 text-[13.5px] text-bone hover:bg-green-deep"
          >
            {busy ? "Moment…" : "Passkey einrichten"}
          </Button>
        </div>
      )}
    </div>
  );
}
