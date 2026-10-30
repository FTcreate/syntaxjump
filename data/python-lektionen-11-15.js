/* Lernbereich Python – Lektionen 11 bis 15 (ausgearbeitet)
   Phase 2 „Datenstrukturen": Tupel, Dictionaries, Mengen, Texte, List Comprehensions. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Python 11
  {
    id: 'py11', nr: 11, phase: 102, track: 'python', dauer: 35,
    titel: 'Tupel und Entpacken',
    ziel: 'Du nutzt **Tupel** für zusammengehörige Werte, die sich nicht ändern sollen, verteilst Werte mit *Entpacken* elegant auf mehrere Variablen und durchläufst Listen von Tupeln mit `for name, wert in …`.',
    warum: 'Viele Daten kommen paarweise oder in festen Gruppen: Name und Punktzahl, x und y einer Koordinate, Datum und Uhrzeit. Tupel halten solche Gruppen zusammen und schützen sie vor versehentlichem Ändern – und Entpacken macht den Code dabei deutlich lesbarer.',
    bezug: 'Tupel sind wie die Listen aus Python 9 – nur mit runden Klammern und unveränderlich. Die Schleife aus Python 8 kann sie direkt entpacken.',
    erklaerung: [
      {
        titel: 'Was ist ein Tupel?',
        text: 'Ein Tupel steht in **runden Klammern**: `punkt = (3, 7)`. Zugriff über den Index funktioniert wie bei Listen: `punkt[0]` ist 3.\n\nDer Unterschied: Ein Tupel ist **unveränderlich**. Es gibt kein `append`, und `punkt[0] = 5` erzeugt einen `TypeError`. Das ist gewollt: Zusammengehörige Werte bleiben zusammen.',
        code: `geburtstag = (24, 12, 2010)
print(geburtstag[2])
print(len(geburtstag))`,
        sprache: 'py',
        analogie: 'Eine Liste ist ein **Einkaufszettel** – man streicht und ergänzt. Ein Tupel ist ein **Geburtsdatum** im Ausweis – drei Werte, die zusammengehören und sich nie ändern.',
      },
      {
        titel: 'Entpacken',
        text: 'Mit *Entpacken* verteilst du die Werte eines Tupels (oder einer Liste) in einem Schritt auf mehrere Variablen. Links müssen genauso viele Namen stehen, wie rechts Werte sind.',
        code: `tag, monat, jahr = (24, 12, 2010)
print(monat)            # 12

a, b = 1, 2
a, b = b, a             # Werte tauschen
print(a, b)             # 2 1`,
        sprache: 'py',
        achtung: 'Stimmt die Anzahl nicht, gibt es einen Fehler: `x, y = (1, 2, 3)` → `ValueError: too many values to unpack`.',
      },
      {
        titel: 'Listen von Tupeln durchlaufen',
        text: 'Besonders praktisch: Eine Liste, deren Elemente Tupel sind. In der `for`-Schleife entpackst du jedes Tupel direkt in sprechende Namen – statt mit `eintrag[0]` und `eintrag[1]` zu arbeiten.',
        code: `ergebnisse = [("Ada", 92), ("Ben", 78)]
for name, punkte in ergebnisse:
    print(name, "hat", punkte, "Punkte")`,
        sprache: 'py',
      },
    ],
    andersErklaert: 'Stell dir ein **Paket mit festem Inhalt** vor, z. B. ein Kartenspiel-Set: „Karte, Farbe, Wert". Das Paket ist verschweißt – du kannst hineinschauen, aber nichts austauschen. Das ist ein Tupel.\n\n**Entpacken** heißt: Du öffnest das Paket und legst jeden Teil in ein eigenes beschriftetes Fach: `karte, farbe, wert = paket`. Wichtig: Du brauchst genau so viele Fächer, wie Teile im Paket sind.',
    beispiele: [
      {
        titel: 'Koordinaten mit Tupeln',
        sprache: 'py',
        code: `start = (0, 0)
ziel = (3, 4)
x1, y1 = start
x2, y2 = ziel
dx = x2 - x1
dy = y2 - y1
print("Schritte nach rechts:", dx)
print("Schritte nach oben:", dy)`,
        zeilen: {
          1: 'Ein Tupel mit zwei Werten: x und y.',
          3: '**Entpacken**: `x1` bekommt 0, `y1` bekommt 0.',
          4: 'Dasselbe für das Ziel: `x2` = 3, `y2` = 4.',
          7: 'Mit den entpackten Namen liest sich die Rechnung wie Mathematik.',
        },
        variante: {
          titel: 'Variante: ohne Entpacken',
          code: `start = (0, 0)
ziel = (3, 4)
dx = ziel[0] - start[0]
dy = ziel[1] - start[1]
print("Schritte nach rechts:", dx)
print("Schritte nach oben:", dy)`,
          erklaerung: 'Funktioniert genauso, ist aber schwerer zu lesen: Was war noch mal `[0]` und was `[1]`? Entpacken gibt den Werten Namen.',
        },
        fehler: [
          { titel: 'Tupel ändern wollen', code: `punkt = (3, 7)
punkt[0] = 5`, erklaerung: 'Tupel sind unveränderlich: `TypeError: \'tuple\' object does not support item assignment`. Brauchst du veränderbare Werte, nimm eine Liste.' },
          { titel: 'Falsche Anzahl beim Entpacken', code: `x, y = (1, 2, 3)`, erklaerung: 'Drei Werte, aber nur zwei Namen: `ValueError: too many values to unpack (expected 2)`.' },
        ],
      },
      {
        titel: 'Ranking aus Tupeln',
        sprache: 'py',
        code: `ranking = [("Ada", 92), ("Ben", 78), ("Cem", 85)]
platz = 1
for name, punkte in ranking:
    print(f"{platz}. {name}: {punkte} Punkte")
    platz = platz + 1`,
        zeilen: {
          1: 'Eine **Liste** (eckige Klammern) aus **Tupeln** (runde Klammern).',
          3: 'Jedes Tupel wird direkt in `name` und `punkte` entpackt.',
          4: 'Ausgabe z. B. `1. Ada: 92 Punkte`.',
        },
      },
    ],
    aufgabe: {
      titel: 'Planeten-Entfernungen',
      dateien: ['py'],
      stdin: 'Mars',
      text: 'Die Liste `planeten` enthält Tupel aus Name und Entfernung zur Sonne (in Millionen Kilometern). Gib alle Planeten aus und beantworte danach eine Frage nach einem Planeten.\n\nFür jeden Planeten eine Zeile wie `Merkur: 58 Mio. km`. Danach liest das Programm einen Namen ein und gibt entweder `Mars: 228 Mio. km` oder `Unbekannt` aus.',
      anforderungen: [
        'Eine `for`-Schleife, die jedes Tupel direkt in zwei Namen **entpackt** (`for name, abstand in planeten:`).',
        'Für jeden Planeten genau eine Zeile `Name: Zahl Mio. km`.',
        'Für die Frage: den eingegebenen Namen in der Liste suchen und die Entfernung ausgeben – oder `Unbekannt`.',
      ],
      erlaubt: ['Tupel, Entpacken', '`for`, `if`, `input()`', 'eine Hilfsvariable wie `gefunden = False`'],
      start: { py: `planeten = [("Merkur", 58), ("Venus", 108), ("Erde", 150), ("Mars", 228)]

# 1. Gib alle Planeten mit Entfernung aus

# 2. Frage nach einem Planeten und gib seine Entfernung oder "Unbekannt" aus
` },
      checks: [
        { typ: 'pySrc', muster: 'for\\s+\\w+\\s*,\\s*\\w+\\s+in\\s+planeten\\s*:', label: 'Die Schleife entpackt die Tupel (`for name, abstand in planeten:`)' },
        { typ: 'pyAusgabe', eingabe: 'Mars', erwartet: '^Merkur: 58 Mio\\. km\\s*$[\\s\\S]*^Erde: 150 Mio\\. km\\s*$', label: 'Alle Planeten werden ausgegeben, z. B. `Merkur: 58 Mio. km`' },
        { typ: 'pyAusgabe', eingabe: 'Venus', erwartet: '^Venus: 108 Mio\\. km\\s*$[\\s\\S]*^Venus: 108 Mio\\. km\\s*$', label: 'Bei `Venus` steht am Ende `Venus: 108 Mio. km`' },
        { typ: 'pyAusgabe', eingabe: 'Mars', erwartet: '(^Mars: 228 Mio\\. km\\s*$[\\s\\S]*){2}', label: 'Bei `Mars` steht am Ende `Mars: 228 Mio. km`' },
        { typ: 'pyAusgabe', eingabe: 'Pluto', erwartet: '^Unbekannt\\s*$', label: 'Bei `Pluto`: `Unbekannt`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^Unbekannt\\s*$', nicht: true, label: 'Bei einem bekannten Planeten erscheint **kein** `Unbekannt`' },
      ],
      hilfen: [
        'Zwei Teile: erst alles ausgeben, dann suchen. Beim Suchen musst du dir merken, ob du etwas gefunden hast – sonst weißt du nach der Schleife nicht, ob `Unbekannt` erscheinen soll.',
        'Ausgabe: `for name, abstand in planeten:` und `print(f"{name}: {abstand} Mio. km")`. Suche: Vor einer zweiten Schleife `gefunden = False`, in der Schleife `if name == gesucht:` → ausgeben und `gefunden = True`. Nach der Schleife: `if not gefunden: print("Unbekannt")`.',
        { text: 'Skelett:', code: `for ___, ___ in planeten:
    print(f"{name}: {abstand} Mio. km")

gesucht = input("Welcher Planet? ")
gefunden = ___
for name, abstand in planeten:
    if name == ___:
        print(f"{name}: {abstand} Mio. km")
        gefunden = ___
if not ___:
    print("Unbekannt")` },
        { text: 'Ein vergleichbares Programm – **Telefonbuch aus Tupeln**:', code: `kontakte = [("Ada", "0151 123"), ("Ben", "0170 456")]
for name, nummer in kontakte:
    print(name, "→", nummer)

wer = input("Wen suchst du? ")
gefunden = False
for name, nummer in kontakte:
    if name == wer:
        print("Nummer:", nummer)
        gefunden = True
if not gefunden:
    print("Nicht im Telefonbuch")`, erklaerung: 'Die Schleife entpackt jedes Tupel. Die Variable `gefunden` merkt sich, ob ein Treffer dabei war – erst nach der Schleife ist klar, ob „Nicht im Telefonbuch" erscheinen muss.' },
      ],
      loesung: {
        py: `planeten = [("Merkur", 58), ("Venus", 108), ("Erde", 150), ("Mars", 228)]

for name, abstand in planeten:
    print(f"{name}: {abstand} Mio. km")

gesucht = input("Welcher Planet? ")
gefunden = False
for name, abstand in planeten:
    if name == gesucht:
        print(f"{name}: {abstand} Mio. km")
        gefunden = True
if not gefunden:
    print("Unbekannt")`,
        erklaerung: 'Die erste Schleife entpackt jedes Tupel in `name` und `abstand`. Für die Suche merkt sich `gefunden`, ob ein Planet gepasst hat. Das `Unbekannt` darf erst **nach** der Schleife entschieden werden – stünde es als `else` in der Schleife, käme es für jeden nicht passenden Planeten einmal.',
      },
    },
    zusatzaufgabe: {
      titel: 'Tauschen ohne Hilfsvariable',
      text: 'Tausche die Werte von `links` und `rechts` mit einer einzigen Zeile und gib beide aus. Probiere danach, `farben[0] = "lila"` auszuführen – was sagt die Fehlermeldung?',
      start: { py: `links = "Sonne"
rechts = "Mond"
farben = ("rot", "grün")
` },
    },
    quiz: [
      { typ: 'mc', frage: 'Was unterscheidet ein Tupel von einer Liste?', optionen: ['Tupel können nur Zahlen enthalten', 'Tupel sind unveränderlich und stehen in runden Klammern', 'Tupel haben keinen Index', 'Tupel sind immer sortiert'], richtig: 1,
        erklaerung: 'Tupel stehen in runden Klammern und können nach dem Anlegen nicht verändert werden. Zugriff über den Index funktioniert aber genauso wie bei Listen.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `a, b = 5, 9
a, b = b, a
print(a)`, sprache: 'py', optionen: ['`5`', '`9`', '`(9, 5)`', 'Fehler'], richtig: 1,
        erklaerung: 'Die rechte Seite wird zuerst ausgewertet: `(9, 5)`. Danach bekommt `a` die 9 und `b` die 5 – die Werte sind getauscht.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Zeile erzeugt einen Fehler?', code: `farbe = ("rot", 255, 0, 0)
name = farbe[0]
farbe[1] = 200`, sprache: 'py', optionen: ['Zeile 1', 'Zeile 2', 'Zeile 3', 'Keine'], richtig: 2,
        erklaerung: 'Lesen über den Index geht, aber Tupel lassen sich nicht ändern: `TypeError`.' },
      { typ: 'text', frage: 'Wann würdest du ein Tupel statt einer Liste verwenden? Nenne ein Beispiel.',
        muster: 'Ein Tupel nehme ich für eine **feste Gruppe zusammengehöriger Werte**, die sich nicht ändern soll – zum Beispiel eine Koordinate `(x, y)`, ein Datum `(tag, monat, jahr)` oder ein Paar aus Name und Punktzahl. Eine Liste nehme ich, wenn die Anzahl der Elemente wächst oder schrumpft, etwa bei einer Aufgabenliste.' },
      { typ: 'code', art: 'Praxis', frage: 'Entpacke das Tupel `(48.1, 11.6)` in die zwei Variablen `breite` und `laenge`.', sprache: 'py', pruefen: ['breite\\s*,\\s*laenge\\s*=\\s*\\(?\\s*48\\.1\\s*,\\s*11\\.6\\s*\\)?'], muster: 'breite, laenge = (48.1, 11.6)',
        erklaerung: 'Links zwei Namen, rechts zwei Werte – Python verteilt sie der Reihe nach.', tipp: 'Zwei Namen mit Komma links vom =.' },
    ],
    abschluss: {
      gelernt: ['Tupel stehen in runden Klammern und sind unveränderlich.', 'Entpacken verteilt Werte auf mehrere Variablen; die Anzahl muss passen.', '`a, b = b, a` tauscht zwei Werte.', '`for name, wert in liste_von_tupeln:` macht Schleifen lesbar.'],
      begriffe: [
        { begriff: 'Tupel', erklaerung: 'Unveränderliche Gruppe von Werten in runden Klammern.' },
        { begriff: 'Entpacken', erklaerung: 'Werte eines Tupels auf mehrere Variablen verteilen.' },
        { begriff: 'Unveränderlich', erklaerung: 'Kann nach dem Anlegen nicht geändert werden (englisch *immutable*).' },
        { begriff: 'Merker-Variable', erklaerung: 'Hilfsvariable wie `gefunden`, die sich ein Ergebnis über die Schleife hinweg merkt.' },
      ],
      wiederholen: ['Erklären, warum `Unbekannt` erst nach der Schleife entschieden werden darf.'],
      bonus: 'Finde mit einer Schleife den Planeten mit der **größten** Entfernung. Merke dir dafür in zwei Variablen den bisher besten Namen und Wert. Profi-Variante: `max(planeten, key=lambda p: p[1])` – finde heraus, was `key` macht.',
      vorschau: 'In **Python 12** lernst du **Dictionaries** kennen: Statt Werte über ihre Position zu finden, findest du sie über einen Namen – wie in einem Wörterbuch.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 12
  {
    id: 'py12', nr: 12, phase: 102, track: 'python', dauer: 40,
    titel: 'Dictionaries',
    ziel: 'Du speicherst Daten als **Schlüssel-Wert-Paare** in einem Dictionary, liest und änderst Werte über den Schlüssel, nutzt `.get()` für fehlende Schlüssel und durchläufst alle Paare mit `.items()`.',
    warum: 'Dictionaries sind überall: Einstellungen, Benutzerprofile, Übersetzungen, Lagerbestände. Und sie sind die Brücke zu **JSON** – dem Format, in dem Web-Apps und APIs Daten austauschen. Wer Dictionaries versteht, versteht die Hälfte jeder API-Antwort.',
    bezug: 'Bei Listen (Python 9) findest du Werte über die Position. Bei Tupeln (Python 11) hast du schon Paare wie `("Erde", 150)` gebaut – ein Dictionary macht daraus ein Nachschlagewerk.',
    erklaerung: [
      {
        titel: 'Schlüssel und Werte',
        text: 'Ein Dictionary steht in **geschweiften Klammern**. Jeder Eintrag besteht aus **Schlüssel** (englisch *key*) und **Wert** (*value*), getrennt durch einen Doppelpunkt.\n\nÜber den Schlüssel greifst du auf den Wert zu: `einwohner["Berlin"]`. Mit derselben Schreibweise und `=` änderst du einen Wert oder legst einen neuen Eintrag an.',
        code: `einwohner = {"Berlin": 3.8, "Hamburg": 1.9}
print(einwohner["Berlin"])
einwohner["München"] = 1.5
einwohner["Berlin"] = 3.9
print(len(einwohner))`,
        sprache: 'py',
        analogie: 'Ein Dictionary ist wie ein **Wörterbuch**: Du schlägst ein Wort nach (Schlüssel) und findest die Übersetzung (Wert). Niemand zählt dafür die Seiten ab.',
        achtung: 'Jeder Schlüssel kommt nur **einmal** vor. Weist du einem vorhandenen Schlüssel einen neuen Wert zu, wird der alte überschrieben.',
      },
      {
        titel: 'Fehlende Schlüssel',
        text: 'Fragst du nach einem Schlüssel, den es nicht gibt, bricht Python mit `KeyError` ab. Zwei sichere Wege:\n\n- vorher prüfen: `if "Köln" in einwohner:` – `in` prüft bei Dictionaries die **Schlüssel**\n- `.get()`: `einwohner.get("Köln", 0)` liefert den Wert oder – falls es den Schlüssel nicht gibt – den Ersatzwert `0`.',
      },
      {
        titel: 'Alle Einträge durchlaufen',
        text: '- `.keys()` – alle Schlüssel\n- `.values()` – alle Werte\n- `.items()` – alle Paare als Tupel, perfekt zum Entpacken aus Python 11',
        code: `for stadt, mio in einwohner.items():
    print(f"{stadt}: {mio} Mio.")`,
        sprache: 'py',
      },
    ],
    andersErklaert: 'Denk an eine **Garderobe mit Wertmarken**:\n\n- Du gibst deine Jacke ab und bekommst die Marke „17". Die Marke ist der **Schlüssel**, die Jacke der **Wert**.\n- Später zeigst du die Marke vor und bekommst genau deine Jacke – ohne dass jemand alle Haken durchsucht.\n- Eine Marke gibt es nur einmal. Hängt jemand eine neue Jacke an Haken 17, ist die alte weg.\n- Zeigst du eine Marke, die es nicht gibt, gibt es Ärger – `KeyError`. Höflicher ist `.get()`: „Haben Sie Nummer 99? Sonst geben Sie mir bitte nichts."',
    beispiele: [
      {
        titel: 'Ein Lagerbestand',
        sprache: 'py',
        code: `lager = {"Äpfel": 12, "Birnen": 0, "Kiwis": 7}
print(lager["Äpfel"])
lager["Birnen"] = lager["Birnen"] + 20
lager["Mangos"] = 5
print(lager.get("Bananen", 0))
for frucht, menge in lager.items():
    print(f"{frucht}: {menge} Stück")`,
        zeilen: {
          1: 'Ein Dictionary mit drei Einträgen: Schlüssel links vom Doppelpunkt, Wert rechts.',
          2: 'Zugriff über den Schlüssel: `12`.',
          3: 'Wert lesen, rechnen, zurückschreiben: Birnen sind jetzt 20.',
          4: 'Neuer Schlüssel → neuer Eintrag.',
          5: 'Bananen gibt es nicht: `.get()` liefert den Ersatzwert `0` statt eines Fehlers.',
          6: '`.items()` liefert Paare, die direkt entpackt werden.',
        },
        variante: {
          titel: 'Variante: fehlender Schlüssel ohne get()',
          code: `lager = {"Äpfel": 12, "Birnen": 0, "Kiwis": 7}
print(lager["Äpfel"])
lager["Birnen"] = lager["Birnen"] + 20
lager["Mangos"] = 5
print(lager["Bananen"])
for frucht, menge in lager.items():
    print(f"{frucht}: {menge} Stück")`,
          erklaerung: 'In Zeile 5 fehlt `.get()`. Bananen gibt es nicht – das Programm bricht mit `KeyError: \'Bananen\'` ab, die Schleife wird nie erreicht.',
        },
        fehler: [
          { titel: 'Eckige statt geschweifte Klammern', code: `noten = ["Mathe": 2, "Deutsch": 1]`, erklaerung: 'Doppelpunkte gibt es nur in Dictionaries, und die brauchen geschweifte Klammern `{}`. Mit eckigen Klammern: `SyntaxError`.' },
          { titel: 'Schlüssel ohne Anführungszeichen', code: `noten = {"Mathe": 2}
print(noten[Mathe])`, erklaerung: 'Ohne Anführungszeichen sucht Python eine **Variable** `Mathe`: `NameError`. Text-Schlüssel immer in Anführungszeichen.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Vokabeltrainer',
      dateien: ['py'],
      stdin: 'Katze',
      text: 'Das Dictionary `vokabeln` enthält deutsche Wörter (Schlüssel) und ihre englische Übersetzung (Wert). Erweitere es und baue einen kleinen Übersetzer.',
      anforderungen: [
        'Ergänze im Code den Eintrag `"Sonne"` → `"sun"`.',
        'Gib danach `Vokabeln: 5` aus – mit `len()`.',
        'Gib alle Paare mit `.items()` aus, je eine Zeile wie `Hund → dog`.',
        'Lies ein deutsches Wort ein. Gibt es das Wort, erscheint `Katze heißt auf Englisch cat.`, sonst `Auto kenne ich nicht.`',
      ],
      erlaubt: ['Dictionaries, `[]`, `len()`, `in`, `.get()`, `.items()`', '`for`, `if`/`else`, `input()`, f-Strings'],
      start: { py: `vokabeln = {"Hund": "dog", "Katze": "cat", "Haus": "house", "Baum": "tree"}

# 1. Neuen Eintrag ergänzen

# 2. Anzahl und alle Paare ausgeben

# 3. Ein Wort übersetzen
` },
      checks: [
        { typ: 'pyTest', eingabe: 'Katze', test: 'assert vokabeln.get("Sonne") == "sun", "Der Eintrag Sonne → sun fehlt"', label: 'Eintrag `"Sonne": "sun"` ist ergänzt' },
        { typ: 'pySrc', muster: '\\.items\\(\\)', label: 'Paare werden mit `.items()` durchlaufen' },
        { typ: 'pySrc', muster: 'len\\(\\s*vokabeln\\s*\\)', label: 'Die Anzahl wird mit `len(vokabeln)` ermittelt' },
        { typ: 'pyAusgabe', eingabe: 'Katze', erwartet: '^Vokabeln: 5\\s*$', label: 'Ausgabe `Vokabeln: 5`' },
        { typ: 'pyAusgabe', eingabe: 'Katze', erwartet: '^Hund → dog\\s*$[\\s\\S]*^Sonne → sun\\s*$', label: 'Alle Paare, von `Hund → dog` bis `Sonne → sun`' },
        { typ: 'pyAusgabe', eingabe: 'Katze', erwartet: '^Katze heißt auf Englisch cat\\.\\s*$', label: 'Bei `Katze`: `Katze heißt auf Englisch cat.`' },
        { typ: 'pyAusgabe', eingabe: 'Sonne', erwartet: '^Sonne heißt auf Englisch sun\\.\\s*$', label: 'Bei `Sonne`: `Sonne heißt auf Englisch sun.`' },
        { typ: 'pyAusgabe', eingabe: 'Auto', erwartet: '^Auto kenne ich nicht\\.\\s*$', label: 'Bei `Auto`: `Auto kenne ich nicht.` (kein Absturz)' },
      ],
      hilfen: [
        'Drei Teile: ergänzen, auflisten, nachschlagen. Beim Nachschlagen musst du an einen Fall denken, den es nicht gibt – sonst stürzt das Programm bei unbekannten Wörtern ab.',
        'Ergänzen: `vokabeln["Sonne"] = "sun"`. Auflisten: `for de, en in vokabeln.items():` und `print(f"{de} → {en}")`. Nachschlagen: `if wort in vokabeln:` und dann `vokabeln[wort]`, sonst die zweite Meldung.',
        { text: 'Skelett:', code: `vokabeln[___] = ___
print("Vokabeln:", ___(vokabeln))
for de, en in vokabeln.___():
    print(f"{de} → {en}")

wort = input("Welches Wort? ")
if wort ___ vokabeln:
    print(f"{wort} heißt auf Englisch {vokabeln[___]}.")
else:
    print(f"{wort} kenne ich nicht.")` },
        { text: 'Ein vergleichbares Programm – **Hauptstädte**:', code: `hauptstaedte = {"Frankreich": "Paris", "Italien": "Rom"}
hauptstaedte["Spanien"] = "Madrid"
print("Länder:", len(hauptstaedte))
for land, stadt in hauptstaedte.items():
    print(land, "→", stadt)
frage = input("Welches Land? ")
if frage in hauptstaedte:
    print("Hauptstadt:", hauptstaedte[frage])
else:
    print("Unbekanntes Land")`, erklaerung: 'Neuer Eintrag mit `[schlüssel] = wert`, Ausgabe aller Paare mit `.items()`, und vor dem Nachschlagen die Prüfung mit `in` – so stürzt das Programm bei unbekannten Ländern nicht ab.' },
      ],
      loesung: {
        py: `vokabeln = {"Hund": "dog", "Katze": "cat", "Haus": "house", "Baum": "tree"}

vokabeln["Sonne"] = "sun"

print("Vokabeln:", len(vokabeln))
for deutsch, englisch in vokabeln.items():
    print(f"{deutsch} → {englisch}")

wort = input("Welches Wort? ")
if wort in vokabeln:
    print(f"{wort} heißt auf Englisch {vokabeln[wort]}.")
else:
    print(f"{wort} kenne ich nicht.")`,
        erklaerung: 'Ein neuer Schlüssel legt einen neuen Eintrag an. `.items()` liefert Paare, die direkt entpackt werden. Vor dem Zugriff prüft `in`, ob das Wort ein Schlüssel ist – ohne diese Prüfung würde `vokabeln["Auto"]` mit `KeyError` abbrechen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Zählen mit einem Dictionary',
      text: 'Zähle mit einem Dictionary, wie oft jede Farbe in der Liste vorkommt. Tipp: `zaehler[farbe] = zaehler.get(farbe, 0) + 1`.',
      start: { py: `farben = ["rot", "blau", "rot", "grün", "rot", "blau"]
zaehler = {}
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `d = {"a": 1, "b": 2}
d["a"] = 10
d["c"] = 3
print(len(d), d["a"])`, sprache: 'py', optionen: ['`3 10`', '`4 10`', '`3 1`', '`2 10`'], richtig: 0,
        erklaerung: '`d["a"] = 10` überschreibt den vorhandenen Wert. `d["c"] = 3` legt einen neuen Eintrag an. Ergebnis: 3 Einträge, `a` ist 10.' },
      { typ: 'mc', frage: 'Was liefert `noten.get("Physik", 0)`, wenn es den Schlüssel `"Physik"` nicht gibt?', optionen: ['Einen `KeyError`', '`0`', '`None`', '`"Physik"`'], richtig: 1,
        erklaerung: '`.get()` liefert den Ersatzwert – hier `0` – statt eines Fehlers. Ohne zweiten Wert wäre es `None`.' },
      { typ: 'mc', frage: 'Worauf bezieht sich `in` bei einem Dictionary?', optionen: ['Auf die Werte', 'Auf die Schlüssel', 'Auf Schlüssel und Werte', 'Auf die Position'], richtig: 1,
        erklaerung: '`"Hund" in vokabeln` prüft, ob `"Hund"` ein **Schlüssel** ist. Für Werte gibt es `in vokabeln.values()`.' },
      { typ: 'text', frage: 'Warum ist ein Dictionary für einen Vokabeltrainer besser geeignet als eine Liste?',
        muster: 'Weil ich eine Übersetzung direkt über das Wort nachschlagen kann – `vokabeln["Hund"]` –, statt die ganze Liste durchsuchen und die Position kennen zu müssen. Jedes Wort kommt als Schlüssel nur einmal vor, und Paare aus Wort und Übersetzung bleiben automatisch zusammen. Das ist schneller, lesbarer und weniger fehleranfällig.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege ein Dictionary `preise` an, in dem `"Brot"` den Wert `2.5` und `"Milch"` den Wert `1.2` hat.', sprache: 'py', pruefen: ['preise\\s*=\\s*\\{', '["\']Brot["\']\\s*:\\s*2\\.5', '["\']Milch["\']\\s*:\\s*1\\.2', '\\}'], muster: 'preise = {"Brot": 2.5, "Milch": 1.2}',
        erklaerung: 'Geschweifte Klammern, Schlüssel und Wert durch Doppelpunkt getrennt, Paare durch Kommas.', tipp: '{ Schlüssel: Wert, Schlüssel: Wert }' },
    ],
    abschluss: {
      gelernt: ['Dictionaries speichern Schlüssel-Wert-Paare in `{}`.', 'Zugriff, Ändern und Ergänzen über `d[schlüssel]`.', '`in` prüft Schlüssel, `.get()` vermeidet `KeyError`.', '`.items()` liefert alle Paare zum Entpacken.'],
      begriffe: [
        { begriff: 'Dictionary', erklaerung: 'Sammlung von Schlüssel-Wert-Paaren in geschweiften Klammern.' },
        { begriff: 'Schlüssel (key)', erklaerung: 'Eindeutiger Name, über den ein Wert gefunden wird.' },
        { begriff: 'Wert (value)', erklaerung: 'Der zu einem Schlüssel gespeicherte Inhalt.' },
        { begriff: 'KeyError', erklaerung: 'Zugriff auf einen Schlüssel, den es nicht gibt.' },
        { begriff: '.get()', erklaerung: 'Liest einen Wert mit Ersatzwert für fehlende Schlüssel.' },
        { begriff: '.items()', erklaerung: 'Liefert alle Paare aus Schlüssel und Wert.' },
      ],
      wiederholen: ['Den Unterschied zwischen `d["x"]` und `d.get("x")` erklären.'],
      bonus: 'Baue ein **Notenbuch**: Ein Dictionary, dessen Werte Listen sind, z. B. `{"Mathe": [2, 1, 3], "Deutsch": [1, 2]}`. Gib für jedes Fach den Durchschnitt aus (mit `sum()` und `len()` aus Python 10). So sehen übrigens viele echte API-Antworten aus.',
      vorschau: 'In **Python 13** lernst du **Mengen** kennen: Sammlungen ohne Duplikate, mit denen du blitzschnell Gemeinsamkeiten und Unterschiede findest.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 13
  {
    id: 'py13', nr: 13, phase: 102, track: 'python', dauer: 30,
    titel: 'Mengen (Sets)',
    ziel: 'Du nutzt **Mengen** (`set`), um Duplikate zu entfernen, und vergleichst Sammlungen mit Schnittmenge `&`, Vereinigung `|` und Differenz `-`.',
    warum: 'Mengen beantworten typische Fragen in einer Zeile: Welche Kunden haben beide Produkte gekauft? Welche Aufgaben sind neu? Wie viele **verschiedene** Besucher gab es? Und `in` ist bei Mengen auch bei Millionen Einträgen blitzschnell.',
    bezug: 'Mengen ähneln Listen (Python 9), haben aber weder Reihenfolge noch Duplikate. Sie stehen – wie Dictionaries aus Python 12 – in geschweiften Klammern, nur ohne Doppelpunkte.',
    erklaerung: [
      {
        titel: 'Eine Menge anlegen',
        text: 'Eine Menge steht in geschweiften Klammern ohne Doppelpunkte: `{"rot", "grün"}`. Jeder Wert kommt **höchstens einmal** vor, und es gibt **keine feste Reihenfolge** – deshalb auch keinen Index.\n\nMit `set(liste)` machst du aus einer Liste eine Menge und entfernst so alle Duplikate. Eine **leere** Menge legst du mit `set()` an – `{}` wäre ein leeres Dictionary.',
        code: `besuche = ["Ali", "Bo", "Ali", "Cem", "Bo"]
verschiedene = set(besuche)
print(len(verschiedene))   # 3`,
        sprache: 'py',
        analogie: 'Eine Menge ist wie eine **Gästeliste an der Tür**: Wer einmal draufsteht, steht drauf – ein zweites Mal eintragen ändert nichts. Und in welcher Reihenfolge die Namen notiert wurden, spielt keine Rolle.',
      },
      {
        titel: 'Mengen vergleichen',
        text: '- `a & b` – **Schnittmenge**: was in beiden ist\n- `a | b` – **Vereinigung**: was in mindestens einer ist\n- `a - b` – **Differenz**: was in `a`, aber nicht in `b` ist\n\nDas Ergebnis ist jeweils wieder eine Menge. Für eine sortierte, gut lesbare Ausgabe nimmst du `sorted(menge)` – das liefert eine Liste.',
        code: `kurs_a = {"Ada", "Ben", "Cem"}
kurs_b = {"Ben", "Dana"}
print(sorted(kurs_a & kurs_b))   # ['Ben']
print(sorted(kurs_a | kurs_b))   # ['Ada', 'Ben', 'Cem', 'Dana']
print(sorted(kurs_a - kurs_b))   # ['Ada', 'Cem']`,
        sprache: 'py',
        achtung: 'Weil Mengen keine Reihenfolge haben, kann `print(menge)` die Elemente in jeder Reihenfolge zeigen. Wenn die Reihenfolge wichtig ist – etwa für eine Prüfung oder Anzeige –, immer `sorted()` verwenden.',
      },
    ],
    andersErklaert: 'Stell dir zwei **Kreise auf Papier** vor, einen für Annas Hobbys und einen für Bens. Wo sich die Kreise überschneiden, stehen die gemeinsamen Hobbys – das ist `&`. Alles in beiden Kreisen zusammen ist `|`. Und was nur im linken Kreis liegt, ohne die Überschneidung, ist `anna - ben`.\n\nSolche Bilder heißen *Venn-Diagramme* – Mengen in Python sind genau diese Kreise.',
    beispiele: [
      {
        titel: 'Kurse vergleichen',
        sprache: 'py',
        code: `python_kurs = {"Ada", "Ben", "Cem", "Dana"}
web_kurs = {"Ben", "Dana", "Emil"}
beide = python_kurs & web_kurs
irgendeiner = python_kurs | web_kurs
nur_python = python_kurs - web_kurs
print("Beide Kurse:", sorted(beide))
print("Insgesamt:", len(irgendeiner), "Personen")
print("Nur Python:", sorted(nur_python))
print("Emil" in web_kurs)`,
        zeilen: {
          1: 'Eine Menge mit vier Namen – geschweifte Klammern, keine Doppelpunkte.',
          3: 'Schnittmenge: Ben und Dana.',
          4: 'Vereinigung: alle fünf Personen, jede nur einmal.',
          5: 'Differenz: Ada und Cem – im Python-Kurs, aber nicht im Web-Kurs.',
          6: '`sorted()` macht aus der Menge eine sortierte Liste – immer gleiche Reihenfolge.',
          9: '`in` funktioniert wie bei Listen, ist bei großen Mengen aber viel schneller.',
        },
        variante: {
          titel: 'Variante: Differenz umgedreht',
          code: `python_kurs = {"Ada", "Ben", "Cem", "Dana"}
web_kurs = {"Ben", "Dana", "Emil"}
beide = python_kurs & web_kurs
irgendeiner = python_kurs | web_kurs
nur_python = web_kurs - python_kurs
print("Beide Kurse:", sorted(beide))
print("Insgesamt:", len(irgendeiner), "Personen")
print("Nur Python:", sorted(nur_python))
print("Emil" in web_kurs)`,
          erklaerung: 'Bei `-` kommt es auf die Reihenfolge an: `web_kurs - python_kurs` liefert `[\'Emil\']` – die Personen nur im **Web**-Kurs. Der Name der Variable passt jetzt nicht mehr zum Inhalt.',
        },
        fehler: [
          { titel: 'Leere Menge mit {}', code: `gesehen = {}
gesehen.add("Ada")`, erklaerung: '`{}` ist ein leeres **Dictionary**, kein Set: `AttributeError: \'dict\' object has no attribute \'add\'`. Leere Menge: `set()`.' },
          { titel: 'Index bei einer Menge', code: `farben = {"rot", "blau"}
print(farben[0])`, erklaerung: 'Mengen haben keine Reihenfolge und daher keinen Index: `TypeError: \'set\' object is not subscriptable`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Gemeinsame Hobbys',
      dateien: ['py'],
      stdin: 'Gaming',
      text: 'Anna und Ben haben ihre Hobbys als Mengen notiert. Werte sie aus und beantworte danach eine Frage zu einem Hobby.',
      anforderungen: [
        '`gemeinsam` – die Schnittmenge beider Mengen. Ausgabe: `Gemeinsam: [\'Gaming\', \'Kochen\']` (sortiert).',
        '`nur_anna` – Hobbys, die nur Anna hat. Ausgabe: `Nur Anna: [\'Lesen\', \'Schwimmen\']` (sortiert).',
        'Ausgabe `Alle zusammen: 6` – die Anzahl der verschiedenen Hobbys insgesamt.',
        'Lies ein Hobby ein und gib aus: `Gaming haben beide.`, `Musik hat nur Ben.`, `Lesen hat nur Anna.` oder `Tanzen hat keiner.`',
      ],
      erlaubt: ['Mengen, `&`, `|`, `-`, `in`, `len()`, `sorted()`', '`if`/`elif`/`else`, `input()`, f-Strings'],
      start: { py: `anna = {"Lesen", "Schwimmen", "Gaming", "Kochen"}
ben = {"Gaming", "Fußball", "Kochen", "Musik"}

# 1. gemeinsam, nur_anna und die Gesamtzahl ausgeben

# 2. Ein Hobby einlesen und einordnen
` },
      checks: [
        { typ: 'pyTest', eingabe: 'Gaming', test: 'assert gemeinsam == {"Gaming", "Kochen"}, "gemeinsam stimmt noch nicht"', label: '`gemeinsam` ist die Schnittmenge' },
        { typ: 'pyTest', eingabe: 'Gaming', test: 'assert nur_anna == {"Lesen", "Schwimmen"}, "nur_anna stimmt noch nicht"', label: '`nur_anna` ist die Differenz' },
        { typ: 'pySrc', muster: '&|\\.intersection\\(', label: 'Schnittmenge mit `&`' },
        { typ: 'pyAusgabe', eingabe: 'Gaming', erwartet: '^Gemeinsam: \\[\'Gaming\', \'Kochen\'\\]\\s*$', label: 'Ausgabe `Gemeinsam: [\'Gaming\', \'Kochen\']`' },
        { typ: 'pyAusgabe', eingabe: 'Gaming', erwartet: '^Nur Anna: \\[\'Lesen\', \'Schwimmen\'\\]\\s*$', label: 'Ausgabe `Nur Anna: [\'Lesen\', \'Schwimmen\']`' },
        { typ: 'pyAusgabe', eingabe: 'Gaming', erwartet: '^Alle zusammen: 6\\s*$', label: 'Ausgabe `Alle zusammen: 6`' },
        { typ: 'pyAusgabe', eingabe: 'Kochen', erwartet: '^Kochen haben beide\\.\\s*$', label: 'Bei `Kochen`: `Kochen haben beide.`' },
        { typ: 'pyAusgabe', eingabe: 'Musik', erwartet: '^Musik hat nur Ben\\.\\s*$', label: 'Bei `Musik`: `Musik hat nur Ben.`' },
        { typ: 'pyAusgabe', eingabe: 'Lesen', erwartet: '^Lesen hat nur Anna\\.\\s*$', label: 'Bei `Lesen`: `Lesen hat nur Anna.`' },
        { typ: 'pyAusgabe', eingabe: 'Tanzen', erwartet: '^Tanzen hat keiner\\.\\s*$', label: 'Bei `Tanzen`: `Tanzen hat keiner.`' },
      ],
      hilfen: [
        'Welche der drei Mengen-Operationen beantwortet „in beiden", „nur bei Anna" und „insgesamt"? Für die Frage am Ende: In welcher Reihenfolge musst du prüfen, damit „beide" nicht von „nur Anna" verdeckt wird?',
        '`gemeinsam = anna & ben`, `nur_anna = anna - ben`, Anzahl mit `len(anna | ben)`. Für die Ausgabe `sorted(...)`. Bei der Frage zuerst `if hobby in gemeinsam:`, dann `elif hobby in anna:`, dann `elif hobby in ben:`, sonst `keiner`.',
        { text: 'Skelett:', code: `gemeinsam = anna ___ ben
nur_anna = anna ___ ben
print("Gemeinsam:", sorted(___))
print("Nur Anna:", sorted(___))
print("Alle zusammen:", len(anna ___ ben))

hobby = input("Welches Hobby? ")
if hobby in ___:
    print(f"{hobby} haben beide.")
elif hobby in ___:
    print(f"{hobby} hat nur Anna.")
elif hobby in ___:
    print(f"{hobby} hat nur Ben.")
else:
    print(f"{hobby} hat keiner.")` },
        { text: 'Das Beispiel „Kurse vergleichen" in Abschnitt C nutzt dieselben Operationen. Ein weiteres vergleichbares Programm – **Lagerabgleich**:', code: `bestellt = {"Schrauben", "Dübel", "Kabel"}
geliefert = {"Dübel", "Kabel", "Leim"}
print("Fehlt noch:", sorted(bestellt - geliefert))
print("Zu viel:", sorted(geliefert - bestellt))
print("Passt:", sorted(bestellt & geliefert))`, erklaerung: 'Die Differenz in beide Richtungen zeigt, was fehlt und was zu viel kam; die Schnittmenge, was stimmt. `sorted()` sorgt für eine verlässliche Reihenfolge.' },
      ],
      loesung: {
        py: `anna = {"Lesen", "Schwimmen", "Gaming", "Kochen"}
ben = {"Gaming", "Fußball", "Kochen", "Musik"}

gemeinsam = anna & ben
nur_anna = anna - ben
print("Gemeinsam:", sorted(gemeinsam))
print("Nur Anna:", sorted(nur_anna))
print("Alle zusammen:", len(anna | ben))

hobby = input("Welches Hobby? ")
if hobby in gemeinsam:
    print(f"{hobby} haben beide.")
elif hobby in anna:
    print(f"{hobby} hat nur Anna.")
elif hobby in ben:
    print(f"{hobby} hat nur Ben.")
else:
    print(f"{hobby} hat keiner.")`,
        erklaerung: '`&`, `-` und `|` beantworten die drei Fragen jeweils in einem Ausdruck. Bei der Einordnung kommt es auf die Reihenfolge an: „beide" muss zuerst geprüft werden, weil ein gemeinsames Hobby auch in `anna` enthalten ist und sonst als „nur Anna" erscheinen würde.',
      },
    },
    zusatzaufgabe: {
      titel: 'Duplikate zählen',
      text: 'Wie viele Einträge in der Liste sind **doppelt**? Tipp: Vergleiche `len(liste)` mit `len(set(liste))`.',
      start: { py: `namen = ["Ada", "Ben", "Ada", "Cem", "Ben", "Ada"]
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `zahlen = [3, 1, 3, 2, 1]
print(len(set(zahlen)))`, sprache: 'py', optionen: ['`5`', '`3`', '`2`', '`[1, 2, 3]`'], richtig: 1,
        erklaerung: 'Die Menge enthält jeden Wert nur einmal: {1, 2, 3} – also 3 Elemente.' },
      { typ: 'mc', frage: 'Welcher Operator liefert die Elemente, die in **beiden** Mengen vorkommen?', optionen: ['`|`', '`&`', '`-`', '`+`'], richtig: 1,
        erklaerung: '`&` ist die Schnittmenge. `|` vereinigt, `-` bildet die Differenz. `+` gibt es für Mengen nicht.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum stürzt dieses Programm ab?', code: `besucht = {}
besucht.add("Paris")`, sprache: 'py', optionen: ['`add` gibt es nicht', '`{}` ist ein leeres Dictionary, keine Menge', 'Städte dürfen nicht in Mengen', 'Es fehlt `print`'], richtig: 1,
        erklaerung: 'Leere geschweifte Klammern erzeugen ein Dictionary. Eine leere Menge legt man mit `set()` an.' },
      { typ: 'text', frage: 'Warum sollte man eine Menge vor der Ausgabe mit `sorted()` sortieren, wenn die Reihenfolge wichtig ist?',
        muster: 'Mengen haben keine feste Reihenfolge. `print(menge)` kann die Elemente deshalb in einer beliebigen Reihenfolge zeigen, die sich sogar zwischen Programmläufen ändern kann. `sorted()` liefert eine sortierte Liste – die Ausgabe ist dann immer gleich, gut lesbar und für Tests verlässlich prüfbar.' },
      { typ: 'code', art: 'Praxis', frage: 'Mach aus der Liste `woerter` eine Menge namens `einzigartig` (ohne Duplikate).', sprache: 'py', pruefen: ['einzigartig\\s*=\\s*set\\(\\s*woerter\\s*\\)'], muster: 'einzigartig = set(woerter)',
        erklaerung: '`set()` wandelt eine Liste in eine Menge um und entfernt dabei alle Duplikate.', tipp: 'Die Funktion heißt wie der Datentyp.' },
    ],
    abschluss: {
      gelernt: ['Mengen enthalten jeden Wert nur einmal und haben keine Reihenfolge.', '`set(liste)` entfernt Duplikate; leere Menge: `set()`.', '`&` Schnittmenge, `|` Vereinigung, `-` Differenz.', 'Für eine verlässliche Ausgabe `sorted()` verwenden.'],
      begriffe: [
        { begriff: 'Menge (set)', erklaerung: 'Sammlung ohne Duplikate und ohne Reihenfolge.' },
        { begriff: 'Schnittmenge', erklaerung: 'Elemente, die in beiden Mengen sind (`&`).' },
        { begriff: 'Vereinigung', erklaerung: 'Alle Elemente aus beiden Mengen (`|`).' },
        { begriff: 'Differenz', erklaerung: 'Elemente der ersten, die nicht in der zweiten sind (`-`).' },
        { begriff: 'Venn-Diagramm', erklaerung: 'Bild aus überlappenden Kreisen für Mengen.' },
      ],
      wiederholen: ['Für zwei Mengen alle drei Operationen ausrechnen.'],
      bonus: 'Finde mit `^` (symmetrische Differenz) die Hobbys, die **genau einer** der beiden hat. Prüfe dein Ergebnis, indem du es mit `(anna - ben) | (ben - anna)` vergleichst.',
      vorschau: 'In **Python 14** bearbeitest du **Texte**: zerlegen, zusammenbauen, umwandeln und durchsuchen.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 14
  {
    id: 'py14', nr: 14, phase: 102, track: 'python', dauer: 35,
    titel: 'Texte bearbeiten',
    ziel: 'Du bearbeitest Zeichenketten mit den wichtigsten Methoden: `split()` und `join()`, `strip()`, `upper()` und `lower()`, `replace()` und `in` – und weißt, dass Texte unveränderlich sind.',
    warum: 'Ein großer Teil aller Daten ist Text: Eingaben in Formularen, Dateinamen, Chatnachrichten, CSV-Zeilen. Eingaben zu säubern (Leerzeichen am Rand, Groß- und Kleinschreibung) verhindert viele Fehler – zum Beispiel, dass `"Anna "` und `"anna"` als zwei verschiedene Personen gelten.',
    bezug: 'Texte verhalten sich ähnlich wie Listen aus Python 9: Sie haben eine Länge, einen Index und `in`. Mit `split()` wird aus einem Text sogar direkt eine Liste.',
    erklaerung: [
      {
        titel: 'Säubern und umwandeln',
        text: '- `text.strip()` – entfernt Leerzeichen und Zeilenumbrüche am **Anfang und Ende**\n- `text.lower()` / `text.upper()` – alles klein / groß\n- `text.replace("alt", "neu")` – ersetzt alle Vorkommen\n\nAlle diese Methoden **liefern einen neuen Text**. Der ursprüngliche bleibt unverändert – Texte sind wie Tupel unveränderlich. Deshalb schreibt man oft `text = text.strip()`.',
        code: `eingabe = "  Hallo Welt  "
sauber = eingabe.strip()
print(sauber.upper())
print(sauber.replace("Welt", "Python"))`,
        sprache: 'py',
        achtung: '`text.upper()` allein, ohne Zuweisung oder `print`, ändert nichts – das Ergebnis geht verloren.',
      },
      {
        titel: 'Zerlegen und zusammenbauen',
        text: '- `text.split()` – zerlegt an Leerzeichen und liefert eine **Liste** von Wörtern\n- `text.split(",")` – zerlegt an einem bestimmten Zeichen\n- `"-".join(liste)` – fügt eine Liste von Texten mit einem Verbindungszeichen zusammen',
        code: `satz = "Ich lerne Python"
woerter = satz.split()
print(woerter)            # ['Ich', 'lerne', 'Python']
print(len(woerter))       # 3
print("_".join(woerter))  # Ich_lerne_Python`,
        sprache: 'py',
        analogie: '`split()` ist wie eine **Schere**, die einen Satz an jeder Lücke zerschneidet. `join()` ist der **Kleber**, der die Schnipsel wieder zusammenklebt – mit einem Zeichen deiner Wahl dazwischen.',
      },
      {
        titel: 'Suchen ohne Rücksicht auf Groß- und Kleinschreibung',
        text: '`"python" in text` unterscheidet Groß- und Kleinschreibung. Vergleichst du stattdessen `"python" in text.lower()`, findest du auch „Python" und „PYTHON". Dieses Muster brauchst du ständig, etwa bei Suchfeldern.',
      },
    ],
    andersErklaert: 'Stell dir einen Text als **Perlenkette aus Buchstaben** vor:\n\n- `strip()` schneidet lose Fäden an beiden Enden ab.\n- `upper()` färbt alle Perlen in Großbuchstaben – auf einer **neuen** Kette, die alte bleibt liegen.\n- `split()` zerschneidet die Kette überall, wo eine Leerzeichen-Perle ist, und legt die Stücke in eine Schachtel (Liste).\n- `join()` fädelt die Stücke wieder auf, mit einer Zwischenperle deiner Wahl.',
    beispiele: [
      {
        titel: 'Eine Eingabe säubern und auswerten',
        sprache: 'py',
        labor: { py: `eingabe = input("Dein Satz: ")
satz = eingabe.strip()
woerter = satz.split()
print("Wörter:", len(woerter))
print("Erstes Wort:", woerter[0])
print("Klein:", satz.lower())
print("Mit Unterstrich:", "_".join(woerter))` },
        code: `eingabe = input("Dein Satz: ")
satz = eingabe.strip()
woerter = satz.split()
print("Wörter:", len(woerter))
print("Erstes Wort:", woerter[0])
print("Klein:", satz.lower())
print("Mit Unterstrich:", "_".join(woerter))`,
        zeilen: {
          2: '`strip()` entfernt Leerzeichen am Rand – wichtig bei Eingaben. Das Ergebnis wird in einer neuen Variable gespeichert.',
          3: '`split()` liefert eine Liste der Wörter. Mehrere Leerzeichen hintereinander stören dabei nicht.',
          4: 'Die Anzahl der Wörter ist einfach die Länge der Liste.',
          7: '`join()` wird auf dem **Verbindungszeichen** aufgerufen, nicht auf der Liste.',
        },
        variante: {
          titel: 'Variante: Ergebnis vergessen',
          code: `eingabe = input("Dein Satz: ")
eingabe.strip()
woerter = eingabe.split()
print("Wörter:", len(woerter))
print("Erstes Wort:", woerter[0])
print("Klein:", eingabe.lower())
print("Mit Unterstrich:", "_".join(woerter))`,
          erklaerung: 'In Zeile 2 wird `strip()` aufgerufen, aber das Ergebnis nicht gespeichert. `eingabe` behält die Leerzeichen am Rand – bei `Klein:` sieht man sie. Texte ändern sich nie „von selbst".',
        },
        fehler: [
          { titel: 'join auf der Liste aufgerufen', code: `woerter = ["a", "b"]
print(woerter.join("-"))`, erklaerung: '`join` ist eine Methode von **Texten**: `"-".join(woerter)`. Auf einer Liste: `AttributeError: \'list\' object has no attribute \'join\'`.' },
          { titel: 'Text verändern wollen', code: `wort = "Haus"
wort[0] = "M"`, erklaerung: 'Texte sind unveränderlich: `TypeError`. Stattdessen einen neuen Text bauen: `wort = "M" + wort[1:]` oder `wort.replace("H", "M")`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Text-Analysator',
      dateien: ['py'],
      stdin: '  Ich lerne Python gern  ',
      text: 'Schreibe ein Programm, das einen Satz einliest und ihn analysiert. Die Eingabe kann Leerzeichen am Rand haben – die sollen ignoriert werden.\n\nAusgabe für `  Ich lerne Python gern  `:\n\n- `Wörter: 4`\n- `Erstes Wort: Ich`\n- `Groß: ICH LERNE PYTHON GERN`\n- `Verbunden: Ich-lerne-Python-gern`\n- `Enthält Python: True` – egal ob „Python", „python" oder „PYTHON" geschrieben wurde.',
      anforderungen: [
        'Die Eingabe wird mit `strip()` gesäubert.',
        'Wörter mit `split()`, Verbinden mit `"-".join(...)`.',
        'Großschreibung mit `upper()`.',
        'Die Python-Prüfung ignoriert Groß- und Kleinschreibung (`lower()` plus `in`).',
      ],
      erlaubt: ['`strip()`, `split()`, `join()`, `upper()`, `lower()`, `in`', '`len()`, Index, `input()`, `print()`'],
      start: { py: `text = input("Dein Satz: ")

# Säubere den Text und gib die fünf Zeilen aus
` },
      checks: [
        { typ: 'pySrc', muster: '\\.strip\\(\\)', label: 'Verwendet `strip()`' },
        { typ: 'pySrc', muster: '["\']-["\']\\.join\\(', label: 'Verwendet `"-".join(...)`' },
        { typ: 'pyAusgabe', eingabe: '  Ich lerne Python gern  ', erwartet: '^Wörter: 4\\s*$', label: 'Ausgabe `Wörter: 4`' },
        { typ: 'pyAusgabe', eingabe: '  Ich lerne Python gern  ', erwartet: '^Erstes Wort: Ich\\s*$', label: 'Ausgabe `Erstes Wort: Ich`' },
        { typ: 'pyAusgabe', eingabe: '  Ich lerne Python gern  ', erwartet: '^Groß: ICH LERNE PYTHON GERN\\s*$', label: 'Ausgabe `Groß: ICH LERNE PYTHON GERN` (ohne Randleerzeichen)' },
        { typ: 'pyAusgabe', eingabe: '  Ich lerne Python gern  ', erwartet: '^Verbunden: Ich-lerne-Python-gern\\s*$', label: 'Ausgabe `Verbunden: Ich-lerne-Python-gern`' },
        { typ: 'pyAusgabe', eingabe: '  Ich lerne Python gern  ', erwartet: '^Enthält Python: True\\s*$', label: '`Enthält Python: True`' },
        { typ: 'pyAusgabe', eingabe: 'PYTHON macht Spaß', erwartet: '^Enthält Python: True\\s*$', label: 'Bei `PYTHON macht Spaß`: `Enthält Python: True` (Groß-/Kleinschreibung egal)' },
        { typ: 'pyAusgabe', eingabe: 'Hallo Welt', erwartet: '^Wörter: 2\\s*$[\\s\\S]*^Enthält Python: False\\s*$', label: 'Bei `Hallo Welt`: 2 Wörter und `Enthält Python: False`' },
      ],
      hilfen: [
        'Säubere den Text **einmal** am Anfang und arbeite danach nur noch mit der gesäuberten Version. Für die Wort-Aufgaben brauchst du eine Liste – welche Methode macht aus einem Text eine Liste?',
        '`text = text.strip()`, dann `woerter = text.split()`. Anzahl: `len(woerter)`, erstes Wort: `woerter[0]`, groß: `text.upper()`, verbunden: `"-".join(woerter)`, Python-Prüfung: `"python" in text.lower()`.',
        { text: 'Skelett:', code: `text = text.___()
woerter = text.___()
print("Wörter:", ___(woerter))
print("Erstes Wort:", woerter[___])
print("Groß:", text.___())
print("Verbunden:", "___".join(___))
print("Enthält Python:", "python" in text.___())` },
        { text: 'Ein vergleichbares Programm – **Dateinamen erzeugen**:', code: `titel = input("Titel: ").strip()
teile = titel.lower().split()
dateiname = "_".join(teile) + ".txt"
print("Dateiname:", dateiname)
print("Enthält Entwurf:", "entwurf" in titel.lower())`, erklaerung: 'Erst säubern, dann klein schreiben und zerlegen, dann mit Unterstrichen verbinden. Die Prüfung auf ein Wort vergleicht in Kleinbuchstaben, damit die Schreibweise egal ist.' },
      ],
      loesung: {
        py: `text = input("Dein Satz: ")
text = text.strip()
woerter = text.split()

print("Wörter:", len(woerter))
print("Erstes Wort:", woerter[0])
print("Groß:", text.upper())
print("Verbunden:", "-".join(woerter))
print("Enthält Python:", "python" in text.lower())`,
        erklaerung: '`strip()` liefert einen neuen Text ohne Randleerzeichen, der der Variable wieder zugewiesen wird. `split()` macht daraus eine Wortliste. `"-".join(...)` wird auf dem Verbindungszeichen aufgerufen. Für die Suche wird der Text in Kleinbuchstaben verglichen – so ist die Schreibweise egal.',
      },
    },
    zusatzaufgabe: {
      titel: 'CSV-Zeile zerlegen',
      text: 'Zerlege die Zeile an den Kommas, entferne Leerzeichen um jeden Teil und gib Name, Alter und Stadt einzeln aus.',
      start: { py: `zeile = "Ada , 17 , Hamburg"
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `t = "a,b,,c"
print(len(t.split(",")))`, sprache: 'py', optionen: ['`3`', '`4`', '`5`', '`7`'], richtig: 1,
        erklaerung: 'Zwischen den beiden Kommas steht ein leerer Text. `split(",")` liefert `[\'a\', \'b\', \'\', \'c\']` – vier Teile.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `name = "  anna  "
name.strip()
print(f"[{name}]")`, sprache: 'py', optionen: ['`[anna]`', '`[  anna  ]`', '`[Anna]`', 'Fehler'], richtig: 1,
        erklaerung: '`strip()` liefert einen **neuen** Text, der hier nicht gespeichert wird. `name` bleibt unverändert. Richtig wäre `name = name.strip()`.' },
      { typ: 'mc', frage: 'Wie verbindest du die Liste `["2026", "10", "29"]` zu `2026-10-29`?', optionen: ['`["2026", "10", "29"].join("-")`', '`"-".join(["2026", "10", "29"])`', '`"-".split(["2026", "10", "29"])`', '`"2026" + "10" + "29"`'], richtig: 1,
        erklaerung: '`join` wird auf dem Verbindungszeichen aufgerufen und bekommt die Liste übergeben.' },
      { typ: 'text', frage: 'Warum sollte man Benutzereingaben wie E-Mail-Adressen vor dem Vergleich mit `strip()` und `lower()` bearbeiten?',
        muster: 'Weil Menschen versehentlich Leerzeichen eintippen oder unterschiedlich schreiben: `" Anna@Mail.de"` und `"anna@mail.de"` meinen dieselbe Adresse. Ohne Säubern würde das Programm sie als verschieden behandeln – zum Beispiel könnte sich jemand doppelt registrieren oder sein Konto nicht finden. `strip()` entfernt die Randleerzeichen, `lower()` macht den Vergleich unabhängig von der Schreibweise.' },
      { typ: 'code', art: 'Praxis', frage: 'Zerlege den Text in der Variable `satz` in eine Liste von Wörtern namens `woerter`.', sprache: 'py', pruefen: ['woerter\\s*=\\s*satz\\.split\\(\\s*\\)'], muster: 'woerter = satz.split()',
        erklaerung: 'Ohne Argument zerlegt `split()` an Leerzeichen und ignoriert dabei mehrfache Leerzeichen.', tipp: 'Die Methode heißt split.' },
    ],
    abschluss: {
      gelernt: ['Textmethoden liefern neue Texte – Ergebnis immer speichern oder ausgeben.', '`split()` zerlegt in eine Liste, `"x".join(liste)` setzt zusammen.', '`strip()`, `lower()`, `upper()`, `replace()` säubern und wandeln um.', 'Suche unabhängig von der Schreibweise: `"wort" in text.lower()`.'],
      begriffe: [
        { begriff: 'split()', erklaerung: 'Zerlegt einen Text in eine Liste.' },
        { begriff: 'join()', erklaerung: 'Verbindet eine Liste von Texten mit einem Trennzeichen.' },
        { begriff: 'strip()', erklaerung: 'Entfernt Leerzeichen am Anfang und Ende.' },
        { begriff: 'lower() / upper()', erklaerung: 'Wandelt in Klein- bzw. Großbuchstaben um.' },
        { begriff: 'replace()', erklaerung: 'Ersetzt Teile eines Textes.' },
        { begriff: 'Normalisieren', erklaerung: 'Eingaben vereinheitlichen, bevor man sie vergleicht.' },
      ],
      wiederholen: ['Erklären, warum `text.strip()` allein nichts bewirkt.'],
      bonus: 'Schreibe einen **Palindrom-Prüfer**: Ist ein Wort vorwärts und rückwärts gleich (z. B. „Rentner", „Otto")? Ignoriere die Groß- und Kleinschreibung. Tipp: `wort[::-1]` dreht einen Text um – finde heraus, warum.',
      vorschau: 'In **Python 15** lernst du **List Comprehensions**: Listen in einer einzigen, gut lesbaren Zeile aus anderen Listen erzeugen – inklusive Filtern.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 15
  {
    id: 'py15', nr: 15, phase: 102, track: 'python', dauer: 35,
    titel: 'List Comprehensions',
    ziel: 'Du erzeugst neue Listen kurz und lesbar mit **List Comprehensions** – zum Umwandeln (`[x * 2 for x in liste]`) und Filtern (`[x for x in liste if x > 0]`) – und weißt, wann eine normale Schleife verständlicher ist.',
    warum: 'List Comprehensions sind typisch für Python: Du findest sie in fast jedem Projekt und in fast jedem KI-generierten Code. Wer sie lesen kann, versteht fremden Code deutlich schneller – und schreibt selbst kürzere, klarere Programme.',
    bezug: 'Du kennst das Muster schon aus Python 10: leere Liste, Schleife, `append`. Eine List Comprehension schreibt genau das in eine Zeile. Und `split()` aus Python 14 liefert die Ausgangsliste.',
    erklaerung: [
      {
        titel: 'Vom Schleifenmuster zur Comprehension',
        text: 'Diese beiden Varianten tun exakt dasselbe:',
        code: `# mit Schleife
doppelt = []
for x in [1, 2, 3]:
    doppelt.append(x * 2)

# als List Comprehension
doppelt = [x * 2 for x in [1, 2, 3]]`,
        sprache: 'py',
        analogie: 'Lies eine Comprehension wie einen Satz: „Gib mir `x * 2` **für jedes** `x` **in** der Liste."',
      },
      {
        titel: 'Filtern mit if',
        text: 'Mit einem `if` am Ende kommen nur die Elemente in die neue Liste, für die die Bedingung wahr ist:\n\n`[x for x in punkte if x >= 50]` – „Gib mir jedes `x` aus `punkte`, **aber nur, wenn** `x >= 50` ist."\n\nUmwandeln und Filtern lassen sich kombinieren: `[x * 2 for x in zahlen if x > 0]`.',
      },
      {
        titel: 'Eingaben in Zahlen umwandeln',
        text: 'Ein sehr häufiger Einsatz: Eine Zeile mit mehreren Zahlen einlesen und in eine Liste von `int` umwandeln.',
        code: `zahlen = [int(t) for t in input("Zahlen: ").split()]`,
        sprache: 'py',
        achtung: 'Comprehensions sind für **einfache** Umwandlungen gedacht. Wird es lang oder verschachtelt, ist eine normale Schleife oft besser lesbar – Lesbarkeit geht vor Kürze.',
      },
    ],
    andersErklaert: 'Stell dir ein **Fließband in einer Fabrik** vor:\n\n- Links kommen Rohteile an (`for x in liste`).\n- In der Mitte steht eine Maschine, die jedes Teil verändert (`x * 2`).\n- Davor steht eine Kontrolle, die nur passende Teile durchlässt (`if x >= 50`).\n- Rechts landet alles in einer neuen Kiste – der neuen Liste.\n\nDie List Comprehension beschreibt das ganze Fließband in einer Zeile: `[maschine for teil in kiste if kontrolle]`.',
    beispiele: [
      {
        titel: 'Umwandeln und filtern',
        sprache: 'py',
        code: `preise = [4.99, 12.50, 0.99, 25.00]
mit_steuer = [round(p * 1.19, 2) for p in preise]
guenstig = [p for p in preise if p < 5]
namen = ["ada", "ben", "cem"]
gross = [n.upper() for n in namen]
print(mit_steuer)
print(guenstig)
print(gross)`,
        zeilen: {
          2: '**Umwandeln**: Jeder Preis wird mit 1,19 multipliziert und auf 2 Stellen gerundet.',
          3: '**Filtern**: Nur Preise unter 5 kommen in die neue Liste: `[4.99, 0.99]`.',
          5: 'Funktioniert mit allem, auch mit Textmethoden aus Python 14: `[\'ADA\', \'BEN\', \'CEM\']`.',
        },
        variante: {
          titel: 'Variante: dasselbe mit Schleifen',
          code: `preise = [4.99, 12.50, 0.99, 25.00]
mit_steuer = []
for p in preise:
    mit_steuer.append(round(p * 1.19, 2))
guenstig = []
for p in preise:
    if p < 5:
        guenstig.append(p)
namen = ["ada", "ben", "cem"]
gross = []
for n in namen:
    gross.append(n.upper())
print(mit_steuer)
print(guenstig)
print(gross)`,
          erklaerung: 'Dasselbe Ergebnis, aber 15 statt 8 Zeilen. Der Vergleich zeigt: Jede Comprehension ersetzt das Muster „leere Liste + Schleife + append".',
        },
        fehler: [
          { titel: 'Reihenfolge vertauscht', code: `guenstig = [for p in preise if p < 5 p]`, erklaerung: 'Was in die Liste soll, steht **vorne**: `[p for p in preise if p < 5]`. Sonst: `SyntaxError`.' },
          { titel: 'Runde statt eckige Klammern', code: `quadrate = (x * x for x in range(5))
print(quadrate[0])`, erklaerung: 'Mit runden Klammern entsteht ein *Generator*, keine Liste – er hat keinen Index: `TypeError`. Für eine Liste eckige Klammern verwenden.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Die Prüfungsauswertung',
      dateien: ['py'],
      stdin: '45 82 67 91 38 74',
      text: 'Lies eine Zeile mit Punktzahlen ein (durch Leerzeichen getrennt) und werte sie mit List Comprehensions aus.\n\nAusgabe für `45 82 67 91 38 74`:\n\n- `Bestanden: [82, 67, 91, 74]` – alle Werte ab 50\n- `Mit Bonus: [50, 87, 72, 96, 43, 79]` – jeder Wert plus 5\n- `Quote: 67%` – Anteil der Bestandenen, gerundet auf ganze Prozent',
      anforderungen: [
        'Die Eingabe wird mit einer Comprehension in eine Liste von `int` umgewandelt.',
        '`bestanden` und `mit_bonus` werden je mit **einer** List Comprehension erzeugt.',
        'Die Quote wird aus `len(bestanden)` und `len(punkte)` berechnet und mit `round()` gerundet.',
      ],
      erlaubt: ['List Comprehensions mit und ohne `if`', '`input()`, `split()`, `int()`, `len()`, `round()`'],
      start: { py: `# 1. Punkte einlesen und in eine Liste von Zahlen umwandeln

# 2. bestanden und mit_bonus erzeugen

# 3. Ergebnisse ausgeben
` },
      checks: [
        { typ: 'pySrc', muster: '\\[[^\\]\\n]*\\bfor\\b[^\\]\\n]*\\]', min: 3, label: 'Mindestens drei List Comprehensions (Einlesen, Filtern, Bonus)' },
        { typ: 'pySrc', muster: '\\[[^\\]\\n]*\\bfor\\b[^\\]\\n]*\\bif\\b[^\\]\\n]*\\]', label: 'Eine Comprehension filtert mit `if`' },
        { typ: 'pyTest', eingabe: '45 82 67 91 38 74', test: 'assert punkte == [45, 82, 67, 91, 38, 74], "punkte soll die Zahlen als int enthalten"', label: '`punkte` enthält die Eingabe als Zahlen' },
        { typ: 'pyAusgabe', eingabe: '45 82 67 91 38 74', erwartet: '^Bestanden: \\[82, 67, 91, 74\\]\\s*$', label: 'Ausgabe `Bestanden: [82, 67, 91, 74]`' },
        { typ: 'pyAusgabe', eingabe: '45 82 67 91 38 74', erwartet: '^Mit Bonus: \\[50, 87, 72, 96, 43, 79\\]\\s*$', label: 'Ausgabe `Mit Bonus: [50, 87, 72, 96, 43, 79]`' },
        { typ: 'pyAusgabe', eingabe: '45 82 67 91 38 74', erwartet: '^Quote: 67%\\s*$', label: 'Ausgabe `Quote: 67%`' },
        { typ: 'pyAusgabe', eingabe: '50 49 10 100', erwartet: '^Bestanden: \\[50, 100\\]\\s*$[\\s\\S]*^Quote: 50%\\s*$', label: 'Zweiter Testlauf mit Grenzfall 50: `Bestanden: [50, 100]`, `Quote: 50%`' },
      ],
      hilfen: [
        'Formuliere jede Liste als Satz: „Jede Zahl aus der Eingabe als int", „jeder Wert, aber nur wenn er mindestens 50 ist", „jeder Wert plus 5". Jeder Satz wird eine Comprehension.',
        'Einlesen: `punkte = [int(t) for t in input(...).split()]`. Filtern: `[p for p in punkte if p >= 50]`. Bonus: `[p + 5 for p in punkte]`. Quote: `round(len(bestanden) / len(punkte) * 100)` und im f-String ein `%` dahinter.',
        { text: 'Skelett:', code: `punkte = [int(t) for t in input("Punkte: ").___()]
bestanden = [p for p in punkte if p ___ 50]
mit_bonus = [p ___ 5 for p in ___]
quote = round(len(___) / len(___) * 100)

print("Bestanden:", bestanden)
print("Mit Bonus:", mit_bonus)
print(f"Quote: {quote}%")` },
        { text: 'Ein vergleichbares Programm – **Temperaturen**:', code: `werte = [float(t) for t in input("Temperaturen: ").split()]
frost = [w for w in werte if w < 0]
fahrenheit = [round(w * 1.8 + 32) for w in werte]
print("Frosttage:", len(frost))
print("In Fahrenheit:", fahrenheit)`, erklaerung: 'Erst die Eingabe mit einer Comprehension in Zahlen umwandeln, dann filtern (`if w < 0`) und umrechnen. Jede neue Liste entsteht in einer Zeile.' },
      ],
      loesung: {
        py: `punkte = [int(t) for t in input("Punkte: ").split()]
bestanden = [p for p in punkte if p >= 50]
mit_bonus = [p + 5 for p in punkte]
quote = round(len(bestanden) / len(punkte) * 100)

print("Bestanden:", bestanden)
print("Mit Bonus:", mit_bonus)
print(f"Quote: {quote}%")`,
        erklaerung: 'Drei Comprehensions erledigen drei Aufgaben: umwandeln (Text → int), filtern (nur ab 50 – `>=` schließt die Grenze ein) und verändern (+5). Die Quote ist der Anteil der bestandenen an allen Werten. Die zweite Prüfung mit 50 und 49 stellt sicher, dass die Grenze richtig gesetzt ist.',
      },
    },
    zusatzaufgabe: {
      titel: 'Übersetzen in eine Comprehension',
      text: 'Schreibe die Schleife im Startcode als eine einzige List Comprehension um und prüfe, ob beide dasselbe Ergebnis liefern.',
      start: { py: `woerter = ["Sonne", "Mond", "Erde", "Mars"]
kurz = []
for w in woerter:
    if len(w) <= 4:
        kurz.append(w.lower())
print(kurz)
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `print([x * x for x in range(4)])`, sprache: 'py', optionen: ['`[1, 4, 9, 16]`', '`[0, 1, 4, 9]`', '`[0, 2, 4, 6]`', '`16`'], richtig: 1,
        erklaerung: '`range(4)` liefert 0 bis 3. Die Quadrate davon: 0, 1, 4, 9.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `zahlen = [3, -1, 7, 0, -5]
print([z for z in zahlen if z > 0])`, sprache: 'py', optionen: ['`[3, 7]`', '`[3, 7, 0]`', '`[-1, -5]`', '`[True, False, True, False, False]`'], richtig: 0,
        erklaerung: 'Nur Werte größer als 0 kommen durch – die 0 selbst nicht.' },
      { typ: 'mc', frage: 'Welche Comprehension entspricht „jedes Wort aus `woerter` in Großbuchstaben"?', optionen: ['`[woerter.upper() for w in woerter]`', '`[w.upper() for w in woerter]`', '`[for w in woerter w.upper()]`', '`(w.upper() in woerter)`'], richtig: 1,
        erklaerung: 'Vorne steht, was in die Liste kommt (`w.upper()`), danach die Schleife (`for w in woerter`).' },
      { typ: 'text', frage: 'Wann würdest du lieber eine normale `for`-Schleife statt einer List Comprehension schreiben?',
        muster: 'Wenn die Logik mehr als eine einfache Umwandlung oder einen einfachen Filter enthält – zum Beispiel mehrere Bedingungen, Zwischenschritte, Ausgaben oder Fehlerbehandlung. Dann wird eine Comprehension schnell unübersichtlich. Lesbarkeit geht vor Kürze: Code wird viel öfter gelesen als geschrieben.' },
      { typ: 'code', art: 'Praxis', frage: 'Erzeuge mit einer List Comprehension die Liste `gerade` aller geraden Zahlen von 0 bis 20 (aus `range(21)`).', sprache: 'py', pruefen: ['gerade\\s*=\\s*\\[', 'for\\s+\\w+\\s+in\\s+range\\(\\s*21\\s*\\)', 'if\\s+\\w+\\s*%\\s*2\\s*==\\s*0', '\\]'], muster: 'gerade = [x for x in range(21) if x % 2 == 0]',
        erklaerung: 'Gerade Zahlen haben bei Division durch 2 den Rest 0 – das `if` filtert genau diese heraus. (Alternative: `list(range(0, 21, 2))`.)', tipp: 'Filter mit if und dem Rest-Operator %.' },
    ],
    abschluss: {
      gelernt: ['`[ausdruck for x in liste]` erzeugt eine neue Liste in einer Zeile.', 'Mit `if` am Ende wird gefiltert.', 'Typischer Einsatz: `[int(t) for t in text.split()]`.', 'Lesbarkeit geht vor Kürze – bei komplexer Logik lieber eine Schleife.'],
      begriffe: [
        { begriff: 'List Comprehension', erklaerung: 'Kurzschreibweise zum Erzeugen einer Liste aus einer anderen.' },
        { begriff: 'Filtern', erklaerung: 'Nur Elemente übernehmen, die eine Bedingung erfüllen.' },
        { begriff: 'Transformieren', erklaerung: 'Jedes Element umwandeln, z. B. `x * 2`.' },
        { begriff: 'Lesbarkeit', erklaerung: 'Wie schnell andere (und du später) den Code verstehen.' },
      ],
      wiederholen: ['Eine Schleife mit `append` in eine Comprehension übersetzen – und zurück.'],
      bonus: 'Es gibt auch **Dictionary Comprehensions**: `{w: len(w) for w in woerter}` erzeugt ein Dictionary aus Wort und Länge. Baue damit aus einer Namensliste ein Dictionary, das jedem Namen seinen Anfangsbuchstaben zuordnet.',
      vorschau: 'Mit **Python 16** beginnt Phase 3: **Funktionen**. Du fasst Code in wiederverwendbare Bausteine zusammen. Diese Lektion ist im Lernpfad geplant und wird als Nächstes ausgearbeitet.',
    },
  },
]);
