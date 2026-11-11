# Nächste Schritte (Stand 30.10.2026, abends)

## Erledigt

- **Englische Oberfläche, Phase 1** (09.11.2026)
  - Der Knopf DE/EN schaltet die ganze Oberfläche um: alle Seiten, Knöpfe, Hilfen, Meldungen, Level, Erfolge, Linter- und Laufzeitfehler (Python, SQL, C++) und die 351 Erklärungen hinter dem „?" der Vorschläge.
  - Technik: `CA.sprache.t()` mit dem deutschen Text als Schlüssel, Wörterbuch in `js/sprache-en.js`, Muster für zusammengesetzte Texte. 138 Node-Tests, davon 8 für die Sprache.
  - Lerninhalte sind noch deutsch; auf Englisch zeigt jede Lektion „This lesson is currently only available in German".
  - **Phase 2 erledigt (10.11.2026):** Phasen, Titel und Ziele aller 174 Einheiten, Gliederungen der 109 geplanten Einheiten, alle 36 Projekte samt Meilensteinen und Prüf-Beschriftungen und die 12 Aufgaben der Fehlerwerkstatt auf Englisch (`data/en/`). 140 Node-Tests. Die Profilseite akzeptiert jetzt `lang="de"` oder `lang="en"`.
  - **Phase 3, Web 1–20 erledigt (10.11.2026):** alle 20 Web-Lektionen komplett auf Englisch (`data/en/lektionen-01-05.js` … `-16-20.js`). Englische Musterlösungen bestehen alle Prüfungen (im Browser geprüft). Tests sichern Form, Zeilenzahl und „kein deutscher Fließtext" ab.
  - **Phase 3, Python 1–15 erledigt (11.11.2026):** alle 15 Python-Lektionen komplett auf Englisch (`data/en/python-lektionen-*.js`). Prüfungen mit deutschen Ausgaben oder Variablennamen haben englische Varianten in `data/python-pruefungen-en.js` (`CA.daten.pruefVarianten`, Felder `xxxEN`); sie akzeptieren die englische und die deutsche Lösung. Wo die englische Aufgabe andere Eingaben verlangt (`yes` statt `ja`, `Earth` statt `Erde`, Vokabeltrainer Englisch → Spanisch), folgen die Prüfungen der englischen Aufgabe. Alle englischen und deutschen Musterlösungen bestehen ihre Prüfungen mit echtem Pyodide (im Browser geprüft). 145 Node-Tests.
  - **Phase 3, SQL 1–15 erledigt (11.11.2026):** alle 15 SQL-Lektionen komplett auf Englisch (`data/en/sql-lektionen-*.js`). Auf Englisch läuft SQL auf einer **englischen Beispieldatenbank** (`data/en/sql-datenbanken.js`: `games`, `customers`, `orders`, gleiche ids und Zahlen). Die Prüfungen haben dafür eigene Soll-Zeilen, Spaltennamen und Muster (`data/sql-pruefungen-en.js`), erzeugt aus den englischen Musterlösungen und gegen die übersetzten deutschen Soll-Zeilen abgeglichen. Alle 147 SQL-Codestellen der Lektionen verhalten sich auf Englisch wie auf Deutsch (Fehler, Zeilenzahl). Englische und deutsche Musterlösungen bestehen alle Prüfungen mit echtem sql.js (im Browser geprüft). Die Labor-Beispiele (Web, Python, SQL, C++) haben englische Fassungen (`filesEN`). 147 Node-Tests.
    - Hinweis: Ein im SQL-Labor gespeicherter deutscher Stand (`FROM spiele`) läuft auf Englisch nicht mehr, weil die Tabellen dort anders heißen – „Zurücksetzen" oder ein Beispiel laden.
  - **Phase 3, C++ 1–15 erledigt (11.11.2026):** alle 15 C++-Lektionen komplett auf Englisch (`data/en/cpp-lektionen-*.js`). Prüfvarianten in `data/cpp-pruefungen-en.js` akzeptieren englische und deutsche Ausgaben und Namen; wo die englische Aufgabe andere Eingaben verlangt (`done` statt `fertig`, englische Wörter im Wortzähler), folgen die Prüfungen der englischen Aufgabe. Englische und deutsche Musterlösungen mit echtem Clang im Browser geprüft. **Damit sind alle fertigen Lektionen zweisprachig**; ein Test sichert das ab.
  - Nächste Lektionen (Web 21+, Python/SQL/C++ 16+) gleich zweisprachig anlegen: deutsche Daten + `data/en/…` + Prüfvarianten.
