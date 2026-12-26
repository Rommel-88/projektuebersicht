# Projektübersicht – Einrichtung (Supabase + GitHub Pages)

**Eingerichtet am 19.11.2026:** https://rommel-88.github.io/projektuebersicht/
Daten im Supabase-Projekt „Auftragsabwicklung“, Code im GitHub-Repo `Rommel-88/projektuebersicht`.
Neue Benutzer: Supabase → Authentication → Users → Add user (Auto Confirm). Updates: geänderte Datei im Repo hochladen.
Die Schritte unten sind nur für eine Neueinrichtung nötig.

Einmalig ca. 15 Minuten. Danach läuft das Tool im Browser auf PC und Handy, ohne Claude.
Beide Dienste sind im kostenlosen Tarif ausreichend.

Dateien in diesem Ordner, die hochgeladen werden:
`index.html`, `config.js`, `logo.png` (Firmenlogo für den Druck), `manifest.webmanifest`, `icon.svg`, `icon-180.png`, `icon-512.png`

**Funktionen (Stand 06.12.2026):**
- **Optionen (drei Punkte oben rechts neben Abmelden):** Excel-Import, Ordner-Import und OneDrive-Projektordner. Ein gelber Punkt am Knopf heißt:
  Der Browser braucht wieder deine Erlaubnis für den Projektordner.
- **Ordner-Import** (unter Optionen): Ordner `OneDrive\01_Projekte` auswählen. Pro Projektordner wird die „Projektübersicht“-Datei gelesen.
  Ordner mit „- X“ am Ende oder im Unterordner „Archiv“ kommen als *Abgeschlossen* rein. Vorhandene Aufträge werden übersprungen oder aktualisiert.
- **Drucken:** „Drucken“ auf jeder Seite oder „Alles drucken“ im Kopf. Layout wie die Excel mit Logo. Im Druckdialog „Als PDF speichern“ geht auch.
- **Kategorien über den Reitern:** Projekt (Stunden, Materialliste, Grundrissplan bzw. Angebotskalkulation), Verteilung (Kabelliste,
  Unterverteilung, Netzwerk, KNX), Messungen (Messprotokoll, Merkzettel). Es sind nur die Seiten der gewählten Kategorie zu sehen.
  Die App merkt sich bis zum Neuladen je Kategorie die letzte Seite. Eine Seite verschieben: „Seite anpassen“ → „Kategorie“.
- **⋯ am Reiter:** Seite duplizieren, umbenennen, verschieben, drucken, entfernen. Das gilt für alle Aufträge.
- **Version neben dem Titel:** Datum und Uhrzeit, zu denen die geladene App veröffentlicht wurde. Am PC und am Handy muss dasselbe stehen.
- **Filter links:** Offen / Abgeschlossen / Alle. Den Status stellst du im Kopf des Auftrags ein.
- **Grüne Lampe neben dem Status (am PC):** leuchtet, wenn die Summe auf der Seite Stunden 0 € oder im Minus ist.
  Ohne Einträge bei Stunden und Material bleibt sie aus. Mit der Maus darüber steht der Betrag.
- **Unterverteilung:** Unterreiter UV1, UV2, … pro Auftrag. Beim Import werden die Blätter UV1, UV2, UV10 … automatisch zugeordnet.
- **ToDo-Liste:** Buckets wie im Planner, Karten abhaken, Fälligkeit, Zuständig, Priorität, Checkliste, Zuordnung zu einem Auftrag.
  Die Aufgaben liegen in derselben Tabelle `docs` (id `todos/…`), es ist keine Datenbankänderung nötig.
- Testen ohne Datenbank: `index.html?lokal` öffnen. Dann wird nur im Browser gespeichert.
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
- **Excel-Import** oben rechts unter den drei Punkten: die bestehenden `… Projektübersicht.xlsx` nacheinander importieren.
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

Supabase sichert im Gratis-Tarif nicht automatisch dauerhaft. Deshalb läuft täglich eine Sicherung am PC (siehe „Datensicherung am PC“ ganz unten). Pro Auftrag kann man jederzeit
**Als Excel speichern** nutzen. Komplett-Export: Supabase → Table Editor → `docs` → Export als CSV.
Hinweis: Gratis-Projekte werden nach 7 Tagen ohne Nutzung pausiert und lassen sich im Dashboard
mit einem Klick wieder starten.

