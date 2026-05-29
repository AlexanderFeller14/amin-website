# Buchungssystem: Setup & Betrieb

Selbstgebautes Online-Buchungssystem (ersetzt das alte Kontaktformular). Kunden buchen
Termine selbst, Bestaetigung und 24h-Erinnerung per E-Mail, Sync mit Google Calendar
und/oder Microsoft 365 (Outlook), Admin-Bereich mit Passkey-Login.

## Schnellstart lokal

```bash
cp .env.example .env.local         # Werte eintragen (mind. DATABASE_URL, ADMIN_EMAIL)
npm install
npm run db:generate                # Migration aus dem Schema (liegt bereits unter lib/db/migrations)
npm run db:migrate                 # Tabellen anlegen
npm run db:seed                    # Standard-Einstellungen + Arbeitszeiten + Admin-User
npm run dev                        # http://localhost:3000/de  (Sektion "Kontakt") oder /de/termin
```

Ohne `RESEND_API_KEY` werden E-Mails nur ins Log geschrieben, ohne verbundenen Kalender
gibt es keinen Sync. Beides ist optional fuer den ersten Test, das Buchen funktioniert
rein ueber die Datenbank.

## Umgebungsvariablen

Alle in `.env.example` dokumentiert. Server-only (nie `NEXT_PUBLIC_`). Auf Vercel unter
Project, Settings, Environment Variables setzen.

| Variable | Zweck |
|---|---|
| `APP_URL` | Oeffentliche Basis-URL (fuer E-Mail-Links, OAuth-Redirects) |
| `DATABASE_URL` | Neon Postgres (gepoolte Connection, Host mit `-pooler`) |
| `SESSION_SECRET` | Signiert die Admin-Session (>= 32 Byte zufaellig) |
| `ADMIN_EMAIL` | Einziger Admin, fuer Setup + Magic-Link-Recovery |
| `ADMIN_SETUP_TOKEN` | Einmaliges Token fuer die ERSTE Passkey-Registrierung |
| `WEBAUTHN_RP_ID` / `WEBAUTHN_ORIGIN` / `WEBAUTHN_RP_NAME` | Passkey-Konfiguration |
| `RESEND_API_KEY` / `EMAIL_FROM` | Transaktionale E-Mails ueber eigene Domain |
| `CRON_SECRET` | Schuetzt den Erinnerungs-Endpoint |
| `CALENDAR_TOKEN_KEY` | 32-Byte base64, verschluesselt OAuth-Tokens at rest |
| `GOOGLE_CLIENT_ID/SECRET/REDIRECT_URI` | Google Calendar OAuth |
| `MICROSOFT_CLIENT_ID/SECRET/TENANT_ID/REDIRECT_URI` | Microsoft 365 / Outlook OAuth |

Secrets erzeugen: `openssl rand -base64 48` (Session), `openssl rand -base64 32` (Calendar-Key).

## Neon (Datenbank, EU)

1. Projekt auf neon.tech in einer EU-Region (z. B. Frankfurt) anlegen.
2. Die **gepoolte** Connection-URL kopieren (Host enthaelt `-pooler`), als `DATABASE_URL` setzen.
3. `npm run db:migrate` und `npm run db:seed` ausfuehren (lokal mit gesetzter `.env.local`,
   oder gegen die Prod-DB mit denselben Variablen).

## Resend (E-Mail, eigene Domain)

1. Account auf resend.com, Domain hinzufuegen (eure eigene), die angezeigten
   **DNS-Eintraege (DKIM, SPF, Return-Path)** beim Domain-Anbieter setzen.
2. Nach Verifizierung `EMAIL_FROM` setzen, z. B. `Amin Barraza <termine@deine-domain.ch>`.
3. `RESEND_API_KEY` aus dem Dashboard uebernehmen.

## Google Calendar OAuth

1. Google Cloud Console, neues Projekt, **Google Calendar API** aktivieren.
2. OAuth-Consent-Screen konfigurieren (extern, eure Domain).
3. OAuth-Client-ID (Typ Web) erstellen. Autorisierte Redirect-URI:
   `{APP_URL}/api/admin/calendar/google/callback`
4. Client-ID/Secret als `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`, Redirect als
   `GOOGLE_REDIRECT_URI` setzen.
5. Im Admin unter "Kalender" verbinden, einmalig autorisieren (Scope: Calendar).

## Microsoft 365 / Outlook OAuth

