/* Phase 1 – HTML verstehen: Lektionen 1 bis 5
   Aufbau einer Lektion: siehe README.md, Abschnitt "Neue Lektionen ergänzen". */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Lektion 1
  {
    id: 'l01', nr: 1, phase: 1, dauer: 30,
    titel: 'Aufbau einer HTML-Datei',
    ziel: 'Du baust das Grundgerüst einer HTML-Datei selbst auf und verstehst, wofür jede Zeile da ist: `<!doctype html>`, `<html>`, `<head>` und `<body>`.',
    warum: 'Jede Webseite – von der kleinen Profilseite bis zur großen Web-App – beginnt mit genau diesem Gerüst. Wenn du es verstehst, erkennst du später sofort, ob eine Datei, die dir eine KI liefert, vollständig und sauber aufgebaut ist.',
    bezug: 'Vielleicht hast du `html`, `head` und `body` schon einmal in fremdem oder KI-generiertem Code gesehen. Heute klären wir, **warum** sie dort stehen und was passiert, wenn eines davon fehlt oder am falschen Platz steht.',
    erklaerung: [
      {
        titel: 'Was ist HTML überhaupt?',
        text: 'HTML steht für *HyperText Markup Language*. Es ist eine **Auszeichnungssprache**: Du rechnest nichts aus und triffst keine Entscheidungen, sondern du beschreibst, *was* etwas ist – „das ist eine Überschrift", „das ist ein Absatz", „das ist ein Bild".\n\nDer Browser liest deine Datei von oben nach unten und baut daraus die sichtbare Seite. Dieser Vorgang heißt **Rendern**.',
        analogie: 'HTML ist wie die Gliederung eines Dokuments in Word: Du legst fest, was Überschrift, Absatz oder Liste ist. Wie es aussieht (Farbe, Schrift, Abstände), kommt später mit CSS.',
      },
      {
        titel: 'Das Grundgerüst',
        text: 'Jede HTML-Datei besteht aus denselben vier Bausteinen:\n\n- `<!doctype html>` – sagt dem Browser: „Das ist modernes HTML." Ohne diese Zeile schaltet der Browser in einen alten Kompatibilitätsmodus (*Quirks Mode*), in dem manches CSS anders funktioniert.\n- `<html lang="de">` – das **Wurzelelement**. Alles andere steckt darin. `lang="de"` sagt, dass die Seite deutsch ist (wichtig für Vorlesesoftware und Silbentrennung).\n- `<head>` – der **Kopf**: Informationen *über* die Seite, die man nicht direkt sieht (Zeichensatz, Titel im Browser-Tab, später Links zu CSS-Dateien).\n- `<body>` – der **Körper**: alles, was auf der Seite sichtbar ist.',
        code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Mein Titel</title>
  </head>
  <body>
    Sichtbarer Inhalt
  </body>
</html>`,
        codeTitel: 'Das kleinste sinnvolle Grundgerüst',
        analogie: 'Wie ein Brief: Der **head** ist der Umschlag – Absender, Briefmarke, Infos für die Post. Der **body** ist der Brief selbst, den der Empfänger liest.',
      },
      {
        titel: 'Zwei Pflichtangaben im Kopf',
        text: '`<meta charset="utf-8">` legt den **Zeichensatz** fest. Ohne diese Zeile können Umlaute wie ä, ö, ü und das ß als seltsame Zeichen („Ã¤") erscheinen. Sie sollte die erste Zeile im `<head>` sein.\n\n`<title>` bestimmt den Text im Browser-Tab und in Lesezeichen. Er ist *nicht* die Überschrift auf der Seite – dafür gibt es `<h1>` im body.',
        achtung: 'Sichtbare Inhalte wie Überschriften oder Absätze gehören **nie** in den `<head>`. Der Browser „repariert" das zwar oft stillschweigend, aber genau solche versteckten Reparaturen machen Fehler später schwer zu finden.',
      },
      {
        titel: 'Warum Einrückung?',
        text: 'Dem Browser sind Leerzeichen und Einrückungen egal. Für **Menschen** sind sie entscheidend: Wenn jedes Element, das in einem anderen steckt, zwei Leerzeichen weiter eingerückt ist, siehst du die Struktur auf einen Blick. Bei Fehlersuchen sparst du dir damit viel Zeit.',
      },
    ],
    andersErklaert: 'Stell dir die HTML-Datei als **Haus** vor:\n\n- `<!doctype html>` ist das Schild am Grundstück: „Neubau nach aktueller Bauordnung".\n- `<html>` ist das ganze Haus.\n- `<head>` ist der Technikraum im Keller: Strom, Heizung, Hausnummer. Wichtig, aber Besucher sehen ihn nicht.\n- `<body>` sind die Wohnräume: alles, was Besucher sehen.\n\nEin Sofa (sichtbarer Inhalt) gehört nicht in den Technikraum – also gehören `<h1>` und `<p>` nicht in den `<head>`.',
    beispiele: [
      {
        titel: 'Vollständige, kleine Webseite',
        sprache: 'html',
        code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Mein Sonnensystem</title>
  </head>
  <body>
    <h1>Unser Sonnensystem</h1>
    <p>Die Sonne ist ein Stern.</p>
  </body>
</html>`,
        zeilen: {
          1: 'Die **Dokumenttyp-Angabe**. Kein HTML-Element, sondern eine Anweisung an den Browser: „Nutze den modernen Standardmodus." Groß- oder Kleinschreibung ist egal.',
          2: 'Das **Wurzelelement** `<html>` öffnet. `lang="de"` ist ein *Attribut* (mehr dazu in Lektion 2) und sagt: Die Sprache ist Deutsch.',
          3: 'Der **Kopf** beginnt. Alles bis `</head>` sind Informationen über die Seite.',
          4: 'Der **Zeichensatz** UTF-8 sorgt dafür, dass ä, ö, ü, ß und sogar Emojis richtig angezeigt werden. `<meta>` hat kein Schluss-Tag.',
          5: 'Der Text, der im **Browser-Tab** erscheint.',
          6: 'Der Kopf endet. Beachte den Schrägstrich `/` im **Schluss-Tag**.',
          7: 'Der **Körper** beginnt – ab hier wird alles sichtbar.',
          8: 'Eine Überschrift erster Ordnung. Mehr in Lektion 3.',
          9: 'Ein Absatz (*paragraph*).',
          10: 'Der Körper endet.',
          11: 'Das Wurzelelement endet. Danach sollte nichts mehr stehen.',
        },
        variante: {
          titel: 'Variante: mit Kommentar und zweitem Absatz',
          code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Mein Sonnensystem</title>
  </head>
  <body>
    <!-- Kommentare sieht nur, wer den Code liest -->
    <h1>Unser Sonnensystem</h1>
    <p>Die Sonne ist ein Stern.</p>
    <p>Die Erde braucht ein Jahr für eine Runde.</p>
  </body>
</html>`,
          erklaerung: 'Zwei Änderungen: Ein **Kommentar** `<!-- ... -->` wird vom Browser ignoriert und dient als Notiz für Menschen. Und ein zweiter Absatz zeigt, dass mehrere Elemente einfach untereinander im body stehen.',
        },
        fehler: [
          { titel: 'Sichtbarer Inhalt im head', code: `<head>
  <meta charset="utf-8">
  <h1>Willkommen</h1>
</head>`, erklaerung: 'Die Überschrift steht im Kopf. Der Browser verschiebt sie heimlich in den body – die Seite sieht also richtig aus, ist aber falsch aufgebaut. In den Entwicklertools (F12) siehst du die korrigierte Struktur.' },
          { titel: 'Fehlendes doctype', code: `<html lang="de">
  <head>...</head>`, erklaerung: 'Ohne `<!doctype html>` nutzt der Browser den *Quirks Mode*. Die Seite erscheint, aber manche CSS-Angaben (z. B. Höhen und Breiten) verhalten sich anders als erwartet.' },
        ],
      },
      {
        titel: 'Zeichensatz-Problem sichtbar machen',
        sprache: 'html',
        code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Umlaute</title>
  </head>
  <body>
    <p>Größe, Übung, Märchen, Straße</p>
  </body>
</html>`,
        zeilen: {
          4: 'Diese Zeile ist der Grund, warum die Umlaute in Zeile 8 korrekt erscheinen. Probiere im Labor aus, sie zu entfernen: In der Vorschau der App wird UTF-8 zwar automatisch ergänzt, auf einem echten Server ohne diese Angabe aber nicht immer.',
          8: 'Text mit Umlauten und ß – klassischer Test für den Zeichensatz.',
        },
      },
    ],
    aufgabe: {
      titel: 'Deine erste vollständige HTML-Seite',
      text: 'Schreib **ohne Vorlage** ein vollständiges HTML-Grundgerüst für eine Seite namens „Mein Lernbuch". Im sichtbaren Bereich soll eine Überschrift stehen und ein Absatz, in dem du in einem Satz erklärst, warum du programmieren lernst.',
      anforderungen: [
        'Die Datei beginnt mit der Dokumenttyp-Angabe.',
        'Das Wurzelelement hat die Sprache Deutsch.',
        'Der Kopf enthält den Zeichensatz UTF-8 und den Titel „Mein Lernbuch".',
        'Der Körper enthält eine Überschrift `<h1>` und einen Absatz `<p>` mit mindestens einem ganzen Satz.',
        'Saubere Einrückung (zwei Leerzeichen pro Ebene).',
      ],
      erlaubt: ['`<!doctype html>`, `<html>`, `<head>`, `<meta>`, `<title>`, `<body>`', '`<h1>` und `<p>`', 'Kommentare `<!-- -->`'],
      start: { html: '<!-- Schreibe hier dein vollständiges HTML-Grundgerüst. Tipp: Fang mit der allerersten Zeile an. -->\n', css: '' },
      checks: [
        { typ: 'html', muster: '^\\s*(<!--[\\s\\S]*?-->\\s*)*<!doctype html>', label: 'Die Datei beginnt mit `<!doctype html>`', tipp: 'Vor der Dokumenttyp-Angabe darf höchstens ein Kommentar stehen.' },
        { typ: 'attr', sel: 'html', attr: 'lang', wert: '^(de|en)', label: '`<html>` hat das Attribut `lang="de"`' },
        { typ: 'attr', sel: 'head meta', attr: 'charset', wert: '^utf-8$', label: 'Im `<head>` steht `<meta charset="utf-8">`' },
        { typ: 'element', sel: 'head > title', text: 'Mein Lernbuch|My learning book', label: 'Im `<head>` steht der Titel „Mein Lernbuch"' },
        { typ: 'element', sel: 'body h1', text: '\\S', label: 'Im `<body>` steht eine Überschrift `<h1>`' },
        { typ: 'element', sel: 'body p', text: '\\S+\\s+\\S+\\s+\\S+', label: 'Im `<body>` steht ein Absatz `<p>` mit einem Satz' },
        { typ: 'html', muster: '<\\/html>\\s*$', label: 'Die Datei endet mit `</html>`' },
      ],
      hilfen: [
        'Denk an einen Brief: Was gehört auf den Umschlag, was in den Brief? Und was muss ganz am Anfang stehen, damit der Browser weiß, welche Art Dokument er vor sich hat?',
        'Du brauchst diese Bausteine in genau dieser Reihenfolge: die Dokumenttyp-Angabe, das Wurzelelement `<html>` mit dem Attribut `lang`, darin zuerst `<head>` (mit `<meta charset>` und `<title>`) und danach `<body>` mit dem sichtbaren Inhalt. Jedes geöffnete Element (außer `<meta>`) wird mit `</...>` wieder geschlossen.',
        { text: 'Ergänze die Lücken `___`:', code: `<!doctype ___>
<html lang="___">
  <head>
    <meta charset="___">
    <title>___</title>
  </___>
  <body>
    <h1>___</h1>
    <p>___</p>
  </body>
</___>` },
        { text: 'So sieht ein vergleichbares Grundgerüst für eine **Rezeptseite** aus:', code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Omas Apfelkuchen</title>
  </head>
  <body>
    <h1>Apfelkuchen</h1>
    <p>Dieser Kuchen gelingt in einer Stunde.</p>
  </body>
</html>`, erklaerung: 'Es funktioniert, weil jeder Teil seinen festen Platz hat: Die Angaben *über* die Seite (Zeichensatz, Tab-Titel) stehen im Kopf, alles Sichtbare im Körper. Übertrage dieses Muster auf dein Lernbuch.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Mein Lernbuch</title>
  </head>
  <body>
    <h1>Mein Lernbuch</h1>
    <p>Ich lerne programmieren, damit ich verstehe, was in meinen eigenen Anwendungen passiert.</p>
  </body>
</html>`,
        erklaerung: 'Zeile 1 schaltet den Standardmodus ein. `<html lang="de">` umschließt alles. Im Kopf stehen nur unsichtbare Informationen: der Zeichensatz (damit Umlaute funktionieren) und der Tab-Titel. Im Körper stehen Überschrift und Absatz. Jedes Element außer `<meta>` wird geschlossen, und die Einrückung zeigt, was worin steckt.',
      },
    },
    zusatzaufgabe: {
      titel: 'Gerüst Schritt für Schritt',
      text: 'Lade die leere HTML-Seite im Labor und baue sie **schrittweise** nach: Schreibe zuerst nur `<!doctype html>`, dann `<html lang="de">` und `</html>`. Dann `<head></head>` dazwischen, dann `<body></body>`. Prüfe nach jedem Schritt, ob unter dem Editor eine Fehlermeldung erscheint. So siehst du, dass jedes Element ein Paar aus Start- und Schluss-Tag ist.',
      start: { html: '', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Wo legst du den Text fest, der im **Browser-Tab** angezeigt wird?', optionen: ['In `<h1>` im body', 'In `<title>` im head', 'Im Attribut `lang` von `<html>`', 'In `<meta charset>`'], richtig: 1,
        erklaerung: '`<title>` gehört in den Kopf und bestimmt den Tab-Text. `<h1>` ist die sichtbare Überschrift *auf* der Seite – beides kann gleich lauten, ist aber nicht dasselbe.',
        warumFalsch: { 0: '`<h1>` ist sichtbar auf der Seite, beeinflusst aber den Tab nicht.' } },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was zeigt der Browser bei diesem Code an?', code: `<!doctype html>
<html lang="de">
  <head>
    <p>Hallo Welt</p>
  </head>
  <body></body>
</html>`, optionen: ['Eine leere Seite, weil der Absatz im head steht', 'Eine Fehlermeldung', '„Hallo Welt" – der Browser verschiebt den Absatz stillschweigend in den body', '„Hallo Welt" im Browser-Tab'], richtig: 2,
        erklaerung: 'Browser sind sehr fehlertolerant: Sie korrigieren falschen Aufbau heimlich. Das klingt praktisch, ist aber gefährlich – Fehler fallen nicht auf und führen später zu Problemen, etwa wenn CSS auf die falsche Struktur zielt. Deshalb: Code sauber schreiben und mit den Entwicklertools prüfen.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'In welcher Zeile steckt der Fehler?', code: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Meine Seite<title>
  </head>`, optionen: ['Zeile 1', 'Zeile 2', 'Zeile 4', 'Zeile 5'], richtig: 3,
        erklaerung: 'Beim Schluss-Tag fehlt der Schrägstrich: Es muss `</title>` heißen. So öffnet der Code ein zweites `<title>`, und der Browser hält den ganzen Rest der Seite für Titeltext.' },
      { typ: 'text', frage: 'Erkläre in eigenen Worten den Unterschied zwischen `<head>` und `<body>`. Nenne für beide ein Beispiel, was hineingehört.',
        muster: 'Der `<head>` enthält Informationen **über** die Seite, die man nicht direkt auf der Seite sieht, z. B. den Zeichensatz (`<meta charset="utf-8">`) oder den Titel im Browser-Tab (`<title>`). Der `<body>` enthält alles **Sichtbare**, z. B. Überschriften (`<h1>`), Absätze (`<p>`) oder Bilder.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe die Zeile, die dafür sorgt, dass Umlaute wie ä, ö und ü korrekt dargestellt werden.', pruefen: ['<meta', 'charset\\s*=\\s*["\']?utf-8'], muster: '<meta charset="utf-8">',
        erklaerung: 'Diese Zeile gehört als erste in den `<head>`. `<meta>` ist ein leeres Element und braucht kein Schluss-Tag.', tipp: 'Gesucht ist ein `<meta>`-Tag mit dem Attribut `charset`.' },
    ],
    abschluss: {
      gelernt: ['Eine HTML-Datei hat immer das Gerüst doctype → html → head + body.', 'Der head enthält Informationen über die Seite, der body den sichtbaren Inhalt.', '`<meta charset="utf-8">` sorgt für korrekte Umlaute, `<title>` für den Tab-Text.', 'Browser korrigieren Fehler stillschweigend – deshalb sauber schreiben.'],
      begriffe: [
        { begriff: 'HTML', erklaerung: 'Auszeichnungssprache, die beschreibt, *was* ein Inhalt ist.' },
        { begriff: '<!doctype html>', erklaerung: 'Schaltet den modernen Standardmodus des Browsers ein.' },
        { begriff: 'Wurzelelement', erklaerung: '`<html>` – das Element, in dem alles andere steckt.' },
        { begriff: 'head', erklaerung: 'Kopf der Seite: unsichtbare Informationen wie Zeichensatz und Titel.' },
        { begriff: 'body', erklaerung: 'Körper der Seite: alles Sichtbare.' },
        { begriff: 'UTF-8', erklaerung: 'Zeichensatz, der Umlaute, Sonderzeichen und Emojis abdeckt.' },
        { begriff: 'Rendern', erklaerung: 'Der Browser liest den Code und baut daraus die sichtbare Seite.' },
      ],
      wiederholen: ['Die Reihenfolge des Grundgerüsts ohne Vorlage aufschreiben können.', 'Erklären können, warum `<h1>` nicht in den head gehört.'],
      bonus: 'Öffne eine beliebige Webseite, drücke **Strg+U** (Quelltext anzeigen) und suche die Zeilen `<!doctype html>`, `<html lang=...>`, `<head>` und `<body>`. Welche Sprache ist dort eingestellt? Was steht im `<title>`? Notiere deine Beobachtung in der Wissenssammlung.',
      vorschau: 'In **Lektion 2** schauen wir uns die Bausteine genauer an: Was genau ist ein Element, was ein Tag und was ein Attribut? Und warum hat `<meta>` kein Schluss-Tag?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 2
  {
    id: 'l02', nr: 2, phase: 1, dauer: 30,
    titel: 'Elemente, Tags und Attribute',
    ziel: 'Du kannst die drei Grundbegriffe **Element**, **Tag** und **Attribut** sicher unterscheiden und benennen. Du weißt, welche Elemente kein Schluss-Tag brauchen und wie man Attributen Werte gibt.',
    warum: 'Diese drei Begriffe tauchen in jeder Fehlermeldung, jeder Dokumentation und jeder KI-Antwort auf. Wer sie sicher benennen kann, versteht Anleitungen schneller und kann Probleme präzise beschreiben.',
    bezug: 'In Lektion 1 hast du `<html lang="de">` geschrieben. `html` ist der Name des Tags, `lang` ist ein **Attribut** und `"de"` sein **Wert**. Genau das nehmen wir heute auseinander.',
    erklaerung: [
      {
        titel: 'Tag und Element – nicht dasselbe',
        text: 'Ein **Tag** ist die Markierung in spitzen Klammern: `<p>` ist das **Start-Tag**, `</p>` das **Schluss-Tag** (mit Schrägstrich).\n\nEin **Element** ist das Ganze: Start-Tag + Inhalt + Schluss-Tag.',
        code: `<p>Die Erde ist blau.</p>`,
        codeTitel: 'Ein Element aus Start-Tag, Inhalt und Schluss-Tag',
        analogie: 'Wie Klammern in einem Satz: Die öffnende und schließende Klammer sind die **Tags**, der Satzteil mit beiden Klammern ist das **Element**.',
      },
      {
        titel: 'Leere Elemente',
        text: 'Manche Elemente haben keinen Inhalt und daher **kein Schluss-Tag**. Man nennt sie *leere Elemente* (englisch *void elements*). Die wichtigsten:\n\n- `<br>` – Zeilenumbruch\n- `<hr>` – thematische Trennlinie\n- `<img>` – Bild\n- `<meta>` – Information im Kopf\n- `<input>` – Eingabefeld\n- `<link>` – Verweis auf eine andere Datei (z. B. CSS)\n\nDu kannst sie auch als `<br />` schreiben – der Schrägstrich ist erlaubt, aber nicht nötig.',
        achtung: '`</br>` oder `</img>` sind falsch. Ein leeres Element wird nie geschlossen.',
      },
      {
        titel: 'Attribute: Zusatzinformationen im Start-Tag',
        text: 'Ein **Attribut** gibt einem Element eine zusätzliche Eigenschaft. Es steht **immer im Start-Tag** und besteht meist aus **Name** und **Wert**: `name="wert"`.\n\n- Mehrere Attribute trennst du mit Leerzeichen.\n- Werte stehen in Anführungszeichen `"..."`.\n- Die Reihenfolge der Attribute ist egal.\n\nWichtige Attribute, die fast jedes Element haben kann:\n\n- `class` – eine Gruppe/Kategorie, die mehrere Elemente teilen können (für CSS).\n- `id` – ein eindeutiger Name, der auf der Seite **nur einmal** vorkommen darf.\n- `title` – ein Hinweistext, der beim Darüberfahren mit der Maus erscheint.',
        code: `<p class="fakt" id="erster-fakt" title="Quelle: NASA">Die Erde ist 4,5 Milliarden Jahre alt.</p>`,
        codeTitel: 'Drei Attribute an einem Element',
      },
      {
        titel: 'class oder id?',
        text: '`class` ist wie ein **Etikett**: Viele Elemente können „fakt" heißen, und ein Element kann mehrere Klassen haben (`class="fakt wichtig"`).\n\n`id` ist wie eine **Ausweisnummer**: Jede id gibt es nur einmal. Du brauchst sie z. B., um direkt zu einer Stelle zu springen (Lektion 4) oder später mit JavaScript genau ein Element zu finden.',
        achtung: 'Eine id doppelt zu vergeben ist ein häufiger Fehler. Die Seite sieht trotzdem richtig aus – aber Sprungmarken und JavaScript finden dann nur das erste Element. Das Labor warnt dich in so einem Fall.',
      },
    ],
    andersErklaert: 'Denk an einen **Briefumschlag mit Aufklebern**:\n\n- Der Umschlag mit Inhalt ist das **Element**.\n- Die Lasche zum Öffnen und die Lasche zum Zukleben sind **Start- und Schluss-Tag**.\n- Die Aufkleber außen („Eilt!", „Zerbrechlich") sind **Attribute** – sie beschreiben den Umschlag näher, sind aber nicht der Inhalt.\n\nEine **Postkarte** hat keinen Umschlag – wie ein leeres Element (`<br>`, `<img>`): Es gibt nichts zum Hineinlegen, also auch nichts zum Zukleben.',
    beispiele: [
      {
        titel: 'Ein Planeten-Steckbrief',
        sprache: 'html',
        code: `<h1 id="planet">Mars</h1>
<p class="fakt">Der Mars ist der vierte Planet.</p>
<p class="fakt wichtig">Ein Marstag dauert 24 Stunden und 37 Minuten.</p>
<hr>
<p title="Stand: 2026">Der Mars hat zwei Monde.</p>`,
        zeilen: {
          1: 'Element `h1` mit dem Attribut `id`. Der Wert `"planet"` darf auf der Seite nur einmal vorkommen.',
          2: 'Attribut `class` mit dem Wert `"fakt"`. Mehrere Elemente dürfen dieselbe Klasse haben.',
          3: 'Zwei Klassen auf einmal, getrennt durch ein Leerzeichen: `fakt` **und** `wichtig`.',
          4: '`<hr>` ist ein **leeres Element**: kein Inhalt, kein Schluss-Tag. Es steht für einen thematischen Wechsel.',
          5: 'Das Attribut `title` erzeugt einen Hinweis beim Darüberfahren mit der Maus. Probier es in der Vorschau aus.',
        },
        variante: {
          titel: 'Variante: id für Sprungmarke, Attribute umsortiert',
          code: `<h1 id="planet">Mars</h1>
<p class="fakt">Der Mars ist der vierte Planet.</p>
<p id="marstag" class="fakt wichtig">Ein Marstag dauert 24 Stunden und 37 Minuten.</p>
<hr>
<p title="Stand: 2026">Der Mars hat zwei Monde.</p>`,
          erklaerung: 'Der dritte Absatz hat zusätzlich eine `id`. Beachte: Es ist egal, ob `id` oder `class` zuerst steht – die Reihenfolge der Attribute spielt keine Rolle.',
        },
        fehler: [
          { titel: 'Attribut im Schluss-Tag', code: `<p>Text</p class="fakt">`, erklaerung: 'Attribute stehen **nur im Start-Tag**. Im Schluss-Tag werden sie ignoriert.' },
          { titel: 'Fehlendes Anführungszeichen', code: `<p class="fakt>Text</p>`, erklaerung: 'Das schließende `"` fehlt. Der Browser hält jetzt `fakt>Text</p` für den Wert der Klasse – der Rest der Seite gerät durcheinander. Das Labor meldet: „Im Tag fehlt ein Anführungszeichen".' },
          { titel: 'Doppelte id', code: `<p id="info">Eins</p>
<p id="info">Zwei</p>`, erklaerung: 'Eine id muss eindeutig sein. Für mehrere gleichartige Elemente nimmst du `class`.' },
        ],
      },
      {
        titel: 'Leere Elemente im Vergleich',
        sprache: 'html',
        code: `<p>Erste Zeile<br>zweite Zeile</p>
<hr>
<img src="https://placehold.co/120x60" alt="Platzhalterbild">`,
        zeilen: {
          1: '`<br>` erzwingt einen Zeilenumbruch **innerhalb** des Absatzes. Es hat kein Schluss-Tag.',
          2: '`<hr>` zeichnet eine Trennlinie.',
          3: '`<img>` hat zwei Attribute: `src` (Bildquelle) und `alt` (Ersatztext). Mehr dazu in Lektion 4.',
        },
      },
    ],
    aufgabe: {
      titel: 'Steckbrief der Erde',
      text: 'Erstelle im body einen kleinen Steckbrief für die Erde. Nutze dabei bewusst Attribute und ein leeres Element. Das Grundgerüst ist schon vorbereitet.',
      anforderungen: [
        'Eine Überschrift `<h1>` mit dem Text „Erde" und der id `planet`.',
        'Mindestens zwei Absätze mit der Klasse `fakt`.',
        'Eine Trennlinie mit einem leeren Element.',
        'Mindestens ein Element im body mit einem `title`-Attribut.',
        'Kein leeres Element bekommt ein Schluss-Tag.',
      ],
      erlaubt: ['`<h1>`, `<p>`, `<hr>`, `<br>`', 'Die Attribute `id`, `class`, `title`'],
      start: { html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Steckbrief Erde</title>
  </head>
  <body>
    <!-- Dein Steckbrief kommt hierhin -->

  </body>
</html>`, css: '' },
      checks: [
        { typ: 'element', sel: 'h1#planet', text: 'Erde|Earth', label: '`<h1>` mit `id="planet"` und dem Text „Erde"' },
        { typ: 'element', sel: 'p.fakt', min: 2, label: 'Mindestens zwei `<p>` mit `class="fakt"`', tipp: 'Achte auf die genaue Schreibweise: class="fakt".' },
        { typ: 'element', sel: 'body hr', label: 'Eine Trennlinie `<hr>`' },
        { typ: 'element', sel: 'body [title]', label: 'Ein Element im body hat ein `title`-Attribut' },
        { typ: 'html', muster: '<\\/(hr|br|img|meta)\\s*>', nicht: true, label: 'Kein Schluss-Tag bei leeren Elementen (`</hr>`, `</br>` …)' },
      ],
      hilfen: [
        'Überlege bei jeder Anforderung: Brauche ich ein neues Element – oder nur eine Zusatzinformation an einem Element? Zusatzinformationen sind Attribute und stehen im Start-Tag.',
        'Die id schreibst du als `id="..."` ins Start-Tag der Überschrift. Die Klasse als `class="..."` in jedes `<p>`. Die Trennlinie ist `<hr>` – ohne `</hr>`. `title="..."` funktioniert bei fast jedem Element.',
        { text: 'Ergänze die Lücken:', code: `<h1 ___="planet">Erde</h1>
<p ___="fakt">Die Erde ist der dritte Planet.</p>
<p class="___">___</p>
<___>
<p ___="Hinweistext">___</p>` },
        { text: 'Ein vergleichbarer Steckbrief für eine **Stadt**:', code: `<h1 id="stadt">Hamburg</h1>
<p class="info">Hamburg liegt an der Elbe.</p>
<p class="info">Hamburg hat einen großen Hafen.</p>
<hr>
<p title="Stand 2025">Einwohner: etwa 1,9 Millionen</p>`, erklaerung: 'Die Überschrift ist über ihre id eindeutig benennbar. Die beiden Infos teilen sich eine Klasse, weil sie gleichartig sind. `<hr>` trennt thematisch und hat kein Schluss-Tag. Der title gibt eine Zusatzinfo beim Darüberfahren.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Steckbrief Erde</title>
  </head>
  <body>
    <h1 id="planet">Erde</h1>
    <p class="fakt">Die Erde ist der dritte Planet von der Sonne.</p>
    <p class="fakt">Sie hat einen natürlichen Mond.</p>
    <hr>
    <p title="Ungefährer Wert">Durchmesser: etwa 12.742 km</p>
  </body>
</html>`,
        erklaerung: 'Die Überschrift bekommt mit `id="planet"` einen eindeutigen Namen. Beide Fakten teilen sich die Klasse `fakt`. `<hr>` ist ein leeres Element. Das `title`-Attribut am letzten Absatz zeigt beim Darüberfahren „Ungefährer Wert".',
      },
    },
    zusatzaufgabe: {
      titel: 'Begriffe beschriften',
      text: 'Kopiere diese Zeile ins Labor: `<p class="hinweis" title="Tipp">Trink genug Wasser.</p>` und schreibe darunter als HTML-Kommentar `<!-- -->` auf: Wie heißt das Element? Wo ist das Start-Tag, wo das Schluss-Tag? Welche Attribute gibt es, und welche Werte haben sie?',
      start: { html: '<p class="hinweis" title="Tipp">Trink genug Wasser.</p>\n<!--\nElement:\nStart-Tag:\nSchluss-Tag:\nAttribute und Werte:\n-->', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was ist bei `<a href="seite.html">Weiter</a>` das **Attribut**?', optionen: ['`a`', '`href="seite.html"`', '`Weiter`', '`</a>`'], richtig: 1,
        erklaerung: '`href` ist der Attributname, `"seite.html"` sein Wert. `a` ist der Tag-Name, `Weiter` der Inhalt, `</a>` das Schluss-Tag.' },
      { typ: 'mc', frage: 'Welches dieser Elemente ist ein **leeres Element** ohne Schluss-Tag?', optionen: ['`<p>`', '`<div>`', '`<br>`', '`<span>`'], richtig: 2,
        erklaerung: '`<br>` (Zeilenumbruch) hat keinen Inhalt und daher kein Schluss-Tag. Weitere leere Elemente: `<hr>`, `<img>`, `<meta>`, `<input>`, `<link>`.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist an diesem Code falsch?', code: `<p class="fakt">Mond</p>
<p class="fakt">Sonne</p>
<p id="start">Erde</p>
<p id="start">Mars</p>`, optionen: ['Zwei Elemente haben dieselbe Klasse', 'Zwei Elemente haben dieselbe id', '`id` darf nicht bei `<p>` stehen', 'Nichts'], richtig: 1,
        erklaerung: 'Klassen dürfen mehrfach vorkommen – dafür sind sie da. Eine **id muss eindeutig** sein. Hier kommt `start` zweimal vor.' },
      { typ: 'text', frage: 'Wann würdest du `class` verwenden und wann `id`? Erkläre mit einem eigenen Beispiel.',
        muster: '`class` verwende ich für **Gruppen** gleichartiger Elemente, z. B. alle Planeten mit `class="planet"` – so kann ich sie später gemeinsam gestalten. `id` verwende ich für **ein einziges, eindeutiges** Element, z. B. `id="kontakt"` für den Kontaktbereich, zu dem ich springen möchte.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe ein Absatz-Element mit dem Text „Hallo", das die Klassen `gruss` **und** `gross` hat.', pruefen: ['<p[^>]*class\\s*=\\s*"[^"]*\\bgruss\\b[^"]*"', 'class\\s*=\\s*"[^"]*\\bgross\\b', '>\\s*(Hallo|Hello)\\s*<\\/p>'], muster: '<p class="gruss gross">Hallo</p>',
        erklaerung: 'Mehrere Klassen stehen in **einem** class-Attribut, getrennt durch Leerzeichen. Zwei class-Attribute im selben Tag wären falsch – der Browser würde das zweite ignorieren.', tipp: 'Beide Klassen gehören in ein einziges `class="..."`.' },
    ],
    abschluss: {
      gelernt: ['Tag = Markierung in spitzen Klammern; Element = Start-Tag + Inhalt + Schluss-Tag.', 'Leere Elemente wie `<br>`, `<hr>`, `<img>` haben kein Schluss-Tag.', 'Attribute stehen im Start-Tag als `name="wert"`.', '`class` für Gruppen, `id` für genau ein Element.'],
      begriffe: [
        { begriff: 'Tag', erklaerung: 'Markierung in spitzen Klammern, z. B. `<p>` oder `</p>`.' },
        { begriff: 'Element', erklaerung: 'Start-Tag + Inhalt + Schluss-Tag.' },
        { begriff: 'Leeres Element', erklaerung: 'Element ohne Inhalt und ohne Schluss-Tag, z. B. `<br>`.' },
        { begriff: 'Attribut', erklaerung: 'Zusatzinformation im Start-Tag: `name="wert"`.' },
        { begriff: 'class', erklaerung: 'Gruppenname, darf mehrfach vorkommen.' },
        { begriff: 'id', erklaerung: 'Eindeutiger Name, nur einmal pro Seite.' },
      ],
      wiederholen: ['Den Unterschied zwischen Tag und Element in einem Satz erklären.', 'Drei leere Elemente aus dem Kopf nennen.'],
      bonus: 'Schreibe einen Steckbrief für deinen Lieblingsplaneten mit **mindestens fünf verschiedenen Attributen** (z. B. id, class, title, lang, hidden). Finde für `hidden` und `lang` selbst heraus, was sie bewirken – zum Beispiel auf developer.mozilla.org.',
      vorschau: 'In **Lektion 3** geht es um Text: Überschriften von `<h1>` bis `<h6>`, Absätze, Hervorhebungen – und warum der Browser deine Leerzeilen ignoriert.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 3
  {
    id: 'l03', nr: 3, phase: 1, dauer: 30,
    titel: 'Überschriften und Absätze',
    ziel: 'Du gliederst Texte sinnvoll mit Überschriften `<h1>` bis `<h6>` und Absätzen `<p>`, hebst Wichtiges mit `<strong>` und `<em>` hervor und verstehst, warum der Browser Leerzeichen und Zeilenumbrüche zusammenfasst.',
    warum: 'Eine klare Überschriften-Hierarchie macht Seiten lesbar – für Menschen, Suchmaschinen und Vorlesesoftware. In jeder Anwendung, die du später planst oder prüfst, ist eine saubere Gliederung ein Qualitätsmerkmal.',
    bezug: 'In Lektion 1 und 2 hast du schon `<h1>` und `<p>` benutzt. Heute lernst du die ganze Familie kennen und eine Regel, die viele Anfänger überrascht: Leerzeilen im Code erscheinen **nicht** auf der Seite.',
    erklaerung: [
      {
        titel: 'Sechs Überschriften-Ebenen',
        text: 'HTML kennt `<h1>` bis `<h6>`. Die Zahl ist die **Ebene** in der Gliederung, nicht die Größe:\n\n- `<h1>` – Hauptthema der Seite. **Genau einmal** pro Seite.\n- `<h2>` – Kapitel\n- `<h3>` – Unterkapitel innerhalb eines `<h2>`\n- … bis `<h6>` (selten gebraucht)\n\nÜberspringe keine Ebenen: Nach `<h2>` kommt `<h3>`, nicht `<h5>`.',
        analogie: 'Wie das Inhaltsverzeichnis eines Buchs: Buchtitel (h1) → Kapitel 1 (h2) → Abschnitt 1.1 (h3). Du würdest auch nicht von „Kapitel 2" direkt zu „Abschnitt 2.1.1.1" springen.',
        achtung: 'Wähle eine Überschrift **nie** nach der Größe aus („h4 sieht schöner aus"). Die Größe stellst du später mit CSS ein. Die Ebene beschreibt die Bedeutung.',
      },
      {
        titel: 'Absätze und der Leerraum-Effekt',
        text: '`<p>` umschließt einen Absatz. Wichtig: Der Browser fasst **mehrere Leerzeichen, Tabs und Zeilenumbrüche zu einem einzigen Leerzeichen zusammen**. Das nennt man *Whitespace-Collapsing*.\n\nWenn du also im Code drei Leerzeilen zwischen zwei Sätze schreibst, erscheinen sie trotzdem direkt hintereinander. Für einen neuen Absatz brauchst du ein neues `<p>`.',
        code: `<p>Dieser    Text   hat
viele

Leerzeichen.</p>`,
        codeTitel: 'Erscheint als: „Dieser Text hat viele Leerzeichen."',
      },
      {
        titel: 'Zeilenumbruch mit <br>',
        text: 'Brauchst du einen Umbruch **innerhalb** eines Absatzes – etwa bei einer Adresse oder einem Gedicht –, nimmst du `<br>`. Für Abstände zwischen Absätzen ist `<br>` aber das falsche Werkzeug: Dafür gibt es neue `<p>`-Elemente und später CSS.',
      },
      {
        titel: 'Hervorheben: strong und em',
        text: '- `<strong>` – **wichtig**, z. B. eine Warnung. Wird standardmäßig fett dargestellt.\n- `<em>` – *betont* (englisch *emphasis*), so wie du ein Wort beim Sprechen betonst. Wird standardmäßig kursiv dargestellt.\n\nEs gibt auch `<b>` und `<i>`, die nur fett/kursiv machen, ohne Bedeutung. Bevorzuge `<strong>` und `<em>`, weil Vorlesesoftware die Bedeutung erkennt.',
      },
    ],
    andersErklaert: 'Stell dir eine **Zeitung** vor: Die große Schlagzeile ganz oben ist `<h1>`. Die Überschriften der einzelnen Artikel sind `<h2>`, Zwischenüberschriften im Artikel `<h3>`. Die Textblöcke sind `<p>`.\n\nUnd der Leerraum-Effekt? Stell dir vor, der Browser ist ein Setzer, der alle Texte in schmale Spalten einpasst. Ihm ist egal, wie du den Text in deinem Manuskript verteilt hast – er setzt Wort für Wort mit genau einem Leerzeichen. Nur ein neuer Absatz (`<p>`) oder ein ausdrücklicher Umbruch (`<br>`) sagt ihm, dass er eine neue Zeile beginnen soll.',
    beispiele: [
      {
        titel: 'Gegliederter Artikel',
        sprache: 'html',
        code: `<h1>Das Sonnensystem</h1>
<p>Unser Sonnensystem besteht aus der <strong>Sonne</strong> und acht Planeten.</p>

<h2>Die inneren Planeten</h2>
<p>Merkur, Venus, Erde und Mars bestehen aus Gestein.</p>

<h3>Die Erde</h3>
<p>Die Erde ist der <em>einzige</em> bekannte Planet mit Leben.</p>

<h2>Die äußeren Planeten</h2>
<p>Jupiter, Saturn, Uranus und Neptun sind Gas- und Eisriesen.</p>`,
        zeilen: {
          1: 'Die **einzige** `<h1>` der Seite: das Hauptthema.',
          2: '`<strong>` markiert „Sonne" als wichtig.',
          3: 'Diese Leerzeile ist nur für die Lesbarkeit im Code – auf der Seite erzeugt sie nichts.',
          4: 'Ein **Kapitel** (Ebene 2).',
          7: 'Ein **Unterkapitel** des vorherigen h2 (Ebene 3).',
          8: '`<em>` betont „einzige" – wie beim Sprechen.',
          10: 'Ein neues Kapitel auf Ebene 2. Das h3 davor gehörte zum vorherigen Kapitel.',
        },
        variante: {
          titel: 'Variante: falsche Gliederung (nur nach Größe gewählt)',
          code: `<h1>Das Sonnensystem</h1>
<p>Unser Sonnensystem besteht aus der <strong>Sonne</strong> und acht Planeten.</p>

<h4>Die inneren Planeten</h4>
<p>Merkur, Venus, Erde und Mars bestehen aus Gestein.</p>

<h1>Die Erde</h1>
<p>Die Erde ist der <em>einzige</em> bekannte Planet mit Leben.</p>

<h2>Die äußeren Planeten</h2>
<p>Jupiter, Saturn, Uranus und Neptun sind Gas- und Eisriesen.</p>`,
          erklaerung: 'So **nicht**: `<h4>` wurde gewählt, weil es kleiner aussieht, und „Die Erde" ist plötzlich ein zweites Hauptthema `<h1>`. Optisch fällt das kaum auf, aber die Gliederung ist kaputt – Vorlesesoftware und Suchmaschinen verstehen die Struktur falsch.',
        },
        fehler: [
          { titel: 'Abstand mit vielen <br>', code: `<p>Erster Absatz</p>
<br><br><br>
<p>Zweiter Absatz</p>`, erklaerung: '`<br>` ist für Umbrüche *innerhalb* eines Textes gedacht, nicht für Abstände. Abstände regelst du ab Lektion 13 mit CSS (`margin`).' },
          { titel: 'Überschrift nicht geschlossen', code: `<h2>Kapitel 1
<p>Text</p>`, erklaerung: 'Ohne `</h2>` wird der gesamte folgende Inhalt Teil der Überschrift – alles erscheint groß und fett.' },
        ],
      },
      {
        titel: 'Adresse mit Zeilenumbrüchen',
        sprache: 'html',
        code: `<p>
  Akademie für Code<br>
  Musterstraße 1<br>
  12345 Lernstadt
</p>`,
        zeilen: {
          2: 'Ohne das `<br>` würden alle drei Zeilen in einer Zeile erscheinen – der Zeilenumbruch im Code zählt nicht.',
          4: 'Die letzte Zeile braucht kein `<br>`, weil danach der Absatz endet.',
        },
      },
    ],
    aufgabe: {
      titel: 'Ein Lernbuch-Kapitel gliedern',
      text: 'Schreibe einen kurzen Artikel über **„Was ich über HTML gelernt habe"**. Achte auf eine saubere Überschriften-Hierarchie.',
      anforderungen: [
        'Genau **eine** `<h1>` mit dem Thema.',
        'Mindestens **zwei** Kapitel mit `<h2>`.',
        'Mindestens **drei** Absätze `<p>`.',
        'Mindestens ein wichtiges Wort mit `<strong>` und ein betontes Wort mit `<em>`.',
        'Ein Absatz mit einem Zeilenumbruch `<br>` (z. B. ein Zitat oder eine kleine Liste von Daten).',
        'Keine übersprungenen Ebenen (z. B. kein `<h4>` direkt nach `<h2>`).',
      ],
      erlaubt: ['`<h1>` bis `<h3>`, `<p>`, `<br>`, `<strong>`, `<em>`'],
      start: { html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Was ich über HTML gelernt habe</title>
  </head>
  <body>

  </body>
</html>`, css: '' },
      checks: [
        { typ: 'element', sel: 'h1', min: 1, max: 1, label: 'Genau eine `<h1>`' },
        { typ: 'element', sel: 'h2', min: 2, label: 'Mindestens zwei `<h2>`' },
        { typ: 'element', sel: 'p', min: 3, label: 'Mindestens drei Absätze `<p>`' },
        { typ: 'element', sel: 'p strong, h2 strong, li strong', label: 'Ein Wort mit `<strong>` hervorgehoben' },
        { typ: 'element', sel: 'p em, li em', label: 'Ein Wort mit `<em>` betont' },
        { typ: 'element', sel: 'p br', label: 'Ein `<br>` innerhalb eines Absatzes' },
        { typ: 'element', sel: 'h4, h5, h6', max: 0, min: 0, label: 'Keine übersprungenen Ebenen (kein h4–h6)' },
      ],
      hilfen: [
        'Plane zuerst die Gliederung wie ein Inhaltsverzeichnis: Was ist das Hauptthema? Welche zwei Kapitel gibt es? Schreib die Überschriften zuerst, dann die Absätze darunter.',
        'Hauptthema = `<h1>`, Kapitel = `<h2>`. `<strong>` und `<em>` stehen **innerhalb** eines Absatzes um einzelne Wörter herum. `<br>` setzt du mitten in einen Absatz, dort wo eine neue Zeile beginnen soll.',
        { text: 'Skelett – ersetze die `___`:', code: `<h1>___</h1>
<p>Einleitung mit einem <___>wichtigen</___> Wort.</p>

<h2>___</h2>
<p>Text mit einem <___>betonten</___> Wort.</p>

<h2>___</h2>
<p>Zeile eins<___>Zeile zwei</p>` },
        { text: 'Ein vergleichbarer Artikel über **Kaffee**:', code: `<h1>Guter Kaffee</h1>
<p>Für guten Kaffee ist <strong>frisches Wasser</strong> entscheidend.</p>
<h2>Die Bohnen</h2>
<p>Bohnen sollten <em>frisch</em> gemahlen werden.</p>
<h2>Die Zubereitung</h2>
<p>Wasser: 94 Grad<br>Ziehzeit: 4 Minuten</p>`, erklaerung: 'Ein Hauptthema, zwei gleichrangige Kapitel, Hervorhebungen innerhalb der Absätze, und `<br>` für die zwei Datenzeilen. Übertrage diese Struktur auf dein Thema.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Was ich über HTML gelernt habe</title>
  </head>
  <body>
    <h1>Was ich über HTML gelernt habe</h1>
    <p>HTML beschreibt die <strong>Struktur</strong> einer Webseite.</p>

    <h2>Das Grundgerüst</h2>
    <p>Jede Seite hat einen Kopf und einen Körper. Sichtbar ist <em>nur</em> der Körper.</p>

    <h2>Elemente und Attribute</h2>
    <p>Ein Element besteht aus Start-Tag, Inhalt und Schluss-Tag.<br>Attribute stehen im Start-Tag.</p>
  </body>
</html>`,
        erklaerung: 'Es gibt genau ein Hauptthema (h1) und zwei gleichrangige Kapitel (h2). Die Hervorhebungen stehen innerhalb der Absätze. Das `<br>` trennt zwei zusammengehörige Sätze in einem Absatz. Keine Ebene wird übersprungen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Leerraum-Experiment',
      text: 'Lade den Startcode ins Labor. Er enthält einen Absatz mit vielen Leerzeichen und Leerzeilen. Sag zuerst voraus, wie er in der Vorschau aussehen wird – dann prüfe es. Ändere den Code anschließend so, dass wirklich zwei Absätze und ein Zeilenumbruch entstehen.',
      start: { html: '<p>Ich     lerne\n\n\nHTML.\n\nUnd das     macht     Spaß.</p>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Wie viele `<h1>`-Elemente sollte eine normale Seite haben?', optionen: ['Keins', 'Genau eins', 'Eins pro Kapitel', 'So viele wie nötig'], richtig: 1,
        erklaerung: 'Die `<h1>` beschreibt das Hauptthema der Seite – das gibt es nur einmal. Kapitel bekommen `<h2>`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie zeigt der Browser diesen Absatz an?', code: `<p>Sonne


Mond</p>`, optionen: ['Sonne, zwei Leerzeilen, Mond', 'Sonne Mond (in einer Zeile)', 'SonneMond (ohne Leerzeichen)', 'Sonne und Mond in zwei Absätzen'], richtig: 1,
        erklaerung: 'Mehrere Zeilenumbrüche und Leerzeichen werden zu **einem** Leerzeichen zusammengefasst. Für eine neue Zeile brauchst du `<br>`, für einen neuen Absatz ein neues `<p>`.' },
      { typ: 'mc', frage: 'Ein Wort soll als **wichtig** gekennzeichnet werden (z. B. in einer Warnung). Was ist am besten?', optionen: ['`<b>`', '`<strong>`', '`<h3>`', '`<br>`'], richtig: 1,
        erklaerung: '`<strong>` trägt die Bedeutung „wichtig" – Vorlesesoftware kann das berücksichtigen. `<b>` macht nur fett, ohne Bedeutung.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist an dieser Gliederung problematisch?', code: `<h1>Rezepte</h1>
<h2>Kuchen</h2>
<h5>Apfelkuchen</h5>`, optionen: ['Es fehlt ein `<p>`', 'Die Ebenen h3 und h4 werden übersprungen', '`<h1>` darf nicht mit `<h2>` kombiniert werden', 'Überschriften müssen nummeriert sein'], richtig: 1,
        erklaerung: 'Nach `<h2>` sollte `<h3>` folgen. Wer `<h5>` nur wegen der kleineren Schrift wählt, zerstört die Gliederung. Die Größe regelt CSS.' },
      { typ: 'text', frage: 'Warum sollte man eine Überschrift nicht danach auswählen, wie groß sie aussieht?',
        muster: 'Weil die Zahl bei `<h1>`–`<h6>` die **Gliederungsebene** (Bedeutung) beschreibt und nicht das Aussehen. Vorlesesoftware, Suchmaschinen und Inhaltsverzeichnisse verlassen sich auf diese Struktur. Die Größe kann ich jederzeit mit CSS ändern, ohne die Bedeutung zu verfälschen.' },
    ],
    abschluss: {
      gelernt: ['`<h1>`–`<h6>` beschreiben Gliederungsebenen, nicht Größen.', 'Genau eine `<h1>` pro Seite, keine Ebenen überspringen.', 'Der Browser fasst Leerraum zusammen; neue Absätze brauchen `<p>`, Umbrüche `<br>`.', '`<strong>` = wichtig, `<em>` = betont.'],
      begriffe: [
        { begriff: 'Überschriften-Hierarchie', erklaerung: 'Die Gliederung von h1 (Hauptthema) bis h6.' },
        { begriff: 'Whitespace-Collapsing', erklaerung: 'Mehrere Leerzeichen/Umbrüche werden zu einem Leerzeichen.' },
        { begriff: '<br>', erklaerung: 'Zeilenumbruch innerhalb eines Textes.' },
        { begriff: '<strong>', erklaerung: 'Markiert Text als wichtig (fett).' },
        { begriff: '<em>', erklaerung: 'Markiert Text als betont (kursiv).' },
        { begriff: 'Semantik', erklaerung: 'Die *Bedeutung* eines Elements – unabhängig vom Aussehen.' },
      ],
      wiederholen: ['Erklären, warum Leerzeilen im Code nicht auf der Seite erscheinen.', 'Eine Gliederung mit h1, h2, h3 ohne Vorlage aufbauen.'],
      bonus: 'Nimm einen Wikipedia-Artikel deiner Wahl und schreibe nur seine **Gliederung** (die ersten zwei Kapitel mit Unterkapiteln) als HTML-Überschriften nach. Prüfe: Hast du genau eine h1? Springst du irgendwo über eine Ebene?',
      vorschau: 'In **Lektion 4** verbindest du Seiten miteinander: Links mit `<a>`, Sprungmarken innerhalb einer Seite und Bilder mit `<img>` – inklusive der Frage, warum der `alt`-Text so wichtig ist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 4
  {
    id: 'l04', nr: 4, phase: 1, dauer: 35,
    titel: 'Links und Bilder',
    ziel: 'Du setzt Links mit `<a href>` – zu anderen Seiten, zu Stellen auf derselben Seite und zu E-Mail-Adressen – und bindest Bilder mit `<img src alt>` ein. Du verstehst den Unterschied zwischen absoluten und relativen Pfaden.',
    warum: 'Links und Bilder sind das, was eine Webseite zum „Web" macht. Außerdem lernst du dabei **Pfade** kennen – ein Konzept, das dir überall wieder begegnet: beim Einbinden von CSS- und JavaScript-Dateien, bei Bildern im Projekt und bei API-Adressen.',
    bezug: 'Du kennst Attribute aus Lektion 2. Links und Bilder sind die Elemente, bei denen Attribute am wichtigsten sind: Ohne `href` ist ein Link nutzlos, ohne `src` zeigt ein Bild nichts.',
    erklaerung: [
      {
        titel: 'Der Link: <a href>',
        text: '`<a>` steht für *anchor* (Anker). Das Attribut `href` (*hypertext reference*) gibt das Ziel an. Der Inhalt zwischen den Tags ist der klickbare Text.\n\nLinktexte sollten beschreiben, wohin es geht. „Hier klicken" ist schlecht – „Zur Anleitung für Flexbox" ist gut.',
        code: `<a href="https://developer.mozilla.org">MDN Web Docs</a>`,
      },
      {
        titel: 'Absolute und relative Pfade',
        text: 'Ein **absoluter** Pfad ist eine vollständige Adresse mit Protokoll: `https://example.com/seite.html`. Er funktioniert von überall.\n\nEin **relativer** Pfad beschreibt den Weg **von der aktuellen Datei aus**:\n\n- `kontakt.html` – Datei im selben Ordner\n- `bilder/sonne.png` – Datei im Unterordner „bilder"\n- `../index.html` – eine Ordnerebene nach oben\n\nRelative Pfade nutzt du für Dateien in deinem eigenen Projekt.',
        analogie: 'Ein absoluter Pfad ist wie eine vollständige Postadresse („Musterstraße 1, 12345 Lernstadt"). Ein relativer Pfad ist wie eine Wegbeschreibung von deinem Standort aus („zwei Türen weiter links").',
        achtung: 'Windows-Pfade wie `C:\\Benutzer\\Bilder\\sonne.png` funktionieren im Web nicht. Im Web werden immer Schrägstriche `/` verwendet, und Pfade sollten relativ zum Projektordner sein.',
      },
      {
        titel: 'Sprungmarken und E-Mail-Links',
        text: 'Mit `href="#kontakt"` springst du zu dem Element mit `id="kontakt"` auf derselben Seite – hier zahlt sich die eindeutige id aus Lektion 2 aus.\n\nMit `href="mailto:name@example.com"` öffnet sich das E-Mail-Programm.\n\n`target="_blank"` öffnet den Link in einem neuen Tab. Dann solltest du zusätzlich `rel="noopener"` angeben: Das verhindert, dass die neue Seite Zugriff auf deine Seite bekommt – eine kleine, aber wichtige Sicherheitsmaßnahme.',
      },
      {
        titel: 'Bilder: <img src alt>',
        text: '`<img>` ist ein leeres Element mit zwei Pflicht-Attributen:\n\n- `src` – die Bildquelle (Pfad oder Adresse)\n- `alt` – der **Alternativtext**: beschreibt, was auf dem Bild zu sehen ist\n\nDer alt-Text wird angezeigt, wenn das Bild nicht lädt, und von Vorlesesoftware vorgelesen. Rein dekorative Bilder bekommen ein leeres `alt=""`, damit sie übersprungen werden.\n\nMit `width` und `height` kannst du die Größe angeben. Das hilft dem Browser, vorab Platz zu reservieren, damit die Seite beim Laden nicht „springt".',
      },
    ],
    andersErklaert: 'Ein **Link** ist wie ein Wegweiser-Schild: Auf dem Schild steht ein Text („Zum Bahnhof"), und das Schild zeigt in eine Richtung (`href`). Ein Schild ohne Richtung nützt niemandem.\n\nEin **Bild** ist wie ein Bilderrahmen an der Wand, der auf ein Foto verweist (`src`). Darunter klebt ein kleines Schild mit einer Beschreibung (`alt`) – für alle, die das Foto nicht sehen können oder bei denen das Foto gerade fehlt.',
    beispiele: [
      {
        titel: 'Links aller Art',
        sprache: 'html',
        code: `<nav>
  <a href="#planeten">Zu den Planeten</a>
  <a href="https://developer.mozilla.org/de/" target="_blank" rel="noopener">MDN (neuer Tab)</a>
  <a href="mailto:lernen@example.com">E-Mail schreiben</a>
</nav>

<h2 id="planeten">Die Planeten</h2>
<p>Mehr Infos auf der <a href="planeten.html">Planeten-Seite</a>.</p>`,
        zeilen: {
          2: 'Eine **Sprungmarke**: `#planeten` verweist auf das Element mit `id="planeten"` in Zeile 7.',
          3: 'Ein **absoluter** Link in einem neuen Tab. `rel="noopener"` ist die Sicherheitsergänzung zu `target="_blank"`.',
          4: 'Ein **E-Mail-Link** mit `mailto:`.',
          7: 'Das **Ziel** der Sprungmarke aus Zeile 2.',
          8: 'Ein **relativer** Link zu einer Datei im selben Ordner. Links können mitten im Text stehen.',
        },
        variante: {
          titel: 'Variante: aussagekräftige Linktexte',
          code: `<nav>
  <a href="#planeten">Hier</a>
  <a href="https://developer.mozilla.org/de/" target="_blank" rel="noopener">Klick</a>
  <a href="mailto:lernen@example.com">E-Mail schreiben</a>
</nav>

<h2 id="planeten">Die Planeten</h2>
<p>Mehr Infos <a href="planeten.html">hier</a>.</p>`,
          erklaerung: 'So **nicht**: „Hier" und „Klick" sagen nichts über das Ziel. Wer mit Vorlesesoftware alle Links einer Seite durchgeht, hört nur „hier, klick, hier". Die Originalversion ist besser.',
        },
        fehler: [
          { titel: 'Sprungmarke ohne #', code: `<a href="kontakt">Kontakt</a>
<section id="kontakt">...</section>`, erklaerung: 'Ohne `#` sucht der Browser eine **Datei** namens „kontakt". Für Sprünge innerhalb der Seite braucht es `href="#kontakt"`.' },
          { titel: 'Protokoll vergessen', code: `<a href="www.example.com">Beispiel</a>`, erklaerung: 'Ohne `https://` wird die Adresse als **relativer** Pfad gelesen – der Browser sucht dann einen Ordner namens „www.example.com" in deinem Projekt.' },
        ],
      },
      {
        titel: 'Bilder mit Alternativtext',
        sprache: 'html',
        code: `<img src="https://placehold.co/300x150?text=Sonne" alt="Gelbe Sonne vor dunklem Hintergrund" width="300" height="150">

<img src="bilder/gibt-es-nicht.png" alt="Diagramm der Planetenbahnen">

<img src="https://placehold.co/40x40" alt="">`,
        zeilen: {
          1: 'Bild mit absoluter Adresse, beschreibendem alt-Text und Größenangaben. (Benötigt eine Internetverbindung.)',
          3: 'Dieses Bild existiert nicht – in der Vorschau siehst du stattdessen den **alt-Text**. Genau dafür ist er da.',
          5: 'Ein **dekoratives** Bild bekommt ein leeres `alt=""`. Vorlesesoftware überspringt es dann.',
        },
      },
    ],
    aufgabe: {
      titel: 'Linkliste mit Bild',
      text: 'Baue eine kleine Seite „Meine Lernquellen" mit einem Bild, einem externen Link, einem E-Mail-Link und einer Sprungmarke zu einem Kontaktbereich am Seitenende.\n\nHinweis: In der Vorschau öffnet die App aus Sicherheitsgründen keine Links – stattdessen erscheint unter dem Editor eine Meldung, welcher Link angeklickt wurde. So kannst du trotzdem prüfen, ob dein Link stimmt.',
      anforderungen: [
        'Ein Bild mit `src` **und** aussagekräftigem `alt`-Text. Als Bildquelle kannst du `https://placehold.co/400x200?text=Lernen` verwenden.',
        'Ein Link zu `https://developer.mozilla.org`, der sich in einem neuen Tab öffnet – mit `rel="noopener"`.',
        'Ein E-Mail-Link mit `mailto:`.',
        'Ein Link mit `href="#kontakt"` und weiter unten ein Element mit `id="kontakt"`.',
        'Alle Linktexte beschreiben ihr Ziel (kein „hier" oder „klick").',
      ],
      erlaubt: ['`<a>` mit `href`, `target`, `rel`', '`<img>` mit `src`, `alt`, `width`, `height`', '`<h1>`, `<h2>`, `<p>`'],
      start: { html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Meine Lernquellen</title>
  </head>
  <body>
    <h1>Meine Lernquellen</h1>

  </body>
</html>`, css: '' },
      checks: [
        { typ: 'attr', sel: 'img', attr: 'src', label: 'Ein `<img>` mit `src`' },
        { typ: 'attr', sel: 'img', attr: 'alt', wert: '\\S{3,}', label: 'Das Bild hat einen beschreibenden `alt`-Text', tipp: 'Der alt-Text sollte beschreiben, was zu sehen ist (mindestens ein richtiges Wort).' },
        { typ: 'attr', sel: 'a[href*="developer.mozilla.org"]', attr: 'target', wert: '^_blank$', label: 'Link zu MDN mit `target="_blank"`' },
        { typ: 'attr', sel: 'a[target="_blank"]', attr: 'rel', wert: 'noopener', label: 'Der neue-Tab-Link hat `rel="noopener"`' },
        { typ: 'element', sel: 'a[href^="mailto:"]', label: 'Ein E-Mail-Link mit `mailto:`' },
        { typ: 'element', sel: 'a[href="#kontakt"]', label: 'Ein Link mit `href="#kontakt"`' },
        { typ: 'element', sel: '#kontakt', label: 'Ein Element mit `id="kontakt"`' },
        { typ: 'element', sel: 'a', text: '^(hier|klick|klicke hier|hier klicken|link|here|click|click here)$', max: 0, min: 0, label: 'Kein Linktext wie „hier" oder „klick"' },
      ],
      hilfen: [
        'Geh die Anforderungen einzeln durch und überlege jeweils: Welches Element brauche ich – und welche **Attribute** braucht es, damit es funktioniert?',
        'Links: `<a href="ZIEL">Text</a>`. Neuer Tab: zusätzlich `target="_blank" rel="noopener"`. E-Mail: Ziel beginnt mit `mailto:`. Sprungmarke: Ziel beginnt mit `#`, und das Ziel-Element trägt die passende `id`. Bild: `<img src="..." alt="...">`.',
        { text: 'Skelett – ergänze die `___`:', code: `<img src="https://placehold.co/400x200?text=Lernen" alt="___">

<p><a href="https://developer.mozilla.org" target="___" rel="___">___</a></p>
<p><a href="___:lernen@example.com">___</a></p>
<p><a href="___kontakt">Zum Kontaktbereich</a></p>

<h2 ___="kontakt">Kontakt</h2>` },
        { text: 'Ein vergleichbares Beispiel für eine **Vereinsseite**:', code: `<img src="https://placehold.co/300x100?text=Verein" alt="Logo des Schachvereins">
<p><a href="https://lichess.org" target="_blank" rel="noopener">Online Schach spielen auf Lichess</a></p>
<p><a href="mailto:vorstand@example.com">Den Vorstand anschreiben</a></p>
<p><a href="#termine">Zu den Trainingsterminen</a></p>
<h2 id="termine">Trainingstermine</h2>`, erklaerung: 'Jeder Link hat ein klares Ziel und einen Text, der dieses Ziel beschreibt. Die Sprungmarke funktioniert, weil `#termine` und `id="termine"` exakt gleich geschrieben sind.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Meine Lernquellen</title>
  </head>
  <body>
    <h1>Meine Lernquellen</h1>
    <img src="https://placehold.co/400x200?text=Lernen" alt="Platzhalterbild mit der Aufschrift Lernen" width="400" height="200">

    <p><a href="https://developer.mozilla.org" target="_blank" rel="noopener">MDN Web Docs: Nachschlagewerk für HTML und CSS</a></p>
    <p><a href="mailto:lernen@example.com">Meinem Lernpartner eine E-Mail schreiben</a></p>
    <p><a href="#kontakt">Zum Kontaktbereich springen</a></p>

    <h2 id="kontakt">Kontakt</h2>
    <p>Fragen? Schreib mir gerne.</p>
  </body>
</html>`,
        erklaerung: 'Das Bild hat Quelle und Beschreibung. Der externe Link öffnet in einem neuen Tab und ist mit `rel="noopener"` abgesichert. `mailto:` öffnet das E-Mail-Programm. Die Sprungmarke `#kontakt` findet das Element mit `id="kontakt"`. Alle Linktexte sagen, wohin es geht.',
      },
    },
    zusatzaufgabe: {
      titel: 'Pfade auf Papier',
      text: 'Stell dir diese Ordnerstruktur vor:\n\n- projekt/index.html\n- projekt/kontakt.html\n- projekt/bilder/logo.png\n- projekt/blog/artikel.html\n\nSchreibe als HTML-Kommentare im Labor auf: (1) Wie verlinkst du von `index.html` auf `kontakt.html`? (2) Wie bindest du in `index.html` das Logo ein? (3) Wie verlinkst du von `blog/artikel.html` zurück auf `index.html`?',
      start: { html: '<!--\n1. index.html -> kontakt.html:\n2. Logo in index.html:\n3. blog/artikel.html -> index.html:\n-->', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Welches Attribut bestimmt, **wohin** ein Link führt?', optionen: ['`src`', '`href`', '`alt`', '`target`'], richtig: 1,
        erklaerung: '`href` enthält das Linkziel. `src` ist die Quelle bei Bildern, `target` bestimmt, *wo* der Link geöffnet wird (z. B. neuer Tab).' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was zeigt der Browser, wenn dieses Bild nicht geladen werden kann?', code: `<img src="fehlt.png" alt="Foto vom Mond">`, optionen: ['Nichts', 'Eine Fehlermeldung als Pop-up', 'Den Text „Foto vom Mond"', 'Den Dateinamen „fehlt.png"'], richtig: 2,
        erklaerung: 'Lädt das Bild nicht, erscheint der **alt-Text**. Er wird auch von Vorlesesoftware genutzt. Deshalb sollte er beschreiben, was auf dem Bild zu sehen ist.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Der Link soll zum Abschnitt „Preise" springen, tut es aber nicht. Warum?', code: `<a href="preise">Zu den Preisen</a>
...
<h2 id="preise">Preise</h2>`, optionen: ['`<h2>` darf keine id haben', 'Im href fehlt das `#`', 'Es fehlt `target="_blank"`', 'ids dürfen keine Umlaute haben'], richtig: 1,
        erklaerung: 'Für eine Sprungmarke innerhalb der Seite braucht es `href="#preise"`. Ohne `#` sucht der Browser eine Datei oder einen Ordner namens „preise".' },
      { typ: 'text', frage: 'Was ist der Unterschied zwischen einem **absoluten** und einem **relativen** Pfad? Wann nutzt du welchen?',
        muster: 'Ein absoluter Pfad ist eine vollständige Adresse inklusive Protokoll, z. B. `https://example.com/bild.png`. Er funktioniert von überall und wird für **externe** Seiten genutzt. Ein relativer Pfad beschreibt den Weg von der aktuellen Datei aus, z. B. `bilder/logo.png` oder `../index.html`. Er wird für Dateien **im eigenen Projekt** genutzt und funktioniert auch noch, wenn das Projekt auf einen anderen Server umzieht.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe einen Link mit dem Text „Wikipedia", der `https://de.wikipedia.org` in einem **neuen Tab** öffnet – sicher.', pruefen: ['<a[^>]+href\\s*=\\s*"https:\\/\\/(de|en)\\.wikipedia\\.org\\/?"', 'target\\s*=\\s*"_blank"', 'rel\\s*=\\s*"[^"]*noopener', '>\\s*Wikipedia\\s*<\\/a>'], muster: '<a href="https://de.wikipedia.org" target="_blank" rel="noopener">Wikipedia</a>',
        erklaerung: '`target="_blank"` öffnet einen neuen Tab, `rel="noopener"` verhindert, dass die geöffnete Seite auf deine Seite zugreifen kann.', tipp: 'Du brauchst drei Attribute: href, target und rel.' },
    ],
    abschluss: {
      gelernt: ['`<a href>` verlinkt auf Seiten, Sprungmarken (`#id`) und E-Mail-Adressen (`mailto:`).', 'Absolute Pfade für externe Ziele, relative Pfade für Dateien im eigenen Projekt.', '`target="_blank"` immer mit `rel="noopener"`.', '`<img>` braucht `src` und einen beschreibenden `alt`-Text.'],
      begriffe: [
        { begriff: 'href', erklaerung: 'Linkziel eines `<a>`-Elements.' },
        { begriff: 'Absoluter Pfad', erklaerung: 'Vollständige Adresse mit Protokoll, z. B. `https://...`.' },
        { begriff: 'Relativer Pfad', erklaerung: 'Weg von der aktuellen Datei aus, z. B. `bilder/logo.png`.' },
        { begriff: 'Sprungmarke', erklaerung: 'Link auf `#id` innerhalb derselben Seite.' },
        { begriff: 'alt-Text', erklaerung: 'Beschreibung eines Bildes für Vorlesesoftware und Ladefehler.' },
        { begriff: 'rel="noopener"', erklaerung: 'Sicherheitsangabe für Links in neuen Tabs.' },
      ],
      wiederholen: ['Relative Pfade mit `../` sicher lesen können.', 'Erklären, wofür der alt-Text da ist.'],
      bonus: 'Erstelle eine „Bildergalerie" mit drei Bildern von `https://placehold.co` in verschiedenen Größen (z. B. `200x200`, `300x150`). Jedes Bild soll gleichzeitig ein Link sein: Pack das `<img>` dafür in ein `<a>`. Welchen alt-Text braucht ein Bild, das als Link dient? (Tipp: Er sollte das Linkziel beschreiben.)',
      vorschau: 'In **Lektion 5** ordnest du Inhalte: Aufzählungen mit `<ul>` und `<ol>` und Daten in Tabellen mit `<table>` – und lernst, wann eine Tabelle sinnvoll ist und wann nicht.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 5
  {
    id: 'l05', nr: 5, phase: 1, dauer: 35,
    titel: 'Listen und Tabellen',
    ziel: 'Du ordnest Inhalte mit ungeordneten Listen `<ul>`, nummerierten Listen `<ol>` und Tabellen `<table>`. Du weißt, wann welche Struktur passt.',
    warum: 'Navigationsmenüs, Aufgabenlisten, Preisübersichten, Auswertungen: Listen und Tabellen stecken in fast jeder Anwendung. Deine spätere Aufgabenliste in Phase 3 ist zum Beispiel eine `<ul>`, die JavaScript füllt.',
    bezug: 'Listen und Tabellen sind **verschachtelte** Elemente: `<li>` steckt in `<ul>`, `<td>` in `<tr>` in `<table>`. Du hast Verschachtelung schon benutzt: `<head>` und `<body>` stecken in `<html>`. Hier wird sie zur festen Regel.',
    erklaerung: [
      {
        titel: 'Ungeordnete und geordnete Listen',
        text: '- `<ul>` (*unordered list*) – Reihenfolge egal, z. B. Zutaten. Standard: Punkte.\n- `<ol>` (*ordered list*) – Reihenfolge wichtig, z. B. Arbeitsschritte. Standard: Nummern.\n- `<li>` (*list item*) – ein Eintrag. Steht **immer direkt** in `<ul>` oder `<ol>`.\n\nListen lassen sich verschachteln: Ein `<li>` kann eine weitere `<ul>` enthalten.',
        code: `<ol>
  <li>Grundgerüst schreiben</li>
  <li>Inhalte ergänzen</li>
  <li>Im Browser testen</li>
</ol>`,
        analogie: '`<ul>` ist ein Einkaufszettel – egal, ob du zuerst Milch oder Brot holst. `<ol>` ist ein Rezept – die Reihenfolge der Schritte zählt.',
        achtung: 'Zwischen `<ul>` und `<li>` darf nichts anderes stehen. `<ul><p>Text</p></ul>` ist falsch – Text gehört immer in ein `<li>`.',
      },
      {
        titel: 'Tabellen: Zeilen und Zellen',
        text: 'Eine Tabelle besteht aus **Zeilen** (`<tr>`, *table row*), die **Zellen** enthalten:\n\n- `<th>` (*table header*) – Kopfzelle, beschreibt eine Spalte. Standard: fett und zentriert.\n- `<td>` (*table data*) – normale Datenzelle.\n\nFür bessere Struktur teilst du die Tabelle in `<thead>` (Kopfbereich) und `<tbody>` (Datenbereich). `<caption>` gibt der Tabelle eine Überschrift.',
        analogie: 'Wie eine Tabelle in Excel: Jede `<tr>` ist eine Zeile, jede `<td>` ein Kästchen in dieser Zeile. Die Spalten ergeben sich automatisch aus der Anzahl der Zellen pro Zeile.',
      },
      {
        titel: 'Wann Tabelle, wann nicht?',
        text: 'Tabellen sind für **tabellarische Daten**: Informationen, die man sinnvoll in Zeilen und Spalten vergleicht (Planet / Durchmesser / Monde).\n\nTabellen sind **nicht** zum Anordnen von Seitenbereichen da (Menü links, Inhalt rechts). Das war vor 20 Jahren üblich – heute nimmst du dafür CSS mit Flexbox oder Grid (Lektionen 17 und 18).',
      },
    ],
    andersErklaert: 'Denk an eine **Ordnerstruktur auf deinem PC**:\n\n- Eine `<ul>` ist ein Ordner, in dem nur Dateien namens `<li>` liegen dürfen.\n- Eine `<table>` ist ein Ordner mit Unterordnern `<tr>` (Zeilen). In jedem Zeilen-Ordner liegen die Zellen `<td>`.\n\nDu kannst eine Datei nicht direkt in den Tabellen-Ordner legen, ohne sie vorher in einen Zeilen-Ordner zu stecken. Genauso muss jede Zelle in einer Zeile stehen.',
    beispiele: [
      {
        titel: 'Verschachtelte Liste',
        sprache: 'html',
        code: `<h2>Mein Lernplan</h2>
<ol>
  <li>HTML
    <ul>
      <li>Grundgerüst</li>
      <li>Links und Bilder</li>
    </ul>
  </li>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`,
        zeilen: {
          2: 'Eine **geordnete** Liste: Die Reihenfolge der Themen ist wichtig.',
          3: 'Das `<li>` wird hier noch **nicht** geschlossen – es enthält eine Unterliste.',
          4: 'Eine **ungeordnete** Unterliste innerhalb des ersten Listenpunkts.',
          8: 'Erst jetzt wird das erste `<li>` geschlossen – nach der Unterliste.',
        },
        variante: {
          titel: 'Variante: falsch verschachtelt',
          code: `<h2>Mein Lernplan</h2>
<ol>
  <li>HTML</li>
  <ul>
    <li>Grundgerüst</li>
    <li>Links und Bilder</li>
  </ul>
  <li>CSS</li>
  <li>JavaScript</li>
</ol>`,
          erklaerung: 'Hier steht die `<ul>` **direkt** in der `<ol>` – zwischen zwei `<li>`. Das ist ungültig: In einer Liste dürfen nur `<li>` direkt stehen. Die Unterliste gehört **in** das `<li>` hinein.',
        },
      },
      {
        titel: 'Tabelle mit Kopf und Daten',
        sprache: 'html',
        code: `<table>
  <caption>Die inneren Planeten</caption>
  <thead>
    <tr>
      <th>Planet</th>
      <th>Durchmesser</th>
      <th>Monde</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Erde</td>
      <td>12.742 km</td>
      <td>1</td>
    </tr>
    <tr>
      <td>Mars</td>
      <td>6.779 km</td>
      <td>2</td>
    </tr>
  </tbody>
</table>`,
        zeilen: {
          2: '`<caption>` ist die Überschrift der Tabelle und steht direkt nach `<table>`.',
          3: '`<thead>` fasst die Kopfzeile(n) zusammen.',
          5: '`<th>` – eine **Kopfzelle**. Sie beschreibt, was in dieser Spalte steht.',
          10: '`<tbody>` fasst die Datenzeilen zusammen.',
          11: 'Eine neue **Zeile** beginnt.',
          12: '`<td>` – eine **Datenzelle**. Jede Zeile hat hier drei Zellen, passend zu drei Spalten.',
        },
        fehler: [
          { titel: 'Zelle ohne Zeile', code: `<table>
  <td>Erde</td>
  <td>Mars</td>
</table>`, erklaerung: 'Zellen müssen in einer `<tr>` stehen. Der Browser ergänzt die Zeile zwar heimlich, aber spätestens bei mehreren Zeilen gerät die Tabelle durcheinander.' },
          { titel: 'Unterschiedliche Zellenanzahl', code: `<tr><th>Planet</th><th>Monde</th></tr>
<tr><td>Erde</td><td>1</td><td>blau</td></tr>`, erklaerung: 'Die zweite Zeile hat drei Zellen, die Kopfzeile nur zwei. Die dritte Spalte hat keine Überschrift – die Tabelle wird schief.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Lernziele und Planeten-Tabelle',
      text: 'Erstelle eine Seite mit zwei Listen und einer Tabelle.',
      anforderungen: [
        'Eine ungeordnete Liste mit mindestens **drei** Dingen, die du mit Programmieren bauen möchtest.',
        'Eine geordnete Liste mit mindestens **drei** Schritten, wie du eine Webseite aufbaust.',
        'Eine Tabelle mit `<caption>`, einem `<thead>` mit mindestens drei Kopfzellen `<th>` (z. B. Planet, Durchmesser, Monde) und einem `<tbody>` mit mindestens **drei** Datenzeilen.',
        'Jede Datenzeile hat genauso viele Zellen wie die Kopfzeile.',
      ],
      erlaubt: ['`<ul>`, `<ol>`, `<li>`', '`<table>`, `<caption>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>`', '`<h1>`, `<h2>`, `<p>`'],
      start: { html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Listen und Tabellen</title>
  </head>
  <body>
    <h1>Meine Übersicht</h1>

  </body>
</html>`, css: '' },
      checks: [
        { typ: 'element', sel: 'ul > li', min: 3, label: 'Eine `<ul>` mit mindestens drei `<li>`' },
        { typ: 'element', sel: 'ol > li', min: 3, label: 'Eine `<ol>` mit mindestens drei `<li>`' },
        { typ: 'element', sel: 'table > caption', label: 'Die Tabelle hat eine `<caption>`' },
        { typ: 'element', sel: 'table > thead th', min: 3, label: 'Im `<thead>` stehen mindestens drei `<th>`' },
        { typ: 'element', sel: 'table > tbody > tr', min: 3, label: 'Im `<tbody>` stehen mindestens drei Zeilen `<tr>`' },
        { typ: 'element', sel: 'tbody td', min: 9, label: 'Mindestens neun Datenzellen `<td>`', tipp: 'Drei Zeilen mal drei Spalten = neun Zellen.' },
        { typ: 'element', sel: 'ul > :not(li), ol > :not(li)', min: 0, max: 0, label: 'In `<ul>`/`<ol>` stehen direkt nur `<li>`' },
      ],
      hilfen: [
        'Für die Listen: Spielt die Reihenfolge eine Rolle? Davon hängt ab, welche Liste du nimmst. Für die Tabelle: Zeichne sie dir zuerst auf Papier – wie viele Zeilen und Spalten hat sie?',
        'Listen: `<ul>` oder `<ol>`, darin je ein `<li>` pro Eintrag. Tabelle: `<table>` → `<caption>` → `<thead>` mit einer `<tr>` voller `<th>` → `<tbody>` mit mehreren `<tr>`, jede voller `<td>`.',
        { text: 'Skelett der Tabelle – ergänze die `___`:', code: `<table>
  <___>Planeten im Vergleich</___>
  <thead>
    <tr>
      <___>Planet</___>
      <th>___</th>
      <th>___</th>
    </tr>
  </thead>
  <___>
    <tr>
      <td>Erde</td>
      <td>___</td>
      <td>___</td>
    </tr>
    <!-- zwei weitere <tr> ... -->
  </___>
</table>` },
        { text: 'Ein vergleichbares Beispiel – ein **Stundenplan**:', code: `<ul>
  <li>Sport</li>
  <li>Musik</li>
  <li>Kunst</li>
</ul>
<table>
  <caption>Wochenplan</caption>
  <thead>
    <tr><th>Tag</th><th>Fach</th><th>Raum</th></tr>
  </thead>
  <tbody>
    <tr><td>Montag</td><td>Mathe</td><td>101</td></tr>
    <tr><td>Dienstag</td><td>Deutsch</td><td>204</td></tr>
  </tbody>
</table>`, erklaerung: 'Jede Zeile hat genauso viele Zellen wie die Kopfzeile (3). So bleiben die Spalten sauber untereinander. Kurze Zeilen dürfen auch in einer Code-Zeile stehen.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Listen und Tabellen</title>
  </head>
  <body>
    <h1>Meine Übersicht</h1>

    <h2>Das möchte ich bauen</h2>
    <ul>
      <li>Eine eigene Portfolio-Seite</li>
      <li>Eine Aufgabenliste</li>
      <li>Ein kleines Browserspiel</li>
    </ul>

    <h2>So baue ich eine Webseite</h2>
    <ol>
      <li>Grundgerüst schreiben</li>
      <li>Inhalte mit HTML strukturieren</li>
      <li>Mit CSS gestalten</li>
    </ol>

    <table>
      <caption>Die inneren Planeten</caption>
      <thead>
        <tr>
          <th>Planet</th>
          <th>Durchmesser</th>
          <th>Monde</th>
        </tr>
      </thead>
      <tbody>
        <tr><td>Merkur</td><td>4.879 km</td><td>0</td></tr>
        <tr><td>Erde</td><td>12.742 km</td><td>1</td></tr>
        <tr><td>Mars</td><td>6.779 km</td><td>2</td></tr>
      </tbody>
    </table>
  </body>
</html>`,
        erklaerung: 'Die Ziele sind ungeordnet (Reihenfolge egal), die Schritte geordnet (Reihenfolge wichtig). Die Tabelle ist sauber in Überschrift, Kopf- und Datenbereich geteilt, und jede Zeile hat drei Zellen.',
      },
    },
    zusatzaufgabe: {
      titel: 'Eine Liste reparieren',
      text: 'Im Startcode ist eine Liste falsch aufgebaut. Finde die zwei Fehler mit Hilfe der Meldungen unter dem Editor und repariere sie.',
      start: { html: '<ul>\n  <li>Milch</li>\n  Brot\n  <li>Käse\n</ul>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Du schreibst eine Anleitung mit fünf Arbeitsschritten. Welche Liste passt?', optionen: ['`<ul>`', '`<ol>`', '`<table>`', '`<li>` ohne Liste'], richtig: 1,
        erklaerung: 'Bei Arbeitsschritten zählt die Reihenfolge – also `<ol>` (geordnete, nummerierte Liste).' },
      { typ: 'mc', frage: 'Was beschreibt eine `<tr>`?', optionen: ['Eine Spalte', 'Eine Zeile', 'Eine Zelle', 'Die Tabellenüberschrift'], richtig: 1,
        erklaerung: '`<tr>` = *table row* = Zeile. Spalten gibt es in HTML nicht als eigenes Element – sie ergeben sich aus den Zellen pro Zeile.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Was ist hier falsch?', code: `<ul>
  <p>Einkauf:</p>
  <li>Äpfel</li>
  <li>Birnen</li>
</ul>`, optionen: ['`<ul>` braucht eine Nummerierung', 'Ein `<p>` darf nicht direkt in einer `<ul>` stehen', '`<li>` muss `<td>` heißen', 'Nichts'], richtig: 1,
        erklaerung: 'In einer Liste dürfen direkt nur `<li>` stehen. Die Überschrift „Einkauf:" gehört **vor** die Liste.' },
      { typ: 'text', frage: 'Früher wurden ganze Seitenlayouts (Menü links, Inhalt rechts) mit Tabellen gebaut. Warum macht man das heute nicht mehr?',
        muster: 'Tabellen haben eine **Bedeutung**: Sie stehen für tabellarische Daten. Wird eine Tabelle nur für das Layout benutzt, liest Vorlesesoftware die Seite wie eine Datentabelle vor, was verwirrt. Außerdem lassen sich Tabellenlayouts schlecht an kleine Bildschirme anpassen. Für Layouts gibt es heute CSS mit Flexbox und Grid.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine ungeordnete Liste mit den Einträgen „HTML" und „CSS".', pruefen: ['<ul>', '<li>\\s*HTML\\s*<\\/li>', '<li>\\s*CSS\\s*<\\/li>', '<\\/ul>'], muster: `<ul>
  <li>HTML</li>
  <li>CSS</li>
</ul>`, erklaerung: 'Jeder Eintrag ist ein eigenes `<li>`, beide stehen direkt in der `<ul>`.', tipp: 'Die Liste beginnt mit `<ul>`, jeder Eintrag steht in `<li>...</li>`.' },
    ],
    abschluss: {
      gelernt: ['`<ul>` für Listen ohne Reihenfolge, `<ol>` für Schritte.', 'In Listen stehen direkt nur `<li>`; Unterlisten stecken in einem `<li>`.', 'Tabellen: `<table>` → `<tr>` → `<th>`/`<td>`, gegliedert in `<thead>`/`<tbody>`.', 'Tabellen nur für tabellarische Daten, nicht für Layouts.'],
      begriffe: [
        { begriff: '<ul>', erklaerung: 'Ungeordnete Liste (Punkte).' },
        { begriff: '<ol>', erklaerung: 'Geordnete Liste (Nummern).' },
        { begriff: '<li>', erklaerung: 'Listeneintrag.' },
        { begriff: '<tr>', erklaerung: 'Tabellenzeile.' },
        { begriff: '<th> / <td>', erklaerung: 'Kopfzelle / Datenzelle.' },
        { begriff: '<thead> / <tbody>', erklaerung: 'Kopf- und Datenbereich einer Tabelle.' },
      ],
      wiederholen: ['Eine verschachtelte Liste korrekt aufbauen.', 'Eine Tabelle mit thead und tbody ohne Vorlage schreiben.'],
      bonus: 'Finde heraus, was die Attribute `colspan` und `rowspan` bei `<td>` bewirken, und baue eine Tabelle, in der eine Zelle über zwei Spalten geht (z. B. ein Stundenplan mit einer Doppelstunde).',
      vorschau: 'In **Lektion 6** geht es um Container: `<div>` und `<span>`, Verschachtelung und Einrückung – also um die Technik, mit der du später ein ganzes Sonnensystem aus Kästen baust.',
    },
  },
]);