## Sparkify (Messprotokoll)

Sparkify hat keine offene Schnittstelle. Die Verknüpfung läuft über die Sparkify-Leiste auf der Seite Messprotokoll:
- **Bericht-Link oder Nr.**: Link zum Bericht aus Sparkify einfügen → Knopf „In Sparkify öffnen“.
- **Stromkreise exportieren**: CSV mit allen Stromkreisen aus der Kabelliste (zum Anlegen in Sparkify).
- **Messwerte importieren**: CSV- oder Excel-Export mit Messwerten. Spalten werden über die Überschrift erkannt
  (Stromkreis, Bezeichnung, Riso, Ik, IΔn/Ia, Ub, ta, RLOW, Ergebnis), Zeilen über Stromkreis oder Bezeichnung.
- **In den VDE-Prüfungen** (z. B. VDE 0100-600): ⋯ am Reiter → „Messwerte aus Sparkify importieren …“. Zeilen werden über
  Verteiler + BMK (sonst Bezeichnung) gefunden, leere Zellen überschreiben nichts, unbekannte Stromkreise kommen neu dazu.

## Auftrags-Nr.

Neue Aufträge bekommen automatisch Jahr + laufende Nummer, z. B. 202601, 202602 …

## Messprotokoll: Prüfungen nach VDE

Im Messprotokoll gibt es oben die Reiter **Messungen** (bisherige Seite, Stromkreise aus der Kabelliste) und **+ Prüfung**:
VDE 0100-600, VDE 0105-100, VDE 0701, VDE 0702, VDE 0113 – pro Auftrag nur bei Bedarf. Entfernen über „⋯“ (Werte bleiben gespeichert).
- **Am Handy** sind die Zeilen zugeklappt: 0100-600/0105-100 zeigen Verteiler, BMK, Bezeichnung, Leitung und Schutzorgan,
  0701/0702 Gerät, Hersteller und Inventar-Nr. Doppelt antippen öffnet und schließt die restlichen Felder, einmal antippen wählt die Zeile nur für NFC aus. Zeilen mit „i.O.“ sind grün.
- **QR stromlaufplan.de** (0100-600 / 0105-100): QR-Code aus „Projekt teilen“ scannen oder Link einfügen, ggf. Passwort der
  Freigabe eingeben (wird nicht gespeichert, nur das Freigabe-Token auf dem Gerät). Übernommen werden BMK, Bezeichnung,
  LS/Kennwert, zugehöriger RCD und die Leitung(en) aus dem Stromlaufplan (mehrere mit „ / “). Änderst du einen dieser Werte
  in der App, bleibt er stehen, solange er sich im Plan nicht ändert. Erneuter Import bessert nur Änderungen aus (Abgleich über die interne ID des
  Schutzorgans – Umbenennen bleibt dieselbe Zeile): geänderte Planwerte werden korrigiert, neue Stromkreise einsortiert,
  weggefallene durchgestrichen. Messwerte, Leitung und eigene Zeilen bleiben; hier gelöschte Stromkreise kommen nicht wieder.

  **Einmal einrichten (Supabase-Funktion „slp“)** – stromlaufplan.de erlaubt keinen direkten Abruf aus fremden Web-Apps:
  1. supabase.com → dein Projekt → **Edge Functions** → **Deploy a new function** → **Via Editor**.
  2. Name: `slp` · Inhalt der Datei `supabase-funktion-slp.ts` komplett einfügen · **Deploy function**.
  Die Funktion reicht nur die Anfrage an app.stromlaufplan.de weiter und speichert nichts.
