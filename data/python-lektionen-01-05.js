/* Lernbereich Python – Phase 1: Lektionen 1 bis 5 (ausgearbeitet)
   Aufgaben werden geprüft, indem das Programm in der Sandbox wirklich ausgeführt wird
   (Prüfungstypen pySrc, pyAusgabe, pyTest – siehe js/python.js). */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Python 1
  {
    id: 'py01', nr: 1, phase: 101, track: 'python', dauer: 30,
    titel: 'Dein erstes Python-Programm',
    ziel: 'Du schreibst und startest dein erstes Python-Programm. Du gibst Texte und Rechenergebnisse mit `print()` aus und verstehst, dass Python deinen Code Zeile für Zeile von oben nach unten ausführt.',
    warum: 'Python ist eine der beliebtesten Programmiersprachen der Welt: für Automatisierung, Datenauswertung, künstliche Intelligenz, Webserver und Spiele. Und `print()` ist dein wichtigstes Werkzeug, um zu sehen, was dein Programm gerade tut – auch später bei der Fehlersuche.',
    bezug: 'Falls du schon HTML kennst: HTML beschreibt, was auf einer Seite steht. Python ist eine echte **Programmiersprache** – es führt Befehle aus, rechnet und trifft Entscheidungen.',
    erklaerung: [
      {
        titel: 'Was ist ein Programm?',
        text: 'Ein Programm ist eine Liste von **Anweisungen**, die der Computer der Reihe nach ausführt. Python liest deine Datei von der ersten bis zur letzten Zeile und führt jede Zeile aus.\n\nIm Python-Labor klickst du dafür auf **▶ Ausführen** (oder drückst **Strg+Enter**). Was dein Programm ausgibt, erscheint rechts im Bereich „Ausgabe".',
        analogie: 'Ein Programm ist wie ein **Kochrezept**: Schritt 1, Schritt 2, Schritt 3. Wer die Schritte vertauscht, bekommt ein anderes Ergebnis.',
      },
      {
        titel: 'Ausgeben mit print()',
        text: '`print()` ist eine **Funktion**: ein fertiger Befehl, den Python mitbringt. Was in den runden Klammern steht, wird ausgegeben.\n\n- **Text** (eine *Zeichenkette*, englisch *string*) steht in Anführungszeichen: `print("Hallo")`. Einfache `\'` oder doppelte `"` Anführungszeichen gehen beide – Hauptsache, Anfang und Ende passen.\n- **Zahlen** stehen ohne Anführungszeichen. Python rechnet sie aus: `print(7 * 6)` gibt `42` aus.\n- Mehrere Werte trennst du mit Komma. Python setzt dann automatisch ein Leerzeichen dazwischen: `print("Ergebnis:", 42)`.',
        code: `print("Hallo, Welt!")
print(7 * 6)
print("Ergebnis:", 7 * 6)`,
        sprache: 'py',
        codeTitel: 'Ausgabe: Hallo, Welt! · 42 · Ergebnis: 42',
        achtung: '`print("7 * 6")` gibt **nicht** 42 aus, sondern den Text `7 * 6`. Alles in Anführungszeichen ist für Python einfach Text – es wird nicht gerechnet.',
      },
      {
        titel: 'Kommentare',
        text: 'Alles hinter einer Raute `#` ist ein **Kommentar**. Python ignoriert ihn komplett. Kommentare sind Notizen für Menschen: Was macht dieser Teil, und warum?',
        code: `# Dieses Programm begrüßt die Welt
print("Hallo!")  # auch am Zeilenende möglich`,
        sprache: 'py',
      },
      {
        titel: 'Groß- und Kleinschreibung',
        text: 'Python unterscheidet streng zwischen Groß- und Kleinbuchstaben. `print` funktioniert, `Print` oder `PRINT` nicht – dann meldet Python einen `NameError`: Diesen Namen kennt es nicht.',
      },
    ],
    andersErklaert: 'Stell dir Python als sehr genauen, aber wortwörtlichen **Assistenten** vor. Du gibst ihm einen Zettel mit Aufgaben, eine pro Zeile.\n\n- `print("Hallo")` heißt: „Sag laut das Wort Hallo."\n- `print(2 + 3)` heißt: „Rechne 2 plus 3 und sag das Ergebnis."\n- `print("2 + 3")` heißt: „Sag laut die Zeichen 2, Plus, 3." Der Assistent rechnet nicht, weil es in Anführungszeichen steht – er liest nur vor.\n\nUnd wenn auf dem Zettel `Print` statt `print` steht, sagt er: „Diesen Befehl kenne ich nicht."',
    beispiele: [
      {
        titel: 'Das erste Programm',
        sprache: 'py',
        code: `# Mein erstes Programm
print("Hallo, Welt!")
print("Ich lerne Python.")
print(7 * 6)
print("Ergebnis:", 7 * 6)`,
        zeilen: {
          1: 'Ein **Kommentar**. Python ignoriert diese Zeile.',
          2: '`print()` gibt den Text in den Anführungszeichen aus.',
          4: 'Ohne Anführungszeichen rechnet Python: Ausgabe `42`.',
          5: 'Zwei Werte, durch Komma getrennt. Python setzt ein Leerzeichen dazwischen: `Ergebnis: 42`.',
        },
        variante: {
          titel: 'Variante: Rechnung als Text',
          code: `# Mein erstes Programm
print("Hallo, Welt!")
print("Ich lerne Python.")
print("7 * 6")
print("Ergebnis:", 7 * 6)`,
          erklaerung: 'In Zeile 4 steht die Rechnung jetzt in Anführungszeichen. Ausgegeben wird `7 * 6` – Python sieht nur Text und rechnet nicht.',
        },
        fehler: [
          { titel: 'Anführungszeichen vergessen', code: `print(Hallo)`, erklaerung: 'Ohne Anführungszeichen hält Python `Hallo` für einen Namen (eine Variable, Lektion 2). Den gibt es nicht: `NameError: name \'Hallo\' is not defined`.' },
          { titel: 'Schließendes Zeichen fehlt', code: `print("Hallo)`, erklaerung: 'Das zweite Anführungszeichen fehlt. Python weiß nicht, wo der Text endet: `SyntaxError: unterminated string literal`.' },
          { titel: 'Großgeschrieben', code: `Print("Hallo")`, erklaerung: 'Python unterscheidet Groß- und Kleinschreibung: `NameError: name \'Print\' is not defined`.' },
        ],
      },
      {
        titel: 'Die Reihenfolge zählt',
        sprache: 'py',
        code: `print("1. Aufstehen")
print("2. Frühstücken")
print("3. Python lernen")`,
        zeilen: {
          1: 'Diese Zeile wird zuerst ausgeführt …',
          3: '… und diese zuletzt. Vertausche im Labor zwei Zeilen und beobachte die Ausgabe.',
        },
      },
    ],
    aufgabe: {
      titel: 'Deine Visitenkarte',
      dateien: ['py'],
      text: 'Schreibe ein Programm, das eine kleine Visitenkarte ausgibt. Starte es mit **▶ Ausführen** und prüfe die Ausgabe, bevor du auf „Lösung prüfen" klickst.',
      anforderungen: [
        'Ganz oben steht ein Kommentar mit `#`, der beschreibt, was das Programm tut.',
        'Mindestens **drei** `print()`-Aufrufe.',
        'Eine Zeile beginnt mit `Name: ` und dahinter steht ein (ausgedachter) Name.',
        'Eine Zeile lautet `Lernstunden pro Woche: 10` – die 10 lässt du Python ausrechnen, und zwar mit `5 * 2`.',
      ],
      erlaubt: ['`print()`', 'Texte in Anführungszeichen, Zahlen, `*`', 'Kommentare mit `#`'],
      start: { py: `# Schreibe hier deine Visitenkarte
` },
      checks: [
        { typ: 'pySrc', muster: '^\\s*#', label: 'Ein Kommentar mit `#`' },
        { typ: 'pySrc', muster: 'print\\(', min: 3, label: 'Mindestens drei `print()`-Aufrufe' },
        { typ: 'pyAusgabe', erwartet: '^.+\\n.+\\n.+', label: 'Die Ausgabe hat mindestens drei Zeilen' },
        { typ: 'pyAusgabe', erwartet: '^Name: \\S+', label: 'Eine Zeile beginnt mit `Name: `' },
        { typ: 'pyAusgabe', erwartet: '^Lernstunden pro Woche: 10\\s*$', label: 'Ausgabe `Lernstunden pro Woche: 10`', tipp: 'Achte auf die genaue Schreibweise und den Doppelpunkt.' },
        { typ: 'pySrc', muster: 'print\\([^\\n]*5\\s*\\*\\s*2', label: 'Die 10 wird mit `5 * 2` berechnet' },
      ],
      hilfen: [
        'Jede Zeile der Visitenkarte ist ein eigener `print()`-Aufruf. Überlege: Welche Teile sind Text, und welcher Teil soll Python ausrechnen?',
        'Text gehört in Anführungszeichen, Rechnungen nicht. Text und Rechenergebnis kombinierst du mit einem Komma: `print("Text:", 5 * 2)`. Den Kommentar schreibst du in die erste Zeile mit `#` davor.',
        { text: 'Ergänze die Lücken `___`:', code: `# ___
print("Name: ___")
print("___")
print("Lernstunden pro Woche:", ___ * ___)` },
        { text: 'Ein vergleichbares Programm – ein **Kinoticket**:', code: `# Gibt ein Kinoticket aus
print("Film: Das Weltall")
print("Saal 3, Reihe 7")
print("Preis für 2 Personen:", 2 * 9)`, erklaerung: 'Jede Zeile ist ein `print()`. In der letzten Zeile wird Text mit einer Rechnung kombiniert – das Komma setzt ein Leerzeichen dazwischen, und Python rechnet `2 * 9` selbst aus.' },
      ],
      loesung: {
        py: `# Meine Visitenkarte
print("Name: Alex")
print("Ich lerne gerade Python.")
print("Lernstunden pro Woche:", 5 * 2)`,
        erklaerung: 'Der Kommentar beschreibt das Programm. Jede Zeile der Visitenkarte ist ein `print()`. In der letzten Zeile gibt Python zuerst den Text aus und dann – durch das Komma getrennt – das ausgerechnete Ergebnis von `5 * 2`.',
      },
    },
    zusatzaufgabe: {
      titel: 'Text oder Rechnung?',
      text: 'Lade den Startcode ins Labor. Sag für jede Zeile **vorher** voraus, was ausgegeben wird. Führe das Programm dann aus und vergleiche.',
      start: { py: `print(3 + 4)
print("3 + 4")
print("3 + 4 =", 3 + 4)
print(10 / 4)` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `print("2 * 5")`, sprache: 'py', optionen: ['`10`', '`2 * 5`', 'Eine Fehlermeldung', 'Nichts'], richtig: 1,
        erklaerung: 'Alles in Anführungszeichen ist Text. Python gibt die Zeichen `2 * 5` aus, ohne zu rechnen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum meldet Python hier einen Fehler?', code: `print("Hallo Welt)`, sprache: 'py', optionen: ['`print` muss großgeschrieben werden', 'Das schließende Anführungszeichen fehlt', 'Zwischen Hallo und Welt darf kein Leerzeichen stehen', 'Es fehlt ein Kommentar'], richtig: 1,
        erklaerung: 'Ohne zweites Anführungszeichen weiß Python nicht, wo der Text endet: `SyntaxError`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was erscheint in der Ausgabe?', code: `print("Summe:", 4 + 4)`, sprache: 'py', optionen: ['`Summe:8`', '`Summe: 8`', '`Summe: 4 + 4`', '`"Summe:", 8`'], richtig: 1,
        erklaerung: 'Bei mehreren Werten, durch Komma getrennt, setzt `print()` automatisch ein Leerzeichen dazwischen. `4 + 4` wird ausgerechnet.' },
      { typ: 'text', frage: 'Erkläre in eigenen Worten, wofür Kommentare gut sind, wenn Python sie doch ignoriert.',
        muster: 'Kommentare sind Notizen für **Menschen** – für mich selbst später oder für andere, die den Code lesen. Sie erklären, was ein Abschnitt tut oder warum etwas so gelöst wurde. Python ignoriert sie, deshalb verändern sie das Programm nicht.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Zeile, die den Text `Hallo, Python!` ausgibt.', sprache: 'py', pruefen: ['print\\(\\s*["\']Hallo, Python!["\']\\s*\\)'], muster: 'print("Hallo, Python!")',
        erklaerung: 'Text steht in Anführungszeichen innerhalb der runden Klammern von `print()`.', tipp: 'Achte auf Komma, Ausrufezeichen und beide Anführungszeichen.' },
    ],
    abschluss: {
      gelernt: ['Ein Programm wird Zeile für Zeile von oben nach unten ausgeführt.', '`print()` gibt Texte und Ergebnisse aus.', 'Text steht in Anführungszeichen, Rechnungen nicht.', 'Kommentare mit `#` sind Notizen für Menschen.'],
      begriffe: [
        { begriff: 'Programm', erklaerung: 'Liste von Anweisungen, die nacheinander ausgeführt werden.' },
        { begriff: 'print()', erklaerung: 'Funktion, die Werte ausgibt.' },
        { begriff: 'String', erklaerung: 'Zeichenkette, also Text in Anführungszeichen.' },
        { begriff: 'Kommentar', erklaerung: 'Notiz hinter `#`, wird von Python ignoriert.' },
        { begriff: 'NameError', erklaerung: 'Python kennt einen Namen nicht (Tippfehler, Großschreibung).' },
        { begriff: 'SyntaxError', erklaerung: 'Python versteht die Schreibweise nicht.' },
      ],
      wiederholen: ['Den Unterschied zwischen `print(2 + 3)` und `print("2 + 3")` erklären.'],
      bonus: 'Gib mit `print()` ein kleines Bild aus Zeichen aus – zum Beispiel ein Haus oder eine Rakete aus `/`, `\\`, `|` und `_`. Tipp: Ein Rückstrich `\\` hat in Python-Texten eine Sonderbedeutung. Finde heraus, wie man ihn trotzdem ausgibt (Stichwort „doppelter Backslash").',
      vorschau: 'In **Python 2** speicherst du Werte in **Variablen** und lernst die wichtigsten Datentypen kennen: ganze Zahlen, Kommazahlen, Text und Wahrheitswerte.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 2
  {
    id: 'py02', nr: 2, phase: 101, track: 'python', dauer: 35,
    titel: 'Variablen und Datentypen',
    ziel: 'Du speicherst Werte in **Variablen**, gibst ihnen gute Namen und unterscheidest die vier wichtigsten Datentypen: `int`, `float`, `str` und `bool`.',
    warum: 'Ohne Variablen könnte sich ein Programm nichts merken – keinen Namen, keinen Punktestand, keinen Preis. Und der Datentyp entscheidet, was mit einem Wert möglich ist: Mit Zahlen kann man rechnen, mit Text nicht.',
    bezug: 'In Python 1 hast du Werte direkt in `print()` geschrieben. Jetzt gibst du ihnen einen Namen und kannst sie beliebig oft wiederverwenden.',
    erklaerung: [
      {
        titel: 'Eine Variable ist ein Name für einen Wert',
        text: 'Mit `=` legst du eine Variable an: links der **Name**, rechts der **Wert**. Danach kannst du den Namen überall statt des Werts verwenden.\n\nDas `=` bedeutet in Python **nicht** „ist gleich", sondern „bekommt den Wert". `punkte = punkte + 10` ist deshalb kein Widerspruch: Die Variable bekommt ihren alten Wert plus 10.',
        code: `name = "Alex"
punkte = 20
punkte = punkte + 10
print(name, "hat", punkte, "Punkte")`,
        sprache: 'py',
        codeTitel: 'Ausgabe: Alex hat 30 Punkte',
        analogie: 'Eine Variable ist wie eine **beschriftete Kiste**: Auf dem Etikett steht der Name, in der Kiste liegt der Wert. Du kannst den Inhalt austauschen – das Etikett bleibt.',
      },
      {
        titel: 'Die vier wichtigsten Datentypen',
        text: '- `int` (*integer*) – ganze Zahl: `17`, `-3`, `0`\n- `float` – Kommazahl, **mit Punkt** statt Komma: `1.78`, `3.0`\n- `str` (*string*) – Text in Anführungszeichen: `"Alex"`, `"17"`\n- `bool` (*boolean*) – Wahrheitswert: `True` oder `False` (großgeschrieben!)\n\nMit `type()` fragst du Python nach dem Typ: `print(type(1.78))` gibt `<class \'float\'>` aus.',
        achtung: '`"17"` und `17` sind **nicht** dasselbe: Das eine ist Text, das andere eine Zahl. `"17" + 1` erzeugt einen `TypeError`.',
      },
      {
        titel: 'Gute Namen',
        text: 'Regeln (sonst gibt es einen Fehler):\n\n- nur Buchstaben, Ziffern und Unterstrich `_`\n- nicht mit einer Ziffer beginnen\n- keine reservierten Wörter wie `if`, `for` oder `class`\n\nKonventionen (für Lesbarkeit): Python-Variablen werden klein und mit Unterstrichen geschrieben – das heißt **snake_case**: `lernt_python`, `anzahl_planeten`. Und: Namen sollen sagen, was drin ist. `alter` ist besser als `a`.',
      },
    ],
    andersErklaert: 'Stell dir einen **Kühlschrank mit beschrifteten Dosen** vor:\n\n- Auf der Dose steht `milch` (Name), drin ist `1.5` (Wert, eine Kommazahl).\n- Auf einer anderen steht `einkauf_erledigt` und drin liegt ein Zettel mit `True` oder `False`.\n- Wenn du `milch = milch - 0.2` schreibst, gießt du etwas ab: Die Dose heißt weiter `milch`, aber der Inhalt ist jetzt `1.3`.\n\nDer Datentyp ist die **Art** des Inhalts. In eine Rechnung kannst du nur Zahlen stecken – nicht den Zettel mit dem Wort „Milch".',
    beispiele: [
      {
        titel: 'Ein Steckbrief aus Variablen',
        sprache: 'py',
        code: `name = "Mira"
alter = 16
groesse = 1.68
lernt_python = True

print(name, "ist", alter, "Jahre alt.")
print("Größe:", groesse, "m")
print("Lernt Python:", lernt_python)
print(type(alter), type(groesse), type(name), type(lernt_python))`,
        zeilen: {
          1: 'Variable `name` vom Typ `str` (Text).',
          2: 'Variable `alter` vom Typ `int` (ganze Zahl).',
          3: 'Variable `groesse` vom Typ `float`. Achtung: Punkt statt Komma!',
          4: 'Variable `lernt_python` vom Typ `bool`. `True` wird großgeschrieben.',
          6: 'Variablen werden ohne Anführungszeichen verwendet – Python setzt ihren Wert ein.',
          9: '`type()` verrät den Datentyp jedes Werts.',
        },
        variante: {
          titel: 'Variante: Variable nachträglich ändern',
          code: `name = "Mira"
alter = 16
groesse = 1.68
lernt_python = True
alter = alter + 1

print(name, "ist", alter, "Jahre alt.")
print("Größe:", groesse, "m")
print("Lernt Python:", lernt_python)
print(type(alter), type(groesse), type(name), type(lernt_python))`,
          erklaerung: 'Zeile 5 erhöht das Alter um 1. Die Ausgabe zeigt jetzt 17 – das Programm nutzt immer den **aktuellen** Wert einer Variable.',
        },
        fehler: [
          { titel: 'Variable vor dem Anlegen benutzt', code: `print(stadt)
stadt = "Hamburg"`, erklaerung: 'Python arbeitet von oben nach unten. In Zeile 1 gibt es `stadt` noch nicht: `NameError`.' },
          { titel: 'Komma statt Punkt', code: `groesse = 1,68
print(groesse)`, erklaerung: 'Mit Komma entsteht kein Fehler, sondern etwas anderes: ein *Tupel* aus `1` und `68` (Python 11). Ausgabe: `(1, 68)`. Kommazahlen immer mit Punkt.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Steckbrief mit vier Datentypen',
      dateien: ['py'],
      text: 'Lege vier Variablen mit **genau diesen Namen** an und gib sie in mindestens zwei Sätzen aus. Lass dir zusätzlich den Typ einer Variable mit `type()` anzeigen.',
      anforderungen: [
        '`name` – ein Text',
        '`alter` – eine ganze Zahl',
        '`groesse` – eine Kommazahl (mit Punkt)',
        '`lernt_python` – der Wahrheitswert `True`',
        'Mindestens zwei `print()`-Aufrufe, die die Variablen verwenden, und einmal `type()`',
      ],
      erlaubt: ['Variablen, `=`', '`print()`, `type()`', 'Text, ganze Zahlen, Kommazahlen, `True`/`False`'],
      start: { py: `# Lege hier die vier Variablen an

# Gib sie danach mit print() aus
` },
      checks: [
        { typ: 'pyTest', test: 'assert isinstance(name, str) and name.strip(), "name soll einen Text enthalten"', label: '`name` ist ein Text' },
        { typ: 'pyTest', test: 'assert type(alter) is int, "alter soll eine ganze Zahl sein"', label: '`alter` ist eine ganze Zahl (`int`)' },
        { typ: 'pyTest', test: 'assert type(groesse) is float, "groesse soll eine Kommazahl mit Punkt sein"', label: '`groesse` ist eine Kommazahl (`float`)' },
        { typ: 'pyTest', test: 'assert lernt_python is True, "lernt_python soll True sein"', label: '`lernt_python` ist `True`' },
        { typ: 'pySrc', muster: 'print\\(', min: 2, label: 'Mindestens zwei `print()`-Aufrufe' },
        { typ: 'pySrc', muster: 'type\\(', label: '`type()` wird verwendet' },
      ],
      hilfen: [
        'Überlege für jeden Wert: Ist es ein Text, eine ganze Zahl, eine Kommazahl oder ein Ja/Nein? Daraus folgt, wie du ihn schreibst.',
        'Text in Anführungszeichen, ganze Zahlen ohne Punkt, Kommazahlen mit Punkt (`1.75`), Wahrheitswerte großgeschrieben (`True`). Eine Variable legst du mit `name = wert` an. `type(groesse)` liefert den Typ.',
        { text: 'Skelett:', code: `name = "___"
alter = ___
groesse = ___
lernt_python = ___

print(name, "ist", ___, "Jahre alt.")
print("Typ von groesse:", ___(groesse))` },
        { text: 'Ein vergleichbarer Steckbrief – für ein **Buch**:', code: `titel = "Der kleine Prinz"
seiten = 112
preis = 9.99
gelesen = False

print(titel, "hat", seiten, "Seiten und kostet", preis, "Euro.")
print("Typ von preis:", type(preis))`, erklaerung: 'Vier Variablen mit vier Typen: Text, ganze Zahl, Kommazahl, Wahrheitswert. Die Namen sagen, was drin ist, und sind in snake_case geschrieben.' },
      ],
      loesung: {
        py: `name = "Alex"
alter = 17
groesse = 1.78
lernt_python = True

print(name, "ist", alter, "Jahre alt und", groesse, "m groß.")
print("Lernt Python:", lernt_python)
print("Typ von groesse:", type(groesse))`,
        erklaerung: 'Jede Variable bekommt einen Wert des passenden Typs. In den `print()`-Aufrufen werden die Namen ohne Anführungszeichen verwendet, damit Python die Werte einsetzt. `type(groesse)` zeigt `<class \'float\'>`.',
      },
    },
    zusatzaufgabe: {
      titel: 'Typen raten',
      text: 'Sag für jede Zeile im Startcode **vorher** den Typ voraus, dann führe das Programm aus. Welche Ergebnisse haben dich überrascht?',
      start: { py: `print(type(42))
print(type("42"))
print(type(4.2))
print(type(False))
print(type(10 / 2))` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welchen Datentyp hat `3.0`?', optionen: ['`int`', '`float`', '`str`', '`bool`'], richtig: 1,
        erklaerung: 'Sobald ein Punkt in der Zahl steht, ist sie ein `float` – auch wenn hinter dem Punkt nur eine 0 steht.' },
      { typ: 'mc', frage: 'Welcher Variablenname ist in Python gültig und gut lesbar?', optionen: ['`2tes_level`', '`anzahl-punkte`', '`anzahl_punkte`', '`class`'], richtig: 2,
        erklaerung: 'Namen dürfen nicht mit einer Ziffer beginnen, keinen Bindestrich enthalten (das wäre ein Minus) und keine reservierten Wörter wie `class` sein. `anzahl_punkte` ist korrekt und in snake_case.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `x = 5
x = x + 2
x = x * 10
print(x)`, sprache: 'py', optionen: ['`5`', '`7`', '`52`', '`70`'], richtig: 3,
        erklaerung: 'Zuerst ist `x` 5, dann 5 + 2 = 7, dann 7 * 10 = 70. Jede Zeile arbeitet mit dem aktuellen Wert.' },
      { typ: 'text', frage: 'Warum ist `"17"` nicht dasselbe wie `17`? Was passiert, wenn man beide verwechselt?',
        muster: '`"17"` ist ein **Text** (`str`), `17` eine **Zahl** (`int`). Mit Zahlen kann man rechnen, mit Text nicht direkt. Verwechselt man sie, gibt es Fehler wie `TypeError` bei `"17" + 1` – oder überraschende Ergebnisse, etwa `"17" + "1"` = `"171"`, weil Texte aneinandergehängt werden.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege eine Variable `stadt` mit dem Text `Berlin` an.', sprache: 'py', pruefen: ['stadt\\s*=\\s*["\']Berlin["\']'], muster: 'stadt = "Berlin"',
        erklaerung: 'Name links, Wert rechts, Text in Anführungszeichen.', tipp: 'Variable = Wert – und Text braucht Anführungszeichen.' },
    ],
    abschluss: {
      gelernt: ['Variablen speichern Werte unter einem Namen; `=` heißt „bekommt den Wert".', 'Die Typen `int`, `float`, `str` und `bool` – und `type()` zum Nachsehen.', 'Kommazahlen mit Punkt, `True`/`False` großgeschrieben.', 'Gute Namen in snake_case sagen, was drin ist.'],
      begriffe: [
        { begriff: 'Variable', erklaerung: 'Name für einen gespeicherten Wert.' },
        { begriff: 'int', erklaerung: 'Ganze Zahl.' },
        { begriff: 'float', erklaerung: 'Kommazahl (mit Punkt).' },
        { begriff: 'str', erklaerung: 'Text in Anführungszeichen.' },
        { begriff: 'bool', erklaerung: 'Wahrheitswert: `True` oder `False`.' },
        { begriff: 'snake_case', erklaerung: 'Schreibweise mit Kleinbuchstaben und Unterstrichen.' },
      ],
      wiederholen: ['Für fünf Werte den Datentyp bestimmen.', 'Erklären, was `x = x + 1` macht.'],
      bonus: 'Schreibe ein Programm, das zwei Variablen `a = 3` und `b = 8` **tauscht**, sodass danach `a` 8 und `b` 3 ist. Tipp: Du brauchst eine dritte Hilfsvariable – oder du findest den eleganten Python-Weg mit `a, b = b, a`.',
      vorschau: 'In **Python 3** rechnest du mit deinen Variablen – inklusive Ganzzahldivision und Rest – und baust die Ergebnisse mit **f-Strings** schön in Sätze ein.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 3
  {
    id: 'py03', nr: 3, phase: 101, track: 'python', dauer: 35,
    titel: 'Rechnen und Texte zusammenbauen',
    ziel: 'Du rechnest mit allen Grundrechenarten inklusive Ganzzahldivision `//`, Rest `%` und Potenz `**` und baust Ergebnisse mit **f-Strings** sauber formatiert in Sätze ein.',
    warum: 'Fast jedes Programm rechnet: Preise, Punkte, Zeiten, Mengen. Und Ergebnisse müssen verständlich angezeigt werden – mit zwei Nachkommastellen bei Geld, ohne krumme Zahlen wie `12.499999999`.',
    bezug: 'In Python 2 hast du Variablen angelegt. Jetzt rechnest du mit ihnen und gibst die Ergebnisse lesbar aus.',
    erklaerung: [
      {
        titel: 'Die Rechenoperatoren',
        text: '- `+` `-` `*` – plus, minus, mal\n- `/` – geteilt. Ergebnis ist **immer** ein `float`: `10 / 2` ergibt `5.0`\n- `//` – ganzzahlig geteilt (abgerundet): `16 // 3` ergibt `5`\n- `%` – Rest der Division (*Modulo*): `16 % 3` ergibt `1`\n- `**` – hoch: `2 ** 10` ergibt `1024`\n\nEs gilt Punkt vor Strich, Klammern zuerst: `2 + 3 * 4` ist 14, `(2 + 3) * 4` ist 20.',
        analogie: '16 Pizzastücke für 3 Personen: `16 // 3` = jeder bekommt 5 Stücke, `16 % 3` = 1 Stück bleibt übrig.',
      },
      {
        titel: 'f-Strings: Werte in Text einsetzen',
        text: 'Ein **f-String** ist ein Text mit `f` vor dem Anführungszeichen. In geschweiften Klammern `{}` setzt Python Werte und sogar Rechnungen ein:\n\nMit `:.2f` hinter dem Wert legst du fest: **2 Nachkommastellen** (*fixed*). Perfekt für Geldbeträge.',
        code: `preis = 12.5
menge = 3
print(f"{menge} Stück kosten {preis * menge} Euro.")
print(f"Pro Stück: {preis:.2f} Euro")`,
        sprache: 'py',
        codeTitel: 'Ausgabe: 3 Stück kosten 37.5 Euro. · Pro Stück: 12.50 Euro',
        achtung: 'Ohne das `f` davor werden die geschweiften Klammern einfach als Text ausgegeben: `{preis}` statt `12.5`.',
      },
      {
        titel: 'Krumme Zahlen und round()',
        text: 'Computer speichern Kommazahlen binär, deshalb ergibt `0.1 + 0.2` in Python `0.30000000000000004`. Das ist kein Fehler deines Programms, sondern normal. Für die Anzeige rundest du: mit `round(wert, 2)` oder im f-String mit `:.2f`.',
      },
    ],
    andersErklaert: 'Stell dir einen **Lückentext** vor: „Jede Person zahlt ___ Euro." Ein f-String ist genau das: Text mit Lücken `{}`. Python füllt die Lücken mit dem, was in den Klammern steht – mit dem Wert einer Variable oder dem Ergebnis einer Rechnung. `:.2f` ist eine Anweisung für die Lücke: „Schreib es mit genau zwei Stellen nach dem Komma."\n\nUnd `//` und `%`? Das ist Division wie in der Grundschule: „16 durch 3 ist 5, Rest 1." `//` liefert die 5, `%` liefert den Rest 1.',
    beispiele: [
      {
        titel: 'Rechnen mit allen Operatoren',
        sprache: 'py',
        code: `a = 16
b = 3
print(a + b, a - b, a * b)
print(a / b)
print(a // b)
print(a % b)
print(2 ** 10)
print(f"{a} geteilt durch {b} ist {a // b} Rest {a % b}")`,
        zeilen: {
          3: 'Plus, minus, mal: `19 13 48`.',
          4: 'Normale Division liefert einen `float`: `5.333333333333333`.',
          5: 'Ganzzahldivision: `5` – der Rest wird abgeschnitten.',
          6: 'Rest der Division: `1`.',
          7: 'Potenz: 2 hoch 10 = `1024`.',
          8: 'f-String: Werte und Rechnungen direkt im Text.',
        },
        variante: {
          titel: 'Variante: Ohne das f',
          code: `a = 16
b = 3
print(a + b, a - b, a * b)
print(a / b)
print(a // b)
print(a % b)
print(2 ** 10)
print("{a} geteilt durch {b} ist {a // b} Rest {a % b}")`,
          erklaerung: 'Ohne `f` gibt Python die geschweiften Klammern wörtlich aus. Ein einziger Buchstabe macht den Unterschied.',
        },
        fehler: [
          { titel: 'Text und Zahl mit + verbinden', code: `alter = 17
print("Alter: " + alter)`, erklaerung: '`+` kann Texte aneinanderhängen oder Zahlen addieren – aber nicht beides mischen: `TypeError: can only concatenate str (not "int") to str`. Lösung: f-String `f"Alter: {alter}"` oder `str(alter)`.' },
        ],
      },
      {
        titel: 'Geldbeträge formatieren',
        sprache: 'py',
        code: `summe = 0.1 + 0.2
print(summe)
print(round(summe, 2))
print(f"{summe:.2f} Euro")`,
        zeilen: {
          2: 'Ausgabe: `0.30000000000000004` – eine typische Ungenauigkeit von Kommazahlen.',
          3: '`round(…, 2)` rundet auf 2 Stellen: `0.3`.',
          4: '`:.2f` zeigt **immer** genau 2 Stellen: `0.30 Euro`.',
        },
      },
    ],
    aufgabe: {
      titel: 'Der Pizza-Rechner',
      dateien: ['py'],
      text: 'Drei Freunde bestellen zwei Pizzen für zusammen 37,50 Euro. Jede Pizza hat 8 Stücke. Die Werte stehen schon im Startcode. Berechne den Preis pro Person und die Verteilung der Stücke und gib beides als Satz aus.',
      anforderungen: [
        '`pro_person` – der Preis pro Person, **berechnet** aus `gesamtpreis` und `personen`.',
        '`stuecke_pro_person` – wie viele ganze Stücke jede Person bekommt (Ganzzahldivision).',
        '`rest` – wie viele Stücke übrig bleiben (Modulo).',
        'Ausgabe genau: `Jede Person zahlt 12.50 Euro.` – mit f-String und zwei Nachkommastellen.',
        'Eine zweite Zeile nennt Stücke pro Person und Rest.',
      ],
      erlaubt: ['`+ - * / // % **`', 'f-Strings mit `:.2f`', '`print()`'],
      start: { py: `gesamtpreis = 37.5
personen = 3
stuecke = 16

# Berechne hier pro_person, stuecke_pro_person und rest

# Gib danach die Ergebnisse als Sätze aus
` },
      checks: [
        { typ: 'pyTest', test: 'assert abs(pro_person - 12.5) < 0.001, "pro_person stimmt noch nicht"', label: '`pro_person` ist 12,5' },
        { typ: 'pySrc', muster: 'pro_person\\s*=\\s*gesamtpreis\\s*/\\s*personen', label: '`pro_person` wird aus `gesamtpreis` und `personen` berechnet' },
        { typ: 'pyTest', test: 'assert stuecke_pro_person == 5, "stuecke_pro_person stimmt noch nicht"', label: '`stuecke_pro_person` ist 5' },
        { typ: 'pyTest', test: 'assert rest == 1, "rest stimmt noch nicht"', label: '`rest` ist 1' },
        { typ: 'pyAusgabe', erwartet: 'Jede Person zahlt 12\\.50 Euro\\.', label: 'Ausgabe `Jede Person zahlt 12.50 Euro.`' },
        { typ: 'pySrc', muster: ':\\.2f', label: 'Zwei Nachkommastellen mit `:.2f`' },
      ],
      hilfen: [
        'Zerlege die Aufgabe: Erst drei Rechnungen, dann zwei Ausgaben. Welche Rechenart brauchst du für „Wie viel zahlt jeder?", welche für „Wie viele ganze Stücke?" und welche für „Was bleibt übrig?"',
        'Preis pro Person: `/`. Ganze Stücke: `//`. Übrig: `%`. Ausgabe mit f-String: `print(f"Jede Person zahlt {pro_person:.2f} Euro.")`.',
        { text: 'Skelett:', code: `pro_person = gesamtpreis ___ personen
stuecke_pro_person = stuecke ___ personen
rest = stuecke ___ personen

print(f"Jede Person zahlt {pro_person:___} Euro.")
print(f"Jede Person bekommt {___} Stücke, {___} Stück bleibt übrig.")` },
        { text: 'Ein vergleichbarer Rechner – **Süßigkeiten verteilen**:', code: `gummibaerchen = 50
kinder = 4
pro_kind = gummibaerchen // kinder
uebrig = gummibaerchen % kinder
preis = 2.99
print(f"Jedes Kind bekommt {pro_kind} Stück, {uebrig} bleiben übrig.")
print(f"Die Tüte kostet {preis:.2f} Euro.")`, erklaerung: 'Ganzzahldivision und Rest teilen die Menge auf, der f-String setzt die Ergebnisse in Sätze ein, `:.2f` formatiert den Preis.' },
      ],
      loesung: {
        py: `gesamtpreis = 37.5
personen = 3
stuecke = 16

pro_person = gesamtpreis / personen
stuecke_pro_person = stuecke // personen
rest = stuecke % personen

print(f"Jede Person zahlt {pro_person:.2f} Euro.")
print(f"Jede Person bekommt {stuecke_pro_person} Stücke, {rest} Stück bleibt übrig.")`,
        erklaerung: '`/` liefert 12.5, `//` die 5 ganzen Stücke und `%` den Rest 1. Im f-String sorgt `:.2f` dafür, dass aus 12.5 die Anzeige `12.50` wird – so, wie man Geldbeträge erwartet.',
      },
    },
    zusatzaufgabe: {
      titel: 'Sekunden umrechnen',
      text: 'Rechne `sekunden = 3725` mit `//` und `%` in Stunden, Minuten und Sekunden um und gib `1 h 2 min 5 s` aus. Tipp: 1 Stunde hat 3600 Sekunden.',
      start: { py: `sekunden = 3725
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was ergibt `17 // 5`?', optionen: ['`3.4`', '`3`', '`2`', '`4`'], richtig: 1,
        erklaerung: '`//` teilt und rundet ab: 17 / 5 = 3,4 → `3`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was ergibt `17 % 5`?', optionen: ['`3`', '`2`', '`0.4`', '`85`'], richtig: 1,
        erklaerung: '17 = 3 · 5 + **2**. `%` liefert den Rest, also `2`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt `print(10 / 2)` aus?', optionen: ['`5`', '`5.0`', '`5,0`', '`"5"`'], richtig: 1,
        erklaerung: 'Normale Division mit `/` liefert in Python **immer** einen `float` – auch wenn das Ergebnis glatt aufgeht.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum erscheint `{name}` statt des Namens?', code: `name = "Sam"
print("Hallo {name}!")`, sprache: 'py', optionen: ['Die Variable heißt falsch', 'Vor dem Text fehlt das `f`', 'Geschweifte Klammern gehen nur mit Zahlen', 'Es fehlt `str()`'], richtig: 1,
        erklaerung: 'Nur f-Strings (`f"…"`) setzen Werte in `{}` ein. Ohne `f` werden die Klammern wörtlich ausgegeben.' },
      { typ: 'code', art: 'Praxis', frage: 'Gib mit einem f-String die Variable `preis` mit **zwei Nachkommastellen** und dem Wort `Euro` aus.', sprache: 'py', pruefen: ['print\\(\\s*f["\']', '\\{\\s*preis\\s*:\\s*\\.2f\\s*\\}', 'Euro'], muster: 'print(f"{preis:.2f} Euro")',
        erklaerung: '`:.2f` hinter dem Variablennamen in den geschweiften Klammern sorgt für genau zwei Nachkommastellen.', tipp: 'f vor dem Anführungszeichen, dann {preis:.2f}.' },
    ],
    abschluss: {
      gelernt: ['`/` liefert immer einen float, `//` die ganze Zahl, `%` den Rest, `**` die Potenz.', 'f-Strings setzen Werte und Rechnungen in `{}` ein.', '`:.2f` zeigt genau zwei Nachkommastellen.', 'Kommazahlen können minimal ungenau sein – für die Anzeige runden.'],
      begriffe: [
        { begriff: '//', erklaerung: 'Ganzzahldivision (abgerundet).' },
        { begriff: '% (Modulo)', erklaerung: 'Rest einer Division.' },
        { begriff: '**', erklaerung: 'Potenz.' },
        { begriff: 'f-String', erklaerung: 'Text mit `f` davor, Werte in `{}` werden eingesetzt.' },
        { begriff: ':.2f', erklaerung: 'Formatierung mit zwei Nachkommastellen.' },
        { begriff: 'TypeError', erklaerung: 'Werte passen nicht zusammen, z. B. Text + Zahl.' },
      ],
      wiederholen: ['`//` und `%` an einem Beispiel erklären.', 'Einen Geldbetrag mit f-String formatieren.'],
      bonus: 'Prüfe mit `%`, ob eine Zahl gerade ist: Gib für `zahl = 14` das Ergebnis von `zahl % 2` aus. Was kommt bei geraden, was bei ungeraden Zahlen heraus? In Python 5 nutzt du genau das in einer Bedingung.',
      vorschau: 'In **Python 4** wird dein Programm interaktiv: Mit `input()` fragt es nach Eingaben – und du lernst, warum aus einer Eingabe erst eine Zahl gemacht werden muss.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 4
  {
    id: 'py04', nr: 4, phase: 101, track: 'python', dauer: 35,
    titel: 'Eingaben mit input()',
    ziel: 'Dein Programm fragt mit `input()` nach Eingaben. Du weißt, dass `input()` **immer Text** liefert, und wandelst Eingaben mit `int()` und `float()` in Zahlen um.',
    warum: 'Erst Eingaben machen ein Programm nützlich: Es reagiert auf den, der es benutzt. Und der Unterschied zwischen Text und Zahl ist eine der häufigsten Fehlerquellen überhaupt – nicht nur in Python, auch bei Formularen auf Webseiten.',
    bezug: 'In Python 2 hast du gelernt, dass `"17"` und `17` verschiedene Typen sind. Genau das wird jetzt wichtig.',
    erklaerung: [
      {
        titel: 'input() fragt nach einer Eingabe',
        text: '`input("Frage")` zeigt die Frage an, wartet auf eine Eingabe und gibt sie zurück. Meist speicherst du sie gleich in einer Variable:\n\n`name = input("Wie heißt du? ")`\n\nIm Python-Labor dieser App trägst du die Eingaben **vorab** rechts unten ins Feld „Eingaben" ein – **eine Zeile pro `input()`**, in der Reihenfolge der Aufrufe. In einem echten Terminal würdest du sie live eintippen.',
        analogie: '`input()` ist wie ein **Formularfeld**: Es fragt etwas, und was der Mensch hineinschreibt, landet in einer Variable.',
      },
      {
        titel: 'input() liefert immer Text',
        text: 'Auch wenn jemand `2000` eintippt: `input()` liefert den Text `"2000"`. Rechnen geht damit nicht – `2026 - "2000"` erzeugt einen `TypeError`.\n\nDeshalb wandelst du um:\n\n- `int(text)` – in eine ganze Zahl\n- `float(text)` – in eine Kommazahl\n- `str(zahl)` – zurück in Text\n\nOft schreibt man beides in eine Zeile: `jahr = int(input("Geburtsjahr? "))`.',
        code: `jahr_text = input("Geburtsjahr? ")
print(type(jahr_text))
jahr = int(jahr_text)
print(2026 - jahr)`,
        sprache: 'py',
        achtung: 'Gibt jemand Buchstaben ein, scheitert `int()` mit einem `ValueError`. Wie du das abfängst, lernst du in Python 20. Bis dahin: Eingaben im Labor bewusst so wählen, dass sie passen – und auch einmal absichtlich etwas Falsches eintragen, um den Fehler zu sehen.',
      },
    ],
    andersErklaert: 'Stell dir vor, du bekommst Zahlen per **SMS**. Auf dem Handy steht „2000" – aber das ist nur eine Folge von Zeichen auf dem Bildschirm, keine Zahl, mit der du rechnest. Erst wenn du sie in den Taschenrechner **eintippst** (`int()`), kannst du rechnen.\n\n`input()` ist die SMS, `int()` ist das Eintippen in den Taschenrechner.',
    beispiele: [
      {
        titel: 'Name und Alter abfragen',
        sprache: 'py',
        labor: { py: `name = input("Wie heißt du? ")
alter = int(input("Wie alt bist du? "))
print(f"Hallo {name}!")
print(f"In 10 Jahren bist du {alter + 10}.")` },
        code: `name = input("Wie heißt du? ")
alter = int(input("Wie alt bist du? "))
print(f"Hallo {name}!")
print(f"In 10 Jahren bist du {alter + 10}.")`,
        zeilen: {
          1: 'Fragt nach dem Namen. Die Eingabe (Text) landet in `name`. Im Labor: erste Zeile im Feld „Eingaben".',
          2: 'Fragt nach dem Alter und wandelt es **sofort** mit `int()` in eine Zahl um. Im Labor: zweite Zeile.',
          4: 'Weil `alter` eine Zahl ist, kann Python `alter + 10` rechnen.',
        },
        variante: {
          titel: 'Variante: ohne int()',
          code: `name = input("Wie heißt du? ")
alter = input("Wie alt bist du? ")
print(f"Hallo {name}!")
print(f"In 10 Jahren bist du {alter + 10}.")`,
          erklaerung: 'Ohne `int()` ist `alter` ein Text. In Zeile 4 versucht Python, Text und Zahl zu addieren: `TypeError`. Probier es im Labor aus und lies die Fehlermeldung.',
        },
        fehler: [
          { titel: 'Buchstaben statt Zahl', code: `zahl = int(input("Zahl? "))
# Eingabe: zwölf`, erklaerung: '`int("zwölf")` geht nicht: `ValueError: invalid literal for int() with base 10`. Die Eingabe muss aus Ziffern bestehen.' },
          { titel: 'Kommazahl mit int()', code: `preis = int(input("Preis? "))
# Eingabe: 3.50`, erklaerung: '`int()` akzeptiert nur ganze Zahlen. Für `3.50` brauchst du `float()`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Altersrechner',
      dateien: ['py'],
      stdin: 'Sam\n2000',
      text: 'Schreibe ein Programm, das nach dem **Namen** und dem **Geburtsjahr** fragt und dann ausgibt, wie alt die Person im Jahr 2026 wird.\n\nIm Feld „Eingaben" stehen schon zwei Beispielzeilen (`Sam` und `2000`). Ändere sie und teste dein Programm mit verschiedenen Jahren.',
      anforderungen: [
        'Zwei `input()`-Aufrufe: zuerst der Name, dann das Geburtsjahr.',
        'Das Geburtsjahr wird mit `int()` in eine Zahl umgewandelt.',
        'Das Alter wird als `2026 - Geburtsjahr` berechnet.',
        'Die Ausgabe enthält den Namen und das berechnete Alter, z. B. `Hallo Sam! Du wirst 2026 26 Jahre alt.`',
      ],
      erlaubt: ['`input()`, `int()`', 'Variablen, Rechnen', 'f-Strings, `print()`'],
      start: { py: `# Frage nach Name und Geburtsjahr und berechne das Alter im Jahr 2026
` },
      checks: [
        { typ: 'pySrc', muster: 'input\\(', min: 2, label: 'Zwei `input()`-Aufrufe' },
        { typ: 'pySrc', muster: 'int\\(', label: 'Umwandlung mit `int()`' },
        { typ: 'pyAusgabe', eingabe: 'Sam\n2000', erwartet: 'Sam', label: 'Der eingegebene Name erscheint in der Ausgabe' },
        { typ: 'pyAusgabe', eingabe: 'Sam\n2000', erwartet: '\\b26\\b', label: 'Bei Geburtsjahr 2000 lautet das Alter 26' },
        { typ: 'pyAusgabe', eingabe: 'Kim\n1990', erwartet: '\\b36\\b', label: 'Bei Geburtsjahr 1990 lautet das Alter 36' },
        { typ: 'pyAusgabe', eingabe: 'Lu\n2010', erwartet: '\\b16\\b', label: 'Bei Geburtsjahr 2010 lautet das Alter 16' },
      ],
      hilfen: [
        'Dein Programm hat drei Schritte: zwei Dinge erfragen, eine Rechnung, eine Ausgabe. Welcher der beiden Werte muss eine Zahl sein, damit die Rechnung klappt?',
        'Den Namen speicherst du direkt: `name = input("…")`. Das Jahr wandelst du um: `jahr = int(input("…"))`. Dann `alter = 2026 - jahr` und eine Ausgabe mit f-String.',
        { text: 'Skelett:', code: `name = ___("Wie heißt du? ")
jahr = ___(input("In welchem Jahr bist du geboren? "))
alter = ___ - jahr
print(f"Hallo {___}! Du wirst 2026 {___} Jahre alt.")` },
        { text: 'Ein vergleichbares Programm – ein **Taschengeldrechner**:', code: `name = input("Name? ")
pro_woche = float(input("Taschengeld pro Woche? "))
pro_jahr = pro_woche * 52
print(f"{name} bekommt im Jahr {pro_jahr:.2f} Euro.")`, erklaerung: 'Der Name bleibt Text, der Betrag wird mit `float()` zur Zahl, weil er Nachkommastellen haben kann. Danach wird gerechnet und mit f-String ausgegeben.' },
      ],
      loesung: {
        py: `name = input("Wie heißt du? ")
jahr = int(input("In welchem Jahr bist du geboren? "))
alter = 2026 - jahr
print(f"Hallo {name}! Du wirst 2026 {alter} Jahre alt.")`,
        erklaerung: 'Der Name wird als Text gespeichert. Das Geburtsjahr wird sofort mit `int()` zur Zahl, sonst wäre `2026 - jahr` ein `TypeError`. Die Prüfung testet das Programm mit drei verschiedenen Eingaben – so stellt man sicher, dass wirklich gerechnet und nicht nur ein fester Wert ausgegeben wird.',
      },
    },
    zusatzaufgabe: {
      titel: 'Text plus Text',
      text: 'Führe den Startcode mit den Eingaben `5` und `5` aus. Warum kommt `55` heraus und nicht `10`? Repariere das Programm so, dass es richtig addiert.',
      start: { py: `a = input("Erste Zahl? ")
b = input("Zweite Zahl? ")
print(a + b)` },
    },
    quiz: [
      { typ: 'mc', frage: 'Welchen Typ hat der Wert, den `input()` zurückgibt?', optionen: ['Immer `int`', 'Immer `str`', 'Je nach Eingabe `int` oder `str`', '`bool`'], richtig: 1,
        erklaerung: '`input()` liefert **immer** Text (`str`) – auch wenn nur Ziffern eingegeben wurden.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Eingaben: `3` und `4`. Was gibt das Programm aus?', code: `a = input()
b = input()
print(a + b)`, sprache: 'py', optionen: ['`7`', '`34`', '`TypeError`', '`3 4`'], richtig: 1,
        erklaerung: 'Beide Werte sind Text. `+` hängt Texte aneinander: `"3" + "4"` = `"34"`.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Bei der Eingabe `2.5` stürzt das Programm ab. Warum?', code: `menge = int(input("Menge? "))`, sprache: 'py', optionen: ['`input()` erlaubt keine Punkte', '`int()` kann keine Kommazahlen umwandeln – hier braucht es `float()`', 'Es fehlt ein `print()`', 'Die Variable heißt falsch'], richtig: 1,
        erklaerung: '`int("2.5")` ergibt einen `ValueError`. Für Eingaben mit Nachkommastellen nimmt man `float()`.' },
      { typ: 'text', frage: 'Warum testet die Prüfung den Altersrechner mit drei verschiedenen Geburtsjahren statt nur mit einem?',
        muster: 'Mit nur einem Testfall könnte ein Programm zufällig richtig aussehen – zum Beispiel, wenn jemand einfach `print("26")` schreibt. Mehrere verschiedene Eingaben stellen sicher, dass wirklich **gerechnet** wird und das Programm für alle Fälle funktioniert. So arbeiten auch automatische Tests in echten Projekten.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe zwei Zeilen: Lies eine ganze Zahl ein und gib ihr Doppeltes aus.', sprache: 'py', pruefen: ['int\\(\\s*input\\(', 'print\\(.*\\*\\s*2|print\\(.*2\\s*\\*'], muster: `zahl = int(input("Zahl? "))
print(zahl * 2)`,
        erklaerung: 'Erst die Eingabe mit `int()` in eine Zahl umwandeln, dann rechnen.', tipp: 'int(input(...)) und danach eine Rechnung mit * 2 in print().' },
    ],
    abschluss: {
      gelernt: ['`input()` fragt nach einer Eingabe und liefert immer Text.', '`int()` und `float()` wandeln Text in Zahlen um.', 'Falsche Eingaben führen zu `ValueError`.', 'Programme mit mehreren Eingaben testen.'],
      begriffe: [
        { begriff: 'input()', erklaerung: 'Fragt nach einer Eingabe und gibt sie als Text zurück.' },
        { begriff: 'int()', erklaerung: 'Wandelt in eine ganze Zahl um.' },
        { begriff: 'float()', erklaerung: 'Wandelt in eine Kommazahl um.' },
        { begriff: 'str()', erklaerung: 'Wandelt in Text um.' },
        { begriff: 'Typumwandlung', erklaerung: 'Einen Wert in einen anderen Datentyp überführen.' },
        { begriff: 'ValueError', erklaerung: 'Wert hat das falsche Format, z. B. `int("abc")`.' },
      ],
      wiederholen: ['Erklären, warum `"5" + "5"` `"55"` ergibt.'],
      bonus: 'Schreibe einen **Einheitenrechner**: Er fragt nach einer Strecke in Kilometern (Kommazahl erlaubt) und gibt sie in Metern und Meilen aus (1 Meile = 1,609 km). Formatiere die Meilen mit zwei Nachkommastellen.',
      vorschau: 'In **Python 5** trifft dein Programm Entscheidungen: Mit `if`, `elif` und `else` reagiert es unterschiedlich auf verschiedene Eingaben – und du lernst, warum die Einrückung in Python so wichtig ist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 5
  {
    id: 'py05', nr: 5, phase: 101, track: 'python', dauer: 40,
    titel: 'Entscheidungen mit if, elif und else',
    ziel: 'Dein Programm trifft Entscheidungen mit `if`, `elif` und `else`. Du nutzt Vergleichsoperatoren, verstehst die Einrückung als Block und testest bewusst **Grenzfälle**.',
    warum: 'Entscheidungen sind das Herz jedes Programms: Ist das Passwort richtig? Reicht das Guthaben? Hat die Spielerin gewonnen? Und Grenzfälle – genau 50 Punkte, genau 0 Euro – sind die Stellen, an denen Software am häufigsten Fehler hat.',
    bezug: 'Mit `input()` aus Python 4 kann dein Programm jetzt auf Eingaben **unterschiedlich** reagieren.',
    erklaerung: [
      {
        titel: 'Vergleiche liefern True oder False',
        text: '- `==` gleich (zwei Gleichheitszeichen! Eines ist die Zuweisung)\n- `!=` ungleich\n- `<` `>` kleiner, größer\n- `<=` `>=` kleiner gleich, größer gleich\n\nJeder Vergleich ergibt einen `bool`: `print(5 > 3)` gibt `True` aus.',
        achtung: '`if punkte = 50:` ist ein `SyntaxError`. Zum Vergleichen braucht es `==`.',
      },
      {
        titel: 'if, elif, else',
        text: 'Python prüft die Bedingungen **von oben nach unten** und führt nur den **ersten** passenden Block aus. Danach springt es ans Ende.\n\n- `if` – die erste Bedingung\n- `elif` (*else if*) – beliebig viele weitere Bedingungen\n- `else` – alles, was übrig bleibt (ohne Bedingung)\n\nHinter jeder Bedingung steht ein **Doppelpunkt** `:`.',
        code: `temperatur = 18
if temperatur >= 25:
    print("Ab ins Freibad!")
elif temperatur >= 15:
    print("Spaziergang!")
else:
    print("Lieber drinnen bleiben.")`,
        sprache: 'py',
        codeTitel: 'Ausgabe: Spaziergang!',
        analogie: 'Wie eine **Weiche bei der Bahn**: Der Zug prüft Gleis für Gleis und fährt auf das erste, das passt. Er fährt nie auf zwei Gleise gleichzeitig.',
      },
      {
        titel: 'Einrückung ist Pflicht',
        text: 'In vielen Sprachen markieren geschweifte Klammern, welche Zeilen zu einer Bedingung gehören. In Python ist es die **Einrückung**: Alle Zeilen, die zum `if` gehören, sind gleich weit eingerückt – üblich sind **4 Leerzeichen**. Der Editor macht das nach einem `:` automatisch.\n\nFalsche Einrückung führt zum `IndentationError` – oder, schlimmer, zu einem Programm, das läuft, aber das Falsche tut.',
        code: `alter = 15
if alter >= 18:
    print("Volljährig")
    print("Darf wählen")
print("Diese Zeile kommt immer")`,
        sprache: 'py',
      },
      {
        titel: 'Die Reihenfolge der Bedingungen',
        text: 'Weil nur der erste passende Block läuft, kommt es auf die **Reihenfolge** an. Prüfe von der strengsten zur lockersten Bedingung: erst `>= 90`, dann `>= 75`, dann `>= 50`. Andersherum würde bei 95 Punkten schon `>= 50` zutreffen.',
      },
    ],
    andersErklaert: 'Stell dir einen **Türsteher mit einer Liste** vor:\n\n1. „Hast du ein VIP-Band? → VIP-Bereich." (`if`)\n2. „Sonst: Hast du ein Ticket? → Normaler Eingang." (`elif`)\n3. „Sonst: Leider nicht." (`else`)\n\nEr fragt der Reihe nach und hört bei der ersten passenden Antwort auf. Wer ein VIP-Band hat, wird nicht noch nach dem Ticket gefragt.\n\nDie **Einrückung** zeigt, was zu welcher Antwort gehört: Alles, was eingerückt unter „VIP-Bereich" steht, passiert nur für VIPs.',
    beispiele: [
      {
        titel: 'Gerade oder ungerade?',
        sprache: 'py',
        labor: { py: `zahl = int(input("Gib eine Zahl ein: "))
if zahl % 2 == 0:
    print(zahl, "ist gerade.")
else:
    print(zahl, "ist ungerade.")
print("Fertig.")` },
        code: `zahl = int(input("Gib eine Zahl ein: "))
if zahl % 2 == 0:
    print(zahl, "ist gerade.")
else:
    print(zahl, "ist ungerade.")
print("Fertig.")`,
        zeilen: {
          2: 'Bedingung: Ist der Rest bei Division durch 2 gleich 0? Beachte `==` und den Doppelpunkt.',
          3: 'Eingerückt: gehört zum `if`, läuft nur bei geraden Zahlen.',
          4: '`else` braucht keine Bedingung – es fängt alles andere auf.',
          6: 'Nicht eingerückt: läuft immer, egal welcher Zweig gewählt wurde.',
        },
        variante: {
          titel: 'Variante: falsche Einrückung',
          code: `zahl = int(input("Gib eine Zahl ein: "))
if zahl % 2 == 0:
    print(zahl, "ist gerade.")
else:
    print(zahl, "ist ungerade.")
    print("Fertig.")`,
          erklaerung: 'Die letzte Zeile ist jetzt eingerückt und gehört zum `else`. „Fertig." erscheint nur noch bei ungeraden Zahlen. Kein Fehler – aber ein anderes Verhalten. Solche Fehler findet man nur durch Testen mit verschiedenen Eingaben.',
        },
        fehler: [
          { titel: 'Doppelpunkt vergessen', code: `if zahl > 0
    print("positiv")`, erklaerung: 'Ohne `:` am Ende der Bedingung meldet Python `SyntaxError: expected \':\'`.' },
          { titel: 'Nicht eingerückt', code: `if zahl > 0:
print("positiv")`, erklaerung: 'Nach dem Doppelpunkt erwartet Python einen eingerückten Block: `IndentationError: expected an indented block`.' },
          { titel: '= statt ==', code: `if zahl = 0:
    print("null")`, erklaerung: '`=` weist zu, `==` vergleicht. In einer Bedingung ist `=` ein `SyntaxError`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Notenrechner',
      dateien: ['py'],
      stdin: '82',
      text: 'Schreibe ein Programm, das eine Punktzahl (0–100) einliest und die passende Bewertung ausgibt:\n\n- ab 90 Punkten: `sehr gut`\n- ab 75 Punkten: `gut`\n- ab 50 Punkten: `bestanden`\n- darunter: `nicht bestanden`\n\nTeste dein Programm mit mehreren Eingaben – besonders mit den **Grenzwerten** 90, 75, 50 und 49. Genau die prüft auch die App.',
      anforderungen: [
        'Die Punktzahl wird mit `input()` eingelesen und in eine Zahl umgewandelt.',
        'Eine Kette aus `if`, `elif` und `else`.',
        'Die Ausgabe ist genau einer der vier Texte.',
        'Die Grenzwerte zählen zur besseren Note: 90 ist `sehr gut`, 75 ist `gut`, 50 ist `bestanden`.',
      ],
      erlaubt: ['`input()`, `int()`', '`if`, `elif`, `else`', 'Vergleichsoperatoren'],
      start: { py: `punkte = int(input("Punkte: "))

# Gib je nach Punktzahl die passende Bewertung aus
` },
      checks: [
        { typ: 'pySrc', muster: '^\\s*elif\\b', label: 'Verwendet `elif`' },
        { typ: 'pySrc', muster: '^\\s*else\\s*:', label: 'Verwendet `else`' },
        { typ: 'pyAusgabe', eingabe: '95', erwartet: '^sehr gut\\s*$', label: '95 Punkte → `sehr gut`' },
        { typ: 'pyAusgabe', eingabe: '90', erwartet: '^sehr gut\\s*$', label: 'Grenzfall 90 → `sehr gut`' },
        { typ: 'pyAusgabe', eingabe: '75', erwartet: '^gut\\s*$', label: 'Grenzfall 75 → `gut`' },
        { typ: 'pyAusgabe', eingabe: '50', erwartet: '^bestanden\\s*$', label: 'Grenzfall 50 → `bestanden`' },
        { typ: 'pyAusgabe', eingabe: '49', erwartet: '^nicht bestanden\\s*$', label: '49 Punkte → `nicht bestanden`' },
      ],
      erfolgExtra: 'Die Prüfung erwartet die Bewertung in einer eigenen Zeile. Die Frage von `input()` steht in der Zeile davor – das ist in Ordnung.',
      hilfen: [
        'Male dir einen Zahlenstrahl von 0 bis 100 und markiere die Grenzen. In welcher Reihenfolge musst du fragen, damit 95 Punkte nicht schon bei „ab 50" hängen bleiben?',
        'Fang mit der höchsten Grenze an: `if punkte >= 90:`, dann `elif punkte >= 75:`, dann `elif punkte >= 50:`, zum Schluss `else:`. Nutze `>=`, damit die Grenzwerte zur besseren Note zählen. Jede Ausgabe steht eingerückt darunter.',
        { text: 'Skelett:', code: `punkte = int(input("Punkte: "))

if punkte ___ 90:
    print("sehr gut")
___ punkte >= ___:
    print("gut")
elif punkte >= ___:
    print("___")
___:
    print("nicht bestanden")` },
        { text: 'Ein vergleichbares Programm – **Ticketpreise nach Alter**:', code: `alter = int(input("Alter: "))

if alter >= 65:
    print("Seniorenticket")
elif alter >= 18:
    print("Normales Ticket")
elif alter >= 6:
    print("Kinderticket")
else:
    print("Freier Eintritt")`, erklaerung: 'Von der höchsten Grenze zur niedrigsten, jeweils mit `>=`. Python nimmt den ersten passenden Zweig. Teste es mit 65, 18, 6 und 5 – das sind die Grenzfälle.' },
      ],
      loesung: {
        py: `punkte = int(input("Punkte: "))

if punkte >= 90:
    print("sehr gut")
elif punkte >= 75:
    print("gut")
elif punkte >= 50:
    print("bestanden")
else:
    print("nicht bestanden")`,
        erklaerung: 'Die Bedingungen gehen von der strengsten zur lockersten. Weil Python beim ersten Treffer aufhört, braucht `elif punkte >= 75` nicht zusätzlich `punkte < 90` zu prüfen – das ist an dieser Stelle schon klar. `>=` sorgt dafür, dass die Grenzwerte zur besseren Note zählen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Die falsche Reihenfolge',
      text: 'Im Startcode stehen die Bedingungen in der falschen Reihenfolge. Teste mit 95, 80 und 55: Was passiert? Erkläre in einem Kommentar, warum, und repariere das Programm.',
      start: { py: `punkte = int(input("Punkte: "))

if punkte >= 50:
    print("bestanden")
elif punkte >= 75:
    print("gut")
elif punkte >= 90:
    print("sehr gut")
else:
    print("nicht bestanden")` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `x = 10
if x > 5:
    print("A")
elif x > 8:
    print("B")
else:
    print("C")`, sprache: 'py', optionen: ['`A`', '`B`', '`A` und `B`', '`C`'], richtig: 0,
        erklaerung: 'Python nimmt den **ersten** passenden Zweig. `x > 5` ist wahr, also wird `A` ausgegeben – `elif` wird gar nicht mehr geprüft.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Zeile erzeugt einen Fehler?', code: `alter = 20
if alter = 18:
    print("genau 18")`, sprache: 'py', optionen: ['Zeile 1', 'Zeile 2 – `=` statt `==`', 'Zeile 3', 'Keine'], richtig: 1,
        erklaerung: 'Zum Vergleichen braucht es `==`. Ein einzelnes `=` in einer Bedingung ist ein `SyntaxError`.' },
      { typ: 'mc', frage: 'Woran erkennt Python, welche Zeilen zu einem `if` gehören?', optionen: ['An geschweiften Klammern', 'An der Einrückung', 'An einem Semikolon', 'An Leerzeilen'], richtig: 1,
        erklaerung: 'In Python bildet die Einrückung den Block. Üblich sind 4 Leerzeichen pro Ebene.' },
      { typ: 'text', frage: 'Was sind Grenzfälle, und warum sollte man ein Programm gerade damit testen?',
        muster: 'Grenzfälle sind Eingaben genau an den Übergängen, z. B. 90, 75, 50 und 49 Punkte. Dort entscheidet sich, ob `>` oder `>=` richtig ist – ein häufiger Fehler. Ein Programm kann bei 95 und 20 Punkten richtig sein und trotzdem bei genau 90 falsch. Deshalb testet man gezielt die Grenzen und direkt daneben.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Bedingung: Wenn `zahl` größer als 0 ist, gib `positiv` aus.', sprache: 'py', pruefen: ['if\\s+zahl\\s*>\\s*0\\s*:', '\\n\\s+print\\(\\s*["\']positiv["\']\\s*\\)'], muster: `if zahl > 0:
    print("positiv")`,
        erklaerung: 'Bedingung mit Doppelpunkt, darunter eingerückt die Anweisung.', tipp: 'Doppelpunkt nach der Bedingung und die nächste Zeile einrücken.' },
    ],
    abschluss: {
      gelernt: ['Vergleiche (`==`, `!=`, `<`, `>`, `<=`, `>=`) liefern `True` oder `False`.', '`if`/`elif`/`else`: Nur der erste passende Zweig läuft.', 'Einrückung bildet in Python die Blöcke; nach `:` wird eingerückt.', 'Bedingungen in sinnvoller Reihenfolge und Grenzfälle gezielt testen.'],
      begriffe: [
        { begriff: 'if / elif / else', erklaerung: 'Verzweigung: wenn / sonst wenn / sonst.' },
        { begriff: '==', erklaerung: 'Vergleich auf Gleichheit (nicht Zuweisung).' },
        { begriff: 'Block', erklaerung: 'Zusammengehörige, gleich weit eingerückte Zeilen.' },
        { begriff: 'IndentationError', erklaerung: 'Die Einrückung stimmt nicht.' },
        { begriff: 'Grenzfall', erklaerung: 'Eingabe genau an einem Übergang, z. B. 50 Punkte.' },
      ],
      wiederholen: ['Die Reihenfolge einer elif-Kette begründen.', 'Erklären, was ein Doppelpunkt in Python bedeutet.'],
      bonus: 'Erweitere den Notenrechner: Bei Eingaben unter 0 oder über 100 soll `ungültige Punktzahl` ausgegeben werden. Wo in der Kette muss diese Prüfung stehen? Tipp: In Python 6 lernst du `or`, damit geht es in einer Zeile.',
      vorschau: 'In **Python 6** verknüpfst du Bedingungen mit `and`, `or` und `not` – und prüfst damit mehrere Bedingungen auf einmal.',
    },
  },
]);