1. Azure Portal, App-Registrierungen, neue Registrierung.
2. Redirect-URI (Web): `{APP_URL}/api/admin/calendar/microsoft/callback`
3. Unter "Zertifikate & Geheimnisse" ein Client-Secret erstellen.
4. API-Berechtigungen (delegiert): `Calendars.ReadWrite`, `User.Read`, `offline_access`.
5. `MICROSOFT_CLIENT_ID` / `MICROSOFT_CLIENT_SECRET` setzen, `MICROSOFT_TENANT_ID=common`
   (oder eure Tenant-ID), Redirect als `MICROSOFT_REDIRECT_URI`.
6. Im Admin unter "Kalender" verbinden.

Belegtzeiten werden aus allen verbundenen Kalendern gelesen (keine Doppelbuchungen).
Neue Termine landen im **primaeren** Kalender (Einstellungen). Bei Format "Online" wird
automatisch ein Meeting-Link erzeugt (Google Meet bzw. Microsoft Teams).

## Vercel Deployment

1. Repo mit Vercel verbinden, Projekt-Region auf **EU** (z. B. fra1) setzen.
2. Alle Umgebungsvariablen in Vercel eintragen. `APP_URL` = eure Produktions-URL.
   Die OAuth-Redirect-URIs in Google/Azure auf die Produktions-URL anpassen.
3. Deploy. Migration einmalig gegen die Prod-DB laufen lassen (`npm run db:migrate`,
   `npm run db:seed` mit Prod-`DATABASE_URL`).

## Ersten Admin-Passkey einrichten

1. `ADMIN_SETUP_TOKEN` auf einen zufaelligen Wert setzen (in Vercel + lokal).
2. `/de/admin/login` oeffnen. Da noch kein Passkey existiert, erscheint die Einrichtung.
3. Setup-Token eingeben, Passkey registrieren (Touch ID, Windows Hello, YubiKey, ...).
4. Danach `ADMIN_SETUP_TOKEN` entfernen.
5. Weitere Passkeys (z. B. Handy) lassen sich angemeldet ueber denselben Weg hinzufuegen.
6. Passkey verloren: auf der Login-Seite "Link per E-Mail anfordern" (Magic-Link an
   `ADMIN_EMAIL`), danach neuen Passkey registrieren.

## Erinnerungen (externer Cron)

Stuendlich diese URL aufrufen lassen (z. B. cron-job.org):

```
GET {APP_URL}/api/cron/reminders
Header: Authorization: Bearer <CRON_SECRET>
```

(alternativ `?key=<CRON_SECRET>`). Der Endpoint verschickt Erinnerungen fuer bestaetigte
Termine, die innerhalb der naechsten 24h starten und noch keine Erinnerung erhalten haben.

## Admin-Bereich

`/de/admin` (Passkey-Login):
- **Termine**: kommende und vergangene Buchungen, Stornieren (loescht auch den Kalendereintrag, sendet Storno-Mail).
- **Verfuegbarkeit**: woechentliche Arbeitszeiten, Sperrzeiten/Ferien.
- **Einstellungen**: Dauer, Slot-Raster, Vorlaufzeit, Puffer, Horizont, angebotene Formate, Benachrichtigungs-Mail, primaerer Kalender.
- **Kalender**: Google/Outlook verbinden und trennen.

## Wichtig: Datenschutz-Text anpassen

Da Hosting und Datenbank in der **EU** (Vercel/Neon) liegen, ist die fruehere Aussage
"Datenhaltung Schweiz" nicht mehr korrekt. Das Buchungs-Widget sagt bereits
"Datenhaltung in der EU". Bitte die Datenschutzerklaerung (`lib/i18n/dictionaries/*` ->
`datenschutz.hosting`) und allfaellige weitere Stellen entsprechend ueberarbeiten. Die
Speicherung von Kundendaten (Name, E-Mail, Telefon) fuer Terminbuchungen sollte dort als
Verarbeitungszweck genannt sein (revFADP / DSGVO).

## Architektur (Dateien)

- `lib/booking/` Konfiguration, Typen, Slot-Engine (`slots.ts`), Validierung, Queries, Tokens, Zeit-Helfer
- `lib/db/` Drizzle-Schema, Client, Migrationen, Seed
- `lib/calendar/` Provider-Abstraktion (`google.ts`, `microsoft.ts`), Token-Crypto, Account-Helfer
- `lib/email/` Versand (Resend), Templates, ICS, lokalisierte Strings
- `lib/auth/` Session (jose), DAL, WebAuthn, Admin-Queries
- `app/api/availability`, `app/api/bookings`, `app/api/bookings/manage`, `app/api/cron/reminders`
- `app/api/admin/auth/*`, `app/api/admin/calendar/*`
- `components/booking/booking-widget.tsx` (oeffentliche Strecke), `components/admin/*`
- `app/[lang]/termin` (eigene Buchungsseite + `/verwalten`), `app/[lang]/admin/*`
- `proxy.ts` Locale-Routing + optimistische /admin-Absicherung
