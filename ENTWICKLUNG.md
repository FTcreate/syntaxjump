# SyntaxJump – Technische Hinweise

Dieses Dokument beschreibt Aufbau, Tests und das Ergänzen von Inhalten. Die Übersicht für Lernende steht im [README](README.md).

## Grundprinzip

SyntaxJump ist eine reine Browser-App ohne Build-Schritt und ohne Abhängigkeiten: klassische Skripte, die sich an `globalThis.CA` hängen. `index.html` lädt alle Dateien in fester Reihenfolge. Die Lerninhalte liegen getrennt von Oberfläche und Fortschritt im Ordner `data/`.

## Name ändern

Name, Untertitel, Logo-Pfad und Export-Dateiname stehen an **einer** Stelle: `js/marke.js`. Das Logo selbst ist `bilder/logo.svg` (auch Browser-Tab-Symbol, eingebunden in `index.html`). Der gespeicherte Fortschritt bleibt dabei erhalten, weil der Speicherschlüssel in `js/store.js` bewusst unabhängig vom Namen ist – diesen Schlüssel nicht ändern.

## Fortschritt und Datensicherheit

Der Fortschritt liegt im `localStorage` des Browsers (Schlüssel `coding-akademie.state`). Die App behält immer den vorletzten Stand als Backup, legt beschädigte Daten beiseite statt sie zu löschen und baut ältere Datenformate bei Updates automatisch um (`schemaVersion` + Migrationen in `js/store.js`). Export und Import gibt es unter Einstellungen.

## Bereiche der App

