/* Lernbereich Python – Lektionen 6 bis 10 (ausgearbeitet)
   Phase 1 (Logik, Schleifen) und Einstieg in Phase 2 (Listen). Format wie python-lektionen-01-05.js. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Python 6
  {
    id: 'py06', nr: 6, phase: 101, track: 'python', dauer: 35,
    titel: 'Logische Operatoren',
    ziel: 'Du verknüpfst Bedingungen mit `and`, `or` und `not`, prüfst Zahlenbereiche elegant mit `0 <= x <= 100` und weißt, welche Werte Python als „wahr" oder „falsch" behandelt.',
    warum: 'Echte Entscheidungen hängen fast nie an nur einer Bedingung: „Volljährig **und** angemeldet", „Admin **oder** Besitzer", „**nicht** gesperrt". Wer `and` und `or` sicher kombiniert, schreibt Regeln, die genau das tun, was gemeint ist – und vermeidet Sicherheitslücken durch zu lockere Bedingungen.',
    bezug: 'In Python 5 hat jede Bedingung genau einen Vergleich geprüft. Jetzt kombinierst du mehrere Vergleiche zu einer Entscheidung.',
    erklaerung: [
      {
        titel: 'and, or, not',
        text: '- `a and b` – wahr, wenn **beide** wahr sind\n- `a or b` – wahr, wenn **mindestens eine** Seite wahr ist\n- `not a` – kehrt um: aus `True` wird `False` und umgekehrt',
        code: `alter = 16
hat_ticket = True
print(alter >= 16 and hat_ticket)   # True
print(alter >= 18 or hat_ticket)    # True
print(not hat_ticket)               # False`,
        sprache: 'py',
        analogie: '`and` ist wie ein Tresor mit **zwei** Schlössern: Beide müssen offen sein. `or` ist wie ein Raum mit **zwei** Türen: Eine offene Tür reicht.',
      },
      {
        titel: 'Bereiche prüfen',
        text: 'Ob eine Zahl zwischen zwei Grenzen liegt, schreibst du in Python besonders lesbar als **Kette**: `0 <= punkte <= 100`. Das bedeutet dasselbe wie `punkte >= 0 and punkte <= 100`.\n\nDas Gegenteil – „außerhalb des Bereichs" – ist `punkte < 0 or punkte > 100`.',
        code: `punkte = 105
if 0 <= punkte <= 100:
    print("gültig")
else:
    print("ungültige Punktzahl")`,
        sprache: 'py',
      },
      {
        titel: 'Vorrang und Klammern',
        text: 'Python wertet zuerst `not`, dann `and`, dann `or` aus. `a or b and c` bedeutet also `a or (b and c)`. Setze bei gemischten Bedingungen **Klammern** – das ist eindeutig und für andere sofort lesbar.',
        achtung: 'Ein häufiger Fehler: `if farbe == "rot" or "blau":` ist **immer** wahr, weil `"blau"` allein als wahr gilt. Richtig ist `if farbe == "rot" or farbe == "blau":` oder kürzer `if farbe in ("rot", "blau"):`.',
      },
      {
        titel: 'Wahr und falsch ohne Vergleich',
        text: 'In einer Bedingung behandelt Python manche Werte als „falsch": `0`, `0.0`, den leeren Text `""`, leere Listen `[]` und `None`. Alles andere gilt als „wahr". Deshalb funktioniert zum Beispiel `if name:` – es prüft, ob der Name **nicht leer** ist. Man nennt das *truthy* und *falsy*.',
      },
    ],
    andersErklaert: 'Denk an die Regeln am **Eingang eines Konzerts**:\n\n- „Ticket **und** Ausweis" – du brauchst beides (`and`).\n- „Bar **oder** Karte" – eins von beiden reicht (`or`).\n- „**Nicht** auf der Sperrliste" – die Bedingung wird umgedreht (`not`).\n\nUnd „zwischen 16 und 99 Jahren" ist wie ein Türrahmen: Wer durchpasst, ist drin – in Python `16 <= alter <= 99`.',
    beispiele: [
      {
        titel: 'Zugangsprüfung',
        sprache: 'py',
        labor: { py: `alter = int(input("Alter: "))
angemeldet = input("Angemeldet (ja/nein)? ") == "ja"
gesperrt = False

if alter >= 16 and angemeldet and not gesperrt:
    print("Zugang erlaubt")
elif alter < 16 or not angemeldet:
    print("Zugang verweigert")` },
        code: `alter = int(input("Alter: "))
angemeldet = input("Angemeldet (ja/nein)? ") == "ja"
gesperrt = False

if alter >= 16 and angemeldet and not gesperrt:
    print("Zugang erlaubt")
elif alter < 16 or not angemeldet:
    print("Zugang verweigert")`,
        zeilen: {
          2: 'Der Vergleich `== "ja"` ergibt direkt `True` oder `False` – die Variable `angemeldet` ist also ein Wahrheitswert.',
          5: 'Drei Bedingungen mit `and`: **alle** müssen stimmen. `not gesperrt` ist wahr, solange `gesperrt` falsch ist.',
          7: '`or`: Eine der beiden Bedingungen reicht für die Ablehnung.',
        },
        variante: {
          titel: 'Variante: and und or vertauscht',
          code: `alter = int(input("Alter: "))
angemeldet = input("Angemeldet (ja/nein)? ") == "ja"
gesperrt = False

if alter >= 16 or angemeldet or not gesperrt:
    print("Zugang erlaubt")
elif alter < 16 or not angemeldet:
    print("Zugang verweigert")`,
          erklaerung: 'Mit `or` reicht jetzt **eine** Bedingung – und weil `not gesperrt` fast immer wahr ist, kommt praktisch jeder hinein. Ein einziges Wort macht aus einer Zugangskontrolle eine offene Tür. Teste beide Versionen mit `12` und `nein`.',
        },
        fehler: [
          { titel: 'Vergleich nur auf einer Seite', code: `if farbe == "rot" or "blau":
    print("Lieblingsfarbe")`, erklaerung: '`"blau"` allein ist ein nicht leerer Text und damit immer wahr. Die Bedingung ist daher **immer** erfüllt. Richtig: `farbe == "rot" or farbe == "blau"`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Der Kinoeinlass',
      dateien: ['py'],
      stdin: '8\nja',
      text: 'Ein Film ist **ab 12 Jahren** freigegeben. Kinder **ab 6 Jahren** dürfen mit Begleitung eines Erwachsenen hinein. Schreibe die Einlassprüfung.\n\nDas Programm liest zuerst das Alter, dann die Antwort auf „Mit Begleitung (ja/nein)?" ein und gibt genau einen dieser Texte aus:\n\n- `Einlass`\n- `Einlass mit Begleitung`\n- `Kein Einlass`',
      anforderungen: [
        'Ab 12 Jahren: `Einlass` – egal ob mit Begleitung.',
        'Von 6 bis 11 Jahren **und** Begleitung `ja`: `Einlass mit Begleitung`.',
        'In allen anderen Fällen: `Kein Einlass`.',
        'Die Kombination wird mit `and` geprüft.',
      ],
      erlaubt: ['`input()`, `int()`', '`if`, `elif`, `else`', '`and`, `or`, `not`, Vergleiche'],
      start: { py: `alter = int(input("Alter: "))
begleitung = input("Mit Begleitung (ja/nein)? ")

# Entscheide hier über den Einlass
` },
      checks: [
        { typ: 'pySrc', muster: '\\band\\b', label: 'Verwendet `and`' },
        { typ: 'pyAusgabe', eingabe: '14\nnein', erwartet: '^Einlass\\s*$', label: '14 Jahre, ohne Begleitung → `Einlass`' },
        { typ: 'pyAusgabe', eingabe: '12\nnein', erwartet: '^Einlass\\s*$', label: 'Grenzfall 12 Jahre → `Einlass`' },
        { typ: 'pyAusgabe', eingabe: '8\nja', erwartet: '^Einlass mit Begleitung\\s*$', label: '8 Jahre, mit Begleitung → `Einlass mit Begleitung`' },
        { typ: 'pyAusgabe', eingabe: '6\nja', erwartet: '^Einlass mit Begleitung\\s*$', label: 'Grenzfall 6 Jahre, mit Begleitung → `Einlass mit Begleitung`' },
        { typ: 'pyAusgabe', eingabe: '8\nnein', erwartet: '^Kein Einlass\\s*$', label: '8 Jahre, ohne Begleitung → `Kein Einlass`' },
        { typ: 'pyAusgabe', eingabe: '5\nja', erwartet: '^Kein Einlass\\s*$', label: '5 Jahre, mit Begleitung → `Kein Einlass`' },
      ],
      hilfen: [
        'Spiele die Fälle im Kopf durch: Wann ist das Alter allein entscheidend? Wann braucht es zusätzlich die Begleitung? Und welcher Fall bleibt für „Kein Einlass" übrig?',
        'Erst `if alter >= 12:`. Dann `elif` mit zwei Bedingungen, die beide stimmen müssen: `alter >= 6 and begleitung == "ja"`. Alles andere fängt `else:` auf.',
        { text: 'Skelett:', code: `if alter ___ 12:
    print("Einlass")
elif alter >= ___ ___ begleitung == "___":
    print("Einlass mit Begleitung")
___:
    print("Kein Einlass")` },
        { text: 'Ein vergleichbares Programm – **Freibad-Eintritt**:', code: `alter = int(input("Alter: "))
schwimmer = input("Schwimmabzeichen (ja/nein)? ")

if alter >= 14:
    print("Freier Zugang")
elif alter >= 8 and schwimmer == "ja":
    print("Zugang zum Schwimmerbecken")
else:
    print("Nur Nichtschwimmerbecken")`, erklaerung: 'Die erste Bedingung prüft nur das Alter. Die zweite verbindet Alter und Abzeichen mit `and` – beides muss stimmen. Was übrig bleibt, landet im `else`.' },
      ],
      loesung: {
        py: `alter = int(input("Alter: "))
begleitung = input("Mit Begleitung (ja/nein)? ")

if alter >= 12:
    print("Einlass")
elif alter >= 6 and begleitung == "ja":
    print("Einlass mit Begleitung")
else:
    print("Kein Einlass")`,
        erklaerung: 'Ab 12 entscheidet das Alter allein. Im `elif` müssen Alter (mindestens 6) **und** Begleitung stimmen – deshalb `and`. Die obere Grenze 11 muss nicht geprüft werden: Wer 12 oder älter ist, wurde schon vom ersten `if` erfasst.',
      },
    },
    zusatzaufgabe: {
      titel: 'Wahrheitstabelle',
      text: 'Führe den Startcode aus und lies die Tabelle. Ergänze dann zwei Zeilen für `or` und notiere, in welchen Fällen `and` und `or` unterschiedliche Ergebnisse liefern.',
      start: { py: `for a in (True, False):
    for b in (True, False):
        print(a, "and", b, "=", a and b)
` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `x = 7
print(x > 5 and x < 10)
print(x < 5 or x > 10)`, sprache: 'py', optionen: ['`True` und `True`', '`True` und `False`', '`False` und `True`', '`False` und `False`'], richtig: 1,
        erklaerung: '7 ist größer als 5 **und** kleiner als 10 → `True`. 7 ist weder kleiner als 5 noch größer als 10 → `False`.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Dieses Programm gibt bei **jeder** Eingabe „Lieblingsfarbe!" aus. Warum?', code: `farbe = input("Farbe? ")
if farbe == "rot" or "blau":
    print("Lieblingsfarbe!")`, sprache: 'py', optionen: ['`input()` liefert keine Farbe', 'Rechts vom `or` steht nur `"blau"` – ein nicht leerer Text ist immer wahr', '`or` funktioniert nur mit Zahlen', 'Es fehlt `else`'], richtig: 1,
        erklaerung: 'Jede Seite von `or` ist eine eigene Bedingung. `"blau"` allein ist *truthy*. Richtig: `farbe == "rot" or farbe == "blau"`.' },
      { typ: 'mc', frage: 'Welche Bedingung prüft, ob `note` **zwischen 1 und 6** liegt (beide Grenzen eingeschlossen)?', optionen: ['`1 < note < 6`', '`1 <= note <= 6`', '`note >= 1 or note <= 6`', '`not 1 <= note <= 6`'], richtig: 1,
        erklaerung: '`<=` schließt die Grenzen ein. Mit `or` wäre jede Zahl gültig (jede Zahl ist ≥ 1 oder ≤ 6), und `not` würde genau das Gegenteil prüfen.' },
      { typ: 'text', frage: 'Bei einem Login lautet die Regel: Passwort korrekt UND Konto nicht gesperrt. Ein Entwickler schreibt versehentlich `or` statt `and`. Was wären die Folgen?',
        muster: 'Mit `or` reicht **eine** der beiden Bedingungen. Dann käme jemand mit falschem Passwort hinein, solange das Konto nicht gesperrt ist – und ein gesperrtes Konto käme mit dem richtigen Passwort trotzdem hinein. Aus einer Sicherheitsprüfung wird eine offene Tür. Solche Fehler fallen nur auf, wenn man gezielt die „Nein"-Fälle testet.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Bedingung, die `ungültig` ausgibt, wenn `zahl` **kleiner als 0 oder größer als 100** ist.', sprache: 'py', pruefen: ['if\\s+.*zahl\\s*<\\s*0.*\\bor\\b.*zahl\\s*>\\s*100.*:|if\\s+not\\s+0\\s*<=\\s*zahl\\s*<=\\s*100\\s*:', 'print\\(\\s*["\']ungültig["\']\\s*\\)'], muster: `if zahl < 0 or zahl > 100:
    print("ungültig")`,
        erklaerung: 'Außerhalb eines Bereichs bedeutet: unter der unteren **oder** über der oberen Grenze. Alternativ: `if not 0 <= zahl <= 100:`.', tipp: 'Zwei Vergleiche, verbunden mit or.' },
    ],
    abschluss: {
      gelernt: ['`and`: beide wahr · `or`: mindestens eins wahr · `not`: umkehren.', 'Bereiche lesbar prüfen mit `0 <= x <= 100`.', 'Klammern bei gemischten Bedingungen; jede Seite von `or` ist eine eigene Bedingung.', 'Leere Werte und 0 gelten als falsch (*falsy*).'],
      begriffe: [
        { begriff: 'and', erklaerung: 'Wahr, wenn beide Bedingungen wahr sind.' },
        { begriff: 'or', erklaerung: 'Wahr, wenn mindestens eine Bedingung wahr ist.' },
        { begriff: 'not', erklaerung: 'Kehrt einen Wahrheitswert um.' },
        { begriff: 'Verkettete Vergleiche', erklaerung: '`a <= x <= b` prüft einen Bereich.' },
        { begriff: 'truthy / falsy', erklaerung: 'Werte, die in Bedingungen als wahr bzw. falsch gelten.' },
      ],
      wiederholen: ['Für `and` und `or` je ein Alltagsbeispiel nennen.', 'Den Fehler `x == "a" or "b"` erklären.'],
      bonus: 'Schreibe einen **Schaltjahr-Prüfer**: Ein Jahr ist ein Schaltjahr, wenn es durch 4 teilbar ist, aber nicht durch 100 – außer es ist durch 400 teilbar. Teste mit 2024 (ja), 1900 (nein), 2000 (ja) und 2023 (nein). Tipp: Teilbarkeit prüfst du mit `%` aus Python 3.',
      vorschau: 'In **Python 7** lernst du die erste Schleife kennen: `while` wiederholt Anweisungen, solange eine Bedingung gilt – und du lernst, Endlosschleifen zu vermeiden.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 7
  {
    id: 'py07', nr: 7, phase: 101, track: 'python', dauer: 40,
    titel: 'Wiederholen mit while',
    ziel: 'Du wiederholst Anweisungen mit einer `while`-Schleife, steuerst sie mit Zählervariablen, beendest sie gezielt mit `break` und erkennst Endlosschleifen, bevor sie passieren.',
    warum: 'Computer sind stark, weil sie Dinge tausendfach wiederholen, ohne müde zu werden: bis ein Ziel erreicht ist, bis eine Eingabe gültig ist, bis das Spiel vorbei ist. Schleifen sind das Werkzeug dafür – und Endlosschleifen einer der häufigsten Gründe, warum Programme „hängen".',
    bezug: '`while` funktioniert wie das `if` aus Python 5 – mit einem Unterschied: Nach dem Block wird die Bedingung erneut geprüft.',
    erklaerung: [
      {
        titel: 'So arbeitet while',
        text: '1. Python prüft die Bedingung.\n2. Ist sie wahr, läuft der eingerückte Block einmal.\n3. Zurück zu Schritt 1.\n4. Ist sie falsch, geht es nach der Schleife weiter.\n\nIst die Bedingung schon am Anfang falsch, läuft der Block **kein einziges Mal**.',
        code: `zaehler = 1
while zaehler <= 3:
    print("Runde", zaehler)
    zaehler = zaehler + 1
print("Fertig")`,
        sprache: 'py',
        codeTitel: 'Ausgabe: Runde 1 · Runde 2 · Runde 3 · Fertig',
        analogie: '`while` ist wie Treppensteigen: „**Solange** ich nicht oben bin, nehme ich die nächste Stufe." Mit jeder Stufe kommst du dem Ziel näher – das ist wichtig, sonst steigst du ewig.',
      },
      {
        titel: 'Endlosschleifen vermeiden',
        text: 'Eine Schleife muss die Variable verändern, von der ihre Bedingung abhängt. Fehlt `zaehler = zaehler + 1`, bleibt `zaehler` immer 1 – die Bedingung ist für immer wahr.\n\nIn diesem Labor bricht die App ein Programm nach 10 Sekunden ab und meldet „Zeitlimit". Auf deinem eigenen Rechner stoppst du ein hängendes Programm mit **Strg+C**.',
        achtung: 'Prüfe bei jeder `while`-Schleife: **Was ändert sich in jedem Durchlauf?** Und wird die Bedingung dadurch irgendwann sicher falsch?',
      },
      {
        titel: 'break und continue',
        text: '- `break` beendet die Schleife **sofort**, auch wenn die Bedingung noch wahr ist.\n- `continue` überspringt den Rest des aktuellen Durchlaufs und springt zur nächsten Prüfung.\n\nEin häufiges Muster ist `while True:` mit einem `break` im Inneren – zum Beispiel, um so lange nachzufragen, bis eine Eingabe passt.',
        code: `while True:
    antwort = input("Weiter? (ja/nein) ")
    if antwort == "nein":
        break
    print("Okay, weiter geht's!")
print("Tschüss")`,
        sprache: 'py',
      },
    ],
    andersErklaert: 'Stell dir vor, du füllst ein **Glas mit Wasser** – Schluck für Schluck aus einer Flasche:\n\n„**Solange** das Glas nicht voll ist: einen Schluck hineingießen."\n\n- Die Bedingung ist „Glas nicht voll".\n- Der Block ist „einen Schluck hineingießen".\n- Mit jedem Schluck ändert sich der Füllstand – deshalb endet es irgendwann.\n\nEine Endlosschleife wäre: „Solange das Glas nicht voll ist: aufs Glas schauen." Du schaust und schaust – aber es wird nie voller.',
    beispiele: [
      {
        titel: 'Countdown',
        sprache: 'py',
        code: `start = 5
while start > 0:
    print(start)
    start = start - 1
print("Start!")`,
        zeilen: {
          2: 'Solange `start` größer als 0 ist, läuft der Block.',
          4: 'Hier ändert sich die Variable der Bedingung. Ohne diese Zeile wäre das eine Endlosschleife.',
          5: 'Nicht eingerückt: läuft erst nach der Schleife – genau einmal.',
        },
        variante: {
          titel: 'Variante: Endlosschleife',
          code: `start = 5
while start > 0:
    print(start)
print("Start!")`,
          erklaerung: 'Die Zeile `start = start - 1` fehlt. `start` bleibt 5, die Bedingung ist immer wahr – das Programm gibt endlos `5` aus. Probiere es im Labor: Nach 10 Sekunden bricht die App ab und meldet „Zeitlimit".',
        },
        fehler: [
          { titel: 'Falsch herum gezählt', code: `zaehler = 1
while zaehler <= 3:
    print(zaehler)
    zaehler = zaehler - 1`, erklaerung: 'Der Zähler wird kleiner statt größer: 1, 0, -1, -2 … Die Bedingung `<= 3` bleibt für immer wahr. Auch das ist eine Endlosschleife.' },
        ],
      },
      {
        titel: 'Nachfragen, bis die Eingabe passt',
        sprache: 'py',
        labor: { py: `zahl = int(input("Zahl von 1 bis 10: "))
while zahl < 1 or zahl > 10:
    print("Das liegt nicht zwischen 1 und 10.")
    zahl = int(input("Noch einmal: "))
print("Danke, du hast", zahl, "gewählt.")` },
        code: `zahl = int(input("Zahl von 1 bis 10: "))
while zahl < 1 or zahl > 10:
    print("Das liegt nicht zwischen 1 und 10.")
    zahl = int(input("Noch einmal: "))
print("Danke, du hast", zahl, "gewählt.")`,
        zeilen: {
          2: 'Die Schleife läuft nur, wenn die Eingabe **ungültig** ist – `or` aus Python 6.',
          4: 'Neue Eingabe: Hier ändert sich die Variable der Bedingung. Trage im Labor zum Beispiel `15`, `0` und `7` als drei Zeilen ein.',
        },
      },
    ],
    aufgabe: {
      titel: 'Der Sparplan',
      dateien: ['py'],
      stdin: '50\n200',
      text: 'Du sparst jeden Monat denselben Betrag. Wie viele Monate dauert es, bis du dein Sparziel erreichst?\n\nDas Programm liest zuerst die **monatliche Sparrate**, dann das **Sparziel** ein. Für jeden Monat gibt es eine Zeile wie `Monat 3: 150 Euro` aus und am Ende `Monate bis zum Ziel: 4`.',
      anforderungen: [
        'Eine `while`-Schleife, die läuft, solange das Guthaben kleiner als das Ziel ist.',
        'In jedem Durchlauf: Monat um 1 erhöhen, Sparrate zum Guthaben addieren, Zeile `Monat X: Y Euro` ausgeben.',
        'Nach der Schleife: `Monate bis zum Ziel: X`.',
        'Ist das Ziel `0`, läuft die Schleife gar nicht, und es erscheint `Monate bis zum Ziel: 0`.',
      ],
      erlaubt: ['`input()`, `int()`', '`while`', 'Variablen, Rechnen, f-Strings'],
      start: { py: `sparrate = int(input("Sparrate pro Monat: "))
ziel = int(input("Sparziel: "))

guthaben = 0
monate = 0

# Schreibe hier die Schleife
` },
      checks: [
        { typ: 'pySrc', muster: '^\\s*while\\b', label: 'Verwendet eine `while`-Schleife' },
        { typ: 'pyAusgabe', eingabe: '50\n200', erwartet: '^Monat 3: 150 Euro\\s*$', label: 'Bei 50/200: Zeile `Monat 3: 150 Euro`' },
        { typ: 'pyAusgabe', eingabe: '50\n200', erwartet: '^Monate bis zum Ziel: 4\\s*$', label: 'Bei 50/200: `Monate bis zum Ziel: 4`' },
        { typ: 'pyAusgabe', eingabe: '30\n100', erwartet: '^Monate bis zum Ziel: 4\\s*$', label: 'Bei 30/100 (Ziel wird überschritten): 4 Monate' },
        { typ: 'pyAusgabe', eingabe: '100\n100', erwartet: '^Monate bis zum Ziel: 1\\s*$', label: 'Bei 100/100 (genau erreicht): 1 Monat' },
        { typ: 'pyAusgabe', eingabe: '25\n0', erwartet: '^Monate bis zum Ziel: 0\\s*$', label: 'Grenzfall Ziel 0: 0 Monate' },
        { typ: 'pyAusgabe', eingabe: '25\n0', erwartet: '^Monat \\d', nicht: true, label: 'Grenzfall Ziel 0: keine Monatszeile' },
      ],
      hilfen: [
        'Formuliere die Bedingung als Satz: „Solange das Guthaben noch kleiner als das Ziel ist, …" Was passiert in einem Monat? Und welche Zeile steht erst **nach** der Schleife?',
        'Die Bedingung lautet `while guthaben < ziel:`. Im Block: `monate = monate + 1`, `guthaben = guthaben + sparrate` und eine Ausgabe mit f-String. Die Schlusszeile ist **nicht** eingerückt.',
        { text: 'Skelett:', code: `while guthaben ___ ziel:
    monate = monate + ___
    guthaben = ___ + sparrate
    print(f"Monat {___}: {___} Euro")

print(f"Monate bis zum Ziel: {___}")` },
        { text: 'Ein vergleichbares Programm – **Pflanzenwachstum**:', code: `hoehe = 5
ziel = 30
wochen = 0
while hoehe < ziel:
    wochen = wochen + 1
    hoehe = hoehe + 7
    print(f"Woche {wochen}: {hoehe} cm")
print(f"Wochen bis {ziel} cm: {wochen}")`, erklaerung: 'Die Schleife läuft, solange die Pflanze kleiner als das Ziel ist. In jedem Durchlauf wächst sie – so wird die Bedingung irgendwann falsch. Die Zusammenfassung steht nach der Schleife.' },
      ],
      loesung: {
        py: `sparrate = int(input("Sparrate pro Monat: "))
ziel = int(input("Sparziel: "))

guthaben = 0
monate = 0

while guthaben < ziel:
    monate = monate + 1
    guthaben = guthaben + sparrate
    print(f"Monat {monate}: {guthaben} Euro")

print(f"Monate bis zum Ziel: {monate}")`,
        erklaerung: 'Die Schleife läuft, solange das Ziel noch nicht erreicht ist. In jedem Durchlauf wächst das Guthaben – dadurch wird die Bedingung sicher irgendwann falsch. Bei einem Ziel von 0 ist die Bedingung schon am Anfang falsch, die Schleife läuft keinmal, und die Ausgabe lautet korrekt 0 Monate.',
      },
    },
    zusatzaufgabe: {
      titel: 'Schleife Schritt für Schritt',
      text: 'Schreib auf Papier eine Tabelle mit den Spalten `zaehler` und `summe`. Geh den Startcode Durchlauf für Durchlauf durch und trage die Werte ein. Erst dann ausführen und vergleichen.',
      start: { py: `zaehler = 1
summe = 0
while zaehler <= 4:
    summe = summe + zaehler
    zaehler = zaehler + 1
print(summe)` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie oft wird `Hallo` ausgegeben?', code: `i = 0
while i < 3:
    print("Hallo")
    i = i + 1`, sprache: 'py', optionen: ['2-mal', '3-mal', '4-mal', 'Endlos'], richtig: 1,
        erklaerung: '`i` nimmt die Werte 0, 1, 2 an – drei Durchläufe. Bei `i = 3` ist `i < 3` falsch, die Schleife endet.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum hört dieses Programm nie auf?', code: `n = 10
while n > 0:
    print(n)
n = n - 1`, sprache: 'py', optionen: ['`n` ist zu groß', 'Die letzte Zeile ist nicht eingerückt und gehört deshalb nicht zur Schleife', '`print` darf nicht in einer Schleife stehen', '`>` müsste `>=` sein'], richtig: 1,
        erklaerung: 'Nur eingerückte Zeilen gehören zur Schleife. `n = n - 1` würde erst **nach** der Schleife laufen – die nie endet, weil sich `n` darin nicht ändert.' },
      { typ: 'mc', frage: 'Was bewirkt `break` in einer Schleife?', optionen: ['Es pausiert das Programm', 'Es beendet die Schleife sofort', 'Es überspringt nur den aktuellen Durchlauf', 'Es startet die Schleife neu'], richtig: 1,
        erklaerung: '`break` verlässt die Schleife sofort. Den aktuellen Durchlauf überspringen würde `continue`.' },
      { typ: 'text', frage: 'Woran erkennst du beim Lesen einer `while`-Schleife, ob sie irgendwann endet?',
        muster: 'Ich schaue, welche Variable in der Bedingung steht, und suche im eingerückten Block die Stelle, an der sie sich ändert. Dann prüfe ich, ob die Änderung in die richtige Richtung geht – ob die Bedingung dadurch also irgendwann falsch wird. Fehlt die Änderung, steht sie außerhalb des Blocks oder geht sie in die falsche Richtung, entsteht eine Endlosschleife. Alternativ endet eine Schleife über ein erreichbares `break`.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine `while`-Schleife, die die Zahlen 1 bis 5 ausgibt (Startwert `i = 1`).', sprache: 'py', pruefen: ['i\\s*=\\s*1', 'while\\s+i\\s*(<=\\s*5|<\\s*6)\\s*:', 'print\\(\\s*i\\s*\\)', 'i\\s*(=\\s*i\\s*\\+\\s*1|\\+=\\s*1)'], muster: `i = 1
while i <= 5:
    print(i)
    i = i + 1`,
        erklaerung: 'Start bei 1, Bedingung bis einschließlich 5, Ausgabe und Erhöhung im eingerückten Block.', tipp: 'Startwert, Bedingung, Ausgabe und Erhöhung – die letzten beiden eingerückt.' },
    ],
    abschluss: {
      gelernt: ['`while` wiederholt einen Block, solange die Bedingung wahr ist.', 'Die Variable der Bedingung muss sich im Block ändern – sonst Endlosschleife.', '`break` beendet eine Schleife sofort, `continue` überspringt einen Durchlauf.', 'Grenzfälle prüfen: Was passiert, wenn die Bedingung schon am Anfang falsch ist?'],
      begriffe: [
        { begriff: 'Schleife', erklaerung: 'Ein Block, der mehrfach ausgeführt wird.' },
        { begriff: 'while', erklaerung: 'Schleife, die läuft, solange eine Bedingung wahr ist.' },
        { begriff: 'Endlosschleife', erklaerung: 'Schleife, deren Bedingung nie falsch wird.' },
        { begriff: 'break', erklaerung: 'Beendet die Schleife sofort.' },
        { begriff: 'continue', erklaerung: 'Springt zum nächsten Durchlauf.' },
        { begriff: 'Zählervariable', erklaerung: 'Variable, die in jedem Durchlauf hoch- oder heruntergezählt wird.' },
      ],
      wiederholen: ['Für eine fremde while-Schleife vorhersagen, wie oft sie läuft.'],
      bonus: 'Was passiert beim Sparplan mit der Sparrate `0`? Probiere es aus. Ergänze dann vor der Schleife eine Prüfung, die bei einer Sparrate von 0 oder weniger die Meldung `Mit dieser Sparrate erreichst du das Ziel nie.` ausgibt und die Schleife gar nicht erst startet.',
      vorschau: 'In **Python 8** lernst du die zweite Schleife kennen: `for` mit `range()`. Sie ist ideal, wenn du schon vorher weißt, wie oft etwas wiederholt werden soll.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 8
  {
    id: 'py08', nr: 8, phase: 101, track: 'python', dauer: 35,
    titel: 'Schleifen mit for und range()',
    ziel: 'Du wiederholst Anweisungen mit `for` und `range()`, steuerst Start, Ende und Schrittweite und bildest Summen in einer Schleife.',
    warum: '`for`-Schleifen sind die häufigste Schleife in Python: für Tabellen, Listen, Zeilen einer Datei, Pixel eines Bildes. Sie sind kürzer und sicherer als `while`, weil du die Zählervariable nicht selbst verwalten musst – Endlosschleifen sind damit praktisch ausgeschlossen.',
    bezug: 'In Python 7 hast du mit `while` und einem Zähler wiederholt. `for` erledigt das Zählen für dich.',
    erklaerung: [
      {
        titel: 'for mit range()',
        text: '`for i in range(5):` lässt den Block 5-mal laufen. Die Variable `i` bekommt nacheinander die Werte **0, 1, 2, 3, 4**.\n\n`range()` gibt es in drei Formen:\n\n- `range(stopp)` – von 0 bis **vor** `stopp`\n- `range(start, stopp)` – von `start` bis **vor** `stopp`\n- `range(start, stopp, schritt)` – mit eigener Schrittweite, auch rückwärts: `range(10, 0, -1)`',
        code: `for i in range(1, 4):
    print("Runde", i)`,
        sprache: 'py',
        codeTitel: 'Ausgabe: Runde 1 · Runde 2 · Runde 3',
        achtung: 'Die obere Grenze ist **nicht** enthalten. `range(1, 10)` endet bei 9. Für 1 bis 10 brauchst du `range(1, 11)`.',
        analogie: '`range(1, 11)` ist wie eine **Startnummernliste** von 1 bis 10. Die `for`-Schleife ruft jede Nummer einmal auf – du musst nicht mitzählen.',
      },
      {
        titel: 'Summen bilden',
        text: 'Ein sehr häufiges Muster: Vor der Schleife eine Variable mit 0 anlegen, in der Schleife jeden Wert dazuzählen, nach der Schleife das Ergebnis ausgeben.',
        code: `summe = 0
for zahl in range(1, 101):
    summe = summe + zahl
print(summe)   # 5050`,
        sprache: 'py',
      },
      {
        titel: 'for oder while?',
        text: '- **`for`**, wenn die Anzahl der Durchläufe vorher feststeht: zehnmal, jede Zahl von 1 bis 100, jedes Element einer Liste (Python 9).\n- **`while`**, wenn es von etwas abhängt, das sich erst unterwegs ergibt: bis das Ziel erreicht ist, bis die Eingabe stimmt.',
      },
    ],
    andersErklaert: 'Stell dir einen **Stempel** vor, mit dem du nummerierte Eintrittskarten stempelst:\n\n`for nummer in range(1, 6):` heißt: „Nimm die Karten 1, 2, 3, 4, 5 – und mach mit jeder Karte das, was eingerückt darunter steht."\n\nDu musst dir nicht merken, bei welcher Karte du bist, und kannst auch nicht aus Versehen ewig weiterstempeln: Nach Karte 5 ist Schluss. Das ist der große Vorteil gegenüber `while`.',
    beispiele: [
      {
        titel: 'range() in drei Varianten',
        sprache: 'py',
        code: `for i in range(4):
    print("A", i)

for i in range(2, 5):
    print("B", i)

for i in range(10, 0, -3):
    print("C", i)`,
        zeilen: {
          1: '0, 1, 2, 3 – vier Durchläufe, die 4 selbst ist nicht dabei.',
          4: 'Von 2 bis vor 5: 2, 3, 4.',
          7: 'Rückwärts in Dreierschritten: 10, 7, 4, 1.',
        },
        variante: {
          titel: 'Variante: eine Zahl zu kurz',
          code: `for i in range(4):
    print("A", i)

for i in range(2, 4):
    print("B", i)

for i in range(10, 0, -3):
    print("C", i)`,
          erklaerung: 'Mit `range(2, 4)` fehlt die 4 – genau der „eins zu wenig"-Fehler, den man am häufigsten macht. Programmierer nennen ihn *Off-by-one-Fehler*.',
        },
        fehler: [
          { titel: 'Doppelpunkt vergessen', code: `for i in range(5)
    print(i)`, erklaerung: 'Wie bei `if` und `while` braucht auch `for` einen Doppelpunkt am Zeilenende: `SyntaxError: expected \':\'`.' },
        ],
      },
      {
        titel: 'Ein kleines Muster',
        sprache: 'py',
        code: `for zeile in range(1, 6):
    print("*" * zeile)`,
        zeilen: {
          1: 'Fünf Durchläufe mit `zeile` = 1 bis 5.',
          2: 'Ein Text mal eine Zahl wiederholt den Text: `"*" * 3` ist `***`. So entsteht eine Treppe.',
        },
      },
    ],
    aufgabe: {
      titel: 'Die Einmaleins-Reihe',
      dateien: ['py'],
      stdin: '7',
      text: 'Schreibe ein Programm, das eine Zahl einliest und ihre Einmaleins-Reihe von 1 bis 10 ausgibt – eine Zeile pro Rechnung, z. B. `3 x 7 = 21`. Zum Schluss gibt es die **Summe** aller zehn Ergebnisse aus: `Summe: 385`.',
      anforderungen: [
        'Eine `for`-Schleife mit `range()`.',
        'Genau zehn Zeilen im Format `i x zahl = ergebnis`, von `1 x …` bis `10 x …`.',
        'Die Summe wird in der Schleife gebildet und danach als `Summe: …` ausgegeben.',
      ],
      erlaubt: ['`input()`, `int()`', '`for`, `range()`', 'Variablen, Rechnen, f-Strings'],
      start: { py: `zahl = int(input("Zahl: "))
summe = 0

# Schreibe hier die for-Schleife
` },
      checks: [
        { typ: 'pySrc', muster: 'for\\s+\\w+\\s+in\\s+range\\(', label: 'Verwendet `for` mit `range()`' },
        { typ: 'pyAusgabe', eingabe: '7', erwartet: '^1 x 7 = 7\\s*$', label: 'Erste Zeile `1 x 7 = 7`' },
        { typ: 'pyAusgabe', eingabe: '7', erwartet: '^10 x 7 = 70\\s*$', label: 'Letzte Zeile `10 x 7 = 70` (die 10 ist dabei)' },
        { typ: 'pyAusgabe', eingabe: '7', erwartet: '^(0|11) x', nicht: true, label: 'Keine Zeile mit `0 x` oder `11 x`' },
        { typ: 'pyAusgabe', eingabe: '7', erwartet: '^Summe: 385\\s*$', label: 'Bei 7: `Summe: 385`' },
        { typ: 'pyAusgabe', eingabe: '3', erwartet: '^Summe: 165\\s*$', label: 'Bei 3: `Summe: 165`' },
      ],
      hilfen: [
        'Welche Zahlen soll die Schleife durchlaufen? Achte darauf, dass `range()` die obere Grenze nicht mitnimmt. Und wo muss die Summe stehen, damit sie nur einmal ausgegeben wird?',
        '`for i in range(1, 11):` durchläuft 1 bis 10. Im Block: `ergebnis = i * zahl`, Ausgabe mit f-String, `summe = summe + ergebnis`. Die Zeile mit der Summe steht **nach** der Schleife, nicht eingerückt.',
        { text: 'Skelett:', code: `for i in range(___, ___):
    ergebnis = ___ * ___
    print(f"{i} x {zahl} = {___}")
    summe = summe + ___

print(f"Summe: {___}")` },
        { text: 'Ein vergleichbares Programm – **Quadratzahlen**:', code: `n = int(input("Bis wohin? "))
summe = 0
for k in range(1, n + 1):
    quadrat = k * k
    print(f"{k}² = {quadrat}")
    summe = summe + quadrat
print(f"Summe der Quadrate: {summe}")`, erklaerung: '`range(1, n + 1)` schließt `n` ein. In jedem Durchlauf wird gerechnet, ausgegeben und aufsummiert; die Summe steht nach der Schleife.' },
      ],
      loesung: {
        py: `zahl = int(input("Zahl: "))
summe = 0

for i in range(1, 11):
    ergebnis = i * zahl
    print(f"{i} x {zahl} = {ergebnis}")
    summe = summe + ergebnis

print(f"Summe: {summe}")`,
        erklaerung: '`range(1, 11)` liefert 1 bis 10 – die 11 ist nicht mehr dabei. Jeder Durchlauf rechnet, gibt aus und addiert zur Summe. Weil die letzte Zeile nicht eingerückt ist, erscheint die Summe nur einmal am Ende.',
      },
    },
    zusatzaufgabe: {
      titel: 'Was liefert range()?',
      text: 'Mit `list(range(…))` siehst du alle Zahlen auf einmal. Sag für jede Zeile im Startcode die Ausgabe voraus, führe dann aus und vergleiche.',
      start: { py: `print(list(range(5)))
print(list(range(1, 5)))
print(list(range(0, 10, 2)))
print(list(range(5, 0, -1)))` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Welche Zahlen gibt dieses Programm aus?', code: `for i in range(2, 6):
    print(i)`, sprache: 'py', optionen: ['2, 3, 4, 5, 6', '2, 3, 4, 5', '3, 4, 5', '2, 4, 6'], richtig: 1,
        erklaerung: 'Start 2, Ende **vor** 6: 2, 3, 4, 5.' },
      { typ: 'mc', frage: 'Wie gibst du die Zahlen 10, 8, 6, 4, 2 aus?', optionen: ['`range(10, 2, -2)`', '`range(10, 0, -2)`', '`range(2, 10, 2)`', '`range(10, 1, 2)`'], richtig: 1,
        erklaerung: 'Rückwärts mit Schritt -2. Das Ende 0 ist nicht enthalten, also hört es bei 2 auf. Mit Ende 2 würde die 2 fehlen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Die Summe soll nur einmal ausgegeben werden, erscheint aber zehnmal. Warum?', code: `summe = 0
for i in range(1, 11):
    summe = summe + i
    print("Summe:", summe)`, sprache: 'py', optionen: ['`range` ist falsch', 'Das `print` ist eingerückt und steht deshalb in der Schleife', '`summe` muss 1 sein', 'Es fehlt `break`'], richtig: 1,
        erklaerung: 'Eingerückte Zeilen gehören zur Schleife und laufen in jedem Durchlauf. Die Ausgabe gehört nach der Schleife – ohne Einrückung.' },
      { typ: 'text', frage: 'Wann nimmst du eine `for`-Schleife und wann eine `while`-Schleife? Nenne je ein Beispiel.',
        muster: '`for`, wenn die Anzahl der Durchläufe vorher feststeht – zum Beispiel „gib die Zahlen 1 bis 10 aus" oder „mach etwas mit jedem Element einer Liste". `while`, wenn es von einer Bedingung abhängt, die sich erst während des Programms ergibt – zum Beispiel „frage so lange nach, bis die Eingabe gültig ist" oder „spare, bis das Ziel erreicht ist".' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine `for`-Schleife, die die Zahlen **1 bis 5** ausgibt.', sprache: 'py', pruefen: ['for\\s+(\\w+)\\s+in\\s+range\\(\\s*1\\s*,\\s*6\\s*\\)\\s*:', 'print\\('], muster: `for i in range(1, 6):
    print(i)`,
        erklaerung: '`range(1, 6)` – die 6 ist nicht mehr dabei, also endet es bei 5.', tipp: 'Die obere Grenze von range() ist nicht enthalten.' },
    ],
    abschluss: {
      gelernt: ['`for i in range(…)` wiederholt einen Block eine feste Anzahl von Malen.', '`range(start, stopp, schritt)` – die obere Grenze ist nicht enthalten.', 'Summen: vor der Schleife 0, in der Schleife addieren, danach ausgeben.', '`for` bei fester Anzahl, `while` bei offener Bedingung.'],
      begriffe: [
        { begriff: 'for', erklaerung: 'Schleife über eine Folge von Werten.' },
        { begriff: 'range()', erklaerung: 'Erzeugt eine Zahlenfolge; die obere Grenze ist nicht enthalten.' },
        { begriff: 'Schrittweite', erklaerung: 'Dritter Wert von range(), auch negativ möglich.' },
        { begriff: 'Off-by-one-Fehler', erklaerung: 'Eins zu viel oder zu wenig, meist an einer Grenze.' },
        { begriff: 'Akkumulator', erklaerung: 'Variable, in der ein Ergebnis Schritt für Schritt gesammelt wird (z. B. eine Summe).' },
      ],
      wiederholen: ['`range()` mit drei Werten vorhersagen.', 'Das Summen-Muster ohne Vorlage schreiben.'],
      bonus: 'Schreibe mit **zwei verschachtelten** `for`-Schleifen das komplette kleine Einmaleins als Tabelle (1 bis 10 mal 1 bis 10). Tipp: Mit `print(wert, end=" ")` bleibt die Ausgabe in derselben Zeile; ein leeres `print()` beginnt eine neue Zeile.',
      vorschau: 'In **Python 9** beginnt Phase 2: **Listen**. Mit ihnen speicherst du viele Werte unter einem Namen – und `for` durchläuft sie Element für Element.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 9
  {
    id: 'py09', nr: 9, phase: 102, track: 'python', dauer: 35,
    titel: 'Listen',
    ziel: 'Du speicherst mehrere Werte in einer **Liste**, greifst über den Index darauf zu (auch von hinten mit negativen Zahlen), ermittelst die Länge mit `len()`, prüfst mit `in`, ob etwas enthalten ist, und durchläufst Listen mit `for`.',
    warum: 'Fast jede Anwendung verwaltet Sammlungen: Nachrichten, Produkte, Aufgaben, Highscores. Listen sind die einfachste und wichtigste Datenstruktur in Python – und das Prinzip „Zählen ab 0" begegnet dir in nahezu jeder Programmiersprache.',
    bezug: 'Mit `for` aus Python 8 hast du Zahlenfolgen durchlaufen. Jetzt durchläufst du eigene Sammlungen von Werten.',
    erklaerung: [
      {
        titel: 'Eine Liste anlegen',
        text: 'Eine Liste steht in **eckigen Klammern**, die Werte sind durch Kommas getrennt. Sie kann beliebige Werte enthalten – auch gemischt.',
        code: `planeten = ["Merkur", "Venus", "Erde", "Mars"]
punkte = [12, 7, 30]
leer = []`,
        sprache: 'py',
        analogie: 'Eine Liste ist wie ein **Regal mit nummerierten Fächern**. Wichtig: Das erste Fach hat die Nummer **0**.',
      },
      {
        titel: 'Zugriff über den Index',
        text: 'Mit `liste[nummer]` holst du ein Element heraus. Die Nummer heißt **Index** und beginnt bei **0**:\n\n- `planeten[0]` → `"Merkur"`\n- `planeten[2]` → `"Erde"`\n- `planeten[-1]` → das **letzte** Element, `"Mars"`\n- `planeten[-2]` → das vorletzte\n\n`len(planeten)` liefert die Anzahl der Elemente – hier 4. Der letzte gültige Index ist deshalb `len(planeten) - 1`, also 3.',
        achtung: '`planeten[4]` gibt es nicht – die Liste hat nur die Indizes 0 bis 3: `IndexError: list index out of range`.',
      },
      {
        titel: 'Listen durchlaufen und durchsuchen',
        text: 'Mit `for element in liste:` bekommst du jedes Element der Reihe nach – ganz ohne Index.\n\nMit `wert in liste` prüfst du, ob ein Wert enthalten ist. Das Ergebnis ist `True` oder `False` – perfekt für eine Bedingung.',
        code: `for planet in planeten:
    print("Hallo", planet)

if "Erde" in planeten:
    print("Unsere Heimat ist dabei.")`,
        sprache: 'py',
      },
    ],
    andersErklaert: 'Denk an einen **Zug mit Waggons**:\n\n- Die Liste ist der ganze Zug.\n- Jeder Waggon hat eine Nummer – die Lok zählt aber als Waggon **0**.\n- `zug[0]` ist der erste Waggon, `zug[-1]` der letzte, egal wie lang der Zug ist.\n- `len(zug)` zählt die Waggons.\n- `for waggon in zug:` ist ein Schaffner, der durch den ganzen Zug läuft und jeden Waggon einmal besucht.\n- Und wer nach Waggon 12 fragt, obwohl der Zug nur 8 hat, bekommt einen `IndexError`.',
    beispiele: [
      {
        titel: 'Zugriff, Länge, Durchlauf',
        sprache: 'py',
        code: `farben = ["rot", "grün", "blau", "gelb"]
print(farben[0])
print(farben[-1])
print(len(farben))
for farbe in farben:
    print("-", farbe)
print("lila" in farben)`,
        zeilen: {
          1: 'Eine Liste mit vier Texten.',
          2: 'Index 0: das **erste** Element, `rot`.',
          3: 'Index -1: das **letzte** Element, `gelb`.',
          4: 'Anzahl der Elemente: `4`.',
          5: 'Die Schleife besucht jedes Element einmal; `farbe` enthält jeweils den aktuellen Wert.',
          7: '`in` prüft, ob ein Wert enthalten ist: `False`.',
        },
        variante: {
          titel: 'Variante: Index zu groß',
          code: `farben = ["rot", "grün", "blau", "gelb"]
print(farben[0])
print(farben[4])
print(len(farben))
for farbe in farben:
    print("-", farbe)
print("lila" in farben)`,
          erklaerung: '`farben[4]` gibt es nicht – vier Elemente haben die Indizes 0 bis 3. Python bricht in Zeile 3 mit `IndexError` ab. Der häufigste Denkfehler: „Vier Elemente, also ist das vierte bei Index 4."',
        },
        fehler: [
          { titel: 'Runde statt eckige Klammern', code: `planeten = ("Erde", "Mars")
planeten.append("Venus")`, erklaerung: 'Mit runden Klammern entsteht ein *Tupel* (Python 11). Tupel kann man nicht verändern: `AttributeError`. Listen brauchen eckige Klammern.' },
        ],
      },
      {
        titel: 'Mit Nummer ausgeben',
        sprache: 'py',
        code: `einkauf = ["Brot", "Milch", "Äpfel"]
nummer = 1
for artikel in einkauf:
    print(f"{nummer}. {artikel}")
    nummer = nummer + 1`,
        zeilen: {
          2: 'Eine eigene Zählervariable für die Nummerierung, beginnend bei 1 – für Menschen zählt man ab 1.',
          4: 'Ausgabe: `1. Brot`, `2. Milch`, `3. Äpfel`.',
          5: 'Nach jedem Element wird die Nummer erhöht.',
        },
      },
    ],
    aufgabe: {
      titel: 'Der Planeten-Katalog',
      dateien: ['py'],
      stdin: 'Erde',
      text: 'Die Liste `planeten` ist schon vorbereitet. Schreibe ein Programm, das Folgendes ausgibt:\n\n1. `Erster: Merkur` – über den Index\n2. `Letzter: Neptun` – mit einem **negativen** Index\n3. `Anzahl: 8` – mit `len()`\n4. alle Planeten nummeriert: `1. Merkur` bis `8. Neptun`\n5. Danach fragt es nach einem Namen und antwortet `Ja, Erde ist ein Planet.` oder `Nein, Pluto ist kein Planet.`',
      anforderungen: [
        'Erster und letzter Planet über Indizes, der letzte mit `planeten[-1]`.',
        'Die Anzahl mit `len(planeten)` – nicht als feste Zahl.',
        'Die nummerierte Liste mit einer `for`-Schleife.',
        'Die Prüfung des eingegebenen Namens mit `in`.',
      ],
      erlaubt: ['Listen, Index, negative Indizes', '`len()`, `in`, `for`', '`input()`, `if`/`else`, f-Strings'],
      start: { py: `planeten = ["Merkur", "Venus", "Erde", "Mars", "Jupiter", "Saturn", "Uranus", "Neptun"]

# Gib hier Erster, Letzter, Anzahl und die nummerierte Liste aus

# Frage dann nach einem Namen und prüfe, ob er in der Liste steht
` },
      checks: [
        { typ: 'pySrc', muster: 'planeten\\[\\s*-1\\s*\\]', label: 'Der letzte Planet wird mit `planeten[-1]` geholt' },
        { typ: 'pySrc', muster: 'len\\(\\s*planeten\\s*\\)', label: 'Die Anzahl wird mit `len(planeten)` ermittelt' },
        { typ: 'pySrc', muster: 'for\\s+\\w+\\s+in\\s+planeten\\s*:', label: 'Eine `for`-Schleife über `planeten`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^Erster: Merkur\\s*$', label: 'Ausgabe `Erster: Merkur`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^Letzter: Neptun\\s*$', label: 'Ausgabe `Letzter: Neptun`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^Anzahl: 8\\s*$', label: 'Ausgabe `Anzahl: 8`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^1\\. Merkur\\s*$[\\s\\S]*^3\\. Erde\\s*$[\\s\\S]*^8\\. Neptun\\s*$', label: 'Nummerierte Liste von `1. Merkur` bis `8. Neptun`' },
        { typ: 'pyAusgabe', eingabe: 'Erde', erwartet: '^Ja, Erde ist ein Planet\\.\\s*$', label: 'Bei `Erde`: `Ja, Erde ist ein Planet.`' },
        { typ: 'pyAusgabe', eingabe: 'Pluto', erwartet: '^Nein, Pluto ist kein Planet\\.\\s*$', label: 'Bei `Pluto`: `Nein, Pluto ist kein Planet.`' },
      ],
      hilfen: [
        'Geh die fünf Ausgaben einzeln an. Welche brauchen einen Index, welche eine Funktion, welche eine Schleife und welche eine Bedingung?',
        'Erster: `planeten[0]`, letzter: `planeten[-1]`, Anzahl: `len(planeten)`. Für die Nummerierung eine Zählervariable `nummer = 1` vor der Schleife und `nummer = nummer + 1` in der Schleife. Für die Prüfung: `if name in planeten:`.',
        { text: 'Skelett:', code: `print("Erster:", planeten[___])
print("Letzter:", planeten[___])
print("Anzahl:", ___(planeten))

nummer = 1
for planet in ___:
    print(f"{nummer}. {___}")
    nummer = ___ + 1

name = input("Welcher Planet? ")
if name ___ planeten:
    print(f"Ja, {name} ist ein Planet.")
else:
    print(f"Nein, {name} ist kein Planet.")` },
        { text: 'Ein vergleichbares Programm – eine **Playlist**:', code: `songs = ["Intro", "Sonnenlied", "Nachtfahrt", "Outro"]
print("Erster Song:", songs[0])
print("Letzter Song:", songs[-1])
print("Songs:", len(songs))
platz = 1
for song in songs:
    print(f"{platz}. {song}")
    platz = platz + 1
wunsch = input("Welcher Song? ")
if wunsch in songs:
    print("Läuft gleich!")
else:
    print("Nicht in der Playlist.")`, erklaerung: 'Index 0 und -1 holen den ersten und letzten Eintrag, `len()` zählt. Die Schleife nummeriert mit einer eigenen Zählervariable, und `in` prüft die Eingabe.' },
      ],
      loesung: {
        py: `planeten = ["Merkur", "Venus", "Erde", "Mars", "Jupiter", "Saturn", "Uranus", "Neptun"]

print("Erster:", planeten[0])
print("Letzter:", planeten[-1])
print("Anzahl:", len(planeten))

nummer = 1
for planet in planeten:
    print(f"{nummer}. {planet}")
    nummer = nummer + 1

name = input("Welcher Planet? ")
if name in planeten:
    print(f"Ja, {name} ist ein Planet.")
else:
    print(f"Nein, {name} ist kein Planet.")`,
        erklaerung: '`planeten[-1]` funktioniert unabhängig von der Länge der Liste – kommt ein Planet dazu, stimmt die Ausgabe weiterhin. Dasselbe gilt für `len()`. Die Schleife braucht keinen Index, weil `for` die Elemente direkt liefert; die Nummer für Menschen zählt eine eigene Variable ab 1.',
      },
    },
    zusatzaufgabe: {
      titel: 'Index-Training',
      text: 'Sag für jede Zeile **vorher** voraus, was herauskommt. Eine Zeile erzeugt absichtlich einen Fehler – welche, und warum?',
      start: { py: `tage = ["Mo", "Di", "Mi", "Do", "Fr"]
print(tage[1])
print(tage[-2])
print(len(tage))
print(tage[len(tage) - 1])
print(tage[5])` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt `print(zahlen[2])` aus?', code: `zahlen = [10, 20, 30, 40]`, sprache: 'py', optionen: ['`20`', '`30`', '`40`', '`IndexError`'], richtig: 1,
        erklaerung: 'Gezählt wird ab 0: Index 0 ist 10, Index 1 ist 20, Index 2 ist 30.' },
      { typ: 'mc', frage: 'Wie bekommst du das **letzte** Element einer Liste, egal wie lang sie ist?', optionen: ['`liste[len(liste)]`', '`liste[-1]`', '`liste[last]`', '`liste[0]`'], richtig: 1,
        erklaerung: '`liste[-1]` ist immer das letzte Element. `liste[len(liste)]` ist um eins zu groß und ergibt einen `IndexError`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `tiere = ["Hund", "Katze", "Maus"]
print("katze" in tiere)`, sprache: 'py', optionen: ['`True`', '`False`', '`Katze`', '`1`'], richtig: 1,
        erklaerung: '`in` vergleicht genau – auch die Groß- und Kleinschreibung. `"katze"` ist nicht dasselbe wie `"Katze"`.' },
      { typ: 'text', frage: 'Warum ist `print("Anzahl:", len(planeten))` besser als `print("Anzahl: 8")`?',
        muster: 'Weil `len()` die Anzahl jedes Mal neu aus der Liste ermittelt. Ändert sich die Liste – kommt ein Element dazu oder fällt eins weg –, stimmt die Ausgabe automatisch. Eine fest eingetippte 8 wäre dann falsch, und solche Fehler fallen oft lange nicht auf. Man sagt: Keine Werte „hart codieren", die sich aus den Daten ergeben.' },
      { typ: 'code', art: 'Praxis', frage: 'Lege eine Liste `farben` mit den drei Texten `rot`, `grün` und `blau` an.', sprache: 'py', pruefen: ['farben\\s*=\\s*\\[\\s*["\']rot["\']\\s*,\\s*["\']grün["\']\\s*,\\s*["\']blau["\']\\s*\\]'], muster: 'farben = ["rot", "grün", "blau"]',
        erklaerung: 'Eckige Klammern, Werte durch Kommas getrennt, Texte in Anführungszeichen.', tipp: 'Eckige Klammern und Kommas.' },
    ],
    abschluss: {
      gelernt: ['Listen stehen in eckigen Klammern und speichern viele Werte.', 'Der Index beginnt bei 0; `liste[-1]` ist das letzte Element.', '`len()` liefert die Anzahl, `in` prüft, ob ein Wert enthalten ist.', '`for element in liste:` besucht jedes Element.'],
      begriffe: [
        { begriff: 'Liste', erklaerung: 'Geordnete Sammlung von Werten in eckigen Klammern.' },
        { begriff: 'Index', erklaerung: 'Position eines Elements, beginnend bei 0.' },
        { begriff: 'Negativer Index', erklaerung: 'Zählt von hinten: -1 ist das letzte Element.' },
        { begriff: 'len()', erklaerung: 'Anzahl der Elemente.' },
        { begriff: 'in', erklaerung: 'Prüft, ob ein Wert enthalten ist.' },
        { begriff: 'IndexError', erklaerung: 'Zugriff auf eine Position, die es nicht gibt.' },
      ],
      wiederholen: ['Den letzten gültigen Index einer Liste bestimmen.', 'Eine Liste nummeriert ausgeben.'],
      bonus: 'Python kann das Nummerieren auch selbst: `for nummer, planet in enumerate(planeten, start=1):`. Schreibe die Planetenliste damit um. Finde außerdem heraus, was `planeten.index("Mars")` liefert.',
      vorschau: 'In **Python 10** veränderst du Listen: Elemente hinzufügen, entfernen, sortieren – und mit *Slicing* Teilstücke herausschneiden.',
    },
  },

  // ───────────────────────────────────────────────────────────── Python 10
  {
    id: 'py10', nr: 10, phase: 102, track: 'python', dauer: 40,
    titel: 'Listen verändern',
    ziel: 'Du veränderst Listen mit `append()`, `insert()`, `remove()` und `pop()`, sortierst sie mit `sort()` und `sorted()`, schneidest mit *Slicing* Teilstücke heraus und berechnest Summe und Durchschnitt mit `sum()` und `len()`.',
    warum: 'Daten sind selten fest: Neue Einträge kommen dazu, alte fallen weg, Ranglisten werden neu sortiert. Genau das passiert in jeder Aufgabenliste, jedem Warenkorb und jeder Bestenliste – und die Unterscheidung „Liste wird verändert" oder „neue Liste wird erzeugt" verhindert viele schwer zu findende Fehler.',
    bezug: 'In Python 9 hast du Listen gelesen. Jetzt schreibst du hinein – und kombinierst das mit Schleifen und `input()`.',
    erklaerung: [
      {
        titel: 'Hinzufügen und entfernen',
        text: '- `liste.append(wert)` – hängt einen Wert **ans Ende** an\n- `liste.insert(index, wert)` – fügt an einer bestimmten Stelle ein\n- `liste.remove(wert)` – entfernt das **erste** Element mit diesem Wert\n- `liste.pop()` – entfernt das **letzte** Element und gibt es zurück; `liste.pop(0)` das erste\n\nDiese Befehle heißen **Methoden**: Funktionen, die zu einem Wert gehören. Man ruft sie mit einem Punkt auf.',
        code: `aufgaben = ["Einkaufen"]
aufgaben.append("Lernen")
aufgaben.insert(0, "Aufstehen")
erledigt = aufgaben.pop(0)
print(aufgaben)   # ['Einkaufen', 'Lernen']
print(erledigt)   # Aufstehen`,
        sprache: 'py',
        analogie: '`append` ist wie sich **hinten** in einer Warteschlange anstellen, `insert` wie sich **vordrängeln**, `pop(0)` wie „der Nächste, bitte!".',
      },
      {
        titel: 'Sortieren: sort() oder sorted()?',
        text: '- `liste.sort()` sortiert die Liste **selbst** – die ursprüngliche Reihenfolge ist danach weg. Rückgabewert: `None`.\n- `sorted(liste)` liefert eine **neue**, sortierte Liste. Die ursprüngliche bleibt unverändert.\n\nAbsteigend sortierst du mit `reverse=True`: `liste.sort(reverse=True)`.',
        achtung: '`liste = liste.sort()` ist ein klassischer Fehler: `sort()` gibt `None` zurück – danach ist deine Liste weg und `liste` ist `None`.',
      },
      {
        titel: 'Slicing: Teilstücke herausschneiden',
        text: '`liste[start:stopp]` liefert eine neue Liste mit den Elementen von `start` bis **vor** `stopp` – genau wie bei `range()`.\n\n- `liste[:3]` – die ersten drei\n- `liste[2:]` – ab Index 2 bis zum Ende\n- `liste[-2:]` – die letzten zwei',
        code: `zahlen = [10, 20, 30, 40, 50]
print(zahlen[:3])    # [10, 20, 30]
print(zahlen[1:4])   # [20, 30, 40]
print(zahlen[-2:])   # [40, 50]`,
        sprache: 'py',
      },
      {
        titel: 'Rechnen mit Listen',
        text: '`sum(liste)` addiert alle Zahlen, `min()` und `max()` finden den kleinsten und größten Wert. Den Durchschnitt berechnest du mit `sum(liste) / len(liste)`.',
      },
    ],
    andersErklaert: 'Stell dir eine **Bestenliste an der Wand** einer Bowlingbahn vor:\n\n- Ein neues Ergebnis wird **unten angehängt** (`append`).\n- Dann wird die Tafel **neu sortiert**, beste oben (`sort(reverse=True)`). Danach sieht die Tafel anders aus – die alte Reihenfolge ist weg.\n- Willst du die alte Tafel behalten, fotografierst du eine **sortierte Kopie** (`sorted()`).\n- Die „Top 3" sind einfach die obersten drei Zeilen (`[:3]`).',
    beispiele: [
      {
        titel: 'Eine Liste wächst und schrumpft',
        sprache: 'py',
        code: `korb = ["Brot", "Milch"]
korb.append("Käse")
korb.insert(1, "Butter")
korb.remove("Milch")
letztes = korb.pop()
print(korb)
print("Entfernt:", letztes)
print("Anzahl:", len(korb))`,
        zeilen: {
          2: '`append`: ans Ende → `["Brot", "Milch", "Käse"]`.',
          3: '`insert(1, …)`: an Index 1 → `["Brot", "Butter", "Milch", "Käse"]`.',
          4: '`remove`: entfernt den **Wert** `"Milch"`.',
          5: '`pop()`: entfernt das letzte Element (`"Käse"`) und gibt es zurück.',
          6: 'Ausgabe: `[\'Brot\', \'Butter\']`.',
        },
        variante: {
          titel: 'Variante: Wert entfernen, der nicht da ist',
          code: `korb = ["Brot", "Milch"]
korb.append("Käse")
korb.insert(1, "Butter")
korb.remove("Eier")
letztes = korb.pop()
print(korb)
print("Entfernt:", letztes)
print("Anzahl:", len(korb))`,
          erklaerung: '`remove("Eier")` scheitert mit `ValueError`, weil es keine Eier im Korb gibt. Vorher prüfen: `if "Eier" in korb: korb.remove("Eier")`.',
        },
        fehler: [
          { titel: 'Ergebnis von sort() zuweisen', code: `zahlen = [3, 1, 2]
zahlen = zahlen.sort()
print(zahlen)`, erklaerung: '`sort()` sortiert die Liste selbst und gibt `None` zurück. Ausgabe: `None` – die Liste ist verloren. Richtig: nur `zahlen.sort()`, oder `zahlen = sorted(zahlen)`.' },
        ],
      },
      {
        titel: 'Werte einsammeln mit einer Schleife',
        sprache: 'py',
        labor: { py: `temperaturen = []
for tag in range(3):
    wert = float(input(f"Temperatur Tag {tag + 1}: "))
    temperaturen.append(wert)
print("Alle Werte:", temperaturen)
print("Höchstwert:", max(temperaturen))
print(f"Durchschnitt: {sum(temperaturen) / len(temperaturen):.1f}")` },
        code: `temperaturen = []
for tag in range(3):
    wert = float(input(f"Temperatur Tag {tag + 1}: "))
    temperaturen.append(wert)
print("Alle Werte:", temperaturen)
print("Höchstwert:", max(temperaturen))
print(f"Durchschnitt: {sum(temperaturen) / len(temperaturen):.1f}")`,
        zeilen: {
          1: 'Eine **leere** Liste als Sammelbehälter.',
          3: 'Dreimal wird gefragt – im Labor trägst du drei Werte als drei Zeilen ein, z. B. `12.5`, `14` und `9`.',
          4: 'Jeder Wert wird hinten angehängt.',
          7: 'Durchschnitt = Summe geteilt durch Anzahl, mit einer Nachkommastelle.',
        },
      },
    ],
    aufgabe: {
      titel: 'Die Bestenliste',
      dateien: ['py'],
      stdin: '40\n90\n75\n60\n85',
      text: 'Ein Spiel hat fünf Runden. Lies die Punkte der fünf Runden ein, speichere sie in der Liste `punkte` und gib dann aus:\n\n- `Top 3: [90, 85, 75]` – die drei besten Ergebnisse\n- `Bester: 90`\n- `Durchschnitt: 70.00` – mit zwei Nachkommastellen',
      anforderungen: [
        'Eine leere Liste `punkte`, die in einer `for`-Schleife mit `append()` gefüllt wird (fünf `input()`-Aufrufe).',
        'Die Liste wird **absteigend** sortiert (beste zuerst).',
        'Die Top 3 mit **Slicing**.',
        'Der Durchschnitt mit `sum()` und `len()`, formatiert mit `:.2f`.',
      ],
      erlaubt: ['`append()`, `sort()`, `sorted()`', 'Slicing `[:3]`', '`sum()`, `len()`, `max()`', '`for`, `range()`, `input()`, f-Strings'],
      start: { py: `punkte = []

# 1. Lies fünf Ergebnisse ein und hänge sie an die Liste an

# 2. Sortiere absteigend

# 3. Gib Top 3, Bester und Durchschnitt aus
` },
      checks: [
        { typ: 'pySrc', muster: 'punkte\\.append\\(', label: 'Die Liste wird mit `append()` gefüllt' },
        { typ: 'pySrc', muster: '\\[\\s*0?\\s*:\\s*3\\s*\\]', label: 'Top 3 mit Slicing `[:3]`' },
        { typ: 'pyTest', eingabe: '40\n90\n75\n60\n85', test: 'assert punkte == [90, 85, 75, 60, 40], "punkte soll alle fünf Werte absteigend sortiert enthalten"', label: '`punkte` enthält alle fünf Werte, absteigend sortiert' },
        { typ: 'pyAusgabe', eingabe: '40\n90\n75\n60\n85', erwartet: '^Top 3: \\[90, 85, 75\\]\\s*$', label: 'Ausgabe `Top 3: [90, 85, 75]`' },
        { typ: 'pyAusgabe', eingabe: '40\n90\n75\n60\n85', erwartet: '^Bester: 90\\s*$', label: 'Ausgabe `Bester: 90`' },
        { typ: 'pyAusgabe', eingabe: '40\n90\n75\n60\n85', erwartet: '^Durchschnitt: 70\\.00\\s*$', label: 'Ausgabe `Durchschnitt: 70.00`' },
        { typ: 'pyAusgabe', eingabe: '1\n2\n3\n4\n6', erwartet: '^Top 3: \\[6, 4, 3\\][\\s\\S]*^Durchschnitt: 3\\.20\\s*$', label: 'Zweiter Testlauf (1, 2, 3, 4, 6): Top 3 `[6, 4, 3]`, Durchschnitt `3.20`' },
      ],
      hilfen: [
        'Drei Schritte: einsammeln, sortieren, auswerten. Wie oft muss gefragt werden – und welche Schleife passt, wenn die Anzahl feststeht?',
        'Einsammeln: `for runde in range(5):` mit `punkte.append(int(input(…)))`. Sortieren: `punkte.sort(reverse=True)`. Auswerten: `punkte[:3]`, `punkte[0]` und `sum(punkte) / len(punkte)` im f-String mit `:.2f`.',
        { text: 'Skelett:', code: `for runde in range(___):
    wert = int(input(f"Punkte Runde {runde + 1}: "))
    punkte.___(wert)

punkte.sort(reverse=___)
print("Top 3:", punkte[___])
print("Bester:", punkte[___])
print(f"Durchschnitt: {___(punkte) / ___(punkte):.2f}")` },
        { text: 'Ein vergleichbares Programm – **Laufzeiten** (kleiner ist besser):', code: `zeiten = []
for lauf in range(4):
    zeiten.append(float(input(f"Zeit Lauf {lauf + 1}: ")))
zeiten.sort()
print("Beste zwei:", zeiten[:2])
print(f"Schnitt: {sum(zeiten) / len(zeiten):.2f} s")`, erklaerung: 'Eingesammelt wird mit `append` in einer `for`-Schleife. Weil hier kleinere Zeiten besser sind, wird **aufsteigend** sortiert – ohne `reverse`. Slicing liefert die besten zwei, `sum()/len()` den Durchschnitt.' },
      ],
      loesung: {
        py: `punkte = []

for runde in range(5):
    wert = int(input(f"Punkte Runde {runde + 1}: "))
    punkte.append(wert)

punkte.sort(reverse=True)
print("Top 3:", punkte[:3])
print("Bester:", punkte[0])
print(f"Durchschnitt: {sum(punkte) / len(punkte):.2f}")`,
        erklaerung: 'Die Schleife sammelt fünf Werte in der Liste. `sort(reverse=True)` sortiert sie selbst absteigend – deshalb steht der beste Wert danach bei Index 0 und die Top 3 sind einfach `punkte[:3]`. `print()` zeigt eine Liste automatisch in eckigen Klammern an. Der Durchschnitt ist Summe durch Anzahl, auf zwei Stellen formatiert.',
      },
    },
    zusatzaufgabe: {
      titel: 'sort() oder sorted()?',
      text: 'Führe den Startcode aus. Erkläre in einem Kommentar, warum `original` nach `sorted()` unverändert ist, nach `sort()` aber nicht.',
      start: { py: `original = [5, 2, 8, 1]
kopie = sorted(original)
print("original:", original)
print("kopie:", kopie)
original.sort()
print("original nach sort():", original)` },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Was gibt dieses Programm aus?', code: `liste = [1, 2, 3]
liste.append(4)
liste.insert(0, 0)
print(liste)`, sprache: 'py', optionen: ['`[1, 2, 3, 4, 0]`', '`[0, 1, 2, 3, 4]`', '`[0, 2, 3, 4]`', '`[4, 1, 2, 3, 0]`'], richtig: 1,
        erklaerung: '`append(4)` hängt hinten an, `insert(0, 0)` fügt vorne (Index 0) ein.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum gibt dieses Programm `None` aus?', code: `zahlen = [3, 1, 2]
zahlen = zahlen.sort()
print(zahlen)`, sprache: 'py', optionen: ['`sort()` funktioniert nur mit Text', '`sort()` gibt `None` zurück – die Zuweisung überschreibt die Liste', 'Es fehlt `reverse=True`', '`print` kann keine Listen ausgeben'], richtig: 1,
        erklaerung: '`sort()` verändert die Liste selbst und liefert `None`. Entweder nur `zahlen.sort()` schreiben oder `zahlen = sorted(zahlen)`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was liefert `buchstaben[1:3]`?', code: `buchstaben = ["a", "b", "c", "d", "e"]`, sprache: 'py', optionen: ['`["a", "b", "c"]`', '`["b", "c"]`', '`["b", "c", "d"]`', '`"b"`'], richtig: 1,
        erklaerung: 'Von Index 1 bis **vor** Index 3: `"b"` und `"c"`.' },
      { typ: 'text', frage: 'Erkläre den Unterschied zwischen `liste.sort()` und `sorted(liste)` an einem eigenen Beispiel. Wann würdest du welches nehmen?',
        muster: '`liste.sort()` sortiert die vorhandene Liste selbst – die alte Reihenfolge ist danach weg, und der Rückgabewert ist `None`. `sorted(liste)` erzeugt eine neue sortierte Liste und lässt die ursprüngliche unverändert. `sort()` nehme ich, wenn ich die Originalreihenfolge nicht mehr brauche (z. B. Bestenliste neu sortieren). `sorted()` nehme ich, wenn ich die Originalreihenfolge behalten will (z. B. Eingaben in der eingegebenen Reihenfolge und zusätzlich sortiert anzeigen).' },
      { typ: 'code', art: 'Praxis', frage: 'Hänge die Zahl `42` an die Liste `zahlen` an.', sprache: 'py', pruefen: ['zahlen\\.append\\(\\s*42\\s*\\)'], muster: 'zahlen.append(42)',
        erklaerung: 'Methoden werden mit Punkt hinter dem Listennamen aufgerufen.', tipp: 'Die Methode zum Anhängen heißt append.' },
    ],
    abschluss: {
      gelernt: ['`append`, `insert`, `remove`, `pop` verändern eine Liste.', '`sort()` sortiert die Liste selbst (gibt `None` zurück), `sorted()` erzeugt eine neue.', 'Slicing `liste[start:stopp]` – das Ende ist nicht enthalten.', '`sum()`, `len()`, `max()`, `min()` werten Listen aus.'],
      begriffe: [
        { begriff: 'Methode', erklaerung: 'Funktion, die zu einem Wert gehört, Aufruf mit Punkt: `liste.append(…)`.' },
        { begriff: 'append()', erklaerung: 'Hängt ein Element ans Ende an.' },
        { begriff: 'pop()', erklaerung: 'Entfernt ein Element und gibt es zurück.' },
        { begriff: 'sort() / sorted()', erklaerung: 'Sortiert die Liste selbst / liefert eine neue sortierte Liste.' },
        { begriff: 'Slicing', erklaerung: 'Teilstück einer Liste mit `[start:stopp]`.' },
        { begriff: 'None', erklaerung: 'Der Wert „nichts" – z. B. Rückgabe von `sort()`.' },
      ],
      wiederholen: ['Den Fehler `liste = liste.sort()` erklären.', 'Top 3 einer Liste mit Slicing bestimmen.'],
      bonus: 'Erweitere die Bestenliste: Nach dem Einlesen sollen **doppelte** Ergebnisse entfernt werden, bevor die Top 3 bestimmt werden. Tipp: Prüfe vor `append`, ob der Wert schon `in punkte` ist. (In Python 13 lernst du mit `set()` noch einen kürzeren Weg.)',
      vorschau: 'In **Python 11** lernst du **Tupel** kennen – Listen, die man nicht verändern kann – und wie du Werte elegant auf mehrere Variablen verteilst.',
    },
  },
]);
