/* Lernbereich SQL – Lektionen 1 bis 5 (ausgearbeitet)
   Alle Lektionen arbeiten mit der Beispieldatenbank „spieleshop" (data/sql-datenbanken.js).
   Prüfungen: sqlSrc (Quelltext), sqlErgebnis (letzte Ergebnistabelle). */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── SQL 1
  {
    id: 'sq01', nr: 1, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 30,
    titel: 'Datenbanken und dein erstes SELECT',
    ziel: 'Du verstehst, wie eine **Datenbank** aus Tabellen, Zeilen und Spalten aufgebaut ist, und holst mit `SELECT … FROM …` gezielt Daten heraus.',
    warum: 'Fast jede App speichert ihre Daten in einer Datenbank: Nutzerkonten, Bestellungen, Nachrichten, Highscores. SQL ist die Sprache, mit der man diese Daten abfragt – und sie wird seit Jahrzehnten in praktisch jeder Firma genutzt, von der Entwicklung bis zur Datenanalyse und zum Projektmanagement.',
    bezug: 'Wenn du schon mit einer Tabellenkalkulation gearbeitet hast, kennst du das Prinzip: Spalten mit Überschriften, darunter Zeilen mit Werten. Eine Datenbanktabelle sieht genauso aus – nur fragst du sie mit Befehlen ab, statt zu klicken.',
    erklaerung: [
      {
        titel: 'Tabellen, Zeilen und Spalten',
        text: 'Eine **Datenbank** besteht aus **Tabellen**. Unser Beispiel ist ein kleiner Spieleshop mit den Tabellen `spiele`, `kunden` und `bestellungen`.\n\n- Jede **Spalte** hat einen Namen und eine feste Art von Inhalt, zum Beispiel `titel` (Text) oder `preis` (Zahl).\n- Jede **Zeile** ist ein Eintrag – hier ein Spiel mit all seinen Werten.\n\nMit dem Knopf **„Datenbank ansehen"** im Labor siehst du jederzeit alle Tabellen mit ihrem Inhalt.',
        analogie: 'Eine Tabelle ist wie eine **Klassenliste**: Oben stehen die Überschriften (Name, Geburtstag, Klasse), darunter eine Zeile pro Person. Die Datenbank ist der Ordner, in dem mehrere solcher Listen liegen.',
      },
      {
        titel: 'SELECT … FROM …',
        text: 'Eine Abfrage beginnt mit `SELECT`. Danach nennst du die **Spalten**, die du sehen willst, und nach `FROM` die **Tabelle**.\n\n- `SELECT * FROM spiele;` – der Stern `*` bedeutet „alle Spalten".\n- `SELECT titel, preis FROM spiele;` – nur diese zwei Spalten, getrennt durch ein Komma.\n\nDas Ergebnis ist wieder eine Tabelle – die **Ergebnistabelle**. Die Datenbank selbst wird dabei nicht verändert.',
        code: `SELECT titel, preis
FROM spiele;`,
        sprache: 'sql',
        achtung: 'Zwischen den Spaltennamen steht ein **Komma**, nach der letzten Spalte aber keins. `SELECT titel, preis, FROM spiele` ergibt einen Syntaxfehler.',
      },
      {
        titel: 'Schreibweise',
        text: '- SQL-Befehle wie `SELECT` und `FROM` dürfen klein oder groß geschrieben werden. Üblich ist **GROSS** – so sieht man sofort, was Befehl und was Name ist.\n- Zeilenumbrüche sind egal. Längere Abfragen schreibt man über mehrere Zeilen.\n- Ein **Semikolon** `;` beendet eine Anweisung. Bei mehreren Anweisungen ist es Pflicht.\n- Kommentare beginnen mit zwei Bindestrichen: `-- das ist ein Kommentar`.',
      },
    ],
    andersErklaert: 'Stell dir eine **Bibliothekarin** vor, die nur auf genaue Anfragen reagiert. Du sagst nicht „Gib mir irgendwas", sondern: „**Zeige mir** (SELECT) **Titel und Preis** (die Spalten) **aus dem Regal Spiele** (FROM spiele)."\n\nSie holt nichts aus dem Regal heraus und stellt nichts um – sie schreibt dir nur eine Liste mit genau den Angaben, nach denen du gefragt hast. Diese Liste ist deine Ergebnistabelle.',
    beispiele: [
      {
        titel: 'Ausgewählte Spalten abfragen',
        sprache: 'sql',
        code: `-- Welche Spiele gibt es, und von welchem Studio?
SELECT titel, studio
FROM spiele;`,
        zeilen: {
          1: 'Ein **Kommentar**: Er erklärt die Abfrage und wird von der Datenbank ignoriert.',
          2: '`SELECT` und die gewünschten Spalten, getrennt durch Kommas. Die Reihenfolge hier bestimmt die Reihenfolge im Ergebnis.',
          3: '`FROM` nennt die Tabelle. Das Semikolon beendet die Anweisung.',
        },
        variante: {
          titel: 'Variante: alle Spalten mit *',
          code: `-- Welche Spiele gibt es, und von welchem Studio?
SELECT *
FROM spiele;`,
          erklaerung: 'Mit `*` kommen **alle** Spalten in der Reihenfolge der Tabelle: id, titel, genre, jahr, preis, bewertung, studio. Praktisch zum Erkunden – in echten Programmen nennt man die Spalten aber meist ausdrücklich, damit klar ist, welche Daten gebraucht werden.',
        },
        fehler: [
          { titel: 'Komma vergessen', code: `SELECT titel studio
FROM spiele;`, erklaerung: 'Ohne Komma liest SQL `studio` als **neuen Namen** für die Spalte `titel` (dazu mehr in SQL 2). Es kommt kein Fehler – aber nur eine Spalte, mit der falschen Überschrift. Tückisch!' },
          { titel: 'Tabellenname falsch geschrieben', code: `SELECT titel, studio
FROM spiel;`, erklaerung: 'Die Tabelle heißt `spiele`. Die Meldung lautet `no such table: spiel`. Prüfe mit „Datenbank ansehen", wie die Tabellen genau heißen.' },
        ],
      },
      {
        titel: 'Mehrere Abfragen nacheinander',
        sprache: 'sql',
        code: `SELECT name, stadt FROM kunden;
SELECT id, kunde_id, spiel_id FROM bestellungen;`,
        zeilen: {
          1: 'Die erste Anweisung – sie endet mit einem Semikolon.',
          2: 'Die zweite Anweisung. Im Labor erscheint für jede Abfrage eine eigene Ergebnistabelle.',
        },
      },
    ],
    aufgabe: {
      titel: 'Die Spieleliste',
      dateien: ['sql'],
      text: 'Der Shop braucht eine einfache Übersicht über das Sortiment. Schreibe eine Abfrage, die für **alle Spiele** den **Titel**, das **Genre** und das **Erscheinungsjahr** zeigt – genau diese drei Spalten in dieser Reihenfolge.\n\nTipp: Mit „Datenbank ansehen" findest du heraus, wie die Spalten heißen.',
      anforderungen: [
        'Die Abfrage liest aus der Tabelle `spiele`.',
        'Das Ergebnis hat genau die Spalten `titel`, `genre` und `jahr` – in dieser Reihenfolge.',
        'Alle 12 Spiele sind im Ergebnis.',
        'Verwende nicht `*`, sondern nenne die Spalten.',
      ],
      erlaubt: ['`SELECT`, `FROM`', 'Kommentare mit `--`'],
      start: { sql: `-- Zeige Titel, Genre und Erscheinungsjahr aller Spiele
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bSELECT\\b[\\s\\S]*\\bFROM\\s+spiele\\b', label: 'Eine Abfrage `SELECT … FROM spiele`' },
        { typ: 'sqlSrc', muster: '\\bSELECT\\s+\\*', nicht: true, label: 'Die Spalten werden genannt (kein `*`)' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'genre', 'jahr'], zeilen: [], label: 'Spalten `titel`, `genre`, `jahr` in dieser Reihenfolge', nurSpalten: true },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [
          ['Sternenfahrer', 'Abenteuer', 2021], ['Pixel-Bauer', 'Aufbau', 2019], ['Turbo Liga', 'Sport', 2023], ['Schattenwald', 'Horror', 2020],
          ['Kochchaos', 'Party', 2022], ['Galaxis Taktik', 'Strategie', 2018], ['Drachenpfad', 'Rollenspiel', 2023], ['Mini Golf Mania', 'Sport', 2017],
          ['Code Knacker', 'Rätsel', 2021], ['Ozeanstation', 'Aufbau', 2024], ['Retro Racer', 'Rennspiel', 2016], ['Burgbelagerung', 'Strategie', 2022],
        ], label: 'Alle 12 Spiele mit den richtigen Werten' },
      ],
      hilfen: [
        'Eine Abfrage braucht zwei Teile: **was** du sehen willst (die Spalten) und **woher** (die Tabelle). Wie heißen die drei Spalten in der Tabelle genau?',
        'Die Spalten heißen `titel`, `genre` und `jahr`. Schreibe sie nach `SELECT`, getrennt durch Kommas, und nach `FROM` den Tabellennamen `spiele`.',
        { text: 'Skelett:', code: `SELECT ___, ___, ___
FROM ___;` },
        { text: 'Ein vergleichbares Beispiel mit der Tabelle `kunden`:', code: `SELECT name, stadt, alter_jahre
FROM kunden;`, erklaerung: 'Drei Spalten, durch Kommas getrennt, aus einer Tabelle. Genau so funktioniert auch deine Spieleliste – nur mit anderen Namen.' },
      ],
      loesung: {
        sql: `-- Zeige Titel, Genre und Erscheinungsjahr aller Spiele
SELECT titel, genre, jahr
FROM spiele;`,
        erklaerung: '`SELECT` nennt die drei Spalten in der gewünschten Reihenfolge, `FROM` die Tabelle. Weil es keine Bedingung gibt, kommen alle 12 Zeilen ins Ergebnis. Die Reihenfolge der Spalten im Ergebnis entspricht der Reihenfolge nach `SELECT` – nicht der Reihenfolge in der Tabelle.',
      },
    },
    zusatzaufgabe: {
      titel: 'Die anderen Tabellen erkunden',
      text: 'Frage alle Spalten der Tabelle `bestellungen` ab. Welche Spalten verweisen deiner Meinung nach auf die anderen Tabellen? (Das ist das Thema von Phase 3.)',
      start: { sql: `-- Alle Spalten der Bestellungen
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was ist in einer Datenbanktabelle eine **Zeile**?', optionen: ['Eine Überschrift wie „preis"', 'Ein einzelner Eintrag, z. B. ein Spiel mit all seinen Werten', 'Eine ganze Tabelle', 'Ein SQL-Befehl'], richtig: 1,
        erklaerung: 'Spalten sind die Eigenschaften (titel, preis …), Zeilen die einzelnen Einträge. Eine Zeile enthält für jede Spalte einen Wert.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Spalten hat das Ergebnis dieser Abfrage?', code: `SELECT titel, preis, studio
FROM spiele;`, sprache: 'sql', optionen: ['1', '3', '7', '12'], richtig: 1,
        erklaerung: 'Es werden genau die drei genannten Spalten ausgegeben. 12 wäre die Anzahl der **Zeilen**, 7 die Anzahl aller Spalten der Tabelle.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum meldet diese Abfrage einen Syntaxfehler?', code: `SELECT titel, preis,
FROM spiele;`, sprache: 'sql', optionen: ['FROM muss kleingeschrieben werden', 'Nach der letzten Spalte steht ein Komma zu viel', 'Es fehlt ein *', 'Die Abfrage muss in einer Zeile stehen'], richtig: 1,
        erklaerung: 'Nach dem Komma erwartet SQL eine weitere Spalte, findet aber `FROM`. Groß- und Kleinschreibung sowie Zeilenumbrüche sind dagegen egal.' },
      { typ: 'text', frage: 'Warum nennt man in echten Programmen die Spalten meist einzeln, statt `SELECT *` zu schreiben?',
        muster: 'Weil man so genau die Daten bekommt, die man braucht – nicht mehr. Das ist übersichtlicher, schneller bei großen Tabellen und sicherer: Kommt später eine neue Spalte dazu (zum Beispiel ein Passwort-Hash), landet sie nicht aus Versehen im Ergebnis. Außerdem sieht man beim Lesen der Abfrage sofort, welche Daten verwendet werden.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Abfrage, die Name und Stadt aller Einträge der Tabelle `kunden` zeigt.', sprache: 'sql', pruefen: ['SELECT\\s+name\\s*,\\s*stadt\\s+FROM\\s+kunden'], muster: 'SELECT name, stadt FROM kunden;',
        erklaerung: 'Zwei Spalten nach SELECT, durch ein Komma getrennt, und die Tabelle nach FROM.', tipp: 'SELECT spalte, spalte FROM tabelle;' },
    ],
    abschluss: {
      gelernt: ['Eine Datenbank besteht aus Tabellen mit Spalten und Zeilen.', '`SELECT spalten FROM tabelle;` liefert eine Ergebnistabelle.', '`*` steht für alle Spalten.', 'Befehle schreibt man üblicherweise groß; Kommentare beginnen mit `--`.'],
      begriffe: [
        { begriff: 'Datenbank', erklaerung: 'Geordnete Sammlung von Daten in Tabellen.' },
        { begriff: 'Tabelle', erklaerung: 'Daten in Spalten (Eigenschaften) und Zeilen (Einträgen).' },
        { begriff: 'SQL', erklaerung: 'Structured Query Language – die Sprache für Datenbankabfragen.' },
        { begriff: 'SELECT', erklaerung: 'Befehl zum Abfragen von Daten.' },
        { begriff: 'Ergebnistabelle', erklaerung: 'Die Tabelle, die eine Abfrage zurückliefert.' },
      ],
      wiederholen: ['Ohne Nachschauen die Spalten der Tabelle `spiele` aufzählen.'],
      bonus: 'Frage in **einer** Ausführung alle drei Tabellen nacheinander ab (drei Anweisungen mit Semikolon). Welche Tabelle hat die meisten Zeilen?',
      vorschau: 'In **SQL 2** rechnest du direkt in der Abfrage – zum Beispiel einen Rabattpreis – und gibst den neuen Spalten verständliche Namen.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 2
  {
    id: 'sq02', nr: 2, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 30,
    titel: 'Spalten berechnen und umbenennen',
    ziel: 'Du berechnest neue Werte direkt in der Abfrage, rundest sie mit `ROUND()` und gibst Spalten mit `AS` verständliche Namen.',
    warum: 'Oft stehen die Zahlen, die du brauchst, nicht fertig in der Tabelle: Preise mit Rabatt, Preise mit Steuer, Alter aus dem Geburtsjahr. Statt die Daten zu exportieren und nachzurechnen, rechnet die Datenbank das in Sekundenbruchteilen für alle Zeilen auf einmal.',
    bezug: 'In SQL 1 hast du Spalten mit `SELECT` ausgewählt. Jetzt kommen neben vorhandenen Spalten auch **berechnete** Spalten dazu.',
    erklaerung: [
      {
        titel: 'Rechnen in SELECT',
        text: 'Nach `SELECT` darfst du nicht nur Spaltennamen schreiben, sondern auch **Ausdrücke**: `preis * 2`, `preis + 5`, `jahr - 2000`. SQL berechnet den Ausdruck für jede Zeile einzeln.\n\nDie Rechenzeichen: `+`, `-`, `*`, `/`.',
        code: `SELECT titel, preis, preis * 2
FROM spiele;`,
        sprache: 'sql',
        achtung: 'Teilst du zwei **ganze** Zahlen, rechnet SQLite ganzzahlig: `7 / 2` ergibt `3`. Mit einer Kommazahl klappt es: `7 / 2.0` ergibt `3.5`. Kommazahlen schreibt man mit **Punkt**.',
      },
      {
        titel: 'Runden mit ROUND()',
        text: '`ROUND(wert, stellen)` rundet auf die angegebene Zahl von Nachkommastellen. `ROUND(23.992, 2)` ergibt `23.99`. Für Geldbeträge rundet man fast immer auf 2 Stellen.\n\n`ROUND` ist eine **Funktion**: ein Name, dahinter in Klammern die Werte, mit denen sie arbeiten soll.',
      },
      {
        titel: 'Neue Namen mit AS',
        text: 'Eine berechnete Spalte heißt im Ergebnis so wie ihr Ausdruck, zum Beispiel `preis * 2`. Mit `AS` gibst du ihr einen verständlichen Namen – einen **Alias**:\n\n`SELECT preis * 2 AS doppelpreis FROM spiele;`\n\nAuch vorhandene Spalten kannst du umbenennen: `titel AS spiel`. Die Tabelle selbst ändert sich dabei nicht – nur die Überschrift im Ergebnis.',
        analogie: 'Ein Alias ist wie ein **Namensschild auf einem Glas** im Kühlschrank: Der Inhalt bleibt derselbe, aber jeder versteht sofort, was drin ist.',
      },
    ],
    andersErklaert: 'Stell dir eine **Preisliste an der Kasse** vor. In der Tabelle stehen nur die normalen Preise. Für eine Rabattaktion schreibt die Kassiererin in eine neue Spalte daneben: „Preis mal 0,8" – für jede Zeile – und darüber die Überschrift „Aktionspreis".\n\nGenau das macht `SELECT titel, preis, preis * 0.8 AS aktionspreis`: Die Datenbank rechnet für jede Zeile und schreibt die Überschrift darüber. Die ursprüngliche Preisliste bleibt dabei unberührt.',
    beispiele: [
      {
        titel: 'Preis mit Mehrwertsteuer',
        sprache: 'sql',
        code: `SELECT titel,
       preis AS netto,
       ROUND(preis * 1.19, 2) AS brutto
FROM spiele;`,
        zeilen: {
          1: 'Eine normale Spalte. Mehrere Spalten über mehrere Zeilen zu verteilen macht lange Abfragen lesbarer.',
          2: 'Die vorhandene Spalte `preis` bekommt im Ergebnis die Überschrift `netto`.',
          3: 'Für jede Zeile wird `preis * 1.19` berechnet, auf 2 Stellen gerundet und `brutto` genannt.',
          4: 'Wie immer: die Tabelle nach `FROM`.',
        },
        variante: {
          titel: 'Variante: ohne ROUND und ohne AS',
          code: `SELECT titel,
       preis,
       preis * 1.19
FROM spiele;`,
          erklaerung: 'Das Ergebnis ist rechnerisch gleich, aber die Spalte heißt `preis * 1.19` und enthält Werte wie `35.6881`. Für Menschen schwer zu lesen – deshalb Runden und Umbenennen.',
        },
        fehler: [
          { titel: 'Komma statt Punkt', code: `SELECT titel, preis * 1,19 AS brutto
FROM spiele;`, erklaerung: 'SQL liest `preis * 1` als eine Spalte und `19 AS brutto` als eine weitere – es entstehen zwei falsche Spalten statt einer richtigen. Kommazahlen immer mit **Punkt** schreiben: `1.19`.' },
          { titel: 'Klammer vergessen', code: `SELECT titel, ROUND(preis * 1.19, 2 AS brutto
FROM spiele;`, erklaerung: 'Die Klammer von `ROUND(` wird nie geschlossen: Syntaxfehler. Zu jeder öffnenden gehört eine schließende Klammer.' },
        ],
      },
      {
        titel: 'Texte verbinden',
        sprache: 'sql',
        code: `SELECT titel || ' (' || jahr || ')' AS anzeige
FROM spiele;`,
        zeilen: {
          1: '`||` hängt Texte aneinander. Ergebnis z. B. `Sternenfahrer (2021)`. Feste Texte stehen in **einfachen** Anführungszeichen.',
          2: 'Die Tabelle, aus der Titel und Jahr kommen.',
        },
      },
    ],
    aufgabe: {
      titel: 'Die Rabattliste',
      dateien: ['sql'],
      text: 'Der Shop plant eine Rabattaktion: **20 % auf alles**. Erstelle eine Liste mit dem **Titel**, dem **normalen Preis** und dem **Rabattpreis** jedes Spiels.\n\nDer Rabattpreis ist der Preis mal `0.8`, gerundet auf **2 Nachkommastellen**. Die Spalte soll im Ergebnis `rabattpreis` heißen.',
      anforderungen: [
        'Spalten im Ergebnis: `titel`, `preis`, `rabattpreis` – in dieser Reihenfolge.',
        'Der Rabattpreis wird mit `ROUND(…, 2)` gerundet.',
        'Die berechnete Spalte bekommt mit `AS` den Namen `rabattpreis`.',
        'Alle 12 Spiele sind enthalten.',
      ],
      erlaubt: ['`SELECT`, `FROM`, `AS`', 'Rechenzeichen und `ROUND()`'],
      start: { sql: `-- Titel, Preis und Rabattpreis (20 % günstiger) aller Spiele
SELECT titel, preis
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bROUND\\s*\\(', label: 'Verwendet `ROUND()`' },
        { typ: 'sqlSrc', muster: '\\bAS\\s+rabattpreis\\b', label: 'Alias `AS rabattpreis`' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'preis', 'rabattpreis'], zeilen: [], nurSpalten: true, label: 'Spalten `titel`, `preis`, `rabattpreis`' },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [
          ['Sternenfahrer', 29.99, 23.99], ['Pixel-Bauer', 14.99, 11.99], ['Turbo Liga', 49.99, 39.99], ['Schattenwald', 19.99, 15.99],
          ['Kochchaos', 24.99, 19.99], ['Galaxis Taktik', 9.99, 7.99], ['Drachenpfad', 59.99, 47.99], ['Mini Golf Mania', 4.99, 3.99],
          ['Code Knacker', 12.99, 10.39], ['Ozeanstation', 39.99, 31.99], ['Retro Racer', 0, 0], ['Burgbelagerung', 34.99, 27.99],
        ], label: 'Alle Rabattpreise stimmen, z. B. Sternenfahrer 29.99 → 23.99' },
      ],
      hilfen: [
        'Du brauchst eine dritte Spalte, die es in der Tabelle nicht gibt. Welcher Ausdruck berechnet 20 % Rabatt? Und wie bekommt die neue Spalte einen Namen?',
        '20 % Rabatt heißt: Es bleiben 80 % – also `preis * 0.8`. Diesen Ausdruck packst du in `ROUND(…, 2)` und hängst `AS rabattpreis` an.',
        { text: 'Skelett:', code: `SELECT titel, preis, ROUND(___ * ___, ___) AS ___
FROM spiele;` },
        { text: 'Ein vergleichbares Beispiel – **Preis in Cent**:', code: `SELECT titel, preis, ROUND(preis * 100, 0) AS cent
FROM spiele;`, erklaerung: 'Eine berechnete Spalte mit Ausdruck, `ROUND` und Alias. Für den Rabattpreis änderst du nur den Faktor, die Stellen und den Namen.' },
      ],
      loesung: {
        sql: `-- Titel, Preis und Rabattpreis (20 % günstiger) aller Spiele
SELECT titel, preis, ROUND(preis * 0.8, 2) AS rabattpreis
FROM spiele;`,
        erklaerung: 'Für jede Zeile wird `preis * 0.8` berechnet (es bleiben 80 % des Preises), mit `ROUND(…, 2)` auf Cent gerundet und mit `AS` benannt. Die Tabelle selbst ändert sich nicht – die Rabattpreise existieren nur in der Ergebnistabelle.',
      },
    },
    zusatzaufgabe: {
      titel: 'Wie alt ist das Spiel?',
      text: 'Gib für jedes Spiel den Titel und sein Alter in Jahren (bezogen auf 2026) aus. Die Spalte soll `alter_in_jahren` heißen.',
      start: { sql: `SELECT titel
FROM spiele;
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Welchen Wert liefert `ROUND(12.3456, 1)`?', optionen: ['`12`', '`12.3`', '`12.35`', '`12.4`'], richtig: 1,
        erklaerung: 'Gerundet auf **eine** Nachkommastelle: 12.3 (die 4 dahinter rundet ab).' },
      { typ: 'mc', frage: 'Was bewirkt `AS` in `SELECT preis AS netto FROM spiele;`?', optionen: ['Die Spalte wird in der Tabelle dauerhaft umbenannt', 'Die Spalte heißt nur im Ergebnis `netto`', 'Es wird eine neue Spalte in der Tabelle angelegt', 'Es wird nach dem Wert netto gesucht'], richtig: 1,
        erklaerung: 'Ein Alias gilt nur für die Ergebnistabelle. Die gespeicherte Tabelle bleibt unverändert.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was ergibt `SELECT 7 / 2;` in SQLite?', sprache: 'sql', code: `SELECT 7 / 2;`, optionen: ['`3.5`', '`3`', '`4`', 'Fehler'], richtig: 1,
        erklaerung: 'Zwei ganze Zahlen werden ganzzahlig geteilt, der Rest fällt weg. Mit `7 / 2.0` erhältst du 3.5.' },
      { typ: 'text', frage: 'Warum ist es sinnvoll, Rabattpreise in der Abfrage zu berechnen, statt sie als eigene Spalte in der Tabelle zu speichern?',
        muster: 'Weil sich der Rabattpreis immer aus dem normalen Preis ergibt. Würde man ihn zusätzlich speichern, müsste man bei jeder Preisänderung daran denken, ihn mitzuändern – sonst passen die Werte nicht mehr zusammen. Berechnet man ihn in der Abfrage, ist er immer aktuell, und für eine andere Aktion (z. B. 30 %) ändert man nur die Abfrage.' },
      { typ: 'code', art: 'Praxis', frage: 'Gib Titel und den doppelten Preis aller Spiele aus. Die berechnete Spalte soll `doppelt` heißen.', sprache: 'sql', pruefen: ['SELECT\\s+titel\\s*,', 'preis\\s*\\*\\s*2\\s+AS\\s+doppelt', 'FROM\\s+spiele'], muster: 'SELECT titel, preis * 2 AS doppelt FROM spiele;',
        erklaerung: 'Ein Ausdruck in SELECT, benannt mit AS.', tipp: 'ausdruck AS name' },
    ],
    abschluss: {
      gelernt: ['In `SELECT` darfst du rechnen; der Ausdruck wird für jede Zeile berechnet.', '`ROUND(wert, stellen)` rundet.', '`AS` gibt Spalten im Ergebnis einen neuen Namen.', '`||` verbindet Texte; Kommazahlen schreibt man mit Punkt.'],
      begriffe: [
        { begriff: 'Ausdruck', erklaerung: 'Eine Berechnung wie `preis * 0.8`.' },
        { begriff: 'Funktion', erklaerung: 'Ein Befehl mit Klammern, z. B. `ROUND(x, 2)`.' },
        { begriff: 'Alias', erklaerung: 'Ein neuer Name für eine Spalte im Ergebnis (`AS`).' },
        { begriff: 'Ganzzahldivision', erklaerung: 'Teilen zweier ganzer Zahlen ohne Rest: `7 / 2` ergibt `3`.' },
      ],
      wiederholen: ['Erklären, warum `preis * 1,19` nicht funktioniert.'],
      bonus: 'Baue mit `||` eine Spalte `werbetext`, die z. B. `Drachenpfad – jetzt nur 47.99 €` anzeigt. Tipp: Der Rabattpreis kann direkt in der Verkettung berechnet werden.',
      vorschau: 'In **SQL 3** filterst du mit `WHERE`: Statt aller Spiele siehst du nur die, die eine Bedingung erfüllen.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 3
  {
    id: 'sq03', nr: 3, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 30,
    titel: 'Filtern mit WHERE',
    ziel: 'Du wählst mit `WHERE` nur die Zeilen aus, die eine Bedingung erfüllen, und vergleichst Zahlen und Texte richtig.',
    warum: 'Echte Tabellen haben nicht 12, sondern Tausende oder Millionen Zeilen. Niemand will sie alle sehen – man sucht immer etwas Bestimmtes: die Bestellungen von heute, die Kunden aus Berlin, die Produkte unter 20 €. `WHERE` ist deshalb der wichtigste Teil fast jeder Abfrage.',
    bezug: 'Bisher hast du mit `SELECT` die **Spalten** ausgewählt. `WHERE` wählt nun die **Zeilen** aus. Die Vergleiche kennst du vielleicht schon aus `if`-Bedingungen in anderen Sprachen.',
    erklaerung: [
      {
        titel: 'Die WHERE-Klausel',
        text: '`WHERE` kommt **nach** `FROM`. Danach steht eine Bedingung. Für jede Zeile prüft die Datenbank: Ist die Bedingung wahr? Nur dann kommt die Zeile ins Ergebnis.',
        code: `SELECT titel, preis
FROM spiele
WHERE preis < 10;`,
        sprache: 'sql',
        analogie: '`WHERE` ist wie ein **Sieb**: Alle Zeilen werden hineingeschüttet, aber nur die, die durch die Löcher passen, kommen unten an.',
      },
      {
        titel: 'Vergleichsoperatoren',
        text: '- `=` gleich (in SQL nur **ein** Gleichheitszeichen)\n- `<>` oder `!=` ungleich\n- `<` kleiner, `>` größer\n- `<=` kleiner oder gleich, `>=` größer oder gleich',
      },
      {
        titel: 'Texte vergleichen',
        text: 'Texte stehen in **einfachen** Anführungszeichen: `WHERE genre = \'Sport\'`. Ohne Anführungszeichen hält SQL `Sport` für einen Spaltennamen und meldet `no such column: Sport`.\n\nBeim Vergleich mit `=` kommt es auf die genaue Schreibweise an: `\'sport\'` findet nichts, weil das Genre `Sport` heißt.',
        code: `SELECT titel, studio
FROM spiele
WHERE studio = 'Klotzwerk';`,
        sprache: 'sql',
        achtung: 'Die Reihenfolge der Teile ist fest: `SELECT … FROM … WHERE …`. Ein `WHERE` vor `FROM` ergibt einen Syntaxfehler.',
      },
    ],
    andersErklaert: 'Stell dir einen **Türsteher** vor, der eine Regel auf seinem Zettel hat: „Nur wer unter 20 € kostet, darf rein."\n\nDie Spiele stellen sich nacheinander an. Der Türsteher schaut bei jedem auf den Preis, vergleicht mit seiner Regel und sagt „rein" oder „draußen bleiben". Wer reindarf, landet in der Ergebnistabelle. Die Regel auf dem Zettel ist die Bedingung nach `WHERE`.',
    beispiele: [
      {
        titel: 'Gut bewertete Spiele',
        sprache: 'sql',
        code: `SELECT titel, bewertung
FROM spiele
WHERE bewertung >= 4.5;`,
        zeilen: {
          1: 'Welche Spalten im Ergebnis stehen sollen – wie bisher.',
          2: 'Aus welcher Tabelle.',
          3: 'Die Bedingung: Nur Zeilen mit einer Bewertung von **mindestens** 4.5 bleiben übrig. Ergebnis: Sternenfahrer, Kochchaos, Drachenpfad.',
        },
        variante: {
          titel: 'Variante: > statt >=',
          code: `SELECT titel, bewertung
FROM spiele
WHERE bewertung > 4.5;`,
          erklaerung: 'Mit `>` fällt Sternenfahrer (genau 4.5) heraus. Bei Grenzwerten immer überlegen: Gehört die Grenze selbst dazu?',
        },
        fehler: [
          { titel: 'Text ohne Anführungszeichen', code: `SELECT titel
FROM spiele
WHERE genre = Sport;`, erklaerung: 'SQL sucht eine **Spalte** namens `Sport`: `no such column: Sport`. Texte gehören in einfache Anführungszeichen: `\'Sport\'`.' },
          { titel: 'Doppeltes Gleichheitszeichen', code: `SELECT titel
FROM spiele
WHERE jahr == 2023;`, erklaerung: 'SQLite akzeptiert `==` zwar, in den meisten anderen Datenbanken ist es aber ein Fehler. Der SQL-Standard ist **ein** `=`.' },
        ],
      },
      {
        titel: 'Alles außer einem Genre',
        sprache: 'sql',
        code: `SELECT titel, genre
FROM spiele
WHERE genre <> 'Sport';`,
        zeilen: {
          3: '`<>` heißt „ungleich": Alle Spiele, deren Genre **nicht** Sport ist – 10 von 12.',
        },
      },
    ],
    aufgabe: {
      titel: 'Schnäppchen unter 20 €',
      dateien: ['sql'],
      text: 'Für eine Werbeseite „Spiele unter 20 €" braucht der Shop eine Liste. Zeige **Titel** und **Preis** aller Spiele, die **weniger als 20 €** kosten.',
      anforderungen: [
        'Spalten im Ergebnis: `titel` und `preis`.',
        'Nur Spiele mit einem Preis **unter** 20 € (19.99 gehört dazu, 20 nicht).',
        'Die Bedingung steht in einer `WHERE`-Klausel.',
      ],
      erlaubt: ['`SELECT`, `FROM`, `WHERE`', 'Vergleichsoperatoren'],
      start: { sql: `-- Titel und Preis aller Spiele unter 20 €
SELECT titel, preis
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bWHERE\\b', label: 'Verwendet `WHERE`' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'preis'], zeilen: [], nurSpalten: true, label: 'Spalten `titel` und `preis`' },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [
          ['Pixel-Bauer', 14.99], ['Schattenwald', 19.99], ['Galaxis Taktik', 9.99], ['Mini Golf Mania', 4.99], ['Code Knacker', 12.99], ['Retro Racer', 0],
        ], label: 'Genau die 6 Spiele unter 20 € (inklusive Gratisspiel)' },
      ],
      hilfen: [
        'Die Abfrage aus dem Startcode zeigt schon die richtigen Spalten – aber alle Spiele. Was musst du ergänzen, damit nur ein Teil der Zeilen übrig bleibt? Und an welche Stelle gehört es?',
        'Ergänze nach `FROM spiele` die Zeile `WHERE preis < 20`. Achte darauf, dass das Semikolon erst ganz am Ende steht.',
        { text: 'Skelett:', code: `SELECT titel, preis
FROM spiele
WHERE ___ ___ ___;` },
        { text: 'Ein vergleichbares Beispiel – **ältere Spiele**:', code: `SELECT titel, jahr
FROM spiele
WHERE jahr < 2020;`, erklaerung: 'Gleicher Aufbau: Spalten, Tabelle, Bedingung mit `<`. Für deine Aufgabe vergleichst du statt des Jahres den Preis.' },
      ],
      loesung: {
        sql: `-- Titel und Preis aller Spiele unter 20 €
SELECT titel, preis
FROM spiele
WHERE preis < 20;`,
        erklaerung: '`WHERE preis < 20` lässt nur Zeilen durch, deren Preis echt kleiner als 20 ist. Schattenwald mit 19.99 gehört dazu, und auch das Gratisspiel Retro Racer mit 0. Hättest du `<= 20` geschrieben, käme bei diesen Daten dasselbe heraus – bei einem Spiel für genau 20 € aber nicht mehr.',
      },
    },
    zusatzaufgabe: {
      titel: 'Spiele eines Studios',
      text: 'Zeige Titel und Erscheinungsjahr aller Spiele des Studios `Rasant Studios`.',
      start: { sql: `SELECT titel, jahr
FROM spiele;
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Zeilen liefert diese Abfrage mit unserer Beispieldatenbank?', code: `SELECT titel
FROM spiele
WHERE genre = 'Sport';`, sprache: 'sql', optionen: ['0', '1', '2', '12'], richtig: 2,
        erklaerung: 'Zwei Spiele haben das Genre Sport: Turbo Liga und Mini Golf Mania.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Diese Abfrage meldet `no such column: Horror`. Warum?', code: `SELECT titel
FROM spiele
WHERE genre = Horror;`, sprache: 'sql', optionen: ['Die Spalte genre gibt es nicht', 'Horror steht nicht in einfachen Anführungszeichen', 'Es fehlt ein zweites =', 'WHERE muss vor FROM stehen'], richtig: 1,
        erklaerung: 'Ohne Anführungszeichen hält SQL `Horror` für einen Spaltennamen. Richtig: `WHERE genre = \'Horror\'`.' },
      { typ: 'mc', frage: 'Welche Bedingung findet alle Spiele, die **mindestens** 30 € kosten?', optionen: ['`WHERE preis > 30`', '`WHERE preis >= 30`', '`WHERE preis => 30`', '`WHERE preis = 30`'], richtig: 1,
        erklaerung: '`>=` heißt „größer oder gleich". `=>` gibt es in SQL nicht.' },
      { typ: 'text', frage: 'Warum ist es besser, mit `WHERE` in der Datenbank zu filtern, als alle Zeilen zu holen und dann im Programm auszusortieren?',
        muster: 'Weil die Datenbank darauf spezialisiert ist und nur die passenden Zeilen zurückschickt. Bei großen Tabellen mit Millionen Zeilen müsste das Programm sonst riesige Datenmengen laden, übertragen und durchsuchen – das ist langsam und verschwendet Speicher. Außerdem kann die Datenbank mit Indizes besonders schnell filtern.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige die Namen aller Kunden aus `Köln` (Tabelle `kunden`, Spalte `stadt`).', sprache: 'sql', pruefen: ['SELECT\\s+name\\s+FROM\\s+kunden', "WHERE\\s+stadt\\s*=\\s*'Köln'"], muster: "SELECT name FROM kunden WHERE stadt = 'Köln';",
        erklaerung: 'Text in einfachen Anführungszeichen, genau so geschrieben wie in der Tabelle.', tipp: "WHERE spalte = 'Text'" },
    ],
    abschluss: {
      gelernt: ['`WHERE` filtert Zeilen und steht nach `FROM`.', 'Vergleiche: `=`, `<>`, `<`, `>`, `<=`, `>=`.', 'Texte stehen in einfachen Anführungszeichen und müssen genau passen.', 'Bei Grenzwerten auf `<` oder `<=` achten.'],
      begriffe: [
        { begriff: 'WHERE', erklaerung: 'Klausel, die Zeilen nach einer Bedingung filtert.' },
        { begriff: 'Bedingung', erklaerung: 'Ausdruck, der für jede Zeile wahr oder falsch ist.' },
        { begriff: 'Vergleichsoperator', erklaerung: 'Zeichen wie `=`, `<>` oder `>=`.' },
        { begriff: 'Klausel', erklaerung: 'Ein Teil einer Abfrage, z. B. `FROM` oder `WHERE`.' },
      ],
      wiederholen: ['Den Unterschied zwischen Spalten auswählen (SELECT) und Zeilen auswählen (WHERE) erklären.'],
      bonus: 'Finde alle Kundinnen und Kunden, die **seit 2024** dabei sind (Spalte `seit`, Datum als Text wie `2024-01-05`). Tipp: Datumstexte in diesem Format lassen sich mit `>=` vergleichen – warum funktioniert das?',
      vorschau: 'In **SQL 4** verknüpfst du mehrere Bedingungen mit `AND` und `OR` – und lernst die Kurzformen `IN` und `BETWEEN`.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 4
  {
    id: 'sq04', nr: 4, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Bedingungen verknüpfen',
    ziel: 'Du kombinierst Bedingungen mit `AND`, `OR` und `NOT`, setzt Klammern richtig und kürzt Bedingungen mit `IN` und `BETWEEN` ab.',
    warum: 'Echte Fragen haben fast immer mehrere Bedingungen: „Kunden aus Berlin **und** über 18", „Bestellungen aus Januar **oder** Februar". Wer `AND` und `OR` verwechselt oder Klammern vergisst, bekommt falsche Ergebnisse – ohne jede Fehlermeldung. Genau deshalb lohnt sich diese Lektion besonders.',
    bezug: 'In SQL 3 hattest du eine Bedingung nach `WHERE`. Jetzt verbindest du mehrere davon.',
    erklaerung: [
      {
        titel: 'AND, OR und NOT',
        text: '- `A AND B` – **beide** Bedingungen müssen wahr sein\n- `A OR B` – **mindestens eine** muss wahr sein\n- `NOT A` – kehrt die Bedingung um',
        code: `SELECT titel, genre, preis
FROM spiele
WHERE genre = 'Sport' AND preis < 10;`,
        sprache: 'sql',
        analogie: '`AND` ist wie ein Ausweis **und** ein Ticket am Eingang – beides nötig. `OR` ist wie „Bezahlen mit Karte **oder** bar" – eins reicht.',
      },
      {
        titel: 'Vorrang und Klammern',
        text: '`AND` bindet **stärker** als `OR` – wie Punkt- vor Strichrechnung. Die Bedingung\n\n`genre = \'Sport\' OR genre = \'Party\' AND preis < 20`\n\nwird gelesen als `Sport OR (Party AND unter 20)` – also alle Sportspiele, egal wie teuer. Gemeint war vermutlich:\n\n`(genre = \'Sport\' OR genre = \'Party\') AND preis < 20`',
        achtung: 'Sobald du `AND` und `OR` mischst, setze **immer** Klammern. Es kostet nichts und verhindert stille Fehler.',
      },
      {
        titel: 'Kurzformen: IN und BETWEEN',
        text: '- `genre IN (\'Sport\', \'Party\', \'Horror\')` ist die Kurzform für drei mit `OR` verbundene Vergleiche.\n- `jahr BETWEEN 2019 AND 2022` heißt `jahr >= 2019 AND jahr <= 2022` – **beide Grenzen gehören dazu**.\n- Beides lässt sich mit `NOT` umkehren: `NOT IN (…)`, `NOT BETWEEN … AND …`.',
        code: `SELECT titel, jahr
FROM spiele
WHERE jahr BETWEEN 2019 AND 2021;`,
        sprache: 'sql',
      },
    ],
    andersErklaert: 'Stell dir eine **Partyeinladung mit Regeln** vor:\n\n- „Komm, wenn du Zeit hast **und** Lust hast" – nur wer beides erfüllt, kommt (`AND`).\n- „Bring Chips **oder** Getränke mit" – eins von beidem genügt (`OR`).\n- „Gäste aus Klasse 8a, 8b **oder** 8c" ist umständlich – kürzer: „aus einer dieser Klassen: 8a, 8b, 8c" (`IN`).\n- „Alle zwischen 13 und 15 Jahren, beide Alter inklusive" (`BETWEEN`).\n\nUnd wenn du schreibst „Klasse 8a oder 8b und mit Fahrrad" – meinst du, dass nur 8b ein Fahrrad braucht? Mit Klammern ist es eindeutig.',
    beispiele: [
      {
        titel: 'Klammern entscheiden',
        sprache: 'sql',
        code: `SELECT titel, genre, preis
FROM spiele
WHERE (genre = 'Sport' OR genre = 'Party')
  AND preis < 30;`,
        zeilen: {
          3: 'Die Klammer fasst die beiden Genres zusammen: Sport **oder** Party.',
          4: 'Zusätzlich muss der Preis unter 30 liegen – für **beide** Genres. Ergebnis: Kochchaos und Mini Golf Mania.',
        },
        variante: {
          titel: 'Variante: ohne Klammern',
          code: `SELECT titel, genre, preis
FROM spiele
WHERE genre = 'Sport' OR genre = 'Party'
  AND preis < 30;`,
          erklaerung: 'Jetzt gilt „Sport **oder** (Party und unter 30)". Turbo Liga für 49.99 rutscht ins Ergebnis, weil die Preisbedingung nur noch für Party gilt. Kein Fehler, aber ein falsches Ergebnis.',
        },
        fehler: [
          { titel: 'OR mit halbem Vergleich', code: `SELECT titel
FROM spiele
WHERE genre = 'Sport' OR 'Party';`, erklaerung: 'Jede Seite von `OR` braucht einen vollständigen Vergleich: `genre = \'Sport\' OR genre = \'Party\'` – oder kürzer `genre IN (\'Sport\', \'Party\')`. So wie hier geschrieben, wird `\'Party\'` allein als Bedingung ausgewertet und das Ergebnis ist falsch.' },
          { titel: 'BETWEEN mit vertauschten Grenzen', code: `SELECT titel
FROM spiele
WHERE jahr BETWEEN 2022 AND 2019;`, erklaerung: 'Die kleinere Grenze muss zuerst kommen. So ist die Bedingung `jahr >= 2022 AND jahr <= 2019` – das erfüllt keine Zahl, das Ergebnis ist leer.' },
        ],
      },
      {
        titel: 'Ausschließen mit NOT IN',
        sprache: 'sql',
        code: `SELECT titel, studio
FROM spiele
WHERE studio NOT IN ('Klotzwerk', 'Rasant Studios');`,
        zeilen: {
          3: 'Alle Spiele, die von **keinem** der beiden Studios stammen.',
        },
      },
    ],
    aufgabe: {
      titel: 'Für Taktik-Fans',
      dateien: ['sql'],
      text: 'Eine Kundin sucht Spiele zum Nachdenken: aus den Genres **Strategie, Aufbau oder Rollenspiel**, und zwar erschienen **von 2019 bis einschließlich 2023**.\n\nZeige **Titel**, **Genre** und **Jahr** dieser Spiele.',
      anforderungen: [
        'Spalten im Ergebnis: `titel`, `genre`, `jahr`.',
        'Die Genres werden mit `IN (…)` angegeben.',
        'Der Zeitraum wird mit `BETWEEN … AND …` angegeben.',
        'Beide Bedingungen müssen gleichzeitig gelten.',
      ],
      erlaubt: ['`WHERE`, `AND`, `OR`, `NOT`', '`IN`, `BETWEEN`, Klammern'],
      start: { sql: `-- Strategie, Aufbau oder Rollenspiel, erschienen 2019 bis 2023
SELECT titel, genre, jahr
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: '\\bIN\\s*\\(', label: 'Verwendet `IN (…)`' },
        { typ: 'sqlSrc', muster: '\\bBETWEEN\\b[\\s\\S]+?\\bAND\\b', label: 'Verwendet `BETWEEN … AND …`' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'genre', 'jahr'], zeilen: [], nurSpalten: true, label: 'Spalten `titel`, `genre`, `jahr`' },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [
          ['Pixel-Bauer', 'Aufbau', 2019], ['Drachenpfad', 'Rollenspiel', 2023], ['Burgbelagerung', 'Strategie', 2022],
        ], label: 'Genau 3 Spiele: Pixel-Bauer, Drachenpfad, Burgbelagerung (Grenzjahre 2019 und 2023 inklusive)' },
      ],
      hilfen: [
        'Zwei Bedingungen, die **beide** gelten müssen: eine für das Genre, eine für das Jahr. Für jede gibt es eine Kurzform, die dir viel Tipparbeit spart.',
        'Genre: `genre IN (\'Strategie\', \'Aufbau\', \'Rollenspiel\')`. Jahr: `jahr BETWEEN 2019 AND 2023`. Verbunden mit `AND` hinter `WHERE`.',
        { text: 'Skelett:', code: `SELECT titel, genre, jahr
FROM spiele
WHERE genre IN (___, ___, ___)
  AND jahr BETWEEN ___ AND ___;` },
        { text: 'Ein vergleichbares Beispiel – **günstige Spiele bestimmter Studios**:', code: `SELECT titel, studio, preis
FROM spiele
WHERE studio IN ('Denkfabrik', 'Nebelwerk')
  AND preis BETWEEN 10 AND 20;`, erklaerung: 'Eine `IN`-Liste für die erlaubten Werte, ein `BETWEEN` für den Bereich, verbunden mit `AND`. Texte in einfachen Anführungszeichen, Zahlen ohne.' },
      ],
      loesung: {
        sql: `-- Strategie, Aufbau oder Rollenspiel, erschienen 2019 bis 2023
SELECT titel, genre, jahr
FROM spiele
WHERE genre IN ('Strategie', 'Aufbau', 'Rollenspiel')
  AND jahr BETWEEN 2019 AND 2023;`,
        erklaerung: '`IN` ersetzt drei mit `OR` verbundene Vergleiche, `BETWEEN` schließt beide Grenzjahre ein. Galaxis Taktik (2018) und Ozeanstation (2024) fallen wegen des Jahres heraus. Hättest du die Genres mit `OR` ohne Klammern geschrieben, würde die Jahresbedingung nur für das letzte Genre gelten – ein typischer stiller Fehler.',
      },
    },
    zusatzaufgabe: {
      titel: 'Ausschlussliste',
      text: 'Zeige alle Spiele, die **nicht** aus den Genres Sport und Rennspiel stammen und mindestens 4.0 Sterne haben.',
      start: { sql: `SELECT titel, genre, bewertung
FROM spiele;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welche Bedingung ist gleichbedeutend mit `preis BETWEEN 10 AND 20`?', optionen: ['`preis > 10 AND preis < 20`', '`preis >= 10 AND preis <= 20`', '`preis >= 10 OR preis <= 20`', '`preis = 10 OR preis = 20`'], richtig: 1,
        erklaerung: 'BETWEEN schließt beide Grenzen ein. Mit OR wäre jede Zahl erfüllt.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie wird diese Bedingung ausgewertet?', code: `WHERE a = 1 OR b = 2 AND c = 3`, sprache: 'sql', optionen: ['`(a = 1 OR b = 2) AND c = 3`', '`a = 1 OR (b = 2 AND c = 3)`', 'Von links nach rechts ohne Vorrang', 'Gar nicht – das ist ein Fehler'], richtig: 1,
        erklaerung: 'AND bindet stärker als OR. Wer etwas anderes meint, muss Klammern setzen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist an dieser Bedingung falsch?', code: `WHERE stadt = 'Berlin' OR 'Hamburg'`, sprache: 'sql', optionen: ['Nichts', 'Hinter OR fehlt der vollständige Vergleich `stadt = …`', 'OR muss kleingeschrieben werden', 'Städte dürfen nicht in Anführungszeichen'], richtig: 1,
        erklaerung: 'Jede Seite braucht einen vollständigen Vergleich. Kürzer und sicherer: `stadt IN (\'Berlin\', \'Hamburg\')`.' },
      { typ: 'text', frage: 'Warum kann eine fehlende Klammer bei `AND` und `OR` besonders gefährlich sein?',
        muster: 'Weil die Abfrage trotzdem fehlerfrei läuft und ein Ergebnis liefert – nur ein falsches. Es gibt keine Fehlermeldung, die einen warnt. Werden solche Ergebnisse für Berichte oder Entscheidungen genutzt, fällt der Fehler womöglich lange nicht auf. Deshalb setzt man bei gemischtem AND und OR immer Klammern und prüft das Ergebnis stichprobenartig.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige alle Namen aus der Tabelle `kunden`, deren Stadt `Berlin` oder `Leipzig` ist – mit `IN`.', sprache: 'sql', pruefen: ['SELECT\\s+name\\s+FROM\\s+kunden', "WHERE\\s+stadt\\s+IN\\s*\\(\\s*'(Berlin|Leipzig)'\\s*,\\s*'(Berlin|Leipzig)'\\s*\\)"], muster: "SELECT name FROM kunden WHERE stadt IN ('Berlin', 'Leipzig');",
        erklaerung: 'IN prüft, ob der Wert in der Liste vorkommt.', tipp: "spalte IN ('A', 'B')" },
    ],
    abschluss: {
      gelernt: ['`AND`: alle Bedingungen; `OR`: mindestens eine; `NOT`: Umkehrung.', '`AND` bindet stärker als `OR` – bei gemischten Bedingungen Klammern setzen.', '`IN (…)` prüft gegen eine Liste.', '`BETWEEN a AND b` schließt beide Grenzen ein.'],
      begriffe: [
        { begriff: 'Logischer Operator', erklaerung: '`AND`, `OR`, `NOT` – verknüpfen Bedingungen.' },
        { begriff: 'Vorrang', erklaerung: 'Welcher Operator zuerst ausgewertet wird (AND vor OR).' },
        { begriff: 'IN', erklaerung: 'Prüft, ob ein Wert in einer Liste vorkommt.' },
        { begriff: 'BETWEEN', erklaerung: 'Prüft, ob ein Wert in einem Bereich liegt (Grenzen inklusive).' },
      ],
      wiederholen: ['Die Variante „ohne Klammern" aus Abschnitt C erklären können.'],
      bonus: 'Schreibe die Lösung der Aufgabe **ohne** `IN` und `BETWEEN` – nur mit `=`, `>=`, `<=`, `AND`, `OR` und Klammern. Vergleiche beide Ergebnisse. Welche Fassung liest sich leichter?',
      vorschau: 'In **SQL 5** suchst du nach **Mustern** in Texten (`LIKE`) und lernst `NULL` kennen – den Wert für „unbekannt", der sich ganz anders verhält als alle anderen.',
    },
  },

  // ───────────────────────────────────────────────────────────── SQL 5
  {
    id: 'sq05', nr: 5, phase: 201, track: 'sql', datenbank: 'spieleshop', dauer: 35,
    titel: 'Muster und fehlende Werte',
    ziel: 'Du suchst Textmuster mit `LIKE` und den Platzhaltern `%` und `_`, und du findest fehlende Werte mit `IS NULL` – und weißt, warum `= NULL` nie funktioniert.',
    warum: 'Suchfelder in Apps funktionieren oft mit Mustern: „Alle Produkte, die *Maus* enthalten." Und fehlende Werte gibt es in echten Daten ständig – nicht ausgefüllte Formularfelder, noch nicht bewertete Produkte. Wer `NULL` nicht versteht, bekommt unbemerkt falsche Zahlen.',
    bezug: 'Mit `=` aus SQL 3 findest du nur **exakt** gleiche Texte. `LIKE` ist das flexible Gegenstück. `NULL` ist dir vielleicht schon in „Datenbank ansehen" bei Ozeanstation aufgefallen.',
    erklaerung: [
      {
        titel: 'LIKE und Platzhalter',
        text: '`LIKE` vergleicht mit einem **Muster**. Zwei Platzhalter:\n\n- `%` steht für **beliebig viele** Zeichen (auch keins)\n- `_` steht für **genau ein** Zeichen\n\nBeispiele:\n\n- `titel LIKE \'S%\'` – beginnt mit S\n- `titel LIKE \'%er\'` – endet auf „er"\n- `titel LIKE \'%ball%\'` – enthält „ball" irgendwo\n- `titel LIKE \'_o%\'` – zweiter Buchstabe ist o',
        code: `SELECT titel
FROM spiele
WHERE titel LIKE '%Pfad%';`,
        sprache: 'sql',
        achtung: 'In SQLite unterscheidet `LIKE` bei normalen Buchstaben **nicht** zwischen Groß- und Kleinschreibung: `\'%pfad%\'` findet auch „Drachenpfad". Andere Datenbanken verhalten sich teils anders.',
      },
      {
        titel: 'NULL heißt „unbekannt"',
        text: '`NULL` ist kein Wert wie 0 oder ein leerer Text, sondern bedeutet: **Hier steht nichts – der Wert ist unbekannt.** Ozeanstation ist neu und hat noch keine Bewertung, deshalb steht dort `NULL`.\n\nDas Besondere: Jeder Vergleich mit `NULL` ergibt wieder „unbekannt" – also **nie** wahr. Selbst `NULL = NULL` ist nicht wahr.\n\nDeshalb gibt es eigene Prüfungen:\n\n- `bewertung IS NULL` – der Wert fehlt\n- `bewertung IS NOT NULL` – der Wert ist vorhanden',
        analogie: 'Stell dir eine Umfrage vor, bei der jemand die Frage nach dem Alter leer gelassen hat. Ist diese Person älter als 18? **Man weiß es nicht.** Ist sie genauso alt wie eine andere Person, die das Feld auch leer gelassen hat? **Auch das weiß man nicht.** Genau so denkt SQL über `NULL`.',
      },
      {
        titel: 'NULL und Filter',
        text: 'Weil Vergleiche mit `NULL` nie wahr sind, fallen Zeilen mit `NULL` bei **jedem** normalen Vergleich heraus:\n\n- `WHERE bewertung < 4` findet Ozeanstation nicht.\n- `WHERE bewertung >= 4` findet sie aber **auch nicht**.\n\nWer alle Zeilen erfassen will, muss `NULL` ausdrücklich mit `IS NULL` berücksichtigen.',
      },
    ],
    andersErklaert: 'Denk an eine **Klassenarbeit, die noch nicht korrigiert ist**. In der Notenliste steht beim Namen noch nichts.\n\n- Hat die Person eine 1? Weiß man nicht.\n- Hat sie schlechter als eine 4? Weiß man auch nicht.\n- Fragt man „Wer hat **keine** Note eingetragen?", bekommt man eine klare Antwort.\n\n`IS NULL` ist genau diese letzte Frage. Und `LIKE` ist wie die Suche im Namensregister: „Alle, deren Nachname mit M beginnt" – `\'M%\'`.',
    beispiele: [
      {
        titel: 'Muster in Titeln',
        sprache: 'sql',
        code: `SELECT titel, genre
FROM spiele
WHERE titel LIKE '%a%'
  AND titel NOT LIKE '% %';`,
        zeilen: {
          3: '`%a%`: Titel, die irgendwo ein „a" enthalten (auch „A", weil LIKE die Groß- und Kleinschreibung ignoriert).',
          4: '`NOT LIKE \'% %\'`: Titel **ohne** Leerzeichen – also nur einteilige Namen wie „Schattenwald".',
        },
        variante: {
          titel: 'Variante: = statt LIKE',
          code: `SELECT titel, genre
FROM spiele
WHERE titel = '%a%'
  AND titel NOT LIKE '% %';`,
          erklaerung: 'Mit `=` ist `%` kein Platzhalter, sondern ein ganz normales Zeichen. Gesucht wird ein Spiel, das wörtlich „%a%" heißt – das Ergebnis ist leer.',
        },
        fehler: [
          { titel: 'Sternchen statt Prozent', code: `SELECT titel
FROM spiele
WHERE titel LIKE 'S*';`, erklaerung: 'Viele kennen `*` als Platzhalter aus der Dateisuche. In `LIKE` heißt der Platzhalter aber `%`. So wird nach einem Titel gesucht, der wörtlich „S*" lautet.' },
          { titel: 'Vergleich mit = NULL', code: `SELECT titel
FROM spiele
WHERE bewertung = NULL;`, erklaerung: 'Kein Fehler, aber **immer** ein leeres Ergebnis: `= NULL` ist nie wahr. Richtig: `WHERE bewertung IS NULL`.' },
        ],
      },
      {
        titel: 'Fehlende Werte finden',
        sprache: 'sql',
        code: `SELECT titel, bewertung
FROM spiele
WHERE bewertung IS NULL;`,
        zeilen: {
          3: '`IS NULL` findet Zeilen ohne Wert – hier Ozeanstation, das noch keine Bewertung hat.',
        },
      },
    ],
    aufgabe: {
      titel: 'Neu und unbewertet',
      dateien: ['sql'],
      text: 'Für die Startseite sucht der Shop zwei Arten von Spielen in **einer** Liste:\n\n- alle Spiele, deren **Titel mit S beginnt** (für eine Aktion „S wie Sommer")\n- alle Spiele, die **noch keine Bewertung** haben (zum Bewerten einladen)\n\nZeige **Titel** und **Bewertung** dieser Spiele.',
      anforderungen: [
        'Spalten im Ergebnis: `titel`, `bewertung`.',
        'Der Anfangsbuchstabe wird mit `LIKE` und `%` geprüft.',
        'Fehlende Bewertungen werden mit `IS NULL` gefunden – nicht mit `= NULL`.',
        'Ein Spiel erscheint, wenn **eine** der beiden Bedingungen zutrifft.',
      ],
      erlaubt: ['`LIKE`, `%`, `_`', '`IS NULL`, `IS NOT NULL`', '`AND`, `OR`, `NOT`'],
      start: { sql: `-- Titel beginnt mit S oder Bewertung fehlt
SELECT titel, bewertung
FROM spiele;
` },
      checks: [
        { typ: 'sqlSrc', muster: "\\bLIKE\\s+'S%'", label: 'Verwendet `LIKE \'S%\'`' },
        { typ: 'sqlSrc', muster: '\\bIS\\s+NULL\\b', label: 'Verwendet `IS NULL`' },
        { typ: 'sqlSrc', muster: '=\\s*NULL\\b', nicht: true, label: 'Kein `= NULL` (das ist nie wahr)' },
        { typ: 'sqlErgebnis', spalten: ['titel', 'bewertung'], zeilen: [], nurSpalten: true, label: 'Spalten `titel` und `bewertung`' },
        { typ: 'sqlErgebnis', reihenfolge: false, zeilen: [['Sternenfahrer', 4.5], ['Schattenwald', 4.0], ['Ozeanstation', null]], label: 'Genau 3 Spiele: Sternenfahrer, Schattenwald und Ozeanstation (ohne Bewertung)' },
      ],
      hilfen: [
        'Zwei Bedingungen – aber diesmal reicht es, wenn **eine** zutrifft. Welcher logische Operator passt? Und wie prüft man „fehlt" in SQL richtig?',
        'Erste Bedingung: `titel LIKE \'S%\'`. Zweite Bedingung: `bewertung IS NULL`. Verbunden mit `OR`.',
        { text: 'Skelett:', code: `SELECT titel, bewertung
FROM spiele
WHERE titel ___ '___'
   OR bewertung ___ ___;` },
        { text: 'Ein vergleichbares Beispiel mit der Tabelle `kunden`:', code: `SELECT name, stadt
FROM kunden
WHERE name LIKE 'M%'
   OR stadt IS NULL;`, erklaerung: 'Ein Muster für den Anfangsbuchstaben und eine Prüfung auf fehlende Werte, verbunden mit OR. Für die Aufgabe tauschst du Tabelle, Spalten und Buchstaben.' },
      ],
      loesung: {
        sql: `-- Titel beginnt mit S oder Bewertung fehlt
SELECT titel, bewertung
FROM spiele
WHERE titel LIKE 'S%'
   OR bewertung IS NULL;`,
        erklaerung: '`LIKE \'S%\'` findet alle Titel, die mit S beginnen – egal, was danach kommt. `IS NULL` findet Ozeanstation, deren Bewertung fehlt. Mit `= NULL` wäre die zweite Bedingung nie wahr und Ozeanstation würde fehlen. `OR` sorgt dafür, dass eine der Bedingungen genügt.',
      },
    },
    zusatzaufgabe: {
      titel: 'Studios mit „werk"',
      text: 'Zeige alle Spiele, deren Studio auf `werk` endet, und die eine Bewertung haben.',
      start: { sql: `SELECT titel, studio, bewertung
FROM spiele;
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welches Muster findet alle Titel, die **auf „er" enden**?', optionen: ["`LIKE 'er%'`", "`LIKE '%er'`", "`LIKE '%er%'`", "`LIKE '_er'`"], richtig: 1,
        erklaerung: '`%` steht vorne für beliebig viele Zeichen, danach muss „er" das Ende sein. `_er` würde nur dreibuchstabige Wörter finden.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie viele Zeilen liefert diese Abfrage, wenn in der Spalte `bewertung` genau ein NULL-Wert steht?', code: `SELECT titel
FROM spiele
WHERE bewertung = NULL;`, sprache: 'sql', optionen: ['0', '1', '11', 'Fehler'], richtig: 0,
        erklaerung: 'Ein Vergleich mit `= NULL` ist nie wahr – auch nicht bei NULL-Werten. Richtig wäre `IS NULL`.' },
      { typ: 'mc', frage: 'Ozeanstation hat keine Bewertung (`NULL`). In welchem Ergebnis taucht das Spiel auf?', optionen: ['`WHERE bewertung < 4`', '`WHERE bewertung >= 4`', '`WHERE bewertung IS NULL`', 'In allen drei'], richtig: 2,
        erklaerung: 'Bei normalen Vergleichen fällt NULL immer heraus – in beide Richtungen. Nur `IS NULL` findet es.' },
      { typ: 'text', frage: 'Was ist der Unterschied zwischen `NULL`, der Zahl `0` und einem leeren Text `\'\'`?',
        muster: '`0` ist ein bekannter Wert: Null Euro, null Punkte. Ein leerer Text `\'\'` ist ebenfalls bekannt: Es wurde bewusst nichts eingetragen. `NULL` bedeutet dagegen „unbekannt" oder „nicht vorhanden" – man weiß den Wert nicht. Deshalb ist ein Gratisspiel mit Preis 0 etwas völlig anderes als ein Spiel, dessen Preis fehlt, und Vergleiche mit NULL ergeben nie wahr.' },
      { typ: 'code', art: 'Praxis', frage: 'Zeige die Titel aller Spiele, deren Titel das Wort `Golf` enthält.', sprache: 'sql', pruefen: ['SELECT\\s+titel\\s+FROM\\s+spiele', "WHERE\\s+titel\\s+LIKE\\s+'%Golf%'"], muster: "SELECT titel FROM spiele WHERE titel LIKE '%Golf%';",
        erklaerung: 'Prozentzeichen auf beiden Seiten: Davor und danach darf beliebiger Text stehen.', tipp: "LIKE '%…%'" },
    ],
    abschluss: {
      gelernt: ['`LIKE` vergleicht mit Mustern; `%` = beliebig viele Zeichen, `_` = genau eins.', '`NULL` bedeutet „unbekannt" – Vergleiche damit sind nie wahr.', 'Fehlende Werte findet man mit `IS NULL` bzw. `IS NOT NULL`.', 'Bei normalen Filtern fallen NULL-Werte stillschweigend heraus.'],
      begriffe: [
        { begriff: 'LIKE', erklaerung: 'Vergleich eines Textes mit einem Muster.' },
        { begriff: 'Platzhalter', erklaerung: '`%` (beliebig viele Zeichen) und `_` (ein Zeichen).' },
        { begriff: 'NULL', erklaerung: 'Markierung für einen fehlenden, unbekannten Wert.' },
        { begriff: 'IS NULL', erklaerung: 'Prüft, ob ein Wert fehlt.' },
      ],
      wiederholen: ['Erklären, warum Ozeanstation weder bei `< 4` noch bei `>= 4` erscheint.'],
      bonus: 'Zähle in Gedanken: Wie viele Spiele liefert `WHERE bewertung >= 4` und wie viele `WHERE bewertung < 4`? Ergibt die Summe 12? Prüfe es mit zwei Abfragen im Labor – und erkläre das Ergebnis.',
      vorschau: 'In **SQL 6** bringst du Ordnung in die Ergebnisse: Sortieren mit `ORDER BY` und Begrenzen mit `LIMIT` – zum Beispiel für eine Top-3-Liste.',
    },
  },
]);