| Bereich | Was er tut |
|---|---|
| Dashboard | Umschalter Web/Python/SQL/C++, Lernziel des Tages, Level und XP, Wiederholungsvorschläge, Schwierigkeitsanpassung |
| Lernpfad | Web: 90 Einheiten in 6 Phasen · Python: 30 in 4 Phasen · SQL: 24 in 4 Phasen · C++: 30 in 4 Phasen – jeweils mit Projekten und Boss-Aufgaben |
| Tageslektion | Springt zur nächsten offenen Lektion. Jede Lektion hat die Bereiche A–G: Tagesziel, Erklärung (mit „Erkläre es mir anders"), interaktive Beispiele, Aufgabe, Hilfesystem, Wissenstest, Tagesabschluss |
| Code-Labor | Web: Editor mit Syntaxfarben, Live-Vorschau, HTML/CSS/JS-Reiter, Fehler- und Konsolenausgabe. Python (`#/labor/python`): Ausgabe-Terminal, Eingabefeld für `input()`. SQL (`#/labor/sql`): Ergebnistabellen je Abfrage, „Datenbank ansehen". C++ (`#/labor/cpp`): echter Clang-Compiler, Terminal mit Eingabefeld für `std::cin`, Compilerfehler und -warnungen. Fehler jeweils mit Zeile und deutscher Erklärung; Versionen und Beispiele; mit Aufgabe: automatische Prüfung und Hilfe neben dem Editor |
| Projekte | Profilseite (Phase 1), Sonnensystem reparieren (Phase 2), Boss-Aufgabe Phase 1 – mit prüfbaren Meilensteinen. Weitere Projekte sind beschrieben, aber noch nicht prüfbar |
| Fehlerwerkstatt | Fehlerhafte Codes: Fehlerzeile anklicken, prüfen, Erklärung lesen |
| Wissenssammlung | Eigene Einträge anlegen, suchen, filtern, bearbeiten, löschen; Beispiele und Begriffe aus Lektionen übernehmen |
| Fortschritt | Lernstand (selbstständig / mit Hilfe / mit Lösung), Stärken, Schwierigkeiten, Projekte |
| Erfolge | Level-Tabelle, XP-Regeln, 18 Erfolge |
| Einstellungen | Herausforderungsmodus, optionale Lernserie, Editor-Schrift, Export/Import/Zurücksetzen, Erklärung der Sicherheitsmaßnahmen |

**Stand der Inhalte:** Web-Lektionen 1–20, Python 1–15, SQL 1–15 und C++ 1–15 sind vollständig ausgearbeitet. Die übrigen Einheiten (Web 21–90, Python 16–30, SQL 16–24, C++ 16–30) haben Ziel, Themen und eine geplante Aufgabe – sie sind im Lernpfad als „geplant" markiert und können noch nicht abgeschlossen werden.

## Ordnerstruktur

```
├── index.html              Einstieg, lädt alle Skripte in fester Reihenfolge
├── App starten.bat         Öffnet die App per Doppelklick (Windows)
├── bilder/                 Logo und Screenshots für das README
├── css/app.css             Gesamtes Design (dunkles Theme, responsiv)
├── js/
│   ├── marke.js            NAME DER APP – zum Umbenennen nur hier ändern
│   ├── util.js             Hilfsfunktionen (Escaping, Mini-Markdown, Diff, DOM-Helfer)
│   ├── sprache.js          Sprache der Oberfläche (DE/EN): CA.sprache.t('deutscher Text')
│   ├── sprache-en.js       Englisches Wörterbuch der Oberfläche (Schlüssel = deutscher Text)
│   ├── store.js            Speicherung, Backup, Migration, Export/Import
│   ├── game.js             XP, Level, Status, Erfolge, Lernstand-Analyse
│   ├── content.js          Verzeichnis der Lerninhalte und Lernbereiche
│   ├── highlight.js        Syntaxfarben für HTML/CSS/JS/Python/SQL/C++
│   ├── linter.js           Fehler- und Warnungsprüfung für HTML/CSS (+ JS-Syntax)
│   ├── checks.js           Automatische Aufgabenprüfung für Web (ohne Code auszuführen)
│   ├── sandbox.js          Sichere Vorschau im Sandbox-iframe
│   ├── python.js           Python-Laufzeit (Pyodide im Worker in der Sandbox) + Python-Prüfungen
│   ├── sql.js              SQL-Laufzeit (SQLite/sql.js im Worker in der Sandbox) + SQL-Prüfungen
│   ├── cpp.js              C++-Laufzeit (Clang/@yowasp/clang + eigenes Mini-WASI im Worker in der Sandbox) + C++-Prüfungen
│   ├── vorschlaege.js      Vorschläge beim Tippen: was je Sprache an der Cursorposition passt (ohne Oberfläche, in Node getestet)
│   ├── vorschlaege-erklaerungen.js  Erklärtexte für das „?" an jedem Vorschlag
│   ├── vorschlaege-erklaerungen-en.js  dieselben Erklärtexte auf Englisch
│   ├── editor.js           Code-Editor ohne externe Bibliothek, inkl. Vorschlagsliste und Sprungmarken
│   ├── lab.js              Code-Labor (Editor + Vorschau/Terminal/Ergebnistabellen + Versionen)
│   ├── components.js       Beispiel-Boxen, Hilfesystem, Quizfragen, Prüflisten
│   ├── views/              Eine Datei pro Seite der Navigation
│   └── app.js              Start, Navigation (#/…), Benachrichtigungen
├── data/                   LERNINHALTE – getrennt von Oberfläche und Fortschritt
│   ├── phasen.js, lektionen-01-05.js … lektionen-16-20.js, lernpfad-16-90.js
│   ├── python-lernpfad.js, python-lektionen-01-05.js … -11-15.js
│   ├── sql-datenbanken.js  Beispieldatenbank „Spieleshop" (Spiele, Kunden, Bestellungen)
│   ├── sql-lernpfad.js, sql-lektionen-01-05.js … -11-15.js
│   ├── cpp-lernpfad.js, cpp-lektionen-01-05.js … -11-15.js
│   ├── fehlerwerkstatt.js
│   └── projekte.js
├── tests/                  Automatisierte Tests (siehe unten)
└── .github/ISSUE_TEMPLATE/ Vorlagen für Feedback, Fehlermeldungen und Ideen
```

## Neue Lektionen ergänzen

1. Datei anlegen, z. B. `data/lektionen-21-25.js`, und in `index.html` **nach** der Lernpfad-Datei des Bereichs einbinden – ebenso in `tests/laden.js` und `tests/selbsttest.html`.
2. Darin `CA.daten.lektionen([...])` mit Objekten im Format der vorhandenen Lektionen aufrufen. Gleiche `id` wie die geplante Einheit → die ausgearbeitete Fassung ersetzt sie automatisch.
3. Pflichtteile: `ziel`, `warum`, `erklaerung`, `andersErklaert`, `beispiele` (mit `zeilen`-Erklärungen), `aufgabe` (mit `checks`, vier `hilfen`, `loesung`), `quiz` (3–5 Fragen, Typen `mc`, `text`, `code`), `abschluss`.
4. `npm test` und `tests/selbsttest.html` ausführen. Die Tests prüfen u. a., dass die Musterlösung ihre eigenen Prüfungen besteht und der Startcode noch nicht.

### Prüfungstypen

- **Web:** dokumentiert oben in `js/checks.js`.
- **Python** (`track: 'python'`, ids `py01` …, `dateien: ['py']`): `pySrc`, `pyAusgabe`, `pyTest` in `js/python.js`; optional `stdin` für vorbelegte Eingaben.
- **SQL** (`track: 'sql'`, ids `sq01` …, `datenbank: 'spieleshop'`, `dateien: ['sql']`): `sqlSrc`, `sqlErgebnis` (letzte oder mit `nr` die n-te Ergebnistabelle), `sqlTest` in `js/sql.js`. Erwartete Ergebnisse vor dem Eintragen mit SQLite nachrechnen.
- **C++** (`track: 'cpp'`, ids `cp01` …, `dateien: ['cpp']`): `cppSrc`, `cppAusgabe` in `js/cpp.js`. C++-Code steht in Vorlagen-Strings ohne Backslashes – Zeilenumbrüche mit `std::endl`. Fehlerbeispiele, die bewusst einen Logikfehler ohne Compilermeldung zeigen, tragen `still: true`; sonst prüft der Selbsttest, dass sie wirklich einen Fehler oder eine Warnung erzeugen. Der Browser-Compiler übersetzt mit `-std=c++20 -fno-exceptions -Wall`: Exceptions (`try`/`catch`) sind nicht verfügbar.

## Vorschläge beim Tippen

`js/vorschlaege.js` liefert für Sprache und Text vor dem Cursor passende Einträge `{ label, einfuegen, info }`. In `einfuegen` steht `\t` für eine Einrückungsebene und `$1`, `$2`, `$0` für Sprungziele: Nach dem Übernehmen steht der Cursor bei `$1`, jedes weitere Tab springt zum nächsten Ziel. Neue Befehle oder Vorlagen ergänzt man in den Listen dort (z. B. `PY_WOERTER`, `CPP_STD`) und ergänzt einen Fall in `tests/vorschlaege.test.js`. Im SQL-Labor kommen Tabellen- und Spaltennamen aus der Beispieldatenbank dazu (`sqlWoerter`). Abschaltbar über die Einstellung `vorschlaege`.

Jeder Vorschlag hat einen Schlüssel `k` (z. B. `html:tag:h1`, `cpp:std:cout`). Die Erklärung für das „?" steht unter diesem Schlüssel in `js/vorschlaege-erklaerungen.js` – kurz, für Einsteiger, gern mit Beispiel in Backticks. Ein Test prüft, dass jeder eingebaute Vorschlag eine Erklärung hat und keine Erklärung ohne Vorschlag herumliegt. Erzeugte Einträge (Schluss-Tags, CSS-Selektoren und -Werte, Namen aus der Datenbank oder dem eigenen Code) bekommen eine Erklärung aus einer Vorlage. Bedienung: Klick auf „?" oder Strg+Leertaste klappt die Erklärung auf; sie folgt dann der Auswahl mit ↑/↓. Strg+Leertaste ohne offene Liste zeigt die Vorschläge für die aktuelle Stelle.

## Sprache (Deutsch / Englisch)

Der Knopf oben rechts schaltet die Oberfläche um (Einstellung `sprache`: `de` oder `en`). Jeder sichtbare Text läuft beim Anzeigen durch `CA.sprache.t(text, werte)` – in jeder Datei als `t(…)` abgekürzt. Der Schlüssel ist der deutsche Text selbst: Auf Deutsch kommt er unverändert zurück, auf Englisch die Übersetzung aus `js/sprache-en.js`. Fehlt eine Übersetzung, erscheint der deutsche Text.

- **Platzhalter:** `t('{n} von {m} abgeschlossen', { n: 3, m: 10 })`.
- **Muster:** Ein Eintrag mit Platzhaltern übersetzt auch schon fertig zusammengesetzte Texte. So bleiben gespeicherte Texte (XP-Gründe, Versionsnamen) und Meldungen aus Linter und Laufzeiten deutsch im Code und werden erst beim Anzeigen übersetzt, z. B. „Wissenstest Lektion 3" → „Quiz Lesson 3".
- **Daten bleiben deutsch:** Level, Erfolge, Fehlertypen usw. werden nicht umbenannt, sondern beim Anzeigen übersetzt – Tests und gespeicherte Stände funktionieren deshalb unverändert.
- **Lerninhalte:** Die englischen Fassungen liegen in `data/en/` und werden über die id eingeblendet (`CA.datenEN.phasen/lektionen/projekte/werkstatt/datenbanken`). Die deutschen Daten bleiben unverändert – Prüfungen, Tests und gespeicherte Stände hängen nur an der id. Auf Englisch liefert `CA.inhalt` Kopien mit den englischen Feldern; `_de` zeigt auf das Original (z. B. für XP-Gründe, die deutsch gespeichert werden). Projekt-Prüfungen werden nur umbeschriftet (`checks: ['Label', …]` in derselben Reihenfolge), Code und Selektoren bleiben gleich.
- **Stand:** Phasen, Titel und Ziele aller Einheiten, Gliederungen der geplanten Einheiten, alle Projekte, die Fehlerwerkstatt und die **Web-Lektionen 1–20** (`data/en/lektionen-*.js`), die **Python-, SQL- und C++-Lektionen 1–15** (`data/en/python-lektionen-*.js`, `data/en/sql-lektionen-*.js`, `data/en/cpp-lektionen-*.js`) sind englisch – also alle fertigen Lektionen. Prüfvarianten: `data/python-pruefungen-en.js`, `data/sql-pruefungen-en.js`, `data/cpp-pruefungen-en.js`.
- **SQL auf Englisch:** Die Beispieldatenbank hat eine englische Fassung (`data/en/sql-datenbanken.js`, Feld `sql` im Overlay von `CA.datenEN.datenbanken`); `CA.sql.run` nimmt automatisch die Fassung der eingestellten Sprache. Tabellen und Spalten: `games(id, title, genre, year, price, rating, studio)`, `customers(id, name, city, age, since)`, `orders(id, customer_id, game_id, order_date, quantity)`. Die SQL-Prüfvarianten (`data/sql-pruefungen-en.js`: `zeilenEN`, `spaltenEN`, `musterEN`, `pruefenEN`) werden mit dem Werkzeug `sql_varianten.js` (in `Uebersetzung-Werkzeug/`, nutzt `node:sqlite`) aus den englischen Musterlösungen erzeugt; zur Kontrolle müssen die über eine Wertetabelle übersetzten deutschen Soll-Zeilen dieselbe Menge ergeben.
- **Labor-Beispiele:** `filesEN` (und bei Bedarf `stdinEN`) an einem Beispiel in `js/views/labor.js` ersetzt auf Englisch `files`.
- **Ganze Lektionen:** Die englische Fassung hat dieselbe Form wie die deutsche Lektion und wird tief eingemischt (Objekte nach Schlüssel, Listen nach Position). Sie enthält nur Texte und Anzeige-Code; Prüfregeln, richtige Antworten und Code-Prüfungen kommen aus den deutschen Daten. `en: true` markiert eine fertig übersetzte Lektion – dann verschwindet der Hinweis „only available in German". Code in Beispielen und Lösungen ist übersetzt, hat aber **gleich viele Zeilen** (die Zeilen-Erklärungen hängen daran). Klassen und ids, die eine Prüfung sucht, bleiben deutsch; der Aufgabentext nennt sie ausdrücklich. Prüfungen, die Inhalte vergleichen, akzeptieren beide Sprachen (z. B. `Erde|Earth`, `lang="de"` oder `"en"`).
- **Prüfvarianten:** Prüfungen, die deutsche Ausgaben, Eingaben oder Variablennamen erwarten, bekommen englische Varianten in einer eigenen Datei (Python: `data/python-pruefungen-en.js`): `CA.daten.pruefVarianten({ py06: { stdinEN, checks: { 1: { eingabeEN, erwartetEN } }, quiz: { 4: { pruefenEN } } } })`. Auf Englisch ersetzt jedes Feld `xxxEN` das Feld `xxx` (`CA.inhalt.sprachVariante`, genutzt in den Prüfern von Python, SQL, C++, im Quiz und für die Labor-Eingaben). Faustregel: Varianten akzeptieren beide Sprachen, z. B. `^(Sum|Summe): 385`; Tests mit Variablennamen nutzen `globals().get("points", globals().get("punkte"))`.
- **Neue Texte:** in `t('…')` einpacken und in `js/sprache-en.js` übersetzen. `tests/sprache.test.js` meldet jeden Text ohne Übersetzung, falsche Platzhalter und doppelte Einträge. Im Browser sammelt `CA.sprache.fehlend` alle deutsch aussehenden Texte, die auf Englisch ohne Übersetzung angezeigt wurden.

## Tests

- **Logik und Inhalte (Node.js):** `npm test` – 138 Tests für Speicherung, Migration, Datenverlust, XP/Level, Status, Erfolge, Linter, Markdown/Escaping, Vorschläge beim Tippen, die englische Oberfläche und die Vollständigkeit aller Inhalte.
- **Browser-Selbsttest:** `tests/selbsttest.html` über einen lokalen Server öffnen (`npm start`, dann `http://localhost:5173/tests/selbsttest.html`). 267 Tests: Jede Musterlösung besteht ihre Prüfungen (Web, Python, SQL und C++), jeder Startcode nicht, alle Projekt-Meilensteine sind erreichbar, und die Sandbox ist wirklich isoliert (kein Zugriff auf localStorage oder die App, kein fetch, keine Pop-ups, keine Navigation). Dazu Laufzeittests für Python, SQL und C++: Eingaben, Fehlermeldungen, Zeitlimits mit Neustart und Abschottung. Der Python-, SQL- und C++-Teil braucht eine Internetverbindung; der C++-Teil dauert etwa 15 Minuten, weil jede Prüfung wirklich übersetzt und ausgeführt wird.

## Sicherheit in Kurzform

Eigener Code läuft in einem `<iframe sandbox="allow-scripts allow-forms">` ohne `allow-same-origin` und mit einer Content-Security-Policy ohne Netzwerkzugriff. Er kann den Fortschritt weder lesen noch verändern. Die Web-Aufgabenprüfung liest den Code nur, sie führt ihn nie aus; JavaScript startet nur über „Ausführen". Python, SQL und C++ laufen zusätzlich in Web Workern mit Zeitlimit (Python 10 s, SQL 5 s, C++ 5 s Ausführung); Netzwerkzugriff gibt es nur zum CDN, von dem die Laufzeiten geladen werden. SQL arbeitet auf einer frischen Kopie der Beispieldatenbank im Arbeitsspeicher. C++-Programme bekommen nur Ein- und Ausgabe – kein Dateisystem, kein Netzwerk. Ausführlich erklärt in der App unter Einstellungen → Sicherheit.