- **Python-Bereich ist fertig eingebunden und getestet**
  - **Laufzeit:** Pyodide 0.27.7 (`js/python.js`) läuft in einem Web Worker innerhalb der Sandbox, mit Zeitlimit und Neustart.
  - **Python-Labor:**
    - `#/labor/python` als freies Labor mit Beispielen.
    - In jeder Aufgabe: Ausgabe-Terminal und Feld für `input()`.
    - Fehler werden mit Zeile und deutscher Erklärung angezeigt.
  - **Editor:** Python-Syntaxfarben; Einrückung mit 4 Leerzeichen, nach einem `:` automatisch.
  - **Zwei Lernbereiche:**
    - Umschalter auf Dashboard und Lernpfad.
    - Die Tageslektion folgt dem gewählten Bereich.
    - Python-Lektionen heißen „Python 1, 2 …".
  - **Python-Lernpfad:** 30 Einheiten in 4 Phasen (`data/python-lernpfad.js`), Projekte und Boss-Aufgaben geplant.
  - **Lektionen:** Python 1–5 vollständig (`data/python-lektionen-01-05.js`), die Aufgaben werden durch echtes Ausführen geprüft.
  - **Lektionen:** Python 6–10 vollständig (`data/python-lektionen-06-10.js`): logische Operatoren, `while`, `for`/`range()`, Listen, Listen verändern.
  - **Lektionen:** Python 11–15 vollständig (`data/python-lektionen-11-15.js`): Tupel und Entpacken, Dictionaries, Mengen, Texte bearbeiten, List Comprehensions. Damit ist Phase 2 „Datenstrukturen" komplett.
- **SQL-Bereich ist eingebunden und getestet**
  - **Laufzeit:** sql.js 1.10.3 (SQLite als WebAssembly, `js/sql.js`) im Web Worker in der Sandbox, 5 s Zeitlimit. Jeder Lauf startet mit einer frischen Kopie der Beispieldatenbank.
  - **Beispieldatenbank „Spieleshop"** (`data/sql-datenbanken.js`): Tabellen `spiele` (12), `kunden` (8), `bestellungen` (15) mit Fremdschlüsseln – reicht bis zu den JOIN-Lektionen. Noah hat nichts bestellt, „Mini Golf Mania" wurde nie bestellt (für LEFT JOIN).
  - **SQL-Labor:** `#/labor/sql` mit Beispielen; Ergebnistabelle je Abfrage, „x Zeilen geändert" bei INSERT/UPDATE/DELETE, „Datenbank ansehen", Fehler mit Zeile und deutscher Erklärung. Erfolg „Erste Datenbankabfrage".
  - **Prüfungen:** `sqlSrc`, `sqlErgebnis` (vergleicht Spalten und Zeilen, Reihenfolge optional egal), `sqlTest` (Prüfabfrage nach dem Code, z. B. nach INSERT).
  - **Lernpfad:** 24 Einheiten in 4 Phasen plus geplante Projekte (`data/sql-lernpfad.js`). **SQL 1–5 vollständig** (`data/sql-lektionen-01-05.js`). Erwartete Ergebnisse wurden mit echtem SQLite nachgerechnet.
  - **Tests:** 88 Node-Tests und 184 Browser-Tests (inklusive aller SQL-Lösungen, Beispiele und Quiz-Antworten).
