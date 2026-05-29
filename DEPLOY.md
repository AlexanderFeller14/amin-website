# Deploy-Checkliste (Produktion: finanz-burrata.ch)

Schritt fuer Schritt zum Go-Live des Buchungssystems auf Vercel. Markiert mit
[VOR Merge] / [Merge] / [NACH Merge]. Build braucht nichts davon, aber damit die
Live-Seite ab dem Deploy funktioniert, sollten DB + Env vorher stehen.

## 1. [VOR Merge] Vercel-Domain
- In Vercel: Project, Settings, Domains, `finanz-burrata.ch` hinzufuegen (und `www`
  als Redirect auf die Apex-Domain).
- DNS beim Registrar nach Vercel-Vorgabe setzen (A-Record bzw. CNAME).
- Kanonische Login-URL ist die Apex-Domain `https://finanz-burrata.ch`. Immer dort
  einloggen (Passkey-Origin haengt daran).
- Functions-Region auf eine EU-Region stellen (z. B. Frankfurt).

## 2. [VOR Merge] Neon-Datenbank (EU)
- Neon-Projekt in EU-Region anlegen, **gepoolte** Connection-URL kopieren (Host mit `-pooler`).

## 3. [VOR Merge] Migrationen + Seed gegen die Prod-DB
Lokal einmalig ausfuehren (Vercel macht das nicht automatisch):
```
DATABASE_URL="postgresql://…prod-pooler…/neondb?sslmode=require" npx drizzle-kit migrate
DATABASE_URL="postgresql://…prod-pooler…/neondb?sslmode=require" ADMIN_EMAIL="DEINE-ADMIN-MAIL" node lib/db/seed.ts
```

## 4. [VOR Merge] Secrets erzeugen
```
openssl rand -base64 48     # SESSION_SECRET
openssl rand -base64 32     # CALENDAR_TOKEN_KEY
openssl rand -hex 16        # CRON_SECRET
openssl rand -hex 16        # ADMIN_SETUP_TOKEN
```

## 5. [VOR Merge] Vercel Environment Variables (Scope: Production)
Domain-abhaengige Werte sind hier schon eingetragen, Secrets als Platzhalter:

```
APP_URL=https://finanz-burrata.ch
DATABASE_URL=postgresql://…prod-pooler…/neondb?sslmode=require
SESSION_SECRET=<openssl rand -base64 48>
ADMIN_EMAIL=<deine-admin-mail>
ADMIN_SETUP_TOKEN=<openssl rand -hex 16>   # nach Setup wieder entfernen
WEBAUTHN_RP_ID=finanz-burrata.ch
WEBAUTHN_ORIGIN=https://finanz-burrata.ch
WEBAUTHN_RP_NAME=Amin Finanzberatung
RESEND_API_KEY=<aus Resend>
EMAIL_FROM=Amin Barraza <termine@finanz-burrata.ch>
CRON_SECRET=<openssl rand -hex 16>
CALENDAR_TOKEN_KEY=<openssl rand -base64 32>
GOOGLE_CLIENT_ID=<aus Google Cloud>
GOOGLE_CLIENT_SECRET=<aus Google Cloud>
GOOGLE_REDIRECT_URI=https://finanz-burrata.ch/api/admin/calendar/google/callback
MICROSOFT_CLIENT_ID=<aus Azure>
MICROSOFT_CLIENT_SECRET=<aus Azure>
MICROSOFT_TENANT_ID=common
MICROSOFT_REDIRECT_URI=https://finanz-burrata.ch/api/admin/calendar/microsoft/callback
```

## 6. [VOR Merge, empfohlen] Resend-Domain verifizieren
- Resend: Domain `finanz-burrata.ch` hinzufuegen, DNS-Eintraege (DKIM/SPF/Return-Path) setzen.
- Erst nach Verifizierung gehen Mails an Kunden raus. `EMAIL_FROM` muss zur verifizierten Domain passen.

## 7. [VOR/NACH Merge, optional] Kalender-OAuth
Ohne verbundenen Kalender funktioniert das Buchen trotzdem (nur ohne Kalendereintrag
und Meet/Teams-Link). Wenn gewuenscht:
- **Google Cloud:** Calendar API aktivieren, OAuth-Consent-Screen veroeffentlichen,
  Web-Client mit Redirect-URI `https://finanz-burrata.ch/api/admin/calendar/google/callback`.
- **Azure:** App-Registrierung, Redirect-URI
  `https://finanz-burrata.ch/api/admin/calendar/microsoft/callback`, Client-Secret,
  delegierte Rechte `Calendars.ReadWrite`, `User.Read`, `offline_access`.

## 8. [Merge] PR nach `main` mergen
Bei aktiviertem Auto-Deploy baut und deployt Vercel `main` auf die Produktion.

## 9. [NACH Merge] Admin einrichten
1. `https://finanz-burrata.ch/de/admin/login` oeffnen, `ADMIN_SETUP_TOKEN` eingeben,
   Passkey registrieren (Touch ID / Windows Hello / Schluessel).
2. `ADMIN_SETUP_TOKEN` in Vercel **entfernen** und neu deployen.
3. Unter Kalender Google/Outlook verbinden (falls Schritt 7 gemacht), primaeren
   Kalender + Arbeitszeiten in Einstellungen/Verfuegbarkeit pruefen.
4. Testbuchung machen: Bestaetigungs-Mail kommt an, Termin erscheint im Kalender.

## 10. [NACH Merge] Erinnerungs-Cron (cron-job.org)
Stuendlich aufrufen lassen:
```
GET https://finanz-burrata.ch/api/cron/reminders
Header: Authorization: Bearer <CRON_SECRET>
```

## 11. [NACH Merge] Datenschutz-Text
"Datenhaltung Schweiz" auf EU anpassen (Vercel/Neon liegen in der EU). Betrifft
`lib/i18n/dictionaries/*` -> `datenschutz.hosting` und die Verarbeitung von
Buchungsdaten (Name, E-Mail, Telefon) als Zweck nennen.

## Haeufige Stolperfallen
- DB leer / 500: Migrationen + Seed nicht gegen die Prod-DB gelaufen (Schritt 3).
- Passkey-Fehler: Login nicht ueber die Apex-Domain, oder `WEBAUTHN_ORIGIN`/`RP_ID` falsch.
- OAuth `redirect_uri_mismatch`: Redirect-URI in Google/Azure weicht von oben ab.
- Kalender verbinden schlaegt fehl: `CALENDAR_TOKEN_KEY` fehlt oder nicht 32 Byte (base64).
- Mails im Spam / nicht zugestellt: Resend-Domain nicht verifiziert.