- **Messwert per NFC** (gelber Knopf, nur Chrome auf Android): Zeile antippen → Knopf → Messung fertig machen, Ergebnis im Display
  stehen lassen → Handy an das NFC-Symbol am Wiha PAT one / MFT one halten. Erkannte Werte werden **direkt eingetragen**
  („Rückgängig“ stellt die alten wieder her). Für die nächste Messung derselben Zeile einfach wieder auflegen. Bei VDE 0701/0702 ohne
  gewählte Zeile wird ein neues Gerät angelegt.
  Vom PAT one werden RISO, IEA und RPE samt PASS/FAIL übernommen; „i.O.“ wird nur gesetzt, wenn kein Wert der Zeile FAIL ist.
  RPE bitte noch mit dem Display vergleichen.
  Vom MFT one („Auto Sequenz“) werden RISO, U, Zi, Ik(Zi), Zs, Ik, IΔ, tA und UB übernommen.
  Einzelne RISO-Messungen werden ebenfalls übernommen. Andere Einzelmessungen beim ersten Mal eintippen, danach übernimmt die App diese Messart selbst (gilt für alle Geräte). „i.O.“ selbst setzen – das MFT one liefert keine Bewertung. Das Wiha-Datenformat ist nicht veröffentlicht: Ist ein Datensatz unbekannt, wird nichts geraten. Dann die Werte vom Display eintippen →
  „Eintragen und merken“ → „Alle Auslesungen kopieren“ liefert Anzeige + Rohdaten zum Entschlüsseln.

## Angebotskalkulation und Grundrissplan

Bei Status „Angebot“ zeigt ein Auftrag nur Kabelliste, Materialliste, Stunden und Angebotskalkulation. Mit jedem anderen
Status erscheinen die übrigen Seiten, und derselbe Plan steht unter „Grundrissplan“. Beide Reiter zeigen dieselben Daten:
Änderungen im Grundrissplan ändern auch die Stückliste.

1. Oben Schalterprogramm, Installationsart, Installationsweise und KNX wählen.
2. Pläne auf die Seite ziehen oder „+ Pläne hochladen“ wählen, auch mehrere auf einmal (PDF, JPG, PNG). Aus dem PDF liest die App Räume mit m², den Maßstab und Kürzel (z. B. St, 2St, AbS, HA) aus.
   Sind keine Symbole eingezeichnet, schlägt sie die Ausstattung je Raum vor (Richtwerte, nicht der Normtext der DIN 18015-2).
   Gescannte Pläne enthalten keinen Text: Maßstab über „Nachmessen“ setzen, Räume mit „+ Raum“ anlegen.
3. „UV“ wählen und in den Plan klicken. In anderen Geschossen stattdessen den Steigpunkt (↑) setzen.
4. Symbole ziehen oder anklicken: Art, Montagehöhe, Raum, Stromkreis und Bemerkung ändern, drehen, duplizieren, löschen. Raumname anklicken: umbenennen, neu vorschlagen, leeren.
5. Eine Wandansicht (Küchenplan) einem Raum im Grundriss zuordnen. Sie ersetzt dort die vorgeschlagenen Steckdosen und Geräte.
   Gibt es genau eine Küche, passiert das von selbst.
6. „Leitung“, „Maß“ und „Text“ zeichnen. Gezeichnete Leitungen und Rohre zählen in der Stückliste mit.
7. Rechts neben dem Plan Montagehöhen, Stromkreise und Leitungswege ein- und ausblenden.
8. „Gesamtprojekt als PDF“: Deckblatt, Pläne mit Schriftfeld und Legende in A3 oder A4 (maßstäblich, ohne Skalierung drucken),
   Raumbuch, Stromkreise, Stückliste. Ist der Projektordner verbunden, kann es zusätzlich unter „Dokumentation“ landen.

Montagehöhen gelten von Oberkante Fertigfußboden bis Mitte Gerät. Die Vorgabe je Geräteart steht unter „Montagehöhen“.
Tasten am PC: Strg+Z / Strg+Y rückgängig und wiederholen, Entf löschen, R drehen, Pfeiltasten 5 cm (mit Umschalt 50 cm),
Esc abbrechen. Mausrad über dem Plan zoomt um den Mauszeiger, leere Fläche ziehen verschiebt den Ausschnitt. Ist der Plan ganz
herausgezoomt, scrollt das Rad nach unten wieder die Seite.

Die Schaltzeichen sind den Zeichen nach DIN EN 60617-11 / DIN 40900-11 nachgezeichnet, Vorlage war die Übersicht bei Wikipedia.
Keine Normvorlage hatten: SAT-Dose, Jalousie, Raumthermostat, Bewegungs- und Rauchmelder, Access Point, Wallbox, Dunstabzug, Verteiler,
Steigpunkt, Klingeltaster, Abzweigdose, Einbaustrahler und Wandleuchte. Die Legende im PDF erklärt jedes Zeichen.

