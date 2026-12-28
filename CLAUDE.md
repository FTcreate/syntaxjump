# SyntaxJump – Übergabe für Claude

Diese Datei hält Claude auf allen Rechnern auf demselben Stand. **Sie ist öffentlich** (das Repo ist öffentlich): keine Zugangsdaten, keine privaten Angaben.

Stand: 28.12.2026

## Was das ist

Kostenlose Lern-App für Programmieranfänger, vor allem junge Menschen: HTML/CSS/JavaScript, Python, SQL und C++. Eine Lektion dauert etwa 30 Minuten, eigener Code läuft sofort im Browser. Oberfläche und alle fertigen Lektionen gibt es auf Deutsch und Englisch.

- Live: https://syntaxjump.itermo-solutions.de
- Anbieter: Itermo Solutions. Alle Rechte vorbehalten (`LICENSE`), das ist kein Open-Source-Projekt.
- Technik: reine Browser-App aus klassischen Skripten, die sich an `globalThis.CA` hängen. Kein Framework, kein Build-Schritt, keine Abhängigkeiten, kein Server, keine Konten.

## Arbeiten auf zwei Rechnern

1. Vor dem Arbeiten: `git pull`
2. Nach dem Arbeiten: committen und pushen, sonst fehlt der Stand auf dem anderen Rechner.
3. Nicht auf beiden Rechnern gleichzeitig an denselben Dateien arbeiten.
4. Den Klon nicht in einen OneDrive-Ordner legen.
5. Ändert sich der Projektstand, die Abschnitte „Aktueller Stand“ und „Nächste Schritte“ hier im selben Commit anpassen.

`main` ist der veröffentlichbare Stand. Halbfertiges gehört in einen eigenen Branch.

## Befehle

| Zweck | Befehl |
|---|---|
| Tests (Node, unter 1 Sekunde) | `npm test` |
| Lokal starten | `npm start`, dann http://localhost:5173 |
| Browser-Selbsttest | `npm start`, dann http://localhost:5173/tests/selbsttest.html |
| Veröffentlichen | `npx wrangler deploy` (nur nach ausdrücklicher Freigabe) |

- Es gibt nichts zu installieren. Die GitHub-Prüfung nutzt Node 22.
- Der Browser-Selbsttest braucht Internet. Sein C++-Teil dauert etwa 15 Minuten, weil jede Lösung wirklich übersetzt wird.
- Nach Änderungen an Lektionen, Prüfungen oder den Laufzeiten (`js/python.js`, `js/sql.js`, `js/cpp.js`) reicht `npm test` nicht, dann auch den Selbsttest ausführen.

## Veröffentlichung

- Gehostet wird bei Cloudflare als Worker mit statischen Dateien (`wrangler.jsonc`, Header in `_headers`).
- `.github/workflows/veroeffentlichen.yml` testet jeden Push auf `main` und soll danach hochladen. **Das Hochladen ist noch nicht aktiv:** Im Lauf vom 20.12.2026 fehlte das Secret, es wurde nur getestet. Bis es hinterlegt ist, wird von Hand veröffentlicht.
- Nötige Werte im GitHub-Repo (hier nur die Namen): Secret `CLOUDFLARE_API_TOKEN`, Variable `CLOUDFLARE_ACCOUNT_ID`.
- Sobald das Token hinterlegt ist, geht jeder Push auf `main` mit grünen Tests live.
- Hochgeladen wird der ganze Ordner außer den Einträgen in `.assetsignore`. Neue interne Dateien dort eintragen.

## Regeln, die leicht kaputtgehen

- **Speicherschlüssel `coding-akademie.state` in `js/store.js` nie ändern.** Er ist bewusst unabhängig vom App-Namen, daran hängt der Fortschritt aller Lernenden. Ändert sich das Datenformat: `SCHEMA_VERSION` erhöhen und eine Migration schreiben.
- **Neue Datendateien überall eintragen:** deutsche Daten und Prüfvarianten in `index.html`, `tests/laden.js` und `tests/selbsttest.html`, Dateien aus `data/en/` nur in den ersten beiden. In `index.html` zählt die Reihenfolge: Lektionen nach der Lernpfad-Datei ihres Bereichs.
- **Sichtbare Texte immer in `t('…')`** und in `js/sprache-en.js` übersetzen. Der deutsche Text ist der Schlüssel: Wer ihn ändert, muss auch das Wörterbuch ändern.
- **Neue Lektionen gleich zweisprachig:** deutsche Daten in `data/`, englische Fassung in `data/en/`, bei Bedarf Prüfvarianten in `data/*-pruefungen-en.js`. Der englische Code braucht gleich viele Zeilen wie der deutsche.
- **IDs nicht ändern** (`l01`, `py01`, `sq01`, `cp01` …). Fortschritt, Prüfungen und Übersetzungen hängen daran.
- **Sandbox nicht lockern:** kein `allow-same-origin`, keine weiteren Netzwerkziele in der Content-Security-Policy.
- **C++ ohne Exceptions:** übersetzt wird mit `-std=c++20 -fno-exceptions -Wall`, `try`/`catch` geht nicht.
- **SQL-Ergebnisse** vor dem Eintragen mit echtem SQLite nachrechnen.

