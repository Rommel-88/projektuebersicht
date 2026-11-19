# Projektübersicht – Einrichtung (Supabase + GitHub Pages)

Einmalig ca. 15 Minuten. Danach läuft das Tool im Browser auf PC und Handy, ohne Claude.
Beide Dienste sind im kostenlosen Tarif ausreichend.

Dateien in diesem Ordner, die hochgeladen werden:
`index.html`, `config.js`, `manifest.webmanifest`, `icon.svg`, `icon-180.png`, `icon-512.png`
(`projektuebersicht.html` ist die alte Claude-Version und wird nicht gebraucht.)

---

## 1. Supabase (Datenbank + Login)

1. Auf https://supabase.com ein kostenloses Konto anlegen → **New project**.
   Name z. B. `projektuebersicht`, Region **Frankfurt (eu-central-1)**, Datenbank-Passwort notieren.
2. Links **SQL Editor** → **New query** → Inhalt von `supabase-setup.sql` einfügen → **Run**.
   Ergebnis: „Success. No rows returned“.
3. Links **Authentication → Sign In / Providers**:
   - **Allow new users to sign up** ausschalten (sonst könnte sich jeder ein Konto anlegen).
   - Bei **Email** „Confirm email“ darf an bleiben.
4. **Authentication → Users → Add user → Create new user**:
   deine E-Mail + Passwort eintragen, **Auto Confirm User** anhaken → Create.
   (Für Kollegen später genauso einen weiteren Benutzer anlegen. Alle Benutzer sehen dieselben Aufträge.)
5. Zwei Werte kopieren:
   - **Project URL** (z. B. `https://abcd1234.supabase.co`): Project Settings → Data API
   - **anon public** Key (langer Text, beginnt mit `eyJ…`): Project Settings → API Keys → Reiter
     **Legacy API Keys** → `anon` `public`. (Den neuen `sb_publishable_…`-Key bitte nicht verwenden.)
6. `config.js` mit dem Editor öffnen und beide Werte eintragen:
   ```js
   window.PU_CONFIG = {
     supabaseUrl: "https://abcd1234.supabase.co",
     supabaseKey: "eyJhbGciOi..."
   };
   ```
   Der anon-Key darf öffentlich sein: ohne Login kommt niemand an die Daten (Regeln aus Schritt 2).
   **Niemals** den `service_role`-Key eintragen.

## 2. GitHub Pages (Hosting)

1. Auf https://github.com kostenloses Konto anlegen → oben rechts **+ → New repository**.
   Name z. B. `projektuebersicht`, **Public** (Pages ist im Gratis-Tarif nur für öffentliche Repos;
   sichtbar ist nur der Programmcode, nicht deine Aufträge) → **Create repository**.
2. Auf der leeren Repo-Seite **uploading an existing file** anklicken, die sechs Dateien
   (siehe oben) hineinziehen → **Commit changes**.
3. **Settings → Pages**: Source **Deploy from a branch**, Branch **main**, Ordner **/ (root)** → **Save**.
4. Nach 1–2 Minuten erscheint oben die Adresse, z. B. `https://DEINNAME.github.io/projektuebersicht/`.
5. Zurück in Supabase: **Authentication → URL Configuration** → **Site URL** auf diese Adresse setzen
   (wichtig für „Passwort vergessen“).

## 3. Benutzen

- Adresse im Browser öffnen, mit E-Mail + Passwort anmelden.
- **Excel-Import** links: die bestehenden `… Projektübersicht.xlsx` nacheinander importieren.
- **Handy**: Adresse öffnen, anmelden, dann
  - iPhone (Safari): Teilen-Symbol → **Zum Home-Bildschirm**
  - Android (Chrome): ⋮ → **Zum Startbildschirm hinzufügen** / **App installieren**
- Änderungen werden automatisch gespeichert und erscheinen auf den anderen Geräten live
  bzw. spätestens beim Zurückwechseln in die App.

## Ändern / Updates

Neue Version von `index.html` einfach im GitHub-Repo erneut hochladen (Add file → Upload files),
gleicher Dateiname überschreibt. Die Daten in Supabase bleiben unberührt.

## Ohne Server testen

`index.html` per Doppelklick öffnen (oder Adresse mit `?lokal` anhängen) → Daten nur in diesem Browser.

## Datensicherung

Supabase sichert im Gratis-Tarif nicht automatisch dauerhaft. Pro Auftrag kann man jederzeit
**Als Excel speichern** nutzen. Komplett-Export: Supabase → Table Editor → `docs` → Export als CSV.
Hinweis: Gratis-Projekte werden nach 7 Tagen ohne Nutzung pausiert und lassen sich im Dashboard
mit einem Klick wieder starten.