Gerechnet wird so: jeder Raum ein Stromkreis, Großgeräte je eigene Leitung und Sicherung. Leitung zur UV = Länge im Plan
(rechtwinklig) + 6 m. Im Raum geht es von Dose zu Dose weiter, Mehrfachdosen werden gebrückt. Decke, Fußboden und Wand haben
verschiedene Wege; beim Fußboden kommen Leerrohre dazu. Zuschlag, Raumhöhe und Leitungstypen stehen unter „Rechenannahmen“.
Kein Verschnitt enthalten. Querschnitt, Absicherung und Spannungsfall vor der Ausführung prüfen.

**Schalterprogramm** (Busch-Jaeger, Gira, Jung): füllt Steckdosen, Rahmen, Schalter, Taster, Dimmer, Jalousieschalter, Raumthermostat,
Bewegungsmelder, Netzwerk-, Antennen- und SAT-Dosen mit Hartl-Artikeln. Preis je Einheit = Einsatz + Abdeckung, jeweils EK × 1,19 × 1,2.
Ein eigener Preis oder Artikel gilt nur für dieses Programm; Feld leeren stellt den Hartl-Preis wieder her.
In der Materialliste stehen Einsatz und Abdeckung als eigene Zeilen mit Hartl-Nummer. KNX-Taster und Außensteckdosen gehören nicht dazu.

Zum Wählen eines Hartl-Artikels in der Stückliste auf das Feld „Hartl-Artikel“ tippen und oben die 7-stellige
Hartl-Artikelnummer eingeben: Es erscheint genau dieser Artikel, Enter übernimmt ihn. Bezeichnung oder Typ gehen auch.
Bei Einsatz und Abdeckung oben wählen, welcher Artikel ersetzt wird. In der Materialliste öffnet „Artikel suchen“ dieselbe Auswahl.
Unter den gespeicherten Artikeln stehen die Treffer aus dem ganzen Hartl-Sortiment mit deinem Preis, auch von nie bestellten Artikeln.
Ein gewählter Artikel wird gespeichert und steht danach in allen Aufträgen und am Handy zur Wahl.
**„Preise aktualisieren“** (Stückliste und Materialliste) holt die aktuellen Preise aller Hartl-Artikel des Auftrags und zeigt,
was sich geändert hat und was es nicht mehr gibt. Von Hand eingetragene Preise bleiben.
Suche im Sortiment und Preisabfrage laufen am PC über das Tampermonkey-Skript ab Version 1.5; du musst im selben Browser bei Hartl angemeldet sein.
Jalousien rechnen mit NYM-J 5x1,5 mm²; 4x1,5 und 5x4 bietet die App nicht an.

Preise einmal eintragen oder einen Hartl-Artikel wählen, sie gelten dann für alle Aufträge. „In Materialliste übernehmen“ und
„In Kabelliste übernehmen“ kann man wiederholen: Es entstehen keine doppelten Zeilen, von Hand geänderte Felder bleiben.
In der Datenbank liegt nur ein Bild des Plans, nicht die PDF selbst.

## Verknüpfen (Unterverteilungen aus einem älteren Auftrag)

Im Auftragskopf **Verknüpfen** → älteren Auftrag wählen → **Verknüpfen und Unterverteilungen übernehmen**.
- Alle Unterverteilungen (UV1, UV2 …) des alten Auftrags werden in den neuen übernommen.
- Übernommene Zeilen sind gelblich markiert. Im neuen Auftrag kannst du alles bearbeiten: Zeilen ändern,
  Stromkreise löschen (falls einer wegfällt), neue Zeilen und Unterverteilungen ergänzen. Der alte Auftrag bleibt unverändert.
- **Neu übernehmen** holt Änderungen aus dem alten Auftrag nach. Hier geänderte Zeilen (roter Rand) bleiben wie sie sind,
  hier gelöschte Stromkreise und Unterverteilungen kommen nicht wieder, eigene Zeilen bleiben an ihrer Stelle.
- **Verknüpfung lösen**: Zeilen bleiben, die Markierung entfällt.

## Hartl-Preise (Materialliste)

1. Tampermonkey-Skript `Userscripts/hartl-bestellte-artikel.user.js` (ab Version 1.5) installieren bzw. aktualisieren.
   Es fragt auch die Artikel der Schalterprogramme und selbst gewählte Artikel ab. Vorher die Projektübersicht einmal im selben Browser öffnen.
