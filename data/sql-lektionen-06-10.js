/* Lernbereich SQL – Lektionen 6 bis 10 (ausgearbeitet)
   Sortieren, Fallunterscheidungen, Aggregatfunktionen, GROUP BY und HAVING – mit der Beispieldatenbank „spieleshop".
   Erwartete Ergebnisse wurden mit SQLite nachgerechnet. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── SQL 6
  {
    id: 'sq06', nr: 6, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 30,
    titel: 'Sortieren und begrenzen',
    ziel: 'Du sortierst Ergebnisse mit `ORDER BY` auf- und absteigend, auch nach mehreren Spalten, und zeigst mit `LIMIT` nur die ersten Treffer.',
    warum: 'Bestenlisten, „Neueste zuerst", „Günstigste Angebote", „Top 10": Fast jede Liste in einer App ist sortiert und oft auf wenige Einträge begrenzt. Ohne `ORDER BY` ist die Reihenfolge eines Ergebnisses nicht garantiert – sie kann sich jederzeit ändern.',
    bezug: 'Bisher hast du Spalten ausgewählt (SQL 1–2) und Zeilen gefiltert (SQL 3–5). Jetzt bestimmst du die **Reihenfolge**.',
    erklaerung: [
      {
        titel: 'ORDER BY',
        text: '`ORDER BY` steht **nach** `WHERE` und bestimmt die Reihenfolge:\n\n- `ORDER BY preis` oder `ORDER BY preis ASC` – aufsteigend (kleinster Wert zuerst)\n- `ORDER BY preis DESC` – absteigend (größter Wert zuerst)\n\nTexte werden alphabetisch sortiert, Zahlen nach Größe.',
        code: `SELECT titel, preis
FROM spiele
WHERE preis > 0
ORDER BY preis DESC;`,
        sprache: 'sql',
        achtung: 'Ohne `ORDER BY` gibt es **keine** garantierte Reihenfolge. Dass Ergebnisse bisher nach `id` sortiert aussahen, ist Zufall der Speicherung und kein Versprechen.',
      },
      {
        titel: 'Nach mehreren Spalten sortieren',
        text: 'Bei Gleichstand entscheidet die nächste Spalte: `ORDER BY jahr DESC, preis ASC` sortiert zuerst nach Jahr (neueste zuerst); bei gleichem Jahr kommt das günstigere Spiel zuerst. Jede Spalte bekommt ihre eigene Richtung.',
      },
      {
        titel: 'LIMIT und OFFSET',
        text: '`LIMIT 3` gibt nur die ersten drei Zeilen aus – **nach** dem Sortieren. Zusammen mit `ORDER BY` entstehen so Top-Listen.\n\n`LIMIT 3 OFFSET 3` überspringt die ersten drei und zeigt die nächsten drei – so funktionieren Seiten wie „Seite 2".',
        analogie: '`ORDER BY` stellt alle Läufer nach ihrer Zeit in eine Reihe, `LIMIT 3` ruft nur die ersten drei aufs Siegertreppchen.',
      },
    ],
    andersErklaert: 'Stell dir einen **Stapel Spielekarten** vor. `ORDER BY bewertung DESC` sortiert den Stapel so, dass die beste Karte oben liegt. `LIMIT 3` nimmt dann die obersten drei Karten.\n\nDie Reihenfolge ist wichtig: Erst sortieren, dann abheben. Würdest du zuerst drei Karten abheben und dann sortieren, hättest du nur drei zufällige Karten in schöner Reihenfolge – nicht die besten drei. SQL macht es automatisch richtig herum.',
    beispiele: [
      {
        titel: 'Neueste Spiele zuerst',
        sprache: 'sql',
        code: `SELECT titel, jahr, preis
FROM spiele
ORDER BY jahr DESC, preis ASC
LIMIT 4;`,
        zeilen: {
          3: 'Erst nach Jahr absteigend (2024 zuerst). Bei gleichem Jahr (2023: Turbo Liga und Drachenpfad) entscheidet der Preis – aufsteigend.',
          4: 'Nur die ersten vier Zeilen der sortierten Liste.',
        },
        variante: {
          titel: 'Variante: ohne zweite Sortierspalte',
          code: `SELECT titel, jahr, preis
FROM spiele
ORDER BY jahr DESC
LIMIT 4;`,
          erklaerung: 'Ohne `preis ASC` ist die Reihenfolge von Turbo Liga und Drachenpfad (beide 2023) nicht festgelegt. Bei Gleichständen deshalb immer eine zweite Spalte angeben, wenn die Reihenfolge wichtig ist.',
        },
        fehler: [
          { titel: 'ORDER BY vor WHERE', code: `SELECT titel, preis
FROM spiele
ORDER BY preis
WHERE preis > 10;`, erklaerung: 'Die Reihenfolge der Klauseln ist fest: `SELECT … FROM … WHERE … ORDER BY … LIMIT …`. Hier meldet SQL einen Syntaxfehler bei `WHERE`.' },
          { titel: 'LIMIT ohne ORDER BY', code: `SELECT titel, bewertung
FROM spiele
LIMIT 3;`, erklaerung: 'Kein Fehler, aber keine Top-Liste: Es kommen irgendwelche drei Spiele heraus, nicht die besten. Für „die besten drei" muss vorher sortiert werden.' },
        ],
      },
      {
        titel: 'Wo landen NULL-Werte?',
        sprache: 'sql',
        code: `SELECT titel, bewertung
FROM spiele
ORDER BY bewertung;`,
        zeilen: {
          3: 'Aufsteigend sortiert. In SQLite gilt `NULL` als kleinster Wert – Ozeanstation ohne Bewertung steht deshalb **ganz oben**. Bei `DESC` stünde es ganz unten.',
        },
      },
    ],
    aufgabe: {
      titel: 'Die Top 3',
      dateien: ['sql'],
      text: 'Für die Startseite braucht der Shop die **drei am besten bewerteten Spiele** – das beste zuerst. Zeige **Titel** und **Bewertung**.',
      anforderungen: [
        'Spalten: `titel`, `bewertung`.',
        'Sortiert nach Bewertung, die beste zuerst.',
        'Genau drei Zeilen.',
      ],
      erlaubt: ['`ORDER BY … ASC/DESC`', '`LIMIT`'],
      start: { sql: `-- Die drei am besten bewerteten Spiele
SELECT titel, bewertung
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bORDER\\s+BY\\s+bewertung\\s+DESC\\b', label: 'Sortiert mit `ORDER BY bewertung DESC`' },
        { typ: 'sqlSrc', muster: '\\bLIMIT\\s+3\\b', label: 'Begrenzt mit `LIMIT 3`' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'bewertung'], zeilen: [['Drachenpfad', 4.8], ['Kochchaos', 4.6], ['Sternenfahrer', 4.5]], label: 'Drachenpfad (4.8), Kochchaos (4.6), Sternenfahrer (4.5) – in dieser Reihenfolge' },
      ],
      hilfen: [
        'Zwei Schritte: Erst die ganze Liste so sortieren, dass das beste Spiel oben steht. Dann nur den Anfang der Liste behalten.',
        '`ORDER BY bewertung DESC` sortiert absteigend, `LIMIT 3` behält die ersten drei Zeilen. Beides kommt nach `FROM spiele`, das Semikolon ganz ans Ende.',
        { text: 'Skelett:', code: `SELECT titel, bewertung
FROM spiele
ORDER BY ___ ___
LIMIT ___;` },
        { text: 'Ein vergleichbares Beispiel – **die drei günstigsten Spiele**:', code: `SELECT titel, preis
FROM spiele
ORDER BY preis ASC
LIMIT 3;`, erklaerung: 'Aufsteigend sortiert stehen die günstigsten oben; `LIMIT 3` schneidet nach drei Zeilen ab. Für die beste Bewertung brauchst du die umgekehrte Richtung.' },
      ],
      loesung: {
        sql: `-- Die drei am besten bewerteten Spiele
SELECT titel, bewertung
FROM spiele
ORDER BY bewertung DESC
LIMIT 3;`,
        erklaerung: '`ORDER BY bewertung DESC` stellt die höchste Bewertung nach oben, `LIMIT 3` behält die ersten drei Zeilen. Ozeanstation ohne Bewertung steht bei `DESC` ganz unten und stört deshalb nicht. Bei aufsteigender Sortierung wäre es dagegen auf Platz 1 gelandet.',
      },
    },
    zusatzaufgabe: {
      titel: 'Seite 2',
      text: 'Zeige die Plätze 4 bis 6 der Bewertungsliste. Tipp: `OFFSET`.',
      start: { sql: `SELECT titel, bewertung
FROM spiele
ORDER BY bewertung DESC;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welche Klausel sortiert absteigend?', optionen: ['`ORDER BY preis`', '`ORDER BY preis ASC`', '`ORDER BY preis DESC`', '`SORT preis DOWN`'], richtig: 2,
        erklaerung: '`DESC` = descending = absteigend. Ohne Angabe wird aufsteigend sortiert.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum ist diese Abfrage fehlerhaft?', code: `SELECT titel
FROM spiele
LIMIT 5
ORDER BY titel;`, sprache: 'sql', optionen: ['`LIMIT` muss nach `ORDER BY` stehen', '`titel` lässt sich nicht sortieren', '`LIMIT` braucht eine Klammer', 'Es fehlt `WHERE`'], richtig: 0,
        erklaerung: 'Die Reihenfolge ist fest: `… WHERE … ORDER BY … LIMIT`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was liefert `ORDER BY jahr DESC, titel ASC` bei zwei Spielen aus demselben Jahr?', optionen: ['Eine zufällige Reihenfolge', 'Das alphabetisch frühere Spiel zuerst', 'Das alphabetisch spätere Spiel zuerst', 'Einen Fehler'], richtig: 1,
        erklaerung: 'Bei Gleichstand in der ersten Spalte entscheidet die zweite – hier alphabetisch aufsteigend.' },
      { typ: 'text', frage: 'Warum reicht `LIMIT 10` allein nicht für eine „Top 10"-Liste?',
        muster: 'Weil LIMIT nur die ersten Zeilen abschneidet, aber nicht festlegt, welche Zeilen vorne stehen. Ohne ORDER BY ist die Reihenfolge nicht garantiert – man bekäme irgendwelche zehn Einträge. Für eine echte Top 10 muss man vorher mit ORDER BY nach dem richtigen Kriterium sortieren, zum Beispiel absteigend nach Punkten.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige die Namen aller Kunden alphabetisch sortiert.', sprache: 'sql', pruefen: ['SELECT\\s+name\\s+FROM\\s+kunden', 'ORDER\\s+BY\\s+name(\\s+ASC)?\\s*;?\\s*$'], muster: 'SELECT name FROM kunden ORDER BY name;',
        erklaerung: 'ORDER BY ohne Richtung sortiert aufsteigend, bei Text also alphabetisch.', tipp: 'ORDER BY spalte' },
    ],
    abschluss: {
      gelernt: ['`ORDER BY spalte ASC/DESC` bestimmt die Reihenfolge; ohne Angabe aufsteigend.', 'Mehrere Sortierspalten entscheiden bei Gleichstand.', '`LIMIT n` behält die ersten n Zeilen, `OFFSET` überspringt Zeilen.', 'Ohne `ORDER BY` ist die Reihenfolge nicht garantiert.'],
      begriffe: [
        { begriff: 'ORDER BY', erklaerung: 'Sortiert das Ergebnis.' },
        { begriff: 'ASC / DESC', erklaerung: 'Aufsteigend / absteigend.' },
        { begriff: 'LIMIT', erklaerung: 'Begrenzt die Anzahl der Ergebniszeilen.' },
        { begriff: 'OFFSET', erklaerung: 'Überspringt eine Anzahl Zeilen, z. B. für Seiten.' },
      ],
      wiederholen: ['Die Reihenfolge aller bisherigen Klauseln aufschreiben: SELECT, FROM, WHERE, ORDER BY, LIMIT.'],
      bonus: 'Zeige das **günstigste kostenpflichtige** Spiel – also das billigste, das mehr als 0 € kostet. Du brauchst dafür `WHERE`, `ORDER BY` und `LIMIT` zusammen.',
      vorschau: 'In **SQL 7** entfernst du doppelte Werte mit `DISTINCT` und bildest mit `CASE` eigene Kategorien wie „günstig", „mittel" und „teuer".',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 7
  {
    id: 'sq07', nr: 7, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Doppelte Werte und Fallunterscheidungen',
    ziel: 'Du entfernst doppelte Zeilen mit `DISTINCT` und bildest mit `CASE WHEN … THEN … ELSE … END` neue Kategorien direkt in der Abfrage.',
    warum: 'Für Filter-Menüs in Apps braucht man jede Kategorie genau einmal („Welche Genres gibt es?"). Und Berichte arbeiten oft mit Klassen statt mit genauen Zahlen: Preisklassen, Altersgruppen, Ampelfarben. Beides erledigt SQL, ohne dass die Daten verändert werden.',
    bezug: '`CASE` funktioniert wie eine `if`-`else if`-`else`-Kette – nur innerhalb einer Abfrage. Berechnete Spalten mit `AS` kennst du aus SQL 2.',
    erklaerung: [
      {
        titel: 'DISTINCT',
        text: '`SELECT DISTINCT genre FROM spiele;` liefert jedes Genre **nur einmal**, auch wenn es mehrere Spiele davon gibt.\n\nBei mehreren Spalten zählt die **Kombination**: `SELECT DISTINCT genre, studio` entfernt nur Zeilen, die in beiden Spalten gleich sind.',
        analogie: '`DISTINCT` ist wie ein **Stempelkissen am Eingang**: Wer schon einen Stempel hat, wird kein zweites Mal gezählt.',
      },
      {
        titel: 'CASE WHEN',
        text: 'Mit `CASE` legst du für jede Zeile einen Wert nach Regeln fest:',
        code: `SELECT titel,
       CASE
         WHEN bewertung >= 4.5 THEN 'Top'
         WHEN bewertung >= 4.0 THEN 'Gut'
         ELSE 'Solide'
       END AS urteil
FROM spiele;`,
        sprache: 'sql',
        achtung: 'Wie bei `if`-Ketten gilt die **erste** passende Bedingung. Prüfe deshalb von der strengsten zur lockersten. Und `END` nicht vergessen – sonst gibt es einen Syntaxfehler.',
      },
      {
        titel: 'CASE und NULL',
        text: 'Für `NULL` ist keine normale Bedingung wahr – solche Zeilen landen im `ELSE`. Ohne `ELSE` ist das Ergebnis dann `NULL`. Willst du fehlende Werte gezielt behandeln, prüfe zuerst `WHEN bewertung IS NULL THEN \'neu\'`.',
      },
    ],
    andersErklaert: 'Stell dir eine **Sortiermaschine für Briefe** vor: Jeder Brief läuft an einer Reihe von Schildern vorbei. „Über 1 kg? → Paketfach." „Über 500 g? → Großbrief." „Sonst → Standardbrief." Der Brief landet beim **ersten** passenden Schild.\n\nGenau so geht `CASE` jede Zeile durch und schreibt das passende Etikett in eine neue Spalte. Und `DISTINCT` ist die Frage: „Welche Fächer sind überhaupt belegt?" – jedes Fach nur einmal genannt.',
    beispiele: [
      {
        titel: 'Alle Genres – jedes nur einmal',
        sprache: 'sql',
        code: `SELECT DISTINCT genre
FROM spiele
ORDER BY genre;`,
        zeilen: {
          1: '`DISTINCT` entfernt Duplikate: Aufbau, Sport und Strategie kommen je zweimal vor, erscheinen aber nur einmal.',
          3: 'Alphabetisch sortiert. Achtung: SQLite sortiert Umlaute nach den normalen Buchstaben – „Rätsel" steht hinter „Rollenspiel".',
        },
        variante: {
          titel: 'Variante: ohne DISTINCT',
          code: `SELECT genre
FROM spiele
ORDER BY genre;`,
          erklaerung: 'Jetzt kommen alle 12 Zeilen – mit Wiederholungen. Für ein Auswahlmenü wäre das unbrauchbar.',
        },
        fehler: [
          { titel: 'END vergessen', code: `SELECT titel,
       CASE WHEN preis > 30 THEN 'teuer' ELSE 'okay'
FROM spiele;`, erklaerung: 'Jedes `CASE` endet mit `END`. Ohne `END` meldet SQL einen Syntaxfehler, meist bei `FROM`.' },
          { titel: 'Falsche Reihenfolge der Bedingungen', code: `SELECT titel, preis,
       CASE
         WHEN preis > 10 THEN 'mittel'
         WHEN preis > 40 THEN 'teuer'
         ELSE 'günstig'
       END AS klasse
FROM spiele;`, erklaerung: 'Kein Fehler, aber ein falsches Ergebnis: Drachenpfad (59.99) erfüllt schon `> 10` und wird „mittel". Die strengere Bedingung `> 40` muss zuerst stehen.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Preisklassen',
      dateien: ['sql'],
      text: 'Der Shop möchte jedes Spiel einer **Preisklasse** zuordnen. Zeige **Titel**, **Preis** und die neue Spalte `preisklasse`:\n\n- `gratis` – Preis genau 0\n- `günstig` – unter 15 €\n- `mittel` – unter 40 €\n- `teuer` – alles darüber',
      anforderungen: [
        'Spalten: `titel`, `preis`, `preisklasse`.',
        'Die Klasse wird mit `CASE WHEN … END` berechnet.',
        'Alle 12 Spiele erscheinen.',
      ],
      erlaubt: ['`CASE WHEN … THEN … ELSE … END`', '`AS`'],
      start: { sql: `-- Titel, Preis und Preisklasse aller Spiele
SELECT titel, preis
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bCASE\\b[\\s\\S]+\\bWHEN\\b[\\s\\S]+\\bEND\\b', label: 'Verwendet `CASE WHEN … END`' },
        { typ: 'sqlSrc', muster: '\\bAS\\s+preisklasse\\b', label: 'Spalte heißt `preisklasse`' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'preis', 'preisklasse'], zeilen: [], nurSpalten: true, label: 'Spalten `titel`, `preis`, `preisklasse`' },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [
          ['Sternenfahrer', 29.99, 'mittel'], ['Pixel-Bauer', 14.99, 'günstig'], ['Turbo Liga', 49.99, 'teuer'], ['Schattenwald', 19.99, 'mittel'],
          ['Kochchaos', 24.99, 'mittel'], ['Galaxis Taktik', 9.99, 'günstig'], ['Drachenpfad', 59.99, 'teuer'], ['Mini Golf Mania', 4.99, 'günstig'],
          ['Code Knacker', 12.99, 'günstig'], ['Ozeanstation', 39.99, 'mittel'], ['Retro Racer', 0, 'gratis'], ['Burgbelagerung', 34.99, 'mittel'],
        ], label: 'Jedes Spiel hat die richtige Klasse (z. B. Retro Racer: gratis, Ozeanstation 39.99: mittel)' },
      ],
      hilfen: [
        'Vier Klassen, also drei Bedingungen und ein `ELSE`. In welcher Reihenfolge musst du prüfen, damit ein Gratisspiel nicht als „günstig" endet?',
        'Zuerst `WHEN preis = 0 THEN \'gratis\'`, dann `WHEN preis < 15 THEN \'günstig\'`, dann `WHEN preis < 40 THEN \'mittel\'`, zuletzt `ELSE \'teuer\'`. Danach `END AS preisklasse`.',
        { text: 'Skelett:', code: `SELECT titel, preis,
       CASE
         WHEN preis = ___ THEN 'gratis'
         WHEN preis < ___ THEN 'günstig'
         WHEN ___ THEN 'mittel'
         ELSE ___
       END AS ___
FROM spiele;` },
        { text: 'Ein vergleichbares Beispiel – **Altersgruppen der Kunden**:', code: `SELECT name, alter_jahre,
       CASE
         WHEN alter_jahre < 16 THEN 'jung'
         WHEN alter_jahre < 25 THEN 'jugendlich'
         ELSE 'erwachsen'
       END AS gruppe
FROM kunden;`, erklaerung: 'Die Bedingungen werden von oben nach unten geprüft, die erste passende gewinnt. `ELSE` fängt den Rest auf, `END AS` benennt die neue Spalte.' },
      ],
      loesung: {
        sql: `-- Titel, Preis und Preisklasse aller Spiele
SELECT titel, preis,
       CASE
         WHEN preis = 0 THEN 'gratis'
         WHEN preis < 15 THEN 'günstig'
         WHEN preis < 40 THEN 'mittel'
         ELSE 'teuer'
       END AS preisklasse
FROM spiele;`,
        erklaerung: 'Die Bedingungen werden von oben nach unten geprüft. Weil `preis = 0` zuerst kommt, wird Retro Racer „gratis" und nicht „günstig". Bei `WHEN preis < 40` muss nicht zusätzlich `preis >= 15` stehen – günstigere Spiele wurden schon vorher einsortiert.',
      },
    },
    zusatzaufgabe: {
      titel: 'Städte der Kundschaft',
      text: 'In welchen Städten wohnen Kundinnen und Kunden? Jede Stadt soll nur einmal erscheinen, alphabetisch sortiert.',
      start: { sql: `SELECT stadt
FROM kunden;
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Zeilen liefert `SELECT DISTINCT studio FROM spiele;`, wenn 12 Spiele von 5 verschiedenen Studios stammen?', optionen: ['1', '5', '12', '17'], richtig: 1,
        erklaerung: 'Jedes Studio erscheint genau einmal.' },
      { typ: 'mc', frage: 'Was passiert bei `CASE`, wenn keine Bedingung zutrifft und es kein `ELSE` gibt?', optionen: ['Ein Syntaxfehler', 'Die Zeile wird entfernt', 'Der Wert ist `NULL`', 'Es wird die erste Bedingung genommen'], richtig: 2,
        erklaerung: 'Ohne passendes `WHEN` und ohne `ELSE` liefert `CASE` den Wert `NULL`.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Klasse bekommt ein Spiel für 50 € hier?', code: `CASE WHEN preis > 20 THEN 'mittel'
     WHEN preis > 40 THEN 'teuer'
     ELSE 'günstig' END`, sprache: 'sql', optionen: ['`teuer`', '`mittel`', '`günstig`', '`NULL`'], richtig: 1,
        erklaerung: 'Die erste passende Bedingung gewinnt: 50 > 20 ist wahr, also „mittel". Die strengere Bedingung muss zuerst stehen.' },
      { typ: 'text', frage: 'Warum ist es oft besser, Kategorien wie Preisklassen mit `CASE` in der Abfrage zu berechnen, statt sie als Spalte in der Tabelle zu speichern?',
        muster: 'Weil sich die Klasse aus dem Preis ergibt. Gespeichert müsste man sie bei jeder Preisänderung mitändern, sonst widersprechen sich die Daten. Mit CASE ist sie immer aktuell, und die Grenzen lassen sich ändern, ohne die Tabelle anzufassen – zum Beispiel für einen anderen Bericht mit anderen Klassen.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige jede Stadt aus der Tabelle `kunden` nur einmal.', sprache: 'sql', pruefen: ['SELECT\\s+DISTINCT\\s+stadt\\s+FROM\\s+kunden'], muster: 'SELECT DISTINCT stadt FROM kunden;',
        erklaerung: 'DISTINCT direkt nach SELECT entfernt doppelte Zeilen.', tipp: 'SELECT DISTINCT …' },
    ],
    abschluss: {
      gelernt: ['`DISTINCT` entfernt doppelte Zeilen (bei mehreren Spalten zählt die Kombination).', '`CASE WHEN … THEN … ELSE … END` berechnet einen Wert nach Regeln.', 'Die erste passende Bedingung gewinnt – strengste zuerst.', 'Ohne `ELSE` ergibt ein nicht passender Fall `NULL`.'],
      begriffe: [
        { begriff: 'DISTINCT', erklaerung: 'Entfernt doppelte Ergebniszeilen.' },
        { begriff: 'CASE', erklaerung: 'Fallunterscheidung innerhalb einer Abfrage.' },
        { begriff: 'WHEN / THEN', erklaerung: 'Bedingung und Ergebnis eines Falls.' },
        { begriff: 'Kategorisierung', erklaerung: 'Werte in Gruppen einteilen, z. B. Preisklassen.' },
      ],
      wiederholen: ['Erklären, warum in der Lösung `preis = 0` vor `preis < 15` steht.'],
      bonus: 'Gib für jedes Spiel `neu` aus, wenn es keine Bewertung hat, sonst `Top` (ab 4.5), `Gut` (ab 4.0) oder `Solide`. Wo muss die Prüfung auf `IS NULL` stehen?',
      vorschau: 'In **SQL 8** fasst du viele Zeilen zu einer Zahl zusammen: zählen, summieren, Durchschnitt, Minimum und Maximum.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 8
  {
    id: 'sq08', nr: 8, phase: 202, track: 'sql', datenbank: 'spieleshop', dauer: 30,
    titel: 'Zählen und zusammenfassen',
    ziel: 'Du fasst viele Zeilen mit den Aggregatfunktionen `COUNT`, `SUM`, `AVG`, `MIN` und `MAX` zu Kennzahlen zusammen und weißt, wie sie mit `NULL` umgehen.',
    warum: 'Wie viele Bestellungen gab es? Was ist der Durchschnittspreis? Wann war die erste Bestellung? Solche Kennzahlen stehen auf jedem Dashboard und in jedem Bericht. Die Datenbank berechnet sie direkt – auch bei Millionen Zeilen.',
    bezug: 'Bisher hatte jede Ergebniszeile eine Zeile der Tabelle als Vorlage. Aggregatfunktionen fassen **viele Zeilen zu einer** zusammen. `ROUND` aus SQL 2 hilft beim Runden.',
    erklaerung: [
      {
        titel: 'Die fünf Aggregatfunktionen',
        text: '- `COUNT(*)` – Anzahl der Zeilen\n- `SUM(spalte)` – Summe\n- `AVG(spalte)` – Durchschnitt\n- `MIN(spalte)` / `MAX(spalte)` – kleinster / größter Wert (auch bei Texten und Datumsangaben)\n\nDas Ergebnis ist **eine** Zeile mit den berechneten Werten.',
        code: `SELECT COUNT(*) AS bestellungen,
       SUM(menge) AS artikel,
       MIN(datum) AS erste
FROM bestellungen;`,
        sprache: 'sql',
        analogie: 'Aggregatfunktionen sind wie die **Zusammenfassung am Ende eines Kassenbons**: Statt jede Position einzeln anzuschauen, liest du Anzahl der Artikel und Summe ab.',
      },
      {
        titel: 'COUNT(*) und COUNT(spalte)',
        text: '`COUNT(*)` zählt **alle** Zeilen. `COUNT(bewertung)` zählt nur Zeilen, in denen `bewertung` **nicht NULL** ist.\n\nAuch `SUM`, `AVG`, `MIN` und `MAX` überspringen `NULL`-Werte: Der Durchschnitt der Bewertungen wird nur aus den vorhandenen Bewertungen berechnet.',
        achtung: 'Normale Spalten und Aggregatfunktionen ohne `GROUP BY` zu mischen (`SELECT titel, MAX(preis)`) ist in den meisten Datenbanken ein Fehler. SQLite erlaubt es zwar, aber das Ergebnis ist leicht misszuverstehen. Wie man pro Gruppe zählt, lernst du in SQL 9.',
      },
      {
        titel: 'Mit WHERE kombinieren',
        text: '`WHERE` filtert **vor** dem Zusammenfassen: `SELECT COUNT(*) FROM spiele WHERE genre = \'Sport\';` zählt nur die Sportspiele.',
      },
    ],
    andersErklaert: 'Stell dir eine **Klassenarbeit** vor, die gerade korrigiert wurde. Die Lehrerin will nicht jede Note vorlesen, sondern nur die Zusammenfassung:\n\n- Wie viele haben mitgeschrieben? → `COUNT(*)`\n- Wie viele Arbeiten sind schon korrigiert? → `COUNT(note)` (unkorrigierte haben noch keine Note)\n- Was ist der Durchschnitt? → `AVG(note)`\n- Beste und schlechteste Note? → `MIN(note)`, `MAX(note)`\n\nDie einzelnen Arbeiten bleiben im Stapel – du bekommst nur eine Zeile mit den Kennzahlen.',
    beispiele: [
      {
        titel: 'Bewertungen auswerten',
        sprache: 'sql',
        code: `SELECT COUNT(*) AS spiele,
       COUNT(bewertung) AS mit_bewertung,
       ROUND(AVG(bewertung), 2) AS schnitt,
       MAX(bewertung) AS beste
FROM spiele;`,
        zeilen: {
          1: 'Alle 12 Zeilen werden gezählt.',
          2: 'Nur 11 – Ozeanstation hat keine Bewertung und wird übersprungen.',
          3: 'Der Durchschnitt der 11 vorhandenen Bewertungen, auf 2 Stellen gerundet.',
          4: 'Die höchste Bewertung: 4.8.',
        },
        variante: {
          titel: 'Variante: mit WHERE',
          code: `SELECT COUNT(*) AS spiele,
       COUNT(bewertung) AS mit_bewertung,
       ROUND(AVG(bewertung), 2) AS schnitt,
       MAX(bewertung) AS beste
FROM spiele
WHERE studio = 'Klotzwerk';`,
          erklaerung: 'Jetzt werden nur die drei Spiele von Klotzwerk zusammengefasst. `WHERE` wirkt **vor** dem Zählen.',
        },
        fehler: [
          { titel: 'Aggregat in WHERE', code: `SELECT titel
FROM spiele
WHERE preis = MAX(preis);`, erklaerung: 'Aggregatfunktionen dürfen nicht in `WHERE` stehen, denn `WHERE` prüft jede Zeile einzeln, bevor zusammengefasst wird. Meldung: `misuse of aggregate`. Wie es richtig geht, lernst du mit Unterabfragen in SQL 17.' },
          { titel: 'Klammer vergessen', code: `SELECT COUNT * FROM spiele;`, erklaerung: 'Funktionen brauchen Klammern: `COUNT(*)`. Ohne Klammern versteht SQL die Anweisung nicht.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Kennzahlen des Shops',
      dateien: ['sql'],
      text: 'Für ein Dashboard braucht der Shop **eine Zeile** mit fünf Kennzahlen über alle Spiele:\n\n- `anzahl` – Anzahl aller Spiele\n- `bewertet` – Anzahl der Spiele **mit** Bewertung\n- `durchschnittspreis` – Durchschnittspreis, auf 2 Stellen gerundet\n- `hoechstpreis` – der höchste Preis\n- `aeltestes_jahr` – das früheste Erscheinungsjahr',
      anforderungen: [
        'Genau eine Ergebniszeile mit den fünf Spalten in dieser Reihenfolge.',
        '`bewertet` zählt nur Spiele, deren Bewertung nicht `NULL` ist.',
        'Der Durchschnitt wird mit `ROUND(…, 2)` gerundet.',
      ],
      erlaubt: ['`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`', '`ROUND`, `AS`'],
      start: { sql: `-- Fünf Kennzahlen über alle Spiele
SELECT COUNT(*) AS anzahl
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bCOUNT\\s*\\(\\s*bewertung\\s*\\)', label: '`COUNT(bewertung)` zählt nur vorhandene Bewertungen' },
        { typ: 'sqlSrc', muster: '\\bAVG\\s*\\(', label: 'Verwendet `AVG`' },
        { typ: 'sqlErgebnis', spalten: ['anzahl', 'bewertet', 'durchschnittspreis', 'hoechstpreis', 'aeltestes_jahr'], zeilen: [], nurSpalten: true, label: 'Spalten `anzahl`, `bewertet`, `durchschnittspreis`, `hoechstpreis`, `aeltestes_jahr`' },
        { typ: 'sqlErgebnis', zeilen: [[12, 11, 25.24, 59.99, 2016]], label: 'Werte: 12, 11, 25.24, 59.99, 2016' },
      ],
      hilfen: [
        'Jede Kennzahl ist eine Aggregatfunktion mit eigenem Namen, alle stehen nebeneinander nach `SELECT`. Für „mit Bewertung" überlege, wie sich `COUNT(*)` und `COUNT(spalte)` unterscheiden.',
        '`COUNT(*) AS anzahl, COUNT(bewertung) AS bewertet, ROUND(AVG(preis), 2) AS durchschnittspreis, MAX(preis) AS hoechstpreis, MIN(jahr) AS aeltestes_jahr`.',
        { text: 'Skelett:', code: `SELECT COUNT(*) AS anzahl,
       COUNT(___) AS bewertet,
       ROUND(___(preis), 2) AS durchschnittspreis,
       ___(preis) AS hoechstpreis,
       ___(jahr) AS aeltestes_jahr
FROM spiele;` },
        { text: 'Ein vergleichbares Beispiel – **Kennzahlen der Bestellungen**:', code: `SELECT COUNT(*) AS bestellungen,
       SUM(menge) AS artikel,
       MIN(datum) AS erste,
       MAX(datum) AS letzte
FROM bestellungen;`, erklaerung: 'Mehrere Aggregatfunktionen nebeneinander, jede mit eigenem Namen. Das Ergebnis ist genau eine Zeile.' },
      ],
      loesung: {
        sql: `-- Fünf Kennzahlen über alle Spiele
SELECT COUNT(*) AS anzahl,
       COUNT(bewertung) AS bewertet,
       ROUND(AVG(preis), 2) AS durchschnittspreis,
       MAX(preis) AS hoechstpreis,
       MIN(jahr) AS aeltestes_jahr
FROM spiele;`,
        erklaerung: '`COUNT(*)` zählt alle 12 Zeilen, `COUNT(bewertung)` nur die 11 mit Bewertung. `AVG(preis)` bildet den Durchschnitt aller Preise – das Gratisspiel zählt mit 0 mit und senkt ihn. Alle Funktionen stehen nebeneinander, deshalb entsteht genau eine Zeile.',
      },
    },
    zusatzaufgabe: {
      titel: 'Umsatz einer Kundin',
      text: 'Wie viele Artikel hat die Kundin mit der id 5 insgesamt bestellt? Nutze `SUM(menge)` und `WHERE kunde_id = 5`.',
      start: { sql: `SELECT *
FROM bestellungen;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was zählt `COUNT(bewertung)`?', optionen: ['Alle Zeilen', 'Nur Zeilen, in denen bewertung nicht NULL ist', 'Die Summe der Bewertungen', 'Die verschiedenen Bewertungen'], richtig: 1,
        erklaerung: 'COUNT(spalte) überspringt NULL-Werte. Für verschiedene Werte bräuchte man COUNT(DISTINCT bewertung).' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Eine Tabelle hat die Werte 2, 4 und NULL in der Spalte `x`. Was liefert `AVG(x)`?', optionen: ['`2`', '`3`', '`NULL`', '`6`'], richtig: 1,
        erklaerung: 'NULL wird übersprungen: (2 + 4) / 2 = 3.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum meldet diese Abfrage einen Fehler?', code: `SELECT titel FROM spiele WHERE preis > AVG(preis);`, sprache: 'sql', optionen: ['AVG gibt es nicht', 'Aggregatfunktionen dürfen nicht in WHERE stehen', 'preis ist keine Zahl', 'Es fehlt ein Alias'], richtig: 1,
        erklaerung: 'WHERE prüft jede Zeile einzeln, bevor zusammengefasst wird. Für „teurer als der Durchschnitt" braucht man eine Unterabfrage (SQL 17).' },
      { typ: 'text', frage: 'Warum kann `COUNT(*)` ein anderes Ergebnis liefern als `COUNT(bewertung)` – und wann ist welche Variante richtig?',
        muster: 'COUNT(*) zählt alle Zeilen, COUNT(bewertung) nur die mit einem vorhandenen Wert – NULL wird übersprungen. Will man wissen, wie viele Spiele es gibt, nimmt man COUNT(*). Will man wissen, wie viele schon bewertet wurden, nimmt man COUNT(bewertung). Der Unterschied zeigt also, wie viele Werte fehlen.' },
      { typ: 'code', art: 'Praxis', frage: 'Zähle, wie viele Kunden in `Hamburg` wohnen. Die Spalte soll `anzahl` heißen.', sprache: 'sql', pruefen: ['SELECT\\s+COUNT\\s*\\(\\s*\\*\\s*\\)\\s+AS\\s+anzahl', 'FROM\\s+kunden', "WHERE\\s+stadt\\s*=\\s*'Hamburg'"], muster: "SELECT COUNT(*) AS anzahl FROM kunden WHERE stadt = 'Hamburg';",
        erklaerung: 'WHERE filtert zuerst, dann zählt COUNT(*) die übrigen Zeilen.', tipp: 'COUNT(*) … WHERE …' },
    ],
    abschluss: {
      gelernt: ['`COUNT`, `SUM`, `AVG`, `MIN`, `MAX` fassen viele Zeilen zu einer zusammen.', '`COUNT(*)` zählt alle Zeilen, `COUNT(spalte)` nur Nicht-NULL-Werte.', 'Aggregatfunktionen überspringen NULL.', '`WHERE` filtert vor dem Zusammenfassen; Aggregate gehören nicht in `WHERE`.'],
      begriffe: [
        { begriff: 'Aggregatfunktion', erklaerung: 'Funktion, die viele Werte zu einem zusammenfasst.' },
        { begriff: 'COUNT', erklaerung: 'Zählt Zeilen oder Werte.' },
        { begriff: 'AVG', erklaerung: 'Durchschnitt (average).' },
        { begriff: 'Kennzahl', erklaerung: 'Eine zusammengefasste Zahl, z. B. für ein Dashboard.' },
      ],
      wiederholen: ['Erklären, warum `bewertet` 11 und nicht 12 ist.'],
      bonus: 'Berechne den **Gesamtwert** des Sortiments, wenn von jedem Spiel genau ein Exemplar verkauft wird – und dasselbe ohne das Gratisspiel. Ändert sich die Summe? Und der Durchschnitt?',
      vorschau: 'In **SQL 9** zählst du nicht mehr über alle Spiele, sondern **pro Gruppe**: Wie viele Spiele hat jedes Genre?',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 9
  {
    id: 'sq09', nr: 9, phase: 202, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Gruppieren mit GROUP BY',
    ziel: 'Du bildest mit `GROUP BY` Gruppen und berechnest Kennzahlen für jede Gruppe – und weißt, welche Spalten dann in `SELECT` erlaubt sind.',
    warum: '„Umsatz pro Monat", „Bestellungen pro Kunde", „Spiele pro Genre": Die meisten Auswertungen vergleichen Gruppen miteinander. `GROUP BY` ist dafür das wichtigste Werkzeug – und Grundlage jeder Pivot-Tabelle.',
    bezug: 'In SQL 8 hast du über **alle** Zeilen zusammengefasst. `GROUP BY` macht dasselbe für jede Gruppe einzeln.',
    erklaerung: [
      {
        titel: 'Gruppen bilden',
        text: '`GROUP BY genre` teilt die Zeilen in Gruppen mit gleichem Genre. Jede Aggregatfunktion wird dann **pro Gruppe** berechnet, und jede Gruppe wird zu **einer** Ergebniszeile.',
        code: `SELECT genre, COUNT(*) AS anzahl
FROM spiele
GROUP BY genre;`,
        sprache: 'sql',
        analogie: '`GROUP BY` ist wie das **Sortieren von Wäsche in Körbe**: Alle T-Shirts in einen Korb, alle Socken in einen anderen. Dann zählst du jeden Korb einzeln.',
      },
      {
        titel: 'Was in SELECT stehen darf',
        text: 'Nach `GROUP BY` darf in `SELECT` nur stehen:\n\n- die Gruppierungsspalte(n) – hier `genre`\n- Aggregatfunktionen – `COUNT(*)`, `AVG(preis)` …\n\nEine andere Spalte wie `titel` hat pro Gruppe **mehrere** Werte – welcher sollte angezeigt werden? Die meisten Datenbanken melden hier einen Fehler; SQLite zeigt stillschweigend irgendeinen Wert. Verlass dich nicht darauf.',
        achtung: 'Die Reihenfolge der Klauseln: `SELECT … FROM … WHERE … GROUP BY … ORDER BY … LIMIT`.',
      },
      {
        titel: 'Gruppen sortieren',
        text: 'Mit `ORDER BY` sortierst du die Gruppen – auch nach einem Alias einer Aggregatfunktion: `ORDER BY anzahl DESC`. Bei Gleichstand hilft eine zweite Spalte: `ORDER BY anzahl DESC, genre ASC`.',
      },
    ],
    andersErklaert: 'Stell dir eine **Schulfete** vor, bei der alle nach Klassen zusammenstehen sollen: Die 8a in eine Ecke, die 8b in eine andere. Dann geht jemand von Gruppe zu Gruppe und notiert: „8a: 24 Leute, Durchschnittsalter 13,8."\n\nAm Ende steht auf dem Zettel eine Zeile pro Klasse. Was dort **nicht** stehen kann: ein einzelner Name – denn jede Klasse hat viele Namen. Genau deshalb darf in `SELECT` nur die Gruppe selbst und Zusammengefasstes stehen.',
    beispiele: [
      {
        titel: 'Spiele pro Studio',
        sprache: 'sql',
        code: `SELECT studio,
       COUNT(*) AS spiele,
       MAX(preis) AS teuerstes
FROM spiele
GROUP BY studio
ORDER BY spiele DESC, studio;`,
        zeilen: {
          1: 'Die Gruppierungsspalte darf in `SELECT` stehen.',
          2: 'Gezählt wird **pro Studio**.',
          3: 'Auch das Maximum wird für jede Gruppe einzeln berechnet.',
          5: 'Bildet eine Gruppe pro Studio – 5 Studios, also 5 Ergebniszeilen.',
          6: 'Studios mit den meisten Spielen zuerst; bei Gleichstand alphabetisch.',
        },
        variante: {
          titel: 'Variante: mit WHERE',
          code: `SELECT studio,
       COUNT(*) AS spiele,
       MAX(preis) AS teuerstes
FROM spiele
WHERE jahr >= 2021
GROUP BY studio
ORDER BY spiele DESC, studio;`,
          erklaerung: '`WHERE` filtert **vor** dem Gruppieren: Gezählt werden nur Spiele ab 2021. Studios ohne passende Spiele verschwinden ganz.',
        },
        fehler: [
          { titel: 'GROUP BY vor WHERE', code: `SELECT genre, COUNT(*)
FROM spiele
GROUP BY genre
WHERE preis > 10;`, erklaerung: '`WHERE` muss vor `GROUP BY` stehen. Hier gibt es einen Syntaxfehler. Bedingungen für Gruppen schreibt man mit `HAVING` (SQL 10).' },
          { titel: 'Fremde Spalte in SELECT', code: `SELECT genre, titel, COUNT(*)
FROM spiele
GROUP BY genre;`, erklaerung: 'SQLite meldet keinen Fehler, zeigt aber pro Genre einen **beliebigen** Titel. Das Ergebnis sieht plausibel aus, ist aber bedeutungslos – und in fast allen anderen Datenbanken ein Fehler.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Genres im Vergleich',
      dateien: ['sql'],
      text: 'Zeige für jedes **Genre** die Anzahl der Spiele (`anzahl`) und den Durchschnittspreis (`durchschnitt`, auf 2 Stellen gerundet).\n\nSortiere die Genres nach Anzahl absteigend; bei gleicher Anzahl alphabetisch aufsteigend nach Genre.',
      anforderungen: [
        'Spalten: `genre`, `anzahl`, `durchschnitt`.',
        'Eine Zeile pro Genre mit `GROUP BY`.',
        'Sortierung: zuerst `anzahl` absteigend, dann `genre` aufsteigend.',
      ],
      erlaubt: ['`GROUP BY`', '`COUNT`, `AVG`, `ROUND`', '`ORDER BY` mit mehreren Spalten'],
      start: { sql: `-- Anzahl und Durchschnittspreis pro Genre
SELECT genre
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bGROUP\\s+BY\\s+genre\\b', label: 'Gruppiert mit `GROUP BY genre`' },
        { typ: 'sqlErgebnis', spalten: ['genre', 'anzahl', 'durchschnitt'], zeilen: [], nurSpalten: true, label: 'Spalten `genre`, `anzahl`, `durchschnitt`' },
        { typ: 'sqlErgebnis', zeilen: [
          ['Aufbau', 2, 27.49], ['Sport', 2, 27.49], ['Strategie', 2, 22.49], ['Abenteuer', 1, 29.99], ['Horror', 1, 19.99],
          ['Party', 1, 24.99], ['Rennspiel', 1, 0], ['Rollenspiel', 1, 59.99], ['Rätsel', 1, 12.99],
        ], label: '9 Genres mit den richtigen Werten – in der verlangten Reihenfolge' },
      ],
      hilfen: [
        'Eine Zeile pro Genre bedeutet: gruppieren. Danach brauchst du zwei Kennzahlen pro Gruppe – und zum Schluss eine Sortierung mit zwei Kriterien.',
        '`COUNT(*) AS anzahl` und `ROUND(AVG(preis), 2) AS durchschnitt`, dann `GROUP BY genre` und `ORDER BY anzahl DESC, genre ASC`.',
        { text: 'Skelett:', code: `SELECT genre,
       ___ AS anzahl,
       ROUND(___, 2) AS durchschnitt
FROM spiele
GROUP BY ___
ORDER BY ___ DESC, ___ ASC;` },
        { text: 'Ein vergleichbares Beispiel – **Bestellungen pro Kunde**:', code: `SELECT kunde_id,
       COUNT(*) AS bestellungen,
       SUM(menge) AS artikel
FROM bestellungen
GROUP BY kunde_id
ORDER BY bestellungen DESC, kunde_id ASC;`, erklaerung: 'Gruppiert wird nach der Spalte, für die man je eine Zeile möchte. Die Kennzahlen werden pro Gruppe berechnet, sortiert wird mit zwei Kriterien.' },
      ],
      loesung: {
        sql: `-- Anzahl und Durchschnittspreis pro Genre
SELECT genre,
       COUNT(*) AS anzahl,
       ROUND(AVG(preis), 2) AS durchschnitt
FROM spiele
GROUP BY genre
ORDER BY anzahl DESC, genre ASC;`,
        erklaerung: '`GROUP BY genre` bildet neun Gruppen; `COUNT` und `AVG` werden je Gruppe berechnet. Die zweite Sortierspalte entscheidet bei Gleichstand: Aufbau, Sport und Strategie haben je 2 Spiele und stehen alphabetisch. Dass „Rätsel" hinter „Rollenspiel" steht, liegt an SQLite: Umlaute werden nach ihrem Zeichencode sortiert, nicht nach Wörterbuch-Regeln.',
      },
    },
    zusatzaufgabe: {
      titel: 'Kunden pro Stadt',
      text: 'Wie viele Kundinnen und Kunden wohnen in jeder Stadt, und wie alt sind sie im Durchschnitt?',
      start: { sql: `SELECT stadt
FROM kunden;
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Zeilen liefert `SELECT studio, COUNT(*) FROM spiele GROUP BY studio;` bei 5 verschiedenen Studios?', optionen: ['1', '5', '12', '60'], richtig: 1,
        erklaerung: 'Eine Zeile pro Gruppe, also pro Studio.' },
      { typ: 'mc', frage: 'Welche Spalten dürfen nach `GROUP BY genre` sicher in `SELECT` stehen?', optionen: ['Alle Spalten', '`genre` und Aggregatfunktionen', 'Nur Aggregatfunktionen', 'Nur `genre`'], richtig: 1,
        erklaerung: 'Andere Spalten haben pro Gruppe mehrere Werte und sind nicht eindeutig.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist an dieser Abfrage falsch?', code: `SELECT genre, COUNT(*)
FROM spiele
GROUP BY genre
WHERE jahr > 2020;`, sprache: 'sql', optionen: ['COUNT braucht eine Spalte', 'WHERE muss vor GROUP BY stehen', 'genre darf nicht in SELECT', 'Nichts'], richtig: 1,
        erklaerung: 'Reihenfolge: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT.' },
      { typ: 'text', frage: 'Erkläre an einem eigenen Beispiel, was `GROUP BY` macht.',
        muster: 'GROUP BY fasst Zeilen mit gleichem Wert in einer Spalte zu Gruppen zusammen und berechnet Kennzahlen pro Gruppe. Beispiel: Eine Tabelle mit Verkäufen hat eine Spalte monat. SELECT monat, SUM(betrag) FROM verkaeufe GROUP BY monat liefert eine Zeile pro Monat mit dem Umsatz dieses Monats – statt einer Zeile pro einzelnen Verkauf.' },
      { typ: 'code', art: 'Praxis', frage: 'Zähle die Bestellungen pro Spiel (`spiel_id`). Die Anzahl soll `anzahl` heißen.', sprache: 'sql', pruefen: ['SELECT\\s+spiel_id\\s*,\\s*COUNT\\s*\\(\\s*\\*\\s*\\)\\s+AS\\s+anzahl', 'FROM\\s+bestellungen', 'GROUP\\s+BY\\s+spiel_id'], muster: 'SELECT spiel_id, COUNT(*) AS anzahl FROM bestellungen GROUP BY spiel_id;',
        erklaerung: 'Die Gruppierungsspalte steht in SELECT und in GROUP BY, die Anzahl wird pro Gruppe gezählt.', tipp: 'SELECT spalte, COUNT(*) … GROUP BY spalte' },
    ],
    abschluss: {
      gelernt: ['`GROUP BY` bildet Gruppen; Aggregatfunktionen rechnen pro Gruppe.', 'In `SELECT` nur Gruppierungsspalten und Aggregatfunktionen.', '`WHERE` filtert vor dem Gruppieren.', 'Gruppen lassen sich nach Aliasen sortieren, z. B. `ORDER BY anzahl DESC`.'],
      begriffe: [
        { begriff: 'GROUP BY', erklaerung: 'Fasst Zeilen mit gleichem Wert zu Gruppen zusammen.' },
        { begriff: 'Gruppe', erklaerung: 'Alle Zeilen mit demselben Wert in der Gruppierungsspalte.' },
        { begriff: 'Sortierfolge (Kollation)', erklaerung: 'Regeln, nach denen Texte sortiert werden – z. B. wo Umlaute einsortiert werden.' },
      ],
      wiederholen: ['Die vollständige Reihenfolge der Klauseln mit GROUP BY aufschreiben.'],
      bonus: 'Gruppiere nach **zwei** Spalten: Wie viele Spiele hat jedes Studio in jedem Genre? (`GROUP BY studio, genre`)',
      vorschau: 'In **SQL 10** filterst du ganze Gruppen mit `HAVING` – zum Beispiel nur Studios mit mindestens drei Spielen.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 10
  {
    id: 'sq10', nr: 10, phase: 202, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Gruppen filtern mit HAVING',
    ziel: 'Du filterst Gruppen mit `HAVING`, kombinierst es mit `WHERE` und kennst die Reihenfolge, in der eine Abfrage ausgewertet wird.',
    warum: '„Nur Kunden mit mehr als fünf Bestellungen", „Produkte, die mindestens zehnmal verkauft wurden", „Monate mit Umsatz über dem Ziel": Viele Auswertungen fragen nach Gruppen, die eine Bedingung erfüllen. Wer `WHERE` und `HAVING` verwechselt, bekommt Fehler – oder still falsche Zahlen.',
    bezug: 'In SQL 8 hast du gelernt, dass Aggregatfunktionen nicht in `WHERE` stehen dürfen. `HAVING` ist genau dafür gedacht.',
    erklaerung: [
      {
        titel: 'HAVING',
        text: '`HAVING` steht nach `GROUP BY` und filtert **Gruppen** – mit Bedingungen, in denen Aggregatfunktionen vorkommen dürfen:',
        code: `SELECT genre, COUNT(*) AS anzahl
FROM spiele
GROUP BY genre
HAVING COUNT(*) >= 2;`,
        sprache: 'sql',
        analogie: '`WHERE` ist der **Türsteher am Eingang** – er prüft jede Person einzeln, bevor sie in eine Gruppe darf. `HAVING` ist der **Schiedsrichter am Ende** – er schaut sich die fertigen Gruppen an und streicht die, die zu klein sind.',
      },
      {
        titel: 'Reihenfolge der Auswertung',
        text: 'Eine Abfrage wird nicht in der Reihenfolge ausgewertet, in der man sie schreibt:\n\n1. `FROM` – welche Tabelle\n2. `WHERE` – einzelne Zeilen filtern\n3. `GROUP BY` – Gruppen bilden\n4. `HAVING` – Gruppen filtern\n5. `SELECT` – Spalten berechnen\n6. `ORDER BY` – sortieren\n7. `LIMIT` – begrenzen\n\nDeshalb kann `WHERE` noch keine Gruppen kennen – und `HAVING` schon.',
        achtung: 'In SQLite darfst du in `HAVING` auch einen Alias aus `SELECT` benutzen (`HAVING anzahl >= 2`). Viele andere Datenbanken erlauben das nicht – mit `HAVING COUNT(*) >= 2` bist du überall auf der sicheren Seite.',
      },
      {
        titel: 'WHERE und HAVING zusammen',
        text: 'Beides lässt sich kombinieren: `WHERE` entscheidet, welche Zeilen überhaupt mitgezählt werden; `HAVING` entscheidet danach, welche Gruppen im Ergebnis bleiben.',
      },
    ],
    andersErklaert: 'Stell dir eine **Sportwoche** vor, bei der Mannschaften antreten:\n\n1. Am Eingang werden alle ohne Sportschuhe weggeschickt (`WHERE`).\n2. Die übrigen bilden Mannschaften nach Klassen (`GROUP BY`).\n3. Mannschaften mit weniger als 5 Leuten dürfen nicht antreten (`HAVING`).\n\nDie Reihenfolge ist wichtig: Wer keine Sportschuhe hat, zählt gar nicht erst zur Mannschaft – deshalb kann eine Klasse dadurch unter 5 Leute fallen.',
    beispiele: [
      {
        titel: 'Gute Genres',
        sprache: 'sql',
        code: `SELECT genre,
       COUNT(*) AS anzahl,
       ROUND(AVG(bewertung), 2) AS schnitt
FROM spiele
GROUP BY genre
HAVING AVG(bewertung) >= 4.0
ORDER BY schnitt DESC;`,
        zeilen: {
          5: 'Eine Gruppe pro Genre.',
          6: 'Nur Genres, deren durchschnittliche Bewertung mindestens 4.0 beträgt. Eine Aggregatfunktion in einer Bedingung – das geht nur in `HAVING`.',
          7: 'Die besten Genres zuerst.',
        },
        variante: {
          titel: 'Variante: WHERE statt HAVING',
          code: `SELECT genre,
       COUNT(*) AS anzahl,
       ROUND(AVG(bewertung), 2) AS schnitt
FROM spiele
WHERE bewertung >= 4.0
GROUP BY genre
ORDER BY schnitt DESC;`,
          erklaerung: 'Eine andere Frage! Jetzt werden vorher alle **einzelnen Spiele** unter 4.0 entfernt. Sport bleibt zum Beispiel ganz weg, weil beide Sportspiele unter 4.0 liegen – Strategie bleibt mit nur einem Spiel übrig. Zahlen und Gruppen ändern sich.',
        },
        fehler: [
          { titel: 'Aggregat in WHERE', code: `SELECT genre, COUNT(*)
FROM spiele
WHERE COUNT(*) >= 2
GROUP BY genre;`, erklaerung: '`WHERE` kennt noch keine Gruppen: `misuse of aggregate`. Bedingungen für Gruppen gehören in `HAVING` nach `GROUP BY`.' },
          { titel: 'HAVING vor GROUP BY', code: `SELECT genre, COUNT(*)
FROM spiele
HAVING COUNT(*) >= 2
GROUP BY genre;`, erklaerung: 'Die Schreib-Reihenfolge ist fest: `… WHERE … GROUP BY … HAVING … ORDER BY …`. Hier gibt es einen Syntaxfehler.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Starke Studios',
      dateien: ['sql'],
      text: 'Der Shop sucht Studios für eine Werbeaktion. Berücksichtigt werden nur **kostenpflichtige** Spiele (Preis über 0). Zeige alle Studios, die **mindestens drei** solcher Spiele haben:\n\n- `studio`\n- `spiele` – Anzahl ihrer kostenpflichtigen Spiele\n- `schnitt` – durchschnittliche Bewertung, auf 2 Stellen gerundet\n\nSortiere nach `schnitt` absteigend.',
      anforderungen: [
        'Gratisspiele werden mit `WHERE` vor dem Gruppieren ausgeschlossen.',
        'Gruppen mit weniger als drei Spielen werden mit `HAVING` entfernt.',
        'Spalten: `studio`, `spiele`, `schnitt`; sortiert nach `schnitt` absteigend.',
      ],
      erlaubt: ['`WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`', '`COUNT`, `AVG`, `ROUND`'],
      start: { sql: `-- Studios mit mindestens drei kostenpflichtigen Spielen
SELECT studio, COUNT(*) AS spiele
FROM spiele
GROUP BY studio;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bWHERE\\s+preis\\s*(>\\s*0|>=\\s*0\\.01|<>\\s*0|!=\\s*0)', label: '`WHERE` schließt Gratisspiele aus' },
        { typ: 'sqlSrc', muster: '\\bHAVING\\b', label: 'Verwendet `HAVING`' },
        { typ: 'sqlErgebnis', spalten: ['studio', 'spiele', 'schnitt'], zeilen: [], nurSpalten: true, label: 'Spalten `studio`, `spiele`, `schnitt`' },
        { typ: 'sqlErgebnis', zeilen: [['Nordlicht Games', 3, 4.4], ['Klotzwerk', 3, 4.3]], label: 'Genau Nordlicht Games (4.4) und Klotzwerk (4.3) – Rasant Studios fällt ohne das Gratisspiel heraus' },
      ],
      hilfen: [
        'Zwei Filter an zwei Stellen: einer für einzelne Spiele (vor dem Gruppieren), einer für ganze Studios (nach dem Gruppieren). Welcher gehört wohin?',
        '`WHERE preis > 0` vor `GROUP BY studio`, danach `HAVING COUNT(*) >= 3`. Die Bewertung: `ROUND(AVG(bewertung), 2) AS schnitt`, sortiert mit `ORDER BY schnitt DESC`.',
        { text: 'Skelett:', code: `SELECT studio,
       COUNT(*) AS spiele,
       ROUND(AVG(___), 2) AS schnitt
FROM spiele
WHERE ___
GROUP BY studio
HAVING ___
ORDER BY ___ DESC;` },
        { text: 'Ein vergleichbares Beispiel – **Stammkunden**:', code: `SELECT kunde_id,
       COUNT(*) AS bestellungen
FROM bestellungen
WHERE datum >= '2024-02-01'
GROUP BY kunde_id
HAVING COUNT(*) >= 2
ORDER BY bestellungen DESC;`, erklaerung: '`WHERE` filtert einzelne Bestellungen (nur ab Februar), `HAVING` filtert danach ganze Kunden (mindestens zwei Bestellungen).' },
      ],
      loesung: {
        sql: `-- Studios mit mindestens drei kostenpflichtigen Spielen
SELECT studio,
       COUNT(*) AS spiele,
       ROUND(AVG(bewertung), 2) AS schnitt
FROM spiele
WHERE preis > 0
GROUP BY studio
HAVING COUNT(*) >= 3
ORDER BY schnitt DESC;`,
        erklaerung: '`WHERE preis > 0` entfernt das Gratisspiel Retro Racer, **bevor** gezählt wird. Dadurch hat Rasant Studios nur noch zwei Spiele und fällt bei `HAVING COUNT(*) >= 3` heraus. Ohne das `WHERE` stünde Rasant Studios mit drei Spielen im Ergebnis – genau dieser Unterschied zeigt, wann gefiltert wird.',
      },
    },
    zusatzaufgabe: {
      titel: 'Beliebte Spiele',
      text: 'Welche Spiele (`spiel_id`) wurden insgesamt mindestens dreimal bestellt (Summe der `menge`)?',
      start: { sql: `SELECT spiel_id, SUM(menge) AS stueck
FROM bestellungen
GROUP BY spiel_id;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Wofür ist `HAVING` da?', optionen: ['Um einzelne Zeilen vor dem Gruppieren zu filtern', 'Um Gruppen nach dem Gruppieren zu filtern', 'Um Spalten umzubenennen', 'Um Tabellen zu verbinden'], richtig: 1,
        erklaerung: 'HAVING prüft Bedingungen für ganze Gruppen, auch mit Aggregatfunktionen.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'In welcher Reihenfolge wertet die Datenbank diese Teile aus?', optionen: ['SELECT → WHERE → GROUP BY → HAVING', 'FROM → WHERE → GROUP BY → HAVING → SELECT', 'FROM → GROUP BY → WHERE → HAVING', 'HAVING → GROUP BY → WHERE → FROM'], richtig: 1,
        erklaerung: 'Erst Zeilen filtern, dann gruppieren, dann Gruppen filtern, dann die Ausgabe berechnen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Zeile führt zu einem Fehler?', code: `SELECT studio, COUNT(*)
FROM spiele
WHERE COUNT(*) > 2
GROUP BY studio;`, sprache: 'sql', optionen: ['Zeile 1', 'Zeile 2', 'Zeile 3', 'Zeile 4'], richtig: 2,
        erklaerung: 'Aggregatfunktionen dürfen nicht in WHERE stehen. Richtig: HAVING COUNT(*) > 2 nach GROUP BY.' },
      { typ: 'text', frage: 'Erkläre den Unterschied zwischen `WHERE` und `HAVING` mit einem Beispiel.',
        muster: 'WHERE filtert einzelne Zeilen, bevor gruppiert wird; HAVING filtert fertige Gruppen danach und darf Aggregatfunktionen enthalten. Beispiel: Bei Bestellungen schließt WHERE datum >= 2024-01-01 alte Bestellungen aus. HAVING COUNT(*) >= 3 behält danach nur Kunden, die im verbleibenden Zeitraum mindestens dreimal bestellt haben.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige alle Städte aus `kunden`, in denen mindestens zwei Kunden wohnen.', sprache: 'sql', pruefen: ['SELECT\\s+stadt', 'FROM\\s+kunden', 'GROUP\\s+BY\\s+stadt', 'HAVING\\s+COUNT\\s*\\(\\s*\\*\\s*\\)\\s*>=\\s*2'], muster: 'SELECT stadt, COUNT(*) AS anzahl FROM kunden GROUP BY stadt HAVING COUNT(*) >= 2;',
        erklaerung: 'Gruppieren nach Stadt, dann mit HAVING nur Gruppen mit mindestens zwei Zeilen behalten.', tipp: 'GROUP BY … HAVING COUNT(*) >= 2' },
    ],
    abschluss: {
      gelernt: ['`HAVING` filtert Gruppen und darf Aggregatfunktionen enthalten.', '`WHERE` filtert Zeilen vor dem Gruppieren, `HAVING` Gruppen danach.', 'Auswertungsreihenfolge: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.', 'Wo gefiltert wird, verändert das Ergebnis.'],
      begriffe: [
        { begriff: 'HAVING', erklaerung: 'Bedingung für Gruppen nach GROUP BY.' },
        { begriff: 'Auswertungsreihenfolge', erklaerung: 'Die Reihenfolge, in der die Datenbank die Klauseln abarbeitet.' },
        { begriff: 'Filter', erklaerung: 'Bedingung, die Zeilen oder Gruppen entfernt.' },
      ],
      wiederholen: ['Erklären, warum Rasant Studios in der Lösung fehlt.'],
      bonus: 'Schreibe die Lösung so um, dass `WHERE preis > 0` fehlt. Vergleiche beide Ergebnisse und erkläre jeden Unterschied in einem Satz.',
      vorschau: 'Mit **SQL 11** arbeitest du mit Texten und Datumswerten – zum Beispiel, um Bestellungen pro Monat auszuwerten.',
    },
  },
]);
