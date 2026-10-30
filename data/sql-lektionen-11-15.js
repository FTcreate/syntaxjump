/* Lernbereich SQL – Lektionen 11 bis 15 (ausgearbeitet)
   Text- und Datumsfunktionen, Boss-Aufgabe, Schlüssel, JOIN und LEFT JOIN – mit der Beispieldatenbank „spieleshop".
   Erwartete Ergebnisse wurden mit SQLite nachgerechnet. sqlErgebnis mit nr prüft die nr-te Ergebnistabelle. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── SQL 11
  {
    id: 'sq11', nr: 11, phase: 202, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Mit Texten und Daten arbeiten',
    ziel: 'Du bearbeitest Texte mit `UPPER`, `LOWER`, `LENGTH`, `SUBSTR` und `||` und wertest Datumsangaben mit `strftime` aus – zum Beispiel nach Monat.',
    warum: '„Umsatz pro Monat", „Neukunden pro Jahr", „E-Mail-Adressen in Kleinbuchstaben": In echten Daten müssen Texte oft vereinheitlicht und Datumswerte zerlegt werden. Wer das in SQL kann, braucht für viele Berichte keine Tabellenkalkulation mehr.',
    bezug: 'Mit `GROUP BY` aus SQL 9 gruppierst du jetzt nicht nach einer vorhandenen Spalte, sondern nach einem **berechneten** Wert – dem Monat eines Datums.',
    erklaerung: [
      {
        titel: 'Textfunktionen',
        text: '- `UPPER(text)` / `LOWER(text)` – alles groß / klein\n- `LENGTH(text)` – Anzahl der Zeichen\n- `SUBSTR(text, start, laenge)` – ein Teil des Textes; gezählt wird **ab 1**\n- `TRIM(text)` – Leerzeichen am Rand entfernen\n- `a || b` – Texte verbinden (kennst du aus SQL 2)',
        code: `SELECT name,
       LOWER(name) || '@spieleshop.test' AS mail
FROM kunden
WHERE stadt = 'Köln';`,
        sprache: 'sql',
      },
      {
        titel: 'Datumswerte in SQLite',
        text: 'SQLite speichert Datumsangaben meist als Text im Format `JJJJ-MM-TT`, z. B. `2024-03-22`. Dieses Format hat zwei Vorteile: Es lässt sich alphabetisch richtig sortieren und mit `<` und `>` vergleichen.\n\nMit `strftime(format, datum)` holst du Teile heraus:\n\n- `strftime(\'%Y\', datum)` – Jahr: `2024`\n- `strftime(\'%m\', datum)` – Monat: `03`\n- `strftime(\'%Y-%m\', datum)` – Jahr und Monat: `2024-03`',
        analogie: 'Ein Datum ist wie eine **Hausnummer mit Straße und Ort**: `strftime` schneidet genau den Teil heraus, nach dem du sortieren oder gruppieren willst.',
        achtung: 'Andere Datenbanken haben eigene Datumsfunktionen (`EXTRACT`, `DATE_FORMAT`, `TO_CHAR` …). Das Prinzip ist gleich, nur die Namen unterscheiden sich.',
      },
      {
        titel: 'Gruppieren nach berechneten Werten',
        text: 'Gibst du einem berechneten Wert einen Alias, kannst du in SQLite danach gruppieren und sortieren:\n\n`GROUP BY monat ORDER BY monat`\n\nSo entsteht aus vielen einzelnen Bestellungen eine Zeile pro Monat.',
      },
    ],
    andersErklaert: 'Stell dir einen **Stapel Kassenbons** vor, auf jedem steht ein Datum. Für den Monatsbericht legst du die Bons in Fächer: ein Fach für Januar, eins für Februar … Dafür schaust du nur auf Jahr und Monat – der Tag ist egal. Genau das macht `strftime(\'%Y-%m\', datum)`.\n\nDann zählst du jedes Fach – das ist `GROUP BY` mit `COUNT(*)`.',
    beispiele: [
      {
        titel: 'Lange Titel kürzen',
        sprache: 'sql',
        code: `SELECT UPPER(titel) AS gross,
       LENGTH(titel) AS laenge,
       SUBSTR(titel, 1, 3) AS kurz
FROM spiele
WHERE LENGTH(titel) > 12;`,
        zeilen: {
          1: 'Der Titel in Großbuchstaben.',
          2: 'Die Anzahl der Zeichen – Leerzeichen zählen mit.',
          3: 'Die ersten drei Zeichen: Start bei Position **1**, Länge 3.',
          5: 'Funktionen dürfen auch in `WHERE` stehen: nur Titel mit mehr als 12 Zeichen.',
        },
        variante: {
          titel: 'Variante: Start bei 0',
          code: `SELECT UPPER(titel) AS gross,
       LENGTH(titel) AS laenge,
       SUBSTR(titel, 0, 3) AS kurz
FROM spiele
WHERE LENGTH(titel) > 12;`,
          erklaerung: 'Mit Start 0 liefert SQLite nur **zwei** Zeichen (`St` statt `Ste`), weil Position 0 vor dem ersten Zeichen liegt. In SQL wird ab 1 gezählt – anders als bei Listen in Python oder Arrays in C++.',
        },
        fehler: [
          { titel: 'Datum in falschem Format', code: `SELECT strftime('%m', '22.03.2024') AS monat;`, erklaerung: 'Mit deutschem Format `TT.MM.JJJJ` kann `strftime` nichts anfangen und liefert `NULL`. SQLite erwartet `JJJJ-MM-TT`.' },
          { titel: '+ statt ||', code: `SELECT titel + ' (neu)' AS anzeige
FROM spiele;`, erklaerung: 'In SQLite rechnet `+` mit Zahlen: Aus Texten wird dabei 0 – das Ergebnis ist überall `0`. Texte verbindet man mit `||`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Monatsbericht',
      dateien: ['sql'],
      text: 'Erstelle einen Bericht über die Bestellungen **pro Monat**:\n\n- `monat` – Jahr und Monat im Format `2024-03`\n- `bestellungen` – Anzahl der Bestellungen\n- `artikel` – Summe der bestellten Menge\n\nSortiere chronologisch, den ältesten Monat zuerst.',
      anforderungen: [
        'Der Monat wird aus `datum` berechnet, z. B. mit `strftime(\'%Y-%m\', datum)`.',
        'Gruppiert wird nach diesem berechneten Monat.',
        'Spalten: `monat`, `bestellungen`, `artikel`; sortiert nach `monat`.',
      ],
      erlaubt: ['`strftime`, `SUBSTR`', '`GROUP BY`, `COUNT`, `SUM`, `ORDER BY`'],
      start: { sql: `-- Bestellungen und Artikel pro Monat
SELECT datum, menge
FROM bestellungen;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\b(strftime|substr)\\s*\\(', label: 'Der Monat wird mit `strftime` (oder `SUBSTR`) berechnet' },
        { typ: 'sqlSrc', muster: '\\bGROUP\\s+BY\\b', label: 'Verwendet `GROUP BY`' },
        { typ: 'sqlErgebnis', spalten: ['monat', 'bestellungen', 'artikel'], zeilen: [], nurSpalten: true, label: 'Spalten `monat`, `bestellungen`, `artikel`' },
        { typ: 'sqlErgebnis', zeilen: [
          ['2024-01', 1, 1], ['2024-02', 3, 3], ['2024-03', 2, 3], ['2024-04', 3, 3],
          ['2024-05', 1, 1], ['2024-06', 2, 4], ['2024-07', 2, 2], ['2024-08', 1, 2],
        ], label: 'Acht Monate von 2024-01 bis 2024-08 mit den richtigen Zahlen, chronologisch' },
      ],
      hilfen: [
        'Du brauchst zuerst einen Wert, der für alle Bestellungen desselben Monats gleich ist – also das Datum ohne den Tag. Danach ist es eine ganz normale Gruppierung wie in SQL 9.',
        '`strftime(\'%Y-%m\', datum) AS monat`, dazu `COUNT(*) AS bestellungen` und `SUM(menge) AS artikel`, dann `GROUP BY monat ORDER BY monat`.',
        { text: 'Skelett:', code: `SELECT strftime('___', datum) AS monat,
       ___ AS bestellungen,
       ___ AS artikel
FROM bestellungen
GROUP BY ___
ORDER BY ___;` },
        { text: 'Ein vergleichbares Beispiel – **Kunden pro Anmeldejahr**:', code: `SELECT strftime('%Y', seit) AS jahr,
       COUNT(*) AS neue_kunden
FROM kunden
GROUP BY jahr
ORDER BY jahr;`, erklaerung: '`strftime(\'%Y\', …)` holt das Jahr aus dem Datum. Danach wird nach diesem berechneten Wert gruppiert, gezählt und sortiert.' },
      ],
      loesung: {
        sql: `-- Bestellungen und Artikel pro Monat
SELECT strftime('%Y-%m', datum) AS monat,
       COUNT(*) AS bestellungen,
       SUM(menge) AS artikel
FROM bestellungen
GROUP BY monat
ORDER BY monat;`,
        erklaerung: '`strftime(\'%Y-%m\', datum)` macht aus `2024-03-22` den Wert `2024-03`. Alle Bestellungen eines Monats haben so denselben Wert und landen in derselben Gruppe. Weil das Format mit dem Jahr beginnt, sortiert `ORDER BY monat` automatisch chronologisch. `COUNT(*)` zählt die Bestellungen, `SUM(menge)` die Artikel – im Juni sind es 2 Bestellungen mit zusammen 4 Artikeln.',
      },
    },
    zusatzaufgabe: {
      titel: 'Kurznamen',
      text: 'Gib für jede Kundin und jeden Kunden ein Kürzel aus den ersten zwei Buchstaben des Namens in Großbuchstaben und der Stadt aus, z. B. `MI-Hamburg`.',
      start: { sql: `SELECT name, stadt
FROM kunden;
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was liefert `SUBSTR(\'Spieleshop\', 1, 6)`?', optionen: ["`'Spiele'`", "`'pielesh'`", "`'Spiel'`", "`'shop'`"], richtig: 0,
        erklaerung: 'Start bei Position 1 (dem S), sechs Zeichen lang.' },
      { typ: 'mc', frage: 'Welcher Ausdruck macht aus `2024-07-19` den Wert `2024-07`?', optionen: ["`strftime('%Y-%m', datum)`", "`strftime('%m', datum)`", "`UPPER(datum)`", "`LENGTH(datum)`"], richtig: 0,
        erklaerung: '`%Y` ist das Jahr, `%m` der Monat. Nur Monat allein würde Monate verschiedener Jahre zusammenwerfen.' },
      { typ: 'mc', frage: 'Warum wird ein Datum in Datenbanken oft als `JJJJ-MM-TT` gespeichert?', optionen: ['Weil es kürzer ist', 'Weil es sich als Text richtig sortieren und vergleichen lässt', 'Weil Deutsch nicht erlaubt ist', 'Weil sonst SUBSTR nicht funktioniert'], richtig: 1,
        erklaerung: 'Vom Größten (Jahr) zum Kleinsten (Tag) – so stimmt die alphabetische Reihenfolge mit der zeitlichen überein.' },
      { typ: 'text', frage: 'Warum sollte man beim Gruppieren nach Monat das Jahr mit einbeziehen?',
        muster: 'Weil sonst gleiche Monate verschiedener Jahre zusammengeworfen werden: Bestellungen aus März 2024 und März 2025 landen dann in derselben Gruppe „03". Das ergibt falsche Zahlen, sobald die Daten über mehr als ein Jahr gehen. Mit Jahr und Monat (2024-03) bleibt jeder Monat eindeutig.' },
      { typ: 'code', art: 'Praxis', frage: 'Gib alle Spieltitel in Großbuchstaben aus. Die Spalte soll `titel_gross` heißen.', sprache: 'sql', pruefen: ['SELECT\\s+UPPER\\s*\\(\\s*titel\\s*\\)\\s+AS\\s+titel_gross', 'FROM\\s+spiele'], muster: 'SELECT UPPER(titel) AS titel_gross FROM spiele;',
        erklaerung: 'UPPER wandelt in Großbuchstaben um, AS benennt die Spalte.', tipp: 'UPPER(…) AS …' },
    ],
    abschluss: {
      gelernt: ['`UPPER`, `LOWER`, `LENGTH`, `SUBSTR`, `TRIM` und `||` bearbeiten Texte.', '`SUBSTR` zählt ab 1.', 'Datumswerte im Format `JJJJ-MM-TT`; `strftime` holt Jahr, Monat oder Tag heraus.', 'Nach berechneten Werten lässt sich gruppieren und sortieren.'],
      begriffe: [
        { begriff: 'Textfunktion', erklaerung: 'Funktion, die einen Text verändert oder untersucht.' },
        { begriff: 'strftime', erklaerung: 'SQLite-Funktion, die Teile eines Datums als Text liefert.' },
        { begriff: 'ISO-Datum', erklaerung: 'Das Format JJJJ-MM-TT, international genormt.' },
      ],
      wiederholen: ['Erklären, warum `ORDER BY monat` hier automatisch chronologisch sortiert.'],
      bonus: 'Finde den Monat mit den **meisten Artikeln**. Kombiniere dafür den Monatsbericht mit `ORDER BY` und `LIMIT`.',
      vorschau: 'In **SQL 12** wartet die **Boss-Aufgabe**: Ein Shop-Bericht aus drei Abfragen – mit allem aus Phase 1 und 2, aber ohne Vorlage.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 12 (Boss)
  {
    id: 'sq12', nr: 12, phase: 202, track: 'sql', datenbank: 'spieleshop', dauer: 45,
    titel: 'Boss-Aufgabe: Shop-Bericht',
    ziel: 'Du beantwortest drei Fragen der Shop-Leitung mit je einer eigenen Abfrage – mit allem aus Phase 1 und 2: Filtern, Sortieren, `CASE`, Gruppieren und `HAVING`.',
    warum: 'Im Berufsalltag kommen keine fertigen Aufgaben mit Lückentext, sondern Fragen in normaler Sprache: „Wo sitzen unsere Kunden?" Diese Fragen in Abfragen zu übersetzen und das Ergebnis zu prüfen, ist die eigentliche Fähigkeit – und genau die übst du hier.',
    bezug: 'Diese Lektion bringt nichts Neues, sondern kombiniert SQL 1–11. Wenn du hängst, schau in die Lektion, aus der das Werkzeug stammt.',
    erklaerung: [
      {
        titel: 'Von der Frage zur Abfrage',
        text: 'Gehe bei jeder Frage dieselben Schritte durch:\n\n1. **Welche Tabelle** enthält die Antwort? → `FROM`\n2. **Welche Zeilen** zählen? → `WHERE`\n3. **Pro was** wird ausgewertet? → `GROUP BY`\n4. **Welche Gruppen** bleiben? → `HAVING`\n5. **Was** soll im Ergebnis stehen? → `SELECT`\n6. **In welcher Reihenfolge**, wie viele? → `ORDER BY`, `LIMIT`\n\nNicht jede Frage braucht alle Schritte.',
        analogie: 'Das ist wie ein **Rezept rückwärts lesen**: Du weißt, wie das fertige Gericht aussehen soll, und überlegst, welche Zutaten und Schritte dafür nötig sind.',
      },
      {
        titel: 'Ergebnisse prüfen',
        text: 'Eine Abfrage ohne Fehlermeldung ist noch keine richtige Abfrage. Prüfe jedes Ergebnis mit einer **Stichprobe**: Schau mit „Datenbank ansehen" nach, ob eine Zahl stimmt. Zähle bei kleinen Tabellen von Hand nach. Achte besonders auf Grenzwerte und `NULL`.',
        achtung: 'In dieser Aufgabe prüft die App **jede** deiner drei Ergebnistabellen einzeln. Die Reihenfolge der Abfragen zählt: erst Frage 1, dann 2, dann 3.',
      },
    ],
    andersErklaert: 'Stell dir vor, du bist **Praktikantin oder Praktikant in einem Spieleshop**, und die Chefin legt dir einen Zettel mit drei Fragen hin. Niemand sagt dir, welche Befehle du brauchst – aber du hast in den letzten Lektionen jeden einzelnen Befehl schon benutzt.\n\nDer Trick: Jede Frage einzeln angehen, jede Abfrage einzeln ausführen und ansehen, erst dann die nächste. Wer alle drei auf einmal schreibt und erst am Ende testet, sucht Fehler an drei Stellen gleichzeitig.',
    beispiele: [
      {
        titel: 'Ein Bericht aus zwei Abfragen',
        sprache: 'sql',
        code: `-- Frage A: Welche Genres haben eine Durchschnittsbewertung ab 4.0?
SELECT genre, ROUND(AVG(bewertung), 2) AS schnitt
FROM spiele
GROUP BY genre
HAVING AVG(bewertung) >= 4.0
ORDER BY schnitt DESC;

-- Frage B: Welche drei Kunden sind am längsten dabei?
SELECT name, seit
FROM kunden
ORDER BY seit
LIMIT 3;`,
        zeilen: {
          1: 'Die Frage als Kommentar über der Abfrage – so bleibt der Bericht verständlich.',
          5: 'Gruppen filtern: `HAVING` aus SQL 10.',
          8: 'Jede Abfrage endet mit einem Semikolon – im Labor erscheint für jede eine eigene Ergebnistabelle.',
          11: 'Datumstexte im Format JJJJ-MM-TT sortieren chronologisch (SQL 11).',
        },
        variante: {
          titel: 'Variante: Semikolon vergessen',
          code: `-- Frage A: Welche Genres haben eine Durchschnittsbewertung ab 4.0?
SELECT genre, ROUND(AVG(bewertung), 2) AS schnitt
FROM spiele
GROUP BY genre
HAVING AVG(bewertung) >= 4.0
ORDER BY schnitt DESC

-- Frage B: Welche drei Kunden sind am längsten dabei?
SELECT name, seit
FROM kunden
ORDER BY seit
LIMIT 3;`,
          erklaerung: 'Ohne Semikolon nach der ersten Abfrage liest SQL beide als **eine** Anweisung und meldet einen Syntaxfehler beim zweiten `SELECT`.',
        },
        fehler: [
          { titel: 'Nach COUNT ohne Klammern sortiert', code: `SELECT genre, COUNT(*) AS anzahl
FROM spiele
GROUP BY genre
ORDER BY COUNT;`, erklaerung: '`COUNT` allein ist keine Spalte. Sortiert wird nach dem Alias (`ORDER BY anzahl`) oder nach dem vollständigen Ausdruck (`ORDER BY COUNT(*)`).' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Shop-Bericht',
      dateien: ['sql'],
      text: 'Die Shop-Leitung hat drei Fragen. Beantworte sie mit **drei Abfragen in dieser Reihenfolge**:\n\n**Frage 1 – Wo sitzt die Kundschaft?** Zeige alle Städte mit **mindestens zwei** Kundinnen und Kunden: Spalten `stadt` und `kunden`. Sortiert nach `kunden` absteigend, bei Gleichstand nach `stadt` aufsteigend.\n\n**Frage 2 – Was ist zuletzt passiert?** Zeige die **drei neuesten** Bestellungen: Spalten `id`, `datum`, `menge`. Die neueste zuerst; bei gleichem Datum die höhere `id` zuerst.\n\n**Frage 3 – Wie ist das Sortiment aufgestellt?** Zeige, wie viele Spiele es in jeder Preisklasse gibt: Spalten `klasse` und `anzahl`. Klassen wie in SQL 7: `gratis` (0), `günstig` (unter 15), `mittel` (unter 40), `teuer`. Sortiert nach `anzahl` absteigend.',
      anforderungen: [
        'Drei Abfragen, jede mit Semikolon, in der Reihenfolge der Fragen.',
        'Frage 1 nutzt `GROUP BY` und `HAVING`.',
        'Frage 2 nutzt `ORDER BY` mit zwei Spalten und `LIMIT`.',
        'Frage 3 gruppiert nach einem `CASE`-Ausdruck.',
      ],
      erlaubt: ['Alles aus SQL 1–11'],
      start: { sql: `-- Frage 1: Städte mit mindestens zwei Kunden

-- Frage 2: Die drei neuesten Bestellungen

-- Frage 3: Spiele pro Preisklasse
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bHAVING\\b', label: 'Frage 1 verwendet `HAVING`' },
        { typ: 'sqlSrc', muster: '\\bLIMIT\\s+3\\b', label: 'Frage 2 verwendet `LIMIT 3`' },
        { typ: 'sqlSrc', muster: '\\bCASE\\b[\\s\\S]+\\bEND\\b', label: 'Frage 3 verwendet `CASE`' },
        { typ: 'sqlErgebnis', nr: 1, spalten: ['stadt', 'kunden'], zeilen: [['Berlin', 2], ['Hamburg', 2], ['Köln', 2]], label: 'Frage 1: Berlin, Hamburg und Köln mit je 2 Kunden' },
        { typ: 'sqlErgebnis', nr: 2, spalten: ['id', 'datum', 'menge'], zeilen: [[15, '2024-08-03', 2], [14, '2024-07-19', 1], [13, '2024-07-01', 1]], label: 'Frage 2: Bestellungen 15, 14 und 13 – die neueste zuerst' },
        { typ: 'sqlErgebnis', nr: 3, spalten: ['klasse', 'anzahl'], zeilen: [['mittel', 5], ['günstig', 4], ['teuer', 2], ['gratis', 1]], label: 'Frage 3: mittel 5, günstig 4, teuer 2, gratis 1' },
      ],
      hilfen: [
        'Nimm dir die Fragen einzeln vor und führe nach jeder Abfrage aus. Frage 1 ist eine Gruppierung mit Filter auf Gruppen, Frage 2 eine sortierte Top-Liste, Frage 3 eine Gruppierung nach einem berechneten Wert.',
        'Frage 1: `GROUP BY stadt HAVING COUNT(*) >= 2 ORDER BY kunden DESC, stadt`. Frage 2: `ORDER BY datum DESC, id DESC LIMIT 3`. Frage 3: den `CASE`-Ausdruck aus SQL 7 mit `AS klasse` benennen, dann `GROUP BY klasse` und `COUNT(*) AS anzahl`.',
        { text: 'Skelett:', code: `SELECT stadt, COUNT(*) AS kunden
FROM kunden
GROUP BY ___
HAVING ___
ORDER BY ___ DESC, ___;

SELECT id, datum, menge
FROM bestellungen
ORDER BY ___ DESC, ___ DESC
LIMIT ___;

SELECT CASE
         WHEN preis = 0 THEN 'gratis'
         WHEN ___ THEN 'günstig'
         WHEN ___ THEN 'mittel'
         ELSE 'teuer'
       END AS klasse,
       COUNT(*) AS anzahl
FROM spiele
GROUP BY ___
ORDER BY ___ DESC;` },
        { text: 'Ein vergleichbares Beispiel – **nach Altersgruppe gruppieren**:', code: `SELECT CASE
         WHEN alter_jahre < 18 THEN 'unter 18'
         ELSE 'ab 18'
       END AS gruppe,
       COUNT(*) AS anzahl
FROM kunden
GROUP BY gruppe
ORDER BY anzahl DESC;`, erklaerung: 'Ein `CASE`-Ausdruck bekommt einen Alias, und nach diesem Alias wird gruppiert. Genau so funktioniert Frage 3 – nur mit vier Preisklassen statt zwei Altersgruppen.' },
      ],
      loesung: {
        sql: `-- Frage 1: Städte mit mindestens zwei Kunden
SELECT stadt, COUNT(*) AS kunden
FROM kunden
GROUP BY stadt
HAVING COUNT(*) >= 2
ORDER BY kunden DESC, stadt;

-- Frage 2: Die drei neuesten Bestellungen
SELECT id, datum, menge
FROM bestellungen
ORDER BY datum DESC, id DESC
LIMIT 3;

-- Frage 3: Spiele pro Preisklasse
SELECT CASE
         WHEN preis = 0 THEN 'gratis'
         WHEN preis < 15 THEN 'günstig'
         WHEN preis < 40 THEN 'mittel'
         ELSE 'teuer'
       END AS klasse,
       COUNT(*) AS anzahl
FROM spiele
GROUP BY klasse
ORDER BY anzahl DESC;`,
        erklaerung: 'Frage 1 gruppiert nach Stadt und behält mit `HAVING` nur Gruppen mit mindestens zwei Zeilen; die zweite Sortierspalte legt die Reihenfolge der drei gleich großen Städte fest. Frage 2 sortiert nach Datum und bei Gleichstand nach id – so ist die Reihenfolge eindeutig. Frage 3 berechnet für jedes Spiel die Klasse, gruppiert nach diesem Alias und zählt. Jede Abfrage endet mit einem Semikolon, deshalb erscheinen drei Ergebnistabellen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Frage 4',
      text: 'Ergänze eine vierte Frage: Welcher Monat hatte die meisten Bestellungen? Gib nur diesen einen Monat mit der Anzahl aus.',
      start: { sql: `-- Frage 4: Stärkster Monat
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Mit welcher Klausel beginnst du gedanklich, wenn du eine Frage in eine Abfrage übersetzt?', optionen: ['`SELECT`', '`FROM` – welche Tabelle die Antwort enthält', '`ORDER BY`', '`LIMIT`'], richtig: 1,
        erklaerung: 'Erst klären, wo die Daten stehen. Was genau ausgegeben wird, entscheidet man am besten zum Schluss.' },
      { typ: 'mc', frage: 'Warum braucht Frage 2 eine zweite Sortierspalte?', optionen: ['Weil LIMIT sonst nicht funktioniert', 'Damit bei gleichem Datum die Reihenfolge eindeutig ist', 'Weil datum ein Text ist', 'Sie braucht keine'], richtig: 1,
        erklaerung: 'Haben zwei Zeilen dasselbe Datum, ist ihre Reihenfolge ohne zweite Spalte nicht garantiert – und damit auch nicht, welche Zeilen in den Top 3 landen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Die Abfrage läuft fehlerfrei, liefert aber Klassen, die es nicht geben sollte. Warum?', code: `SELECT CASE WHEN preis < 15 THEN 'günstig'
            WHEN preis = 0 THEN 'gratis'
            ELSE 'teuer' END AS klasse, COUNT(*)
FROM spiele GROUP BY klasse;`, sprache: 'sql', optionen: ['GROUP BY klasse ist nicht erlaubt', 'Die Bedingung für gratis wird nie erreicht, weil 0 schon unter 15 ist', 'COUNT braucht einen Alias', 'CASE darf nicht gruppiert werden'], richtig: 1,
        erklaerung: 'Die erste passende Bedingung gewinnt – das Gratisspiel landet bei „günstig". Die strengere Bedingung muss zuerst stehen.' },
      { typ: 'text', frage: 'Wie prüfst du, ob eine Abfrage, die ohne Fehler läuft, auch wirklich das richtige Ergebnis liefert?',
        muster: 'Ich mache Stichproben: Ich schaue mir einige Zeilen in den Originaltabellen an und rechne von Hand nach, ob die Zahl im Ergebnis stimmt. Ich prüfe Grenzfälle wie Gleichstände, Grenzwerte und NULL-Werte. Und ich überlege, ob die Anzahl der Ergebniszeilen plausibel ist – zum Beispiel, ob jede Gruppe vorkommt, die ich erwarte.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige die zwei Kunden, die am längsten dabei sind (Spalte `seit`), mit Name und Datum.', sprache: 'sql', pruefen: ['SELECT\\s+name\\s*,\\s*seit\\s+FROM\\s+kunden', 'ORDER\\s+BY\\s+seit(\\s+ASC)?', 'LIMIT\\s+2'], muster: 'SELECT name, seit FROM kunden ORDER BY seit LIMIT 2;',
        erklaerung: 'Aufsteigend sortiert steht das früheste Datum oben, LIMIT 2 behält die ersten zwei.', tipp: 'ORDER BY … LIMIT …' },
    ],
    abschluss: {
      gelernt: ['Fragen in Schritten übersetzen: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.', 'Mehrere Abfragen mit Semikolon trennen und einzeln testen.', 'Ergebnisse mit Stichproben prüfen – fehlerfrei heißt nicht richtig.', 'Bei Top-Listen mit Gleichständen eine zweite Sortierspalte angeben.'],
      begriffe: [
        { begriff: 'Bericht', erklaerung: 'Zusammenstellung mehrerer Auswertungen zu einem Thema.' },
        { begriff: 'Stichprobe', erklaerung: 'Einzelne Werte von Hand nachprüfen.' },
        { begriff: 'Eindeutige Sortierung', erklaerung: 'Sortierung, bei der jede Zeile einen festen Platz hat.' },
      ],
      wiederholen: ['Die sechs Schritte von der Frage zur Abfrage auswendig aufzählen.'],
      bonus: 'Formuliere selbst zwei weitere Fragen, die eine Shop-Leitung interessieren könnten, und beantworte sie mit Abfragen. Lass jemand anderen raten, welche Frage zu welcher Abfrage gehört.',
      vorschau: 'Mit **SQL 13** beginnt Phase 3: Du verstehst **Schlüssel** – wie die drei Tabellen des Shops miteinander zusammenhängen.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 13
  {
    id: 'sq13', nr: 13, phase: 203, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Schlüssel und Beziehungen',
    ziel: 'Du verstehst **Primärschlüssel** und **Fremdschlüssel**, liest Beziehungen zwischen Tabellen und findest zusammengehörige Daten über ihre ids.',
    warum: 'Fast keine echte Datenbank besteht aus einer einzigen Tabelle. Kunden, Bestellungen, Produkte, Rechnungen – alles liegt in eigenen Tabellen und ist über Schlüssel verbunden. Wer Schlüssel versteht, versteht den Aufbau jeder Datenbank.',
    bezug: 'Die Tabelle `bestellungen` hast du in SQL 8–11 schon ausgewertet. Ihre Spalten `kunde_id` und `spiel_id` sind genau die Schlüssel, um die es jetzt geht.',
    erklaerung: [
      {
        titel: 'Primärschlüssel',
        text: 'Jede Tabelle hat eine Spalte, die jede Zeile **eindeutig** kennzeichnet – den **Primärschlüssel** (`PRIMARY KEY`). Im Shop ist das jeweils `id`. Es gibt keine zwei Spiele mit derselben id, und die id ändert sich nie – auch wenn sich Titel oder Preis ändern.',
        analogie: 'Der Primärschlüssel ist wie eine **Ausweisnummer**: Zwei Menschen können gleich heißen, aber nie dieselbe Nummer haben.',
      },
      {
        titel: 'Fremdschlüssel',
        text: 'Eine Bestellung speichert nicht den Namen der Kundin und den Titel des Spiels, sondern nur deren ids: `kunde_id` und `spiel_id`. Diese Spalten heißen **Fremdschlüssel** – sie verweisen auf den Primärschlüssel einer anderen Tabelle.\n\n- `bestellungen.kunde_id` → `kunden.id`\n- `bestellungen.spiel_id` → `spiele.id`\n\nEine Kundin kann viele Bestellungen haben, jede Bestellung gehört aber zu genau einer Kundin. Das nennt man eine **Eins-zu-viele-Beziehung**.',
        code: `SELECT id, kunde_id, spiel_id, datum
FROM bestellungen
WHERE kunde_id = 1;`,
        sprache: 'sql',
      },
      {
        titel: 'Warum nicht alles in eine Tabelle?',
        text: 'Stünde der Name der Kundin in jeder Bestellung, müsste man ihn bei einem Umzug oder einer Namensänderung in vielen Zeilen ändern – und vergisst garantiert eine. Mit Schlüsseln steht jede Information **genau einmal** in der Datenbank.\n\nDie Datenbank schützt die Verweise außerdem: Eine Bestellung für einen Kunden, den es nicht gibt, wird abgelehnt.',
        achtung: 'Ein Fremdschlüssel ist nur eine Zahl. Was sie bedeutet, siehst du erst, wenn du in der anderen Tabelle nachschlägst – von Hand wie in dieser Lektion oder automatisch mit `JOIN` ab SQL 14.',
      },
    ],
    andersErklaert: 'Stell dir eine **Bibliothek** vor. Jedes Buch hat eine Inventarnummer, jedes Mitglied eine Ausweisnummer. Auf dem Ausleihzettel steht nicht „Harry Potter an Mila Schmidt, Musterstraße 4", sondern nur „Buch 1043 an Ausweis 17".\n\nWill man wissen, wer das Buch hat, schaut man im Mitgliederverzeichnis unter 17 nach. Zieht Mila um, ändert man die Adresse **einmal** im Verzeichnis – alle Ausleihzettel stimmen weiterhin. Die Nummern auf dem Zettel sind die Fremdschlüssel.',
    beispiele: [
      {
        titel: 'Eine Bestellung entschlüsseln',
        sprache: 'sql',
        code: `-- Bestellung 5: Wer hat was bestellt?
SELECT kunde_id, spiel_id FROM bestellungen WHERE id = 5;
SELECT name FROM kunden WHERE id = 3;
SELECT titel FROM spiele WHERE id = 9;`,
        zeilen: {
          2: 'Bestellung 5 verweist auf Kunde 3 und Spiel 9.',
          3: 'Nachschlagen im Kundenverzeichnis: Kunde 3 ist Aylin.',
          4: 'Nachschlagen im Sortiment: Spiel 9 ist Code Knacker.',
        },
        variante: {
          titel: 'Variante: Verweis auf nicht vorhandenen Kunden',
          code: `-- Eine Bestellung für Kunde 99 anlegen
INSERT INTO bestellungen (kunde_id, spiel_id, datum)
VALUES (99, 1, '2024-09-01');`,
          erklaerung: 'Kunde 99 gibt es nicht. Die Datenbank lehnt die Bestellung ab: `FOREIGN KEY constraint failed`. Fremdschlüssel verhindern so Bestellungen, die ins Leere zeigen.',
        },
        fehler: [
          { titel: 'Falsche Tabelle nach der id gefragt', code: `-- Wer ist Kunde 3?
SELECT titel FROM spiele WHERE id = 3;`, erklaerung: 'Kein Fehler, aber falsch: `kunde_id` verweist auf `kunden.id`, nicht auf `spiele.id`. Hier kommt das Spiel Turbo Liga heraus statt der Kundin Aylin. Jeder Fremdschlüssel gehört zu genau einer Tabelle.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Aylins Bestellungen',
      dateien: ['sql'],
      text: 'Finde alle Bestellungen der Kundin **Aylin** – in zwei Schritten:\n\n1. Frage in `kunden` ihre **id** und ihren **Namen** ab (Spalten `id`, `name`).\n2. Nutze diese id, um ihre Bestellungen aus `bestellungen` zu holen: Spalten `spiel_id`, `datum`, `menge`.',
      anforderungen: [
        'Zwei Abfragen, die erste findet die id über den Namen.',
        'Die zweite Abfrage filtert `bestellungen` über den Fremdschlüssel `kunde_id`.',
        'Spalten der zweiten Abfrage: `spiel_id`, `datum`, `menge`.',
      ],
      erlaubt: ['`SELECT`, `WHERE`', 'Zwei Abfragen mit Semikolon'],
      start: { sql: `-- 1. Aylins id herausfinden

-- 2. Ihre Bestellungen über kunde_id finden
` },
      checks: [
        { typ: 'sqlSrc', muster: "\\bname\\s*=\\s*'Aylin'", label: 'Die erste Abfrage sucht nach dem Namen `Aylin`' },
        { typ: 'sqlSrc', muster: '\\bkunde_id\\s*=\\s*3\\b', label: 'Die zweite Abfrage filtert mit `kunde_id = 3`' },
        { typ: 'sqlErgebnis', nr: 1, spalten: ['id', 'name'], zeilen: [[3, 'Aylin']], label: 'Abfrage 1: id 3, Aylin' },
        { typ: 'sqlErgebnis', nr: 2, spalten: ['spiel_id', 'datum', 'menge'], reihenfolge: false, zeilen: [[1, '2024-02-20', 1], [9, '2024-03-01', 2], [7, '2024-07-19', 1]], label: 'Abfrage 2: drei Bestellungen (Spiele 1, 9 und 7)' },
      ],
      hilfen: [
        'In `bestellungen` steht kein Name – nur eine Nummer. Welche Nummer gehört zu Aylin? Das verrät dir die Tabelle `kunden`.',
        'Abfrage 1: `SELECT id, name FROM kunden WHERE name = \'Aylin\';` liefert id 3. Abfrage 2: `SELECT spiel_id, datum, menge FROM bestellungen WHERE kunde_id = 3;`',
        { text: 'Skelett:', code: `SELECT id, name
FROM kunden
WHERE name = '___';

SELECT spiel_id, datum, menge
FROM bestellungen
WHERE ___ = ___;` },
        { text: 'Ein vergleichbares Beispiel – **Wer hat Kochchaos gekauft?**', code: `SELECT id, titel
FROM spiele
WHERE titel = 'Kochchaos';

SELECT kunde_id, datum
FROM bestellungen
WHERE spiel_id = 5;`, erklaerung: 'Erst die id über ein sprechendes Merkmal (den Titel) finden, dann mit dieser id im Fremdschlüssel `spiel_id` suchen.' },
      ],
      loesung: {
        sql: `-- 1. Aylins id herausfinden
SELECT id, name
FROM kunden
WHERE name = 'Aylin';

-- 2. Ihre Bestellungen über kunde_id finden
SELECT spiel_id, datum, menge
FROM bestellungen
WHERE kunde_id = 3;`,
        erklaerung: 'Die erste Abfrage übersetzt den Namen in den Primärschlüssel 3. Die zweite nutzt ihn, um im Fremdschlüssel `kunde_id` alle passenden Bestellungen zu finden. Genau diese zwei Schritte – nachschlagen und verbinden – erledigt ab SQL 14 ein einziger `JOIN`.',
      },
    },
    zusatzaufgabe: {
      titel: 'Spieltitel nachschlagen',
      text: 'Schlage für Aylins drei Bestellungen die Spieltitel nach – mit einer Abfrage auf `spiele` und `WHERE id IN (…)`.',
      start: { sql: `SELECT id, titel
FROM spiele;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was ist ein Primärschlüssel?', optionen: ['Die erste Spalte jeder Tabelle', 'Eine Spalte, die jede Zeile eindeutig kennzeichnet', 'Ein Passwort für die Datenbank', 'Eine Spalte mit Texten'], richtig: 1,
        erklaerung: 'Jeder Wert kommt nur einmal vor; so lässt sich jede Zeile eindeutig ansprechen.' },
      { typ: 'mc', frage: 'Worauf verweist `bestellungen.spiel_id`?', optionen: ['`bestellungen.id`', '`spiele.id`', '`kunden.id`', '`spiele.titel`'], richtig: 1,
        erklaerung: 'Ein Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was passiert bei `INSERT INTO bestellungen (kunde_id, spiel_id, datum) VALUES (42, 1, \'2024-09-01\');`, wenn es keinen Kunden 42 gibt?', optionen: ['Die Bestellung wird gespeichert', 'Die Datenbank legt Kunde 42 automatisch an', 'Die Datenbank lehnt die Bestellung ab', 'kunde_id wird auf NULL gesetzt'], richtig: 2,
        erklaerung: 'Der Fremdschlüssel verlangt einen vorhandenen Kunden: `FOREIGN KEY constraint failed`.' },
      { typ: 'text', frage: 'Warum speichert eine Bestellung nur die `kunde_id` und nicht den Namen und die Adresse der Kundin?',
        muster: 'Damit jede Information nur einmal gespeichert wird. Stünden Name und Adresse in jeder Bestellung, müsste man bei einer Änderung viele Zeilen anpassen und könnte welche vergessen – dann widersprechen sich die Daten. Mit der id steht alles einmal in der Kundentabelle, und über den Schlüssel findet man es jederzeit wieder. Außerdem spart es Speicher.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige alle Bestellungen (alle Spalten) des Spiels mit der id 7.', sprache: 'sql', pruefen: ['SELECT\\s+\\*\\s+FROM\\s+bestellungen', 'WHERE\\s+spiel_id\\s*=\\s*7'], muster: 'SELECT * FROM bestellungen WHERE spiel_id = 7;',
        erklaerung: 'Gefiltert wird über den Fremdschlüssel spiel_id.', tipp: 'WHERE spiel_id = …' },
    ],
    abschluss: {
      gelernt: ['Der Primärschlüssel kennzeichnet jede Zeile eindeutig.', 'Ein Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle.', 'Eins-zu-viele: Eine Kundin, viele Bestellungen.', 'Fremdschlüssel verhindern Verweise ins Leere.'],
      begriffe: [
        { begriff: 'Primärschlüssel', erklaerung: 'Eindeutige Kennung jeder Zeile (PRIMARY KEY).' },
        { begriff: 'Fremdschlüssel', erklaerung: 'Spalte, die auf den Primärschlüssel einer anderen Tabelle verweist.' },
        { begriff: 'Beziehung', erklaerung: 'Verbindung zwischen Tabellen über Schlüssel.' },
        { begriff: 'Eins-zu-viele', erklaerung: 'Ein Eintrag hier gehört zu vielen Einträgen dort.' },
        { begriff: 'Referenzielle Integrität', erklaerung: 'Alle Verweise zeigen auf vorhandene Einträge.' },
      ],
      wiederholen: ['Für jede Spalte der Tabelle `bestellungen` sagen, ob sie Primärschlüssel, Fremdschlüssel oder normale Spalte ist.'],
      bonus: 'Zeichne die drei Tabellen als Kästen auf Papier und verbinde die Schlüssel mit Pfeilen. Schreibe an jeden Pfeil „1" und „viele". So sehen echte Datenbankpläne (ER-Diagramme) aus.',
      vorschau: 'In **SQL 14** nimmt dir `JOIN` das Nachschlagen ab: Bestellungen und Spieltitel in **einer** Abfrage.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 14
  {
    id: 'sq14', nr: 14, phase: 203, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Tabellen verbinden mit JOIN',
    ziel: 'Du verbindest zwei Tabellen mit `JOIN … ON …`, setzt Tabellennamen vor mehrdeutige Spalten und nutzt Kurznamen für Tabellen.',
    warum: '`JOIN` ist das Herz relationaler Datenbanken. Fast jede echte Abfrage – „Bestellungen mit Produktnamen", „Rechnungen mit Kundenadresse" – verbindet Tabellen. Wer `JOIN` beherrscht, kann jede Frage beantworten, deren Antwort über mehrere Tabellen verteilt ist.',
    bezug: 'In SQL 13 hast du ids von Hand nachgeschlagen. `JOIN` macht genau das – automatisch und für alle Zeilen auf einmal.',
    erklaerung: [
      {
        titel: 'JOIN … ON …',
        text: '`JOIN` verbindet die Zeilen zweier Tabellen, bei denen die Bedingung nach `ON` stimmt – meist „Fremdschlüssel = Primärschlüssel":',
        code: `SELECT bestellungen.id, spiele.titel
FROM bestellungen
JOIN spiele ON spiele.id = bestellungen.spiel_id;`,
        sprache: 'sql',
        analogie: '`JOIN` ist wie ein **Reißverschluss**: Zu jedem Zahn auf der einen Seite (einer Bestellung) wird der passende Zahn auf der anderen Seite (das Spiel mit dieser id) gefunden und eingehakt.',
      },
      {
        titel: 'Tabellennamen und Kurznamen',
        text: 'Beide Tabellen haben eine Spalte `id`. Schreibst du nur `id`, weiß SQL nicht, welche gemeint ist: `ambiguous column name: id`. Deshalb setzt man den Tabellennamen davor: `bestellungen.id`.\n\nDas wird schnell lang. Üblich sind **Kurznamen** (Aliase) für Tabellen:\n\n`FROM bestellungen b JOIN spiele s ON s.id = b.spiel_id`\n\nDanach heißt es nur noch `b.id`, `s.titel`.',
        achtung: 'Ohne `ON`-Bedingung (oder mit einer falschen) wird **jede** Zeile mit **jeder** verbunden: 15 Bestellungen × 12 Spiele = 180 Zeilen Unsinn. Prüfe nach einem JOIN immer, ob die Zeilenzahl plausibel ist.',
      },
      {
        titel: 'INNER JOIN',
        text: '`JOIN` heißt ausgeschrieben `INNER JOIN`: Es erscheinen nur Zeilen, die in **beiden** Tabellen einen Partner haben. Spiele, die nie bestellt wurden, tauchen nicht auf. Wie man auch diese findet, lernst du in SQL 15.',
      },
    ],
    andersErklaert: 'Stell dir zwei Listen auf dem Tisch vor: links die Bestellzettel mit Spielnummern, rechts das Sortiment mit Nummer und Titel. Du nimmst den ersten Bestellzettel, liest „Spiel 7", suchst rechts die 7 und schreibst den Titel daneben. Dann der nächste Zettel.\n\n`JOIN` macht genau das – für alle Zettel gleichzeitig. Die `ON`-Bedingung ist die Anweisung, **welche** Nummern zusammenpassen.',
    beispiele: [
      {
        titel: 'Bestellungen mit Kundennamen',
        sprache: 'sql',
        code: `SELECT b.id, k.name, k.stadt, b.datum
FROM bestellungen b
JOIN kunden k ON k.id = b.kunde_id
WHERE k.stadt = 'Hamburg'
ORDER BY b.datum;`,
        zeilen: {
          1: 'Spalten aus beiden Tabellen, jeweils mit Kurznamen davor.',
          2: '`b` ist der Kurzname für `bestellungen`.',
          3: '`k` für `kunden`. Verbunden wird, wo die Kunden-id gleich der `kunde_id` der Bestellung ist.',
          4: 'Nach dem JOIN kann man wie gewohnt filtern – auch nach Spalten der zweiten Tabelle.',
        },
        variante: {
          titel: 'Variante: falsche ON-Bedingung',
          code: `SELECT b.id, k.name, k.stadt, b.datum
FROM bestellungen b
JOIN kunden k ON k.id = b.spiel_id
WHERE k.stadt = 'Hamburg'
ORDER BY b.datum;`,
          erklaerung: 'Jetzt wird die **Spiel**-Nummer mit der **Kunden**-id verglichen. SQL meldet keinen Fehler – aber die Namen gehören zu den falschen Bestellungen. Prüfe immer, ob in `ON` der richtige Fremdschlüssel steht.',
        },
        fehler: [
          { titel: 'Mehrdeutige Spalte', code: `SELECT id, titel
FROM bestellungen
JOIN spiele ON spiele.id = bestellungen.spiel_id;`, erklaerung: '`id` gibt es in beiden Tabellen: `ambiguous column name: id`. Schreibe `bestellungen.id` oder `spiele.id`.' },
          { titel: 'ON vergessen', code: `SELECT COUNT(*)
FROM bestellungen
JOIN spiele;`, erklaerung: 'SQLite verbindet ohne `ON` jede Bestellung mit jedem Spiel: Das Ergebnis ist 180 statt 15. Kein Fehler – aber ein sinnloses Ergebnis.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Bestellungen mit Spieltitel',
      dateien: ['sql'],
      text: 'Zeige **alle Bestellungen** mit dem **Titel** des bestellten Spiels statt der Spielnummer:\n\n- `id` der Bestellung\n- `titel` des Spiels\n- `datum`\n- `menge`\n\nSortiert nach der Bestell-`id`.',
      anforderungen: [
        '`bestellungen` und `spiele` werden mit `JOIN … ON …` verbunden.',
        'Die `ON`-Bedingung verbindet `spiel_id` mit der id des Spiels.',
        'Spalten: `id`, `titel`, `datum`, `menge`; alle 15 Bestellungen, sortiert nach id.',
      ],
      erlaubt: ['`JOIN … ON …`', 'Tabellen-Kurznamen', '`ORDER BY`'],
      start: { sql: `-- Alle Bestellungen mit Spieltitel
SELECT id, spiel_id, datum, menge
FROM bestellungen;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bJOIN\\s+spiele\\b[\\s\\S]*\\bON\\b', label: 'Verbindet mit `JOIN spiele … ON …`' },
        { typ: 'sqlSrc', muster: 'spiel_id', label: 'Die Verbindung nutzt den Fremdschlüssel `spiel_id`' },
        { typ: 'sqlErgebnis', spalten: ['id', 'titel', 'datum', 'menge'], zeilen: [], nurSpalten: true, label: 'Spalten `id`, `titel`, `datum`, `menge`' },
        { typ: 'sqlErgebnis', zeilen: [
          [1, 'Drachenpfad', '2024-01-12', 1], [2, 'Kochchaos', '2024-02-03', 1], [3, 'Turbo Liga', '2024-02-14', 1],
          [4, 'Sternenfahrer', '2024-02-20', 1], [5, 'Code Knacker', '2024-03-01', 2], [6, 'Pixel-Bauer', '2024-03-22', 1],
          [7, 'Drachenpfad', '2024-04-02', 1], [8, 'Burgbelagerung', '2024-04-02', 1], [9, 'Galaxis Taktik', '2024-04-15', 1],
          [10, 'Retro Racer', '2024-05-08', 1], [11, 'Kochchaos', '2024-06-10', 3], [12, 'Schattenwald', '2024-06-21', 1],
          [13, 'Ozeanstation', '2024-07-01', 1], [14, 'Drachenpfad', '2024-07-19', 1], [15, 'Drachenpfad', '2024-08-03', 2],
        ], label: 'Alle 15 Bestellungen mit dem richtigen Titel, sortiert nach id' },
      ],
      hilfen: [
        'Die Titel stehen in `spiele`, die Bestellungen in `bestellungen`. Welche Spalte der Bestellung zeigt auf welche Spalte des Spiels? Und welche `id` meinst du in `SELECT`?',
        '`FROM bestellungen b JOIN spiele s ON s.id = b.spiel_id`, in `SELECT` dann `b.id, s.titel, b.datum, b.menge` und zum Schluss `ORDER BY b.id`.',
        { text: 'Skelett:', code: `SELECT b.id, s.___, b.datum, b.menge
FROM bestellungen b
JOIN ___ s ON s.id = b.___
ORDER BY ___;` },
        { text: 'Ein vergleichbares Beispiel – **Bestellungen mit Kundennamen**:', code: `SELECT b.id, k.name, b.datum
FROM bestellungen b
JOIN kunden k ON k.id = b.kunde_id
ORDER BY b.id;`, erklaerung: 'Gleicher Aufbau, nur mit der Tabelle `kunden` und dem Fremdschlüssel `kunde_id`. Für die Aufgabe tauschst du Tabelle, Kurzname, Fremdschlüssel und Spalte.' },
      ],
      loesung: {
        sql: `-- Alle Bestellungen mit Spieltitel
SELECT b.id, s.titel, b.datum, b.menge
FROM bestellungen b
JOIN spiele s ON s.id = b.spiel_id
ORDER BY b.id;`,
        erklaerung: '`JOIN spiele s ON s.id = b.spiel_id` sucht zu jeder Bestellung das Spiel, dessen id der `spiel_id` entspricht. Die Kurznamen `b` und `s` machen klar, aus welcher Tabelle jede Spalte stammt – nötig vor allem bei `id`, die es in beiden Tabellen gibt. Drachenpfad erscheint viermal, weil es viermal bestellt wurde; Mini Golf Mania fehlt, weil es nie bestellt wurde.',
      },
    },
    zusatzaufgabe: {
      titel: 'Umsatz pro Bestellung',
      text: 'Erweitere die Lösung um eine Spalte `betrag`: Menge mal Preis des Spiels, auf 2 Stellen gerundet.',
      start: { sql: `SELECT b.id, s.titel, b.menge
FROM bestellungen b
JOIN spiele s ON s.id = b.spiel_id
ORDER BY b.id;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was steht typischerweise in der `ON`-Bedingung eines JOIN?', optionen: ['Eine Sortierung', 'Fremdschlüssel = Primärschlüssel', 'Eine Aggregatfunktion', 'Der Name der Datenbank'], richtig: 1,
        erklaerung: 'Zum Beispiel `s.id = b.spiel_id`: Die Bestellung zeigt auf das Spiel mit dieser id.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum meldet diese Abfrage `ambiguous column name`?', code: `SELECT id, name FROM bestellungen
JOIN kunden ON kunden.id = bestellungen.kunde_id;`, sprache: 'sql', optionen: ['Weil name in beiden Tabellen vorkommt', 'Weil id in beiden Tabellen vorkommt', 'Weil JOIN großgeschrieben ist', 'Weil ON falsch ist'], richtig: 1,
        erklaerung: 'Beide Tabellen haben eine Spalte id. Man muss angeben, welche gemeint ist.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Zeilen liefert der JOIN aus der Aufgabe, wenn ein Spiel nie bestellt wurde?', optionen: ['12 – eine pro Spiel', '15 – eine pro Bestellung', '16 – mit einer leeren Zeile für das Spiel', '180'], richtig: 1,
        erklaerung: 'Ein INNER JOIN liefert eine Zeile pro Bestellung mit passendem Spiel. Spiele ohne Bestellung kommen nicht vor.' },
      { typ: 'text', frage: 'Woran erkennst du, dass ein JOIN vermutlich falsch ist, obwohl keine Fehlermeldung kommt?',
        muster: 'Vor allem an der Zeilenzahl: Ein JOIN von Bestellungen mit Spielen sollte so viele Zeilen haben wie es Bestellungen gibt. Sind es viel mehr, fehlt oder stimmt die ON-Bedingung nicht. Außerdem mache ich Stichproben: Ich prüfe für eine Bestellung von Hand, ob der Titel wirklich zur spiel_id passt.' },
      { typ: 'code', art: 'Praxis', frage: 'Verbinde `bestellungen` (Kurzname `b`) mit `kunden` (Kurzname `k`) und zeige `b.datum` und `k.name`.', sprache: 'sql', pruefen: ['SELECT\\s+b\\.datum\\s*,\\s*k\\.name', 'FROM\\s+bestellungen\\s+b', 'JOIN\\s+kunden\\s+k\\s+ON\\s+(k\\.id\\s*=\\s*b\\.kunde_id|b\\.kunde_id\\s*=\\s*k\\.id)'], muster: 'SELECT b.datum, k.name FROM bestellungen b JOIN kunden k ON k.id = b.kunde_id;',
        erklaerung: 'Kurznamen nach dem Tabellennamen, Verbindung über den Fremdschlüssel kunde_id.', tipp: 'FROM a x JOIN b y ON y.id = x.fremd_id' },
    ],
    abschluss: {
      gelernt: ['`JOIN … ON …` verbindet Zeilen zweier Tabellen über eine Bedingung.', 'Bei gleichen Spaltennamen den Tabellennamen oder Kurznamen davorsetzen.', 'Ein (INNER) JOIN zeigt nur Zeilen mit Partner in beiden Tabellen.', 'Nach jedem JOIN die Zeilenzahl auf Plausibilität prüfen.'],
      begriffe: [
        { begriff: 'JOIN', erklaerung: 'Verbindet Zeilen zweier Tabellen.' },
        { begriff: 'ON', erklaerung: 'Bedingung, welche Zeilen zusammengehören.' },
        { begriff: 'INNER JOIN', erklaerung: 'Nur Zeilen mit Partner in beiden Tabellen.' },
        { begriff: 'Tabellen-Alias', erklaerung: 'Kurzname für eine Tabelle, z. B. `b` für `bestellungen`.' },
      ],
      wiederholen: ['Erklären, warum Drachenpfad viermal im Ergebnis steht und Mini Golf Mania gar nicht.'],
      bonus: 'Verbinde **drei** Tabellen: Bestellungen mit Kundennamen **und** Spieltitel in einer Abfrage. Du brauchst dafür zwei `JOIN`s hintereinander.',
      vorschau: 'In **SQL 15** findest du mit `LEFT JOIN` auch die Einträge **ohne** Partner – zum Beispiel Kunden, die noch nie bestellt haben.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 15
  {
    id: 'sq15', nr: 15, phase: 203, track: 'sql', datenbank: 'spieleshop', dauer: 40,
    titel: 'LEFT JOIN: auch ohne Treffer',
    ziel: 'Du behältst mit `LEFT JOIN` alle Zeilen der linken Tabelle – auch ohne Partner –, erkennst fehlende Partner an `NULL` und zählst richtig mit `COUNT(spalte)`.',
    warum: '„Welche Kunden haben noch nie bestellt?", „Welche Produkte verkaufen sich gar nicht?", „Welche Mitarbeiter haben noch keine Schulung?" Gerade die Einträge **ohne** Partner sind oft die interessantesten – für Marketing, Lagerplanung und Qualitätskontrolle.',
    bezug: 'In SQL 14 sind Einträge ohne Partner beim `JOIN` einfach verschwunden. `NULL` und `COUNT(spalte)` aus SQL 5 und 8 werden hier wichtig.',
    erklaerung: [
      {
        titel: 'LEFT JOIN',
        text: '`LEFT JOIN` behält **alle** Zeilen der linken Tabelle (der nach `FROM`). Hat eine Zeile keinen Partner in der rechten Tabelle, werden deren Spalten mit `NULL` gefüllt.',
        code: `SELECT k.name, b.id AS bestellung
FROM kunden k
LEFT JOIN bestellungen b ON b.kunde_id = k.id;`,
        sprache: 'sql',
        analogie: 'Ein `LEFT JOIN` ist wie eine **Anwesenheitsliste**: Alle Namen der Klasse stehen drauf (linke Tabelle). Daneben wird eingetragen, wer was abgegeben hat. Wer nichts abgegeben hat, steht trotzdem auf der Liste – mit leerem Feld.',
      },
      {
        titel: 'Einträge ohne Partner finden',
        text: 'Weil fehlende Partner `NULL` bekommen, findet man sie mit `IS NULL`:\n\n```\nSELECT s.titel\nFROM spiele s\nLEFT JOIN bestellungen b ON b.spiel_id = s.id\nWHERE b.id IS NULL;\n```\n\nErgebnis: Mini Golf Mania – das einzige Spiel ohne Bestellung.',
      },
      {
        titel: 'Richtig zählen',
        text: 'Kombiniert man `LEFT JOIN` mit `GROUP BY`, kommt es auf die Zählweise an:\n\n- `COUNT(*)` zählt **Zeilen** – auch die eine Zeile, die für Noah mit `NULL` entsteht. Ergebnis: 1 statt 0!\n- `COUNT(b.id)` zählt nur Werte, die **nicht NULL** sind. Ergebnis: 0 – richtig.',
        achtung: 'Die Reihenfolge der Tabellen zählt: `FROM kunden LEFT JOIN bestellungen` behält alle Kunden. `FROM bestellungen LEFT JOIN kunden` behält alle Bestellungen – Noah fehlt dann.',
      },
    ],
    andersErklaert: 'Stell dir eine **Tanzschule** vor: Links stehen alle angemeldeten Personen, rechts die Tanzpartner. Ein normaler `JOIN` fotografiert nur die Paare – wer allein steht, ist nicht auf dem Foto.\n\nEin `LEFT JOIN` fotografiert **alle** von der linken Seite, auch die ohne Partner; neben ihnen bleibt der Platz leer (`NULL`). Willst du wissen, wer noch einen Partner braucht, schaust du genau auf die leeren Plätze: `WHERE partner IS NULL`.',
    beispiele: [
      {
        titel: 'Spiele, die nie bestellt wurden',
        sprache: 'sql',
        code: `SELECT s.titel, s.preis
FROM spiele s
LEFT JOIN bestellungen b ON b.spiel_id = s.id
WHERE b.id IS NULL;`,
        zeilen: {
          2: 'Die linke Tabelle: Alle Spiele bleiben erhalten.',
          3: 'Bestellungen werden dazugeholt, wo es welche gibt.',
          4: 'Nur Spiele, bei denen keine Bestellung gefunden wurde – dort ist `b.id` NULL. Ergebnis: Mini Golf Mania.',
        },
        variante: {
          titel: 'Variante: JOIN statt LEFT JOIN',
          code: `SELECT s.titel, s.preis
FROM spiele s
JOIN bestellungen b ON b.spiel_id = s.id
WHERE b.id IS NULL;`,
          erklaerung: 'Mit einem normalen `JOIN` verschwinden Spiele ohne Bestellung schon beim Verbinden. Danach gibt es keine Zeile mehr mit `b.id IS NULL` – das Ergebnis ist leer.',
        },
        fehler: [
          { titel: 'Bedingung für die rechte Tabelle in WHERE', code: `SELECT k.name, b.datum
FROM kunden k
LEFT JOIN bestellungen b ON b.kunde_id = k.id
WHERE b.datum >= '2024-06-01';`, erklaerung: 'Kein Fehler, aber Noah verschwindet wieder: Seine Zeile hat `b.datum = NULL`, und `NULL >= …` ist nie wahr. Soll die Bedingung nur die Partner einschränken, gehört sie in die `ON`-Bedingung: `ON b.kunde_id = k.id AND b.datum >= \'2024-06-01\'`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Bestellungen pro Kunde – alle Kunden',
      dateien: ['sql'],
      text: 'Zeige **alle** Kundinnen und Kunden mit der Anzahl ihrer Bestellungen – auch diejenigen, die **noch nie** bestellt haben (dann mit `0`).\n\n- `name`\n- `bestellungen` – Anzahl der Bestellungen\n\nSortiert nach `bestellungen` absteigend, bei Gleichstand nach `name` aufsteigend.',
      anforderungen: [
        '`kunden` steht links und wird mit `LEFT JOIN` mit `bestellungen` verbunden.',
        'Gruppiert wird pro Kunde.',
        'Kunden ohne Bestellung erscheinen mit `0` – nicht mit `1`.',
        'Spalten: `name`, `bestellungen`; sortiert wie beschrieben.',
      ],
      erlaubt: ['`LEFT JOIN`, `GROUP BY`', '`COUNT(spalte)`', '`ORDER BY`'],
      start: { sql: `-- Alle Kunden mit Anzahl ihrer Bestellungen (auch 0)
SELECT k.name
FROM kunden k;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bLEFT\\s+(OUTER\\s+)?JOIN\\s+bestellungen\\b', label: 'Verwendet `LEFT JOIN bestellungen`' },
        { typ: 'sqlSrc', muster: '\\bGROUP\\s+BY\\b', label: 'Verwendet `GROUP BY`' },
        { typ: 'sqlErgebnis', spalten: ['name', 'bestellungen'], zeilen: [], nurSpalten: true, label: 'Spalten `name`, `bestellungen`' },
        { typ: 'sqlErgebnis', zeilen: [['Aylin', 3], ['Jonas', 3], ['Mila', 3], ['Sara', 3], ['Emma', 1], ['Finn', 1], ['Luca', 1], ['Noah', 0]], label: 'Alle 8 Kunden, Noah mit 0 Bestellungen – in der verlangten Reihenfolge' },
      ],
      hilfen: [
        'Drei Schritte: alle Kunden behalten und Bestellungen dazuholen, pro Kunde gruppieren, zählen. Beim Zählen entscheidet sich, ob Noah 0 oder 1 bekommt – was genau wird gezählt?',
        '`FROM kunden k LEFT JOIN bestellungen b ON b.kunde_id = k.id`, dann `GROUP BY k.id` und `COUNT(b.id) AS bestellungen` – nicht `COUNT(*)`. Sortieren mit `ORDER BY bestellungen DESC, k.name`.',
        { text: 'Skelett:', code: `SELECT k.name, COUNT(___) AS bestellungen
FROM kunden k
LEFT JOIN bestellungen b ON ___ = ___
GROUP BY ___
ORDER BY ___ DESC, ___;` },
        { text: 'Ein vergleichbares Beispiel – **Verkäufe pro Spiel, auch 0**:', code: `SELECT s.titel, COUNT(b.id) AS verkaeufe
FROM spiele s
LEFT JOIN bestellungen b ON b.spiel_id = s.id
GROUP BY s.id
ORDER BY verkaeufe DESC, s.titel;`, erklaerung: 'Die Tabelle, von der alle Einträge erscheinen sollen, steht links. `COUNT(b.id)` zählt nur vorhandene Bestellungen – Mini Golf Mania bekommt so 0.' },
      ],
      loesung: {
        sql: `-- Alle Kunden mit Anzahl ihrer Bestellungen (auch 0)
SELECT k.name, COUNT(b.id) AS bestellungen
FROM kunden k
LEFT JOIN bestellungen b ON b.kunde_id = k.id
GROUP BY k.id
ORDER BY bestellungen DESC, k.name;`,
        erklaerung: '`LEFT JOIN` behält alle acht Kunden; für Noah entsteht eine Zeile, in der alle Bestellspalten `NULL` sind. `COUNT(b.id)` zählt nur Werte, die nicht NULL sind – bei Noah also 0. Mit `COUNT(*)` würde die NULL-Zeile mitgezählt, und Noah hätte fälschlich 1 Bestellung. Gruppiert wird nach `k.id`, damit zwei Kunden mit gleichem Namen nicht zusammengeworfen würden.',
      },
    },
    zusatzaufgabe: {
      titel: 'Inaktive Kundschaft',
      text: 'Zeige nur die Namen der Kunden, die **noch nie** bestellt haben – mit `LEFT JOIN` und `IS NULL`.',
      start: { sql: `SELECT k.name
FROM kunden k;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was unterscheidet `LEFT JOIN` von `JOIN`?', optionen: ['LEFT JOIN ist schneller', 'LEFT JOIN behält auch Zeilen der linken Tabelle ohne Partner', 'LEFT JOIN verbindet nur die erste Zeile', 'LEFT JOIN braucht keine ON-Bedingung'], richtig: 1,
        erklaerung: 'Zeilen ohne Partner bleiben erhalten; die Spalten der rechten Tabelle sind dann NULL.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Ein Kunde hat keine Bestellung. Was liefert `COUNT(*)` für ihn nach `LEFT JOIN … GROUP BY`?', optionen: ['0', '1', 'NULL', 'Einen Fehler'], richtig: 1,
        erklaerung: 'Für ihn entsteht eine Zeile (mit NULL-Werten), und COUNT(*) zählt Zeilen. Richtig zählt COUNT(b.id).' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum fehlen Kunden ohne Bestellung im Ergebnis?', code: `SELECT k.name, b.id
FROM bestellungen b
LEFT JOIN kunden k ON k.id = b.kunde_id;`, sprache: 'sql', optionen: ['LEFT JOIN funktioniert in SQLite nicht', 'Die falsche Tabelle steht links: Erhalten bleiben alle Bestellungen, nicht alle Kunden', 'Es fehlt GROUP BY', 'b.id ist mehrdeutig'], richtig: 1,
        erklaerung: 'LEFT JOIN behält die linke Tabelle vollständig. Für alle Kunden muss kunden links stehen.' },
      { typ: 'text', frage: 'Nenne eine Frage aus dem Alltag einer Firma, die man nur mit einem `LEFT JOIN` beantworten kann, und erkläre warum.',
        muster: 'Zum Beispiel: „Welche Produkte wurden in diesem Monat gar nicht verkauft?" Ein normaler JOIN zeigt nur Produkte mit Verkäufen – die gesuchten Produkte verschwinden dabei. Mit Produkte LEFT JOIN Verkäufe bleiben alle Produkte erhalten, und die ohne Verkauf erkennt man daran, dass die Verkaufsspalten NULL sind.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige die Titel aller Spiele, die nie bestellt wurden (Kurznamen `s` und `b`).', sprache: 'sql', pruefen: ['SELECT\\s+s\\.titel', 'FROM\\s+spiele\\s+s', 'LEFT\\s+JOIN\\s+bestellungen\\s+b\\s+ON', 'WHERE\\s+b\\.\\w+\\s+IS\\s+NULL'], muster: 'SELECT s.titel FROM spiele s LEFT JOIN bestellungen b ON b.spiel_id = s.id WHERE b.id IS NULL;',
        erklaerung: 'Alle Spiele bleiben erhalten; die ohne Bestellung haben NULL in den Bestellspalten.', tipp: 'LEFT JOIN … WHERE … IS NULL' },
    ],
    abschluss: {
      gelernt: ['`LEFT JOIN` behält alle Zeilen der linken Tabelle; fehlende Partner werden NULL.', 'Einträge ohne Partner findet man mit `WHERE rechts.id IS NULL`.', 'Nach `LEFT JOIN` mit `COUNT(spalte)` zählen, nicht mit `COUNT(*)`.', 'Bedingungen für die rechte Tabelle gehören oft in `ON`, nicht in `WHERE`.'],
      begriffe: [
        { begriff: 'LEFT JOIN', erklaerung: 'Verbindung, die alle Zeilen der linken Tabelle behält.' },
        { begriff: 'Äußerer Verbund (OUTER JOIN)', erklaerung: 'Oberbegriff für JOINs, die Zeilen ohne Partner behalten.' },
        { begriff: 'Waise', erklaerung: 'Ein Eintrag ohne passenden Partner in der anderen Tabelle.' },
      ],
      wiederholen: ['Erklären, warum Noah mit `COUNT(*)` eine Bestellung „bekommt".'],
      bonus: 'Zeige für jedes Studio, wie viele Exemplare seiner Spiele insgesamt bestellt wurden (Summe der `menge`) – auch Studios mit 0. Tipp: `COALESCE(SUM(b.menge), 0)` macht aus NULL eine 0.',
      vorschau: 'Mit **SQL 16** verbindest du **drei** Tabellen und wertest das Ergebnis aus – zum Beispiel den Umsatz pro Kunde. Diese Lektion ist im Lernpfad geplant und wird als Nächstes ausgearbeitet.',
    },
  },
]);
