<img src="bilder/logo.svg" alt="" width="64">

# SyntaxJump

Interaktive Lernplattform für **Web (HTML, CSS, JavaScript)**, **Python**, **SQL** und **C++** – mit Tageslektionen, Code-Labor, abgestufter Hilfe, Wissenstests, Fehlerwerkstatt, Projekten und Fortschrittsanzeige.

## Name ändern

Name, Untertitel, Logo-Pfad und Export-Dateiname stehen an **einer** Stelle: `js/marke.js`. Das Logo selbst ist `bilder/logo.svg` (auch Browser-Tab-Symbol, eingebunden in `index.html`). Werte dort ändern, Seite neu laden – fertig. Der gespeicherte Fortschritt bleibt dabei erhalten, weil der Speicherschlüssel in `js/store.js` bewusst unabhängig vom Namen ist (diesen Schlüssel nicht ändern).

## Starten

**Doppelklick auf `App starten.bat`** – oder `index.html` direkt im Browser öffnen (Chrome, Edge oder Firefox).

Es gibt keine Installation, keinen Server und kein Konto. Der Web-Bereich läuft komplett offline in deinem Browser (nur Bilder von `placehold.co` in einigen Übungen brauchen Internet). **Python** wird beim ersten Start einmalig aus dem Internet geladen (Pyodide, einige MB) und danach aus dem Browser-Speicher genutzt – ohne Internetverbindung ist Python nicht verfügbar. Für **SQL** gilt dasselbe (sql.js, etwa 1 MB) und für **C++** (Clang als WebAssembly, etwa 22 MB beim ersten Start).

## Wo dein Fortschritt liegt

Im `localStorage` deines Browsers. Das heißt:

- Er gilt nur für **diesen Browser auf diesem PC**.
- Wenn du die Browserdaten löschst, ist er weg.
- **Exportiere regelmäßig eine Sicherung:** Einstellungen → „Fortschritt exportieren". Mit „Importieren" holst du ihn zurück (auch auf einem anderen PC).

Zusätzlich schützt sich die App selbst: Sie behält immer den vorletzten Stand als Backup, legt beschädigte Daten beiseite statt sie zu löschen, und baut ältere Datenformate bei Updates automatisch um (`schemaVersion` + Migrationen in `js/store.js`).

## Was es gibt