2. Bei Hartl anmelden, **Strg+Y** → **„Preise → Projektübersicht“**. Das Skript liest für jeden bestellten Artikel
   den persönlichen Netto-Preis inkl. Zuschläge (z. B. Kupfer) und rechnet auf 1 Stück bzw. 1 Meter um (dauert ca. 1 Minute).
3. Projektübersicht im selben Browser öffnen oder neu laden → Meldung „Hartl-Preise übernommen“.
   Die Preise liegen dann in der Datenbank und gelten auf allen Geräten.

In der Materialliste bei **Website „Hartl“** die Bezeichnung aus der Liste wählen. Preis = EK × 1,19 × 1,2 × Anzahl.
Wird der Preis von Hand geändert, rechnet die Zeile nicht mehr automatisch.

## Fotos und Dokumentation

Fotos und Dokumente bleiben in den **OneDrive-Projektordnern** – nichts wird in Supabase hochgeladen.
Funktioniert in Chrome oder Edge am PC; am Handy die OneDrive-App benutzen.

- Einmalig oben rechts unter den drei Punkten **„OneDrive-Projektordner verbinden“** und den Ordner mit allen Projektordnern wählen
  (z. B. OneDrive\01_Projekte). Der Browser merkt sich das; ggf. braucht er später wieder die Erlaubnis (gelber Punkt an den drei Punkten).
- Im Auftragskopf **Fotos** bzw. **Dokumentation** öffnen. Der Projektordner wird über den Ordnernamen
  (Auftrags-Nr. am Anfang, auch im Ordner „Archiv“) gefunden. Gibt es keinen, kann er angelegt oder gewählt werden.
- **Fotos** = alle Bilder/Videos im Projektordner (nach Unterordnern), **Dokumentation** = alle anderen Dateien.
- Dateien hineinziehen (auch ganze Ordner, auch auf die beiden Knöpfe) oder „hinzufügen“: sie werden im Projektordner
  unter **Bilder** bzw. **Dokumentation** gespeichert und von OneDrive wie gewohnt abgeglichen. Gleiche Dateien werden übersprungen.
- Löschen entfernt die Datei im Projektordner (wiederherstellbar über den OneDrive-Papierkorb).
- **Neuer Auftrag:** Sobald Projektname eingetragen ist (Feld verlassen oder „Kopf schließen“), legt die App den
  OneDrive-Ordner „<Nr> - <Projekt> -“ an – als Kopie des Vorlage-Ordners **„202901 - X“** (Bilder, Dokumentation,
  Projektübersicht.xlsx, umbenannt auf die neue Nr.). Am Handy angelegte Aufträge bekommen ihren Ordner, sobald die App
  am PC geöffnet wird. Bei diesen Aufträgen speichert „Als Excel speichern“ die Excel-Kopie direkt in den Projektordner.
- Fotos = alle Bilder im Projektordner (v. a. „Bilder“), neue Fotos landen in „Bilder“.

**Am Handy** öffnen die Knöpfe Fotos ↗ / Dokumentation ↗ den Projektordner in OneDrive (OneDrive-App).
Dafür einmal in der Fotos-Ansicht unter „OneDrive-Verknüpfung“ die Adresse des Ordners 01_Projekte aus onedrive.com
(Adressleiste im Browser) eintragen. Bei OneDrive for Business führt der Link direkt in den Projektordner, bei privatem
OneDrive in 01_Projekte. Für einen genauen Link pro Auftrag: im Auftragskopf „OneDrive-Link“ (Link aus OneDrive „Link kopieren“).

## Datensicherung am PC

Der Ordner Datensicherung (neben projektuebersicht) enthält die letzten 3 Tagessicherungen: App-Dateien und alle Daten aus Supabase. Eine Windows-Aufgabe sichert täglich, sobald der PC läuft; die älteste Sicherung wird ersetzt.

- Einrichten bzw. neu anmelden: „Sicherung einrichten.bat“. Sofort sichern: „Sicherung jetzt machen.bat“.
- In jeder Sicherung liegt eine LIESMICH.txt: App ohne GitHub starten, Sicherung ohne Internet ansehen, Daten wiederherstellen.
- Die Sicherungen enthalten Kundendaten und gehören nicht auf GitHub.
- Fotos und Dokumente sind nicht enthalten, sie liegen in OneDrive.