## Stil

- Code-Bezeichner, Kommentare, Doku und Commit-Texte sind deutsch.
- Lerntexte: per Du, einfache Worte, ermutigend. Pausen und genutzte Hilfe werden nie bestraft.
- Keine neuen Abhängigkeiten und kein Build-Schritt ohne Rücksprache.

## Entstehung

| Wann | Was |
|---|---|
| bis 30.10.2026 | Grundgerüst mit Web 1–20 sowie Python, SQL und C++ je 1–15. Erste öffentliche Version auf GitHub Pages. |
| 04.–06.11. | Vorschläge beim Tippen in allen Editoren, mit „?“-Erklärung an jedem Vorschlag |
| 09.–11.11. | Englisch in drei Phasen: Oberfläche, Lernpfade und Projekte, dann alle 65 fertigen Lektionen |
| 17.12. | Eigene Adresse `syntaxjump.itermo-solutions.de`, zunächst über Netlify |
| 20.12. | Umzug zu Cloudflare (kostenloser Tarif). Vorbehalt gegen KI-Training in `LICENSE`, `robots.txt` und Headern. Workflow zum Veröffentlichen angelegt. |

## Entscheidungen und Gründe

- **Echte Werkzeuge im Browser statt Server:** Pyodide 0.27.7, sql.js 1.10.3 und @yowasp/clang 21.1.4-3 laufen in Web Workern in der Sandbox. So braucht es weder Installation noch Konto, und der Code der Lernenden bleibt bei ihnen.
- **Fortschritt nur im `localStorage`,** mit Backup, Export und Import. Kein Tracking.
- **Deutsch bleibt die Quelle, Englisch wird über die ID eingeblendet.** Prüflogik gibt es nur einmal, gespeicherte Stände bleiben gültig.
- **Verworfen:** GitHub Pages und Netlify als Hosting. `netlify.toml` gibt es nicht mehr, nicht wieder anlegen.

## Aktueller Stand

- Die Live-Seite entspricht dem Commit `f804bbf` vom 20.12.2026 (am 28.12. an sieben Dateien stichprobenartig verglichen).
- 147 von 147 Node-Tests bestehen. Der Browser-Selbsttest hat laut Doku 267 Tests und wurde am 28.12. nicht ausgeführt.

| Bereich | Fertig | Geplant |
|---|---|---|
| Web | 20 | 90 |
| Python | 15 | 30 |
| SQL | 15 | 24 |
| C++ | 15 | 30 |

Halbfertig oder offen:

- Von 36 beschriebenen Projekten sind nur drei prüfbar, alle im Bereich Web (Profilseite, Sonnensystem, Boss-Aufgabe Phase 1).
- Die Vorschläge beim Tippen wurden noch nicht auf einem echten Handy oder Tablet getestet.
- Ein deutscher Stand im SQL-Labor läuft nach dem Umschalten auf Englisch nicht, weil die Tabellen dort anders heißen. „Zurücksetzen“ hilft.
- Das Übersetzungswerkzeug `Uebersetzung-Werkzeug/`, das `ENTWICKLUNG.md` erwähnt, liegt **nicht im Repo**, sondern lokal im OneDrive-Projektordner.
- Veraltete Angaben: `ENTWICKLUNG.md` nennt 138 statt 147 Tests, und laut `README.md` werden die Lektionen noch übersetzt.

## Nächste Schritte

Reihenfolge und Details stehen in `NAECHSTE_SCHRITTE.md` unter „Offen“. Die ersten drei:

1. C++ 16–20: Gültigkeitsbereiche, `const` und `auto`, Speicher, Zeiger, dynamischer Speicher
2. SQL 16–20: mehrere JOINs, Unterabfragen, INSERT, UPDATE/DELETE, CREATE TABLE
3. Python 16–20: Funktionen und Fehler

## Wo mehr steht

- `ENTWICKLUNG.md`: Ordnerstruktur, Lektionsformat, Prüfungstypen, Übersetzung, Sicherheit. **Vor Änderungen an Lektionen oder Übersetzungen lesen.**
- `NAECHSTE_SCHRITTE.md`: Verlauf im Detail und Liste der offenen Punkte
- `README.md`: Beschreibung für Lernende