| Bereich | Was er tut |
|---|---|
| Dashboard | Umschalter Web/Python/SQL/C++, Lernziel des Tages, Level und XP, Wiederholungsvorschläge, Schwierigkeitsanpassung |
| Lernpfad | Web: 90 Lerneinheiten in 6 Phasen · Python: 30 Lerneinheiten in 4 Phasen · SQL: 24 Lerneinheiten in 4 Phasen · C++: 30 Lerneinheiten in 4 Phasen – jeweils mit Projekten und Boss-Aufgaben |
| Tageslektion | Springt zur nächsten offenen Lektion. Jede Lektion hat die Bereiche A–G: Tagesziel, Erklärung (mit „Erkläre es mir anders"), interaktive Beispiele, Aufgabe, Hilfesystem, Wissenstest, Tagesabschluss |
| Code-Labor | Web: Editor mit Syntaxfarben, Live-Vorschau, HTML/CSS/JS-Reiter, Fehler- und Konsolenausgabe. Python (`#/labor/python`): Ausgabe-Terminal, Eingabefeld für `input()`, Fehler mit Zeile und deutscher Erklärung. SQL (`#/labor/sql`): Ergebnistabellen je Abfrage, „Datenbank ansehen", Fehler mit Zeile und deutscher Erklärung. C++ (`#/labor/cpp`): echter Clang-Compiler, Terminal mit Eingabefeld für `std::cin`, Compilerfehler und -warnungen mit Zeile und deutscher Erklärung. Alle mit Versionen und Beispielen; mit Aufgabe: automatische Prüfung und Hilfe direkt neben dem Editor |
| Projekte | Profilseite (Phase 1), Sonnensystem reparieren (Phase 2), Boss-Aufgabe Phase 1 – mit prüfbaren Meilensteinen. Phasen 3–6 sind beschrieben, aber noch nicht prüfbar |
| Fehlerwerkstatt | 12 fehlerhafte Codes: Fehlerzeile anklicken, prüfen, Erklärung lesen |
| Wissenssammlung | Eigene Einträge anlegen, suchen, filtern, bearbeiten, löschen; Beispiele und Begriffe aus Lektionen übernehmen |
| Fortschritt | Lernstand (selbstständig / mit Hilfe / mit Lösung), Stärken, Schwierigkeiten, Projekte |
| Erfolge | Level-Tabelle, XP-Regeln, 16 Erfolge |
| Einstellungen | Herausforderungsmodus, optionale Lernserie, Editor-Schrift, Export/Import/Zurücksetzen, Erklärung der Sicherheitsmaßnahmen |

**Stand der Inhalte:** Web-Lektionen 1–20 (ganz Phase 1 und die erste Hälfte von Phase 2) und Python-Lektionen 1–15 (erstes Programm, Variablen, Rechnen und f-Strings, `input()`, `if`/`elif`/`else`, logische Operatoren, `while`, `for`/`range()`, Listen, Listen verändern, Tupel, Dictionaries, Mengen, Texte bearbeiten, List Comprehensions) sowie SQL-Lektionen 1–15 (erstes SELECT, berechnete Spalten und Aliase, WHERE, AND/OR/IN/BETWEEN, LIKE und NULL, ORDER BY/LIMIT, DISTINCT/CASE, Aggregatfunktionen, GROUP BY, HAVING, Text- und Datumsfunktionen, Boss-Aufgabe Shop-Bericht, Schlüssel, JOIN, LEFT JOIN) und C++-Lektionen 1–15 (erstes Programm, Variablen und Datentypen, Rechnen und Typumwandlung, `std::cin`, `if`/`else`, `&&`/`||`/`switch`, `while`, `for`, eigene Funktionen, Parameter und Referenzen, Arrays, `std::vector`, `std::string`, Algorithmen, `std::map`) sind vollständig ausgearbeitet. Die übrigen Einheiten (Web 21–90, Python 16–30, SQL 16–24, C++ 16–30) haben Ziel, Themen und eine geplante Aufgabe – sie sind im Lernpfad als „geplant" markiert und können noch nicht abgeschlossen werden.

## Ordnerstruktur

```
coding-akademie/
├── index.html              Einstieg, lädt alle Skripte in fester Reihenfolge
├── App starten.bat         Öffnet die App per Doppelklick
├── bilder/logo.svg         Logo (Seitenleiste und Browser-Tab)
├── css/app.css             Gesamtes Design (dunkles Theme, responsiv)
├── js/
│   ├── marke.js            NAME DER APP – zum Umbenennen nur hier ändern
│   ├── util.js             Hilfsfunktionen (Escaping, Mini-Markdown, Diff, DOM-Helfer)
│   ├── store.js            Speicherung, Backup, Migration, Export/Import
│   ├── game.js             XP, Level, Status, Erfolge, Lernstand-Analyse
│   ├── content.js          Verzeichnis der Lerninhalte
│   ├── highlight.js        Syntaxfarben für HTML/CSS/JS/Python/SQL/C++
│   ├── linter.js           Fehler- und Warnungsprüfung für HTML/CSS (+ JS-Syntax)
│   ├── checks.js           Automatische Aufgabenprüfung (ohne Code auszuführen)
│   ├── sandbox.js          Sichere Vorschau im Sandbox-iframe
│   ├── python.js           Python-Laufzeit (Pyodide im Worker in der Sandbox) + Python-Prüfungen
│   ├── sql.js              SQL-Laufzeit (SQLite/sql.js im Worker in der Sandbox) + SQL-Prüfungen
│   ├── cpp.js              C++-Laufzeit (Clang/@yowasp/clang + eigenes Mini-WASI im Worker in der Sandbox) + C++-Prüfungen
│   ├── editor.js           Code-Editor ohne externe Bibliothek
│   ├── lab.js              Code-Labor (Editor + Vorschau + Ausgabe + Versionen)
│   ├── components.js       Beispiel-Boxen, Hilfesystem, Quizfragen, Prüflisten
│   ├── views/              Eine Datei pro Seite der Navigation
│   └── app.js              Start, Navigation (#/…), Benachrichtigungen
├── data/                   LERNINHALTE – getrennt von Oberfläche und Fortschritt
│   ├── phasen.js
│   ├── lektionen-01-05.js, lektionen-06-10.js, lektionen-11-15.js
│   ├── lernpfad-16-90.js   geplante Einheiten
│   ├── lektionen-16-20.js  ersetzt die geplanten Einträge 16–20
│   ├── python-lernpfad.js  Python: Phasen, 30 Einheiten, geplante Projekte
│   ├── python-lektionen-01-05.js, python-lektionen-06-10.js, python-lektionen-11-15.js
│   ├── sql-datenbanken.js  SQL: Beispieldatenbank „Spieleshop" (Spiele, Kunden, Bestellungen)
│   ├── sql-lernpfad.js     SQL: Phasen, 24 Einheiten, geplante Projekte
│   ├── sql-lektionen-01-05.js, sql-lektionen-06-10.js, sql-lektionen-11-15.js
│   ├── cpp-lernpfad.js     C++: Phasen, 30 Einheiten, geplante Projekte
│   ├── cpp-lektionen-01-05.js, cpp-lektionen-06-10.js, cpp-lektionen-11-15.js
│   ├── fehlerwerkstatt.js
│   └── projekte.js
└── tests/                  Automatisierte Tests (siehe unten)
```

## Neue Lektionen ergänzen

1. Lege eine Datei an, z. B. `data/lektionen-21-25.js`, und binde sie in `index.html` **nach** `lernpfad-16-90.js` ein (auch in `tests/laden.js` und `tests/selbsttest.html`).
2. Rufe darin `CA.daten.lektionen([...])` mit Objekten im Format der vorhandenen Lektionen auf (z. B. `data/lektionen-11-15.js`). Gleiche `id` wie die geplante Einheit → die ausgearbeitete Fassung ersetzt sie automatisch.
3. Pflichtteile: `ziel`, `warum`, `erklaerung`, `andersErklaert`, `beispiele` (mit `zeilen`-Erklärungen), `aufgabe` (mit `checks`, vier `hilfen`, `loesung`), `quiz` (3–5 Fragen, Typen `mc`, `text`, `code`), `abschluss`.
4. `npm test` und `tests/selbsttest.html` ausführen. Die Tests prüfen u. a., dass die Musterlösung ihre eigenen Prüfungen besteht und der Startcode noch nicht.

Prüfungstypen für Web-Aufgaben sind oben in `js/checks.js` dokumentiert, die für Python (`pySrc`, `pyAusgabe`, `pyTest`) in `js/python.js`. Python-Lektionen haben `track: 'python'`, ids `py01`, `py02` … und eine Aufgabe mit `dateien: ['py']`, `start.py` und `loesung.py`; optional `stdin` für vorbelegte Eingaben. SQL-Lektionen haben `track: 'sql'`, ids `sq01` …, `datenbank: 'spieleshop'` und eine Aufgabe mit `dateien: ['sql']`; ihre Prüfungen (`sqlSrc`, `sqlErgebnis`, `sqlTest`) sind in `js/sql.js` dokumentiert. `sqlErgebnis` vergleicht die letzte Ergebnistabelle (oder mit `nr` die n-te) mit den erwarteten Zeilen. C++-Lektionen haben `track: 'cpp'`, ids `cp01` … und eine Aufgabe mit `dateien: ['cpp']`; Prüfungen `cppSrc` und `cppAusgabe` (in `js/cpp.js`). C++-Code steht in Vorlagen-Strings ohne Backslashes – Zeilenumbrüche mit `std::endl`. Fehlerbeispiele, die bewusst einen Logikfehler ohne Compilermeldung zeigen, tragen `still: true` – sonst prüft der Selbsttest, dass sie wirklich einen Fehler oder eine Warnung erzeugen. Der Browser-Compiler übersetzt mit `-std=c++20 -fno-exceptions -Wall`: Exceptions (`try`/`catch`) sind nicht verfügbar.

## Tests

- **Logik und Inhalte (Node.js):** `npm test` – 116 Tests für Speicherung, Migration, Datenverlust, XP/Level, Status, Erfolge, Linter, Markdown/Escaping und die Vollständigkeit aller Inhalte.
- **Browser-Selbsttest:** `tests/selbsttest.html` über einen lokalen Server öffnen (z. B. `npm start`, dann `http://localhost:5173/tests/selbsttest.html`). 267 Tests: Jede Musterlösung besteht ihre Prüfungen (Web, Python, SQL und C++), jeder Startcode nicht, alle Projekt-Meilensteine sind erreichbar – und die Sandbox ist wirklich isoliert (kein Zugriff auf localStorage oder die App, kein fetch, keine Pop-ups, keine Navigation). Für Python zusätzlich: Eingaben, Fehlermeldungen, Abbruch von Endlosschleifen mit Neustart und Abschottung; für SQL: Beispiele und Quiz-Antworten laufen fehlerfrei, frische Datenbank pro Lauf, Fehler mit Zeile, Zeitlimit, Fremdschlüssel; für C++: Beispiele und Quiz-Antworten übersetzen, Fehlerbeispiele zeigen wirklich Fehler, Eingaben, Warnungen, Division durch null, Zeitlimit, kein Dateizugriff. Python-, SQL- und C++-Teil brauchen eine Internetverbindung.

## Sicherheit in Kurzform

Dein Code läuft in einem `<iframe sandbox="allow-scripts allow-forms">` ohne `allow-same-origin` und mit einer Content-Security-Policy ohne Netzwerkzugriff. Er kann deinen Fortschritt weder lesen noch verändern. Die Aufgabenprüfung liest den Code nur, sie führt ihn nie aus. JavaScript startet nur über „Ausführen". Python läuft zusätzlich in einem Web Worker mit 10-Sekunden-Zeitlimit; Netzwerkzugriff hat es nur zum CDN, von dem Pyodide geladen wird. SQL läuft genauso abgeschirmt (Worker, 5-Sekunden-Zeitlimit) auf einer frischen Kopie der Beispieldatenbank im Arbeitsspeicher. C++ wird im Worker übersetzt; das fertige Programm bekommt nur Ein- und Ausgabe (kein Dateisystem, kein Netzwerk) und hat 5 Sekunden Zeit. Ausführlich erklärt in der App unter Einstellungen → Sicherheit.

## Lizenz

Copyright (c) 2026 Marcel Frohmader. **Alle Rechte vorbehalten.** Kopieren, Verändern, Veröffentlichen oder Weitergeben – ganz oder in Teilen – nur mit schriftlicher Zustimmung. Details in [LICENSE](LICENSE).

Die Laufzeiten für Python, SQL und C++ werden zur Laufzeit von cdn.jsdelivr.net geladen und gehören nicht zu diesem Repository: Pyodide (MPL 2.0), sql.js (MIT) und @yowasp/clang (Paket: ISC; der enthaltene Compiler LLVM/Clang: Apache 2.0 mit LLVM-Ausnahme).