- **C++-Bereich ist eingebunden und getestet**
  - **Laufzeit:** `@yowasp/clang` 21.1.4-3 (Clang/LLD als WebAssembly) im Web Worker in der Sandbox; das fertige Programm läuft mit einem eigenen Mini-WASI (nur Ein- und Ausgabe) in `js/cpp.js`. Erster Start lädt etwa 22 MB, danach dauert das Übersetzen 1–2 s. Übersetzte Programme werden zwischengespeichert, damit Prüfungen mit mehreren Eingaben nur einmal kompilieren.
  - **Einschränkung:** Die mitgelieferte Standardbibliothek hat keine Exceptions – übersetzt wird mit `-fno-exceptions`. Fehlerbehandlung im Lernpfad deshalb über Rückgabewerte und `std::optional` (C++ 22).
  - **Labor:** `#/labor/cpp` wie Python mit Terminal und Eingabefeld für `std::cin`; Compilerfehler und -warnungen mit Zeile und deutscher Erklärung; Erfolg „Hallo, C++".
  - **Lernpfad:** 30 Einheiten in 4 Phasen plus geplante Projekte (`data/cpp-lernpfad.js`); **C++ 1–5 vollständig** (`data/cpp-lektionen-01-05.js`).
  - **Außerdem:** Codeblöcke mit ``` in Lektionstexten werden jetzt dargestellt.
  - **Tests:** 96 Node-Tests und 207 Browser-Tests.
- **SQL 6–10 und C++ 6–10 vollständig** (`data/sql-lektionen-06-10.js`, `data/cpp-lektionen-06-10.js`)
  - SQL: ORDER BY/LIMIT, DISTINCT/CASE, Aggregatfunktionen, GROUP BY, HAVING – Phase 1 komplett, Phase 2 bis auf SQL 11–12. Erwartete Ergebnisse mit SQLite nachgerechnet.
  - C++: `&&`/`||`/`switch`, `while`, `for`, eigene Funktionen, Parameter und Referenzen – Phase 1 komplett.
  - Selbsttest: Funktionsdefinitionen in Quiz-Antworten werden vor `main` übersetzt; Fehlerbeispiele ohne Compilermeldung tragen `still: true`.
  - **Tests:** 106 Node-Tests und 237 Browser-Tests. Der C++-Teil des Selbsttests dauert jetzt einige Minuten, weil Endlosschleifen-Beispiele bis zum Zeitlimit laufen.
- **SQL 11–15 und C++ 11–15 vollständig** (`data/sql-lektionen-11-15.js`, `data/cpp-lektionen-11-15.js`)
  - SQL: Text- und Datumsfunktionen, Boss-Aufgabe Shop-Bericht (drei Abfragen, geprüft mit `sqlErgebnis` und `nr`), Schlüssel, JOIN, LEFT JOIN – Phase 2 komplett.
  - C++: Arrays, `std::vector`, `std::string`, Algorithmen, `std::map`.
  - **Tests:** 116 Node-Tests und 267 Browser-Tests (der C++-Teil dauert etwa 15 Minuten).

- **Vorschläge beim Tippen** (04.11.2026): Autovervollständigung in allen Editoren (HTML, CSS, JS, Python, SQL, C++) mit Tab-Übernahme und Sprungmarken; eigene Variablennamen und Tabellen/Spalten der Beispieldatenbank; abschaltbar in den Einstellungen. 127 Node-Tests.
- **„?" an jedem Vorschlag** (06.11.2026): Erklärung in einfachen Worten plus Vorschau des eingefügten Codes; 342 eingebaute Vorschläge mit eigener Erklärung (`js/vorschlaege-erklaerungen.js`), Strg+Leertaste, Touch-freundlich. 130 Node-Tests. Offen: auf einem echten Handy/Tablet testen (bisher nur in der Handy-Ansicht im Browser).

## Offen (Vorschlag für die Reihenfolge)

1. **C++ 16–20:** Gültigkeitsbereiche/`const`/`auto`, Speicher, Zeiger, Zeiger und Arrays, dynamischer Speicher.
2. **SQL 16–20:** mehrere JOINs, Unterabfragen, INSERT, UPDATE/DELETE, CREATE TABLE.
3. **Python 16–20 (Phase 3 „Funktionen und Fehler"):** gleiches Format wie `python-lektionen-11-15.js`.
4. **Python-Projekt „Zahlenraten"** mit prüfbaren Meilensteinen. Dazu muss `js/views/projekte.js` Python-Prüfungen asynchron ausführen, analog zu `CA.lessonTools.pruefen`.
5. **Web 21–25:** Transitions, Keyframe-Animationen, Responsive Design, Media Queries, DevTools.
6. **Fehlerwerkstatt um Python-Fehler erweitern:** fehlender Doppelpunkt, falsche Einrückung, `=` statt `==`, Text + Zahl.
7. **Lernkarten:** Begriffe aus allen Lektionen als Karteikarten mit Wiederholung.
8. **Optional:** Pyodide lokal mitliefern, damit Python auch offline läuft. Dafür braucht es einen lokalen Server, weil WebAssembly nicht per `file://` geladen werden kann.

## Hinweise

- **Zum Testen:** lokalen Server mit `npm start` starten (http://localhost:5173), Selbsttest unter `/tests/selbsttest.html`.
- **Neue Lektionen:** Dateien in `index.html`, `tests/laden.js` und `tests/selbsttest.html` eintragen.
- **C++ testen:** Der Selbsttest übersetzt alle C++-Lösungen mit dem echten Compiler; beim ersten Lauf werden etwa 22 MB geladen.
- **Ladezeit von Python:** Bei langsamer Verbindung kann der erste Start bis zu einer Minute dauern (am 29.10. gemessen: 40–80 s statt sonst 2 s). Das Labor weist darauf hin.
