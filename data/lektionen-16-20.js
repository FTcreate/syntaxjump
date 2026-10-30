/* Phase 2 – CSS beherrschen: Lektionen 16 bis 20 (ausgearbeitet)
   Diese Datei wird nach data/lernpfad-16-90.js geladen und ersetzt dort die geplanten Einträge. */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Lektion 16
  {
    id: 'l16', nr: 16, phase: 2, dauer: 40,
    titel: 'Relative und absolute Positionierung',
    ziel: 'Du verstehst `position: static`, `relative`, `absolute`, `fixed` und `sticky`, weißt, worauf sich `top` und `left` beziehen, und zentrierst ein Element exakt mit `transform`.',
    warum: 'Badges an Karten, Menüs, die über dem Inhalt liegen, Kopfleisten, die beim Scrollen oben bleiben, Planeten auf einer Umlaufbahn: Überall steckt Positionierung dahinter. Und wenn ein Element „irgendwo" auf der Seite landet, ist fast immer ein fehlender Bezugspunkt die Ursache.',
    bezug: 'In Lektion 6 steckte die Erde in ihrer Umlaufbahn. Heute klären wir, wie man sie dort exakt platziert – und **warum** sie nur dann richtig sitzt, wenn ihr Elternelement einen Bezugspunkt hat.',
    erklaerung: [
      {
        titel: 'Der normale Dokumentfluss',
        text: 'Ohne Angabe gilt `position: static`. Elemente stehen dann im **normalen Fluss**: Block-Elemente untereinander, Inline-Elemente nebeneinander in der Zeile. `top`, `left` und Co. haben bei `static` **keine Wirkung**.\n\nAlle anderen Werte von `position` erlauben dir, ein Element gezielt zu verschieben oder aus dem Fluss herauszunehmen.',
        analogie: 'Der Dokumentfluss ist wie eine **Warteschlange**: Jeder steht hinter dem Vorgänger. Positionierung erlaubt einzelnen Personen, sich ein Stück zur Seite zu stellen (`relative`) oder die Schlange ganz zu verlassen (`absolute`).',
      },
      {
        titel: 'relative: verschieben – und Bezugspunkt sein',
        text: '`position: relative` lässt das Element **an seinem Platz im Fluss**. Mit `top`/`left` kannst du es von dort aus ein Stück verschieben – der ursprüngliche Platz bleibt aber reserviert.\n\nViel wichtiger in der Praxis: Ein Element mit `position: relative` wird zum **Bezugspunkt** für absolut positionierte Kinder. Meist schreibt man `position: relative` sogar ohne jede Verschiebung – nur aus diesem Grund.',
      },
      {
        titel: 'absolute: raus aus dem Fluss',
        text: '`position: absolute` nimmt das Element **aus dem Fluss**: Die anderen Elemente tun so, als gäbe es es nicht. Mit `top`, `right`, `bottom` und `left` legst du fest, wo es sitzt – gemessen vom **nächsten positionierten Vorfahren** (also dem nächsten Eltern-, Großeltern- … Element, das selbst `relative`, `absolute`, `fixed` oder `sticky` ist).\n\nGibt es keinen solchen Vorfahren, misst der Browser vom Anfang der **ganzen Seite**. Genau deshalb landen Elemente manchmal „irgendwo oben links".',
        code: `.karte {
  position: relative;   /* Bezugspunkt */
}

.badge {
  position: absolute;
  top: 8px;             /* 8px unter der Oberkante der Karte */
  right: 8px;           /* 8px vor der rechten Kante der Karte */
}`,
        sprache: 'css',
        achtung: 'Der häufigste Positionierungsfehler: `position: absolute` am Kind, aber kein `position: relative` am Elternelement. Das Kind richtet sich dann nach der ganzen Seite statt nach seiner Karte.',
      },
      {
        titel: 'fixed und sticky',
        text: '- `position: fixed` – das Element klebt am **Browserfenster** und scrollt nicht mit (z. B. ein Chat-Button unten rechts). Es ist wie `absolute` aus dem Fluss genommen.\n- `position: sticky` – das Element bleibt im Fluss, bis es beim Scrollen eine Grenze erreicht (z. B. `top: 0`), und **bleibt dann dort kleben**, solange sein Elternelement sichtbar ist. Ideal für Kopfleisten und Tabellenköpfe.',
      },
      {
        titel: 'Exakt zentrieren und übereinander stapeln',
        text: '`top: 50%; left: 50%;` setzt die **linke obere Ecke** des Elements in die Mitte. Damit das Element selbst mittig sitzt, schiebst du es um die Hälfte seiner eigenen Größe zurück: `transform: translate(-50%, -50%);` – die Prozente bei `translate` beziehen sich auf das Element selbst.\n\nÜberlappen sich positionierte Elemente, bestimmt `z-index` die Reihenfolge: Höhere Zahl liegt oben. `z-index` wirkt nur bei positionierten Elementen.',
        code: `.sonne {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}`,
        sprache: 'css',
      },
    ],
    andersErklaert: 'Stell dir eine **Pinnwand** vor:\n\n- Zettel, die einfach untereinander in einer Ablage liegen, sind `static` – sie stapeln sich von selbst.\n- Eine **Pinnwand an der Wand** ist ein Element mit `position: relative`. Sie bleibt, wo sie ist, aber sie ist ein Bezugspunkt.\n- Ein **Zettel mit Pinnnadel** ist `absolute`: Du sagst „10 cm von oben, 5 cm von rechts" – gemessen an **seiner** Pinnwand.\n- Gibt es keine Pinnwand, pinnst du den Zettel eben an die **Hauswand** – also an die ganze Seite. Deshalb landet er dann ganz woanders.\n- Ein Aufkleber auf deiner **Brille** ist `fixed`: Egal wohin du schaust (scrollst), er bleibt im Blickfeld.',
    beispiele: [
      {
        titel: 'Badge an der Karte und eine zentrierte Sonne',
        sprache: 'css',
        html: `<div class="karte">
  <span class="badge">3 neu</span>
  <h2>Nachrichten</h2>
  <p>Ein Badge klebt an der Ecke der Karte.</p>
</div>
<div class="weltall">
  <div class="sonne"></div>
</div>`,
        code: `.karte {
  position: relative;
  max-width: 260px;
  margin: 20px;
  padding: 20px;
  background: white;
  border-radius: 12px;
}

.badge {
  position: absolute;
  top: -10px;
  right: -10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: crimson;
  color: white;
}

.weltall {
  position: relative;
  height: 200px;
  background: #0b1020;
}

.sonne {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: orange;
}`,
        zeilen: {
          2: 'Die Karte wird zum **Bezugspunkt**. Sie selbst bewegt sich nicht.',
          11: 'Das Badge verlässt den Fluss. Die Überschrift rückt nach oben, als wäre das Badge nicht da.',
          12: 'Negative Werte schieben das Badge **über** den Rand der Karte hinaus – typisch für Benachrichtigungs-Zähler.',
          13: '`right` misst von der rechten Kante der Karte, nicht der Seite – weil die Karte `relative` ist.',
          21: 'Auch das Weltall ist Bezugspunkt – für die Sonne.',
          27: 'Die Sonne wird innerhalb des Weltalls positioniert.',
          28: 'Die **linke obere Ecke** der Sonne sitzt jetzt genau in der Mitte …',
          32: '… und `translate(-50%, -50%)` schiebt sie um die halbe eigene Breite und Höhe zurück. Jetzt sitzt ihr **Mittelpunkt** in der Mitte.',
        },
        variante: {
          titel: 'Variante: Bezugspunkt vergessen',
          code: `.karte {
  max-width: 260px;
  margin: 20px;
  padding: 20px;
  background: white;
  border-radius: 12px;
}

.badge {
  position: absolute;
  top: -10px;
  right: -10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: crimson;
  color: white;
}

.weltall {
  position: relative;
  height: 200px;
  background: #0b1020;
}

.sonne {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 60px;
  height: 60px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: orange;
}`,
          erklaerung: 'Nur eine Zeile fehlt: `position: relative` an der Karte. Das Badge sucht nun den nächsten positionierten Vorfahren – es gibt keinen – und richtet sich nach der **ganzen Seite**. Es springt in die rechte obere Ecke der Vorschau. Öffne beide Versionen im Labor und vergleiche.',
        },
        fehler: [
          { titel: 'z-index ohne position', code: `.menue {
  z-index: 100;
}`, erklaerung: '`z-index` wirkt nur bei positionierten Elementen. Ohne `position: relative` (oder absolute, fixed, sticky) passiert nichts – das Menü bleibt unter anderen Elementen.' },
          { titel: 'top bei static', code: `.hinweis {
  top: 20px;
}`, erklaerung: 'Ohne `position` gilt `static`, und dort werden `top`, `left` usw. ignoriert. Erst `position: relative` macht die Verschiebung wirksam.' },
        ],
      },
      {
        titel: 'Eine Kopfleiste, die beim Scrollen kleben bleibt',
        sprache: 'css',
        html: `<header class="kopf">Ich bleibe oben kleben</header>
<div class="inhalt">Scrolle in der Vorschau nach unten.</div>`,
        code: `.kopf {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 12px;
  background: teal;
  color: white;
}

.inhalt {
  height: 1200px;
  background: linear-gradient(white, #cbd5e1);
}`,
        zeilen: {
          2: '`sticky`: Die Kopfleiste scrollt zuerst ganz normal mit …',
          3: '… bis ihre Oberkante den Fensterrand (`top: 0`) erreicht. Dort bleibt sie kleben.',
          4: 'Damit der Inhalt beim Scrollen **unter** der Kopfleiste verschwindet und nicht darüber.',
          11: 'Nur ein hoher Platzhalter, damit es etwas zu scrollen gibt.',
        },
      },
    ],
    aufgabe: {
      titel: 'Planeten-Steckbrief mit Badge',
      text: 'Positioniere die Elemente des Steckbriefs. Das HTML ist fertig, du schreibst nur CSS. Teste in der Vorschau auch das Scrollen.',
      anforderungen: [
        '`.karte` wird zum Bezugspunkt für das Badge.',
        '`.badge` sitzt absolut positioniert an der **rechten oberen Ecke** der Karte (`top` und `right`).',
        '`.bild` wird zum Bezugspunkt für den Planeten.',
        '`.planet` sitzt **exakt in der Mitte** von `.bild` (`top: 50%`, `left: 50%` und `transform`).',
        '`.kopf` bleibt beim Scrollen oben kleben (`sticky` oder `fixed`, mit `top`) und liegt mit `z-index` über dem Inhalt.',
      ],
      erlaubt: ['`position`, `top`, `right`, `bottom`, `left`, `transform`, `z-index`'],
      start: {
        html: `<header class="kopf">Planeten-Steckbriefe</header>
<div class="karte">
  <span class="badge">Neu</span>
  <h2>Mars</h2>
  <div class="bild">
    <div class="planet"></div>
  </div>
  <p>Der rote Planet hat zwei kleine Monde.</p>
</div>
<div class="platzhalter"></div>`,
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.kopf {
  padding: 12px 16px;
  background: #0f766e;
  color: white;
}

.karte {
  max-width: 300px;
  margin: 24px auto;
  padding: 16px;
  background: white;
  border-radius: 12px;
}

.badge {
  padding: 2px 10px;
  border-radius: 999px;
  background: crimson;
  color: white;
  font-size: 12px;
}

.bild {
  height: 140px;
  background: #0b1020;
  border-radius: 8px;
}

.planet {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: tomato;
}

.platzhalter {
  height: 1000px;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.karte', prop: 'position', wert: '^relative$', label: '`.karte` ist Bezugspunkt (`position: relative`)' },
        { typ: 'css', sel: '.badge', prop: 'position', wert: '^absolute$', label: '`.badge` ist absolut positioniert' },
        { typ: 'css', sel: '.badge', prop: 'top', label: '`.badge` hat einen `top`-Wert' },
        { typ: 'css', sel: '.badge', prop: 'right', label: '`.badge` hat einen `right`-Wert' },
        { typ: 'css', sel: '.bild', prop: 'position', wert: '^relative$', label: '`.bild` ist Bezugspunkt' },
        { typ: 'css', sel: '.planet', prop: 'position', wert: '^absolute$', label: '`.planet` ist absolut positioniert' },
        { typ: 'css', sel: '.planet', prop: 'top', wert: '^50%$', label: '`.planet`: `top: 50%`' },
        { typ: 'css', sel: '.planet', prop: 'left', wert: '^50%$', label: '`.planet`: `left: 50%`' },
        { typ: 'css', sel: '.planet', prop: 'transform', wert: 'translate\\(\\s*-50%\\s*,\\s*-50%\\s*\\)', label: '`.planet`: `transform: translate(-50%, -50%)`' },
        { typ: 'css', sel: '.kopf', prop: 'position', wert: '^(sticky|fixed)$', label: '`.kopf` bleibt beim Scrollen sichtbar' },
        { typ: 'css', sel: '.kopf', prop: 'top', label: '`.kopf` hat einen `top`-Wert' },
        { typ: 'css', sel: '.kopf', prop: 'z-index', wert: '^\\d+$', label: '`.kopf` hat einen `z-index`' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Für jedes absolut positionierte Element musst du dich fragen: **Woran** soll es sich ausrichten? Genau dieses Element braucht einen Bezugspunkt.',
        'Bezugspunkte bekommen `position: relative`. Die Kinder bekommen `position: absolute` plus Abstände (`top`, `right` …). Zum exakten Zentrieren: `top: 50%; left: 50%; transform: translate(-50%, -50%);`. Für die Kopfleiste: `position: sticky; top: 0;` und ein `z-index`.',
        { text: 'Skelett – ergänze die Lücken in den passenden Regeln:', sprache: 'css', code: `.karte {
  position: ___;
}

.badge {
  position: ___;
  top: ___;
  right: ___;
}

.bild {
  position: ___;
}

.planet {
  position: absolute;
  top: ___;
  left: ___;
  transform: translate(___, ___);
}

.kopf {
  position: ___;
  top: ___;
  z-index: ___;
}` },
        { text: 'Ein vergleichbares Beispiel – ein **Profilbild mit Online-Punkt**:', sprache: 'css', code: `.profilbild {
  position: relative;
  width: 80px;
  height: 80px;
}

.online-punkt {
  position: absolute;
  bottom: 4px;
  right: 4px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: limegreen;
}`, erklaerung: 'Das Profilbild ist der Bezugspunkt, der Punkt richtet sich nach dessen rechter unterer Ecke. Übertrage das Muster: Karte ↔ Badge, Bild ↔ Planet.' },
      ],
      loesung: {
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.kopf {
  position: sticky;
  top: 0;
  z-index: 10;
  padding: 12px 16px;
  background: #0f766e;
  color: white;
}

.karte {
  position: relative;
  max-width: 300px;
  margin: 24px auto;
  padding: 16px;
  background: white;
  border-radius: 12px;
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
  padding: 2px 10px;
  border-radius: 999px;
  background: crimson;
  color: white;
  font-size: 12px;
}

.bild {
  position: relative;
  height: 140px;
  background: #0b1020;
  border-radius: 8px;
}

.planet {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: tomato;
}

.platzhalter {
  height: 1000px;
}`,
        erklaerung: 'Karte und Bild sind Bezugspunkte (`relative`), Badge und Planet richten sich daran aus (`absolute`). Der Planet wird mit 50 % + `translate(-50%, -50%)` exakt mittig gesetzt – unabhängig von seiner Größe. Die Kopfleiste ist `sticky` und liegt dank `z-index` beim Scrollen über der Karte.',
      },
    },
    zusatzaufgabe: {
      titel: 'Wo landet das Badge?',
      text: 'Im Startcode fehlt der Bezugspunkt. Sag zuerst voraus, wo das Badge erscheinen wird. Prüfe es in der Vorschau. Füge dann `position: relative` an der richtigen Stelle ein und beobachte, wie es springt.',
      start: { html: '<div class="box">\n  <span class="badge">!</span>\n  Ich bin eine Box.\n</div>', css: 'body { padding: 40px; }\n.box { width: 200px; padding: 20px; margin: 40px; border: 2px solid teal; }\n.badge { position: absolute; top: 0; right: 0; background: crimson; color: white; padding: 2px 8px; }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Woran richtet sich ein Element mit `position: absolute` aus?', optionen: ['Immer am Browserfenster', 'Am direkten Elternelement – egal wie es positioniert ist', 'Am nächsten Vorfahren, der selbst positioniert ist (z. B. `relative`)', 'An seinem ursprünglichen Platz im Fluss'], richtig: 2,
        erklaerung: 'Gemessen wird vom nächsten **positionierten** Vorfahren. Ist das direkte Elternelement `static`, sucht der Browser weiter nach oben – notfalls bis zur ganzen Seite.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was passiert mit dem Absatz unter dem Bild, wenn das Bild `position: absolute` bekommt?', code: `<img src="sonne.png" alt="Sonne">
<p>Text unter dem Bild</p>`, optionen: ['Nichts, er bleibt unter dem Bild', 'Er rutscht nach oben, weil das Bild keinen Platz mehr im Fluss einnimmt', 'Er verschwindet', 'Er wird ebenfalls absolut positioniert'], richtig: 1,
        erklaerung: '`absolute` nimmt das Element aus dem Fluss. Für den Absatz ist das Bild „nicht mehr da" – er rückt nach oben und liegt jetzt unter oder über dem Bild.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Das Dropdown-Menü soll über dem Inhalt liegen, verschwindet aber dahinter. Warum?', code: `.dropdown {
  z-index: 999;
  background: white;
}`, sprache: 'css', optionen: ['999 ist zu klein', '`z-index` wirkt nur bei positionierten Elementen – `position` fehlt', 'Der Hintergrund muss transparent sein', '`z-index` gibt es nur bei Bildern'], richtig: 1,
        erklaerung: 'Ohne `position: relative` (oder absolute, fixed, sticky) ignoriert der Browser `z-index`.' },
      { typ: 'text', frage: 'Erkläre den Unterschied zwischen `position: fixed` und `position: sticky` an einem eigenen Beispiel.',
        muster: '`fixed` nimmt das Element aus dem Fluss und heftet es dauerhaft ans Browserfenster – es ist immer an derselben Stelle sichtbar, z. B. ein Chat-Button unten rechts. `sticky` bleibt zunächst im normalen Fluss und scrollt mit, bis es eine Grenze (z. B. `top: 0`) erreicht; dann bleibt es kleben, solange sein Elternelement sichtbar ist – z. B. eine Kopfleiste oder ein Tabellenkopf.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe die drei Deklarationen, mit denen ein absolut positioniertes Element **exakt mittig** in seinem Bezugspunkt sitzt.', sprache: 'css', pruefen: ['top\\s*:\\s*50%', 'left\\s*:\\s*50%', 'translate\\(\\s*-50%\\s*,\\s*-50%\\s*\\)'], muster: `top: 50%;
left: 50%;
transform: translate(-50%, -50%);`,
        erklaerung: '50 % setzt die linke obere Ecke in die Mitte, `translate(-50%, -50%)` schiebt das Element um die Hälfte seiner eigenen Größe zurück.', tipp: 'Zwei Angaben für die Ecke, eine für das Zurückschieben.' },
    ],
    abschluss: {
      gelernt: ['`static` ist der normale Fluss; `top`/`left` wirken dort nicht.', '`relative` verschiebt ohne den Fluss zu verlassen – und macht ein Element zum Bezugspunkt.', '`absolute` verlässt den Fluss und richtet sich am nächsten positionierten Vorfahren aus.', '`fixed` klebt am Fenster, `sticky` klebt ab einer Grenze; `z-index` stapelt positionierte Elemente.'],
      begriffe: [
        { begriff: 'Dokumentfluss', erklaerung: 'Die normale Anordnung der Elemente nacheinander.' },
        { begriff: 'position: relative', erklaerung: 'Bleibt im Fluss, kann verschoben werden, ist Bezugspunkt.' },
        { begriff: 'position: absolute', erklaerung: 'Aus dem Fluss, ausgerichtet am nächsten positionierten Vorfahren.' },
        { begriff: 'position: fixed', erklaerung: 'Am Browserfenster festgeheftet.' },
        { begriff: 'position: sticky', erklaerung: 'Scrollt mit, bis es an einer Grenze kleben bleibt.' },
        { begriff: 'z-index', erklaerung: 'Stapelreihenfolge positionierter Elemente.' },
        { begriff: 'translate(-50%, -50%)', erklaerung: 'Verschiebt um die halbe eigene Größe – zum exakten Zentrieren.' },
      ],
      wiederholen: ['Erklären, warum ein absolutes Element ohne Bezugspunkt „irgendwo" landet.', 'Ein Element exakt zentrieren können.'],
      bonus: 'Baue einen „Zurück nach oben"-Button, der mit `position: fixed` immer unten rechts im Fenster steht (`bottom` und `right`), rund ist und über allem liegt. Er soll ein Link auf `#top` sein – und ganz oben auf der Seite gibt es ein Element mit `id="top"`.',
      vorschau: 'In **Lektion 17** lernst du Flexbox: Elemente in Reihen und Spalten anordnen, Platz verteilen und zentrieren – oft ganz ohne `position`.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 17
  {
    id: 'l17', nr: 17, phase: 2, dauer: 40,
    titel: 'Flexbox',
    ziel: 'Du ordnest Elemente mit Flexbox in einer Reihe oder Spalte an, verteilst den Platz mit `justify-content` und `align-items`, setzt Abstände mit `gap` und lässt Elemente mit `flex-wrap` umbrechen und mit `flex` wachsen.',
    warum: 'Flexbox ist das Werkzeug für fast alle eindimensionalen Layouts: Navigationsleisten, Button-Gruppen, Kartenreihen, zentrierte Inhalte. In jedem modernen Projekt – und in jedem KI-generierten Layout – begegnet dir `display: flex` ständig.',
    bezug: 'In Lektion 16 hast du die Sonne mit `position` und `transform` zentriert. Mit Flexbox geht das in drei Zeilen – und noch viel mehr. Heute verstehst du die Logik dahinter: Hauptachse und Querachse.',
    erklaerung: [
      {
        titel: 'Container und Items',
        text: 'Flexbox hat immer zwei Rollen:\n\n- Der **Flex-Container** – das Elternelement mit `display: flex`.\n- Die **Flex-Items** – seine **direkten** Kinder.\n\nSobald ein Element `display: flex` bekommt, stehen seine Kinder nebeneinander in einer Reihe. Enkel-Elemente sind davon nicht betroffen.',
        achtung: '`display: flex` gehört an das **Elternelement**, nicht an die Kinder, die angeordnet werden sollen. Wer es an die Kinder schreibt, ordnet deren Inhalt an – nicht die Kinder selbst.',
      },
      {
        titel: 'Hauptachse und Querachse',
        text: '`flex-direction` legt die **Hauptachse** fest:\n\n- `row` (Standard) – von links nach rechts\n- `column` – von oben nach unten\n\nDie **Querachse** steht immer senkrecht dazu.\n\n- `justify-content` verteilt die Items entlang der **Hauptachse**: `flex-start`, `center`, `flex-end`, `space-between`, `space-around`, `space-evenly`.\n- `align-items` richtet sie entlang der **Querachse** aus: `stretch` (Standard), `center`, `flex-start`, `flex-end`.',
        analogie: 'Stell dir eine **Perlenkette** vor: Der Faden ist die Hauptachse. `justify-content` verteilt die Perlen entlang des Fadens (zusammengeschoben, in der Mitte, gleichmäßig verteilt). `align-items` bestimmt, ob die Perlen über, auf oder unter dem Faden hängen.',
        achtung: 'Bei `flex-direction: column` tauschen die Rollen: `justify-content` wirkt dann **vertikal**, `align-items` **horizontal**. Das verwirrt am Anfang fast jeden.',
      },
      {
        titel: 'Abstand mit gap',
        text: '`gap` setzt einen Abstand **zwischen** den Items – nicht am Rand. Das ist sauberer als `margin` an jedem Item, weil kein überflüssiger Abstand am Anfang oder Ende entsteht.',
        code: `.links {
  display: flex;
  gap: 16px;
}`,
        sprache: 'css',
      },
      {
        titel: 'Umbrechen und Wachsen',
        text: 'Standardmäßig quetschen sich alle Items in eine Zeile. Mit `flex-wrap: wrap` dürfen sie in die nächste Zeile umbrechen.\n\nMit `flex` steuerst du, wie ein Item wächst und schrumpft. Die Kurzform hat drei Werte: `flex: wachsen schrumpfen grundbreite`.\n\n- `flex: 1` – alle Items teilen sich den freien Platz gleichmäßig.\n- `flex: 1 1 200px` – Grundbreite 200px, darf wachsen und schrumpfen. Zusammen mit `flex-wrap: wrap` ergibt das eine Kartenreihe, die sich automatisch an jede Bildschirmbreite anpasst.',
      },
    ],
    andersErklaert: 'Denk an ein **Bücherregal-Brett**:\n\n- Das Brett ist der Flex-Container (`display: flex`). Die Bücher darauf sind die Items.\n- `justify-content` entscheidet, wie die Bücher entlang des Bretts verteilt werden: alle links, alle in die Mitte, oder gleichmäßig mit Lücken dazwischen (`space-between`).\n- `align-items` entscheidet, wie unterschiedlich hohe Bücher stehen: unten bündig, mittig oder oben bündig.\n- `gap` sind Buchstützen zwischen den Büchern.\n- `flex-wrap: wrap` heißt: Wenn das Brett voll ist, kommen die nächsten Bücher aufs Brett darunter.\n- `flex: 1` heißt: Die Bücher sind aus Gummi und dehnen sich, bis das Brett voll ist.',
    beispiele: [
      {
        titel: 'Navigationsleiste und zentrierte Sonne',
        sprache: 'css',
        html: `<nav class="leiste">
  <span class="logo">Lernseite</span>
  <div class="links">
    <a href="#">Lernpfad</a>
    <a href="#">Labor</a>
    <a href="#">Profil</a>
  </div>
</nav>
<div class="mitte">
  <div class="sonne"></div>
</div>`,
        code: `.leiste {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #1e293b;
}

.logo {
  color: white;
  font-weight: bold;
}

.links {
  display: flex;
  gap: 16px;
}

.links a {
  color: #5eead4;
}

.mitte {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background: #0b1020;
}

.sonne {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: orange;
}`,
        zeilen: {
          2: 'Die Leiste wird Flex-Container. Ihre **direkten Kinder** – Logo und Link-Gruppe – stehen nebeneinander.',
          3: '`space-between`: erstes Item ganz links, letztes ganz rechts, der Rest dazwischen.',
          4: 'Logo und Links werden **vertikal** mittig ausgerichtet (Querachse).',
          15: 'Auch die Link-Gruppe ist ein Flex-Container – Flexbox lässt sich verschachteln.',
          16: 'Abstand **zwischen** den Links, kein Abstand am Rand.',
          24: 'Klassisches Zentrieren: Flex-Container …',
          25: '… horizontal mittig (Hauptachse) …',
          26: '… und vertikal mittig (Querachse). Kein `position` und kein `transform` nötig.',
        },
        variante: {
          titel: 'Variante: Links untereinander (flex-direction: column)',
          code: `.leiste {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #1e293b;
}

.logo {
  color: white;
  font-weight: bold;
}

.links {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.links a {
  color: #5eead4;
}

.mitte {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  background: #0b1020;
}

.sonne {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: orange;
}`,
          erklaerung: 'Eine Zeile ändert die Hauptachse der Link-Gruppe auf **vertikal**. `gap` gilt jetzt zwischen den Zeilen. So baut man z. B. ein Menü für schmale Bildschirme.',
        },
        fehler: [
          { titel: 'display: flex am falschen Element', code: `.links a {
  display: flex;
  gap: 16px;
}`, erklaerung: 'Hier wird jeder **Link** zum Flex-Container – für seinen eigenen Text. Die Links selbst stehen weiterhin ohne Abstand nebeneinander. `display: flex` gehört an das Elternelement `.links`.' },
          { titel: 'Zentrieren ohne Höhe', code: `.mitte {
  display: flex;
  align-items: center;
}`, erklaerung: 'Vertikal zentrieren geht nur, wenn der Container höher ist als sein Inhalt. Ohne `height` oder `min-height` ist der Container genau so hoch wie die Sonne – es gibt nichts zu zentrieren.' },
        ],
      },
      {
        titel: 'Kartenreihe, die umbricht',
        sprache: 'css',
        html: `<div class="reihe">
  <div class="karte">Merkur</div>
  <div class="karte">Venus</div>
  <div class="karte">Erde</div>
  <div class="karte">Mars</div>
  <div class="karte">Jupiter</div>
</div>`,
        code: `.reihe {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.karte {
  flex: 1 1 140px;
  padding: 16px;
  background: #ccfbf1;
  border-radius: 8px;
}`,
        zeilen: {
          2: 'Die Karten stehen nebeneinander …',
          3: '… und dürfen in die nächste Zeile umbrechen, wenn der Platz nicht reicht.',
          4: 'Gleichmäßiger Abstand – horizontal **und** vertikal.',
          8: 'Jede Karte ist mindestens etwa 140px breit und wächst, um die Zeile zu füllen. Zieh das Fenster schmaler: Die Karten ordnen sich selbst neu.',
        },
      },
    ],
    aufgabe: {
      titel: 'Kopfleiste und Planetenkarten',
      text: 'Ordne die Seite mit Flexbox an. Das HTML ist fertig. Prüfe das Ergebnis auch bei schmalem Fenster.',
      anforderungen: [
        '`.leiste`: Logo links, Links rechts (`space-between`), beides vertikal mittig.',
        '`.links`: die Links nebeneinander mit Abstand per `gap`.',
        '`.karten`: Die Karten stehen nebeneinander, brechen bei Platzmangel um und haben Abstand per `gap`.',
        '`.karte`: Jede Karte wächst mit (`flex-grow` 1 oder mehr) und hat eine Grundbreite in `px`, `rem` oder `em` (über `flex-basis` oder `flex`).',
      ],
      erlaubt: ['`display: flex`, `flex-direction`, `justify-content`, `align-items`, `gap`, `flex-wrap`, `flex`, `flex-grow`, `flex-basis`'],
      start: {
        html: `<nav class="leiste">
  <span class="logo">Sonnensystem</span>
  <div class="links">
    <a href="#">Planeten</a>
    <a href="#">Monde</a>
    <a href="#">Sterne</a>
  </div>
</nav>
<main class="karten">
  <article class="karte"><h2>Merkur</h2><p>Der kleinste Planet.</p></article>
  <article class="karte"><h2>Venus</h2><p>Der heißeste Planet.</p></article>
  <article class="karte"><h2>Erde</h2><p>Unser Zuhause.</p></article>
  <article class="karte"><h2>Mars</h2><p>Der rote Planet.</p></article>
</main>`,
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.leiste {
  padding: 12px 20px;
  background: #0f172a;
}

.logo {
  color: white;
  font-weight: bold;
}

.links a {
  color: #5eead4;
}

.karten {
  padding: 20px;
}

.karte {
  padding: 16px;
  background: white;
  border-radius: 10px;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.leiste', prop: 'display', wert: '^flex$', label: '`.leiste` ist ein Flex-Container' },
        { typ: 'css', sel: '.leiste', prop: 'justify-content', wert: 'space-between', label: '`.leiste`: `justify-content: space-between`' },
        { typ: 'css', sel: '.leiste', prop: 'align-items', wert: 'center', label: '`.leiste`: vertikal mittig (`align-items: center`)' },
        { typ: 'css', sel: '.links', prop: 'display', wert: '^flex$', label: '`.links` ist ein Flex-Container' },
        { typ: 'css', sel: '.links', prop: ['column-gap', 'gap'], label: '`.links` hat Abstand per `gap`' },
        { typ: 'css', sel: '.karten', prop: 'display', wert: '^flex$', label: '`.karten` ist ein Flex-Container' },
        { typ: 'css', sel: '.karten', prop: 'flex-wrap', wert: '^wrap$', label: '`.karten` darf umbrechen' },
        { typ: 'css', sel: '.karten', prop: ['row-gap', 'gap'], label: '`.karten` hat Abstand per `gap`' },
        { typ: 'css', sel: '.karte', prop: 'flex-grow', wert: '^[1-9]', label: '`.karte` wächst mit' },
        { typ: 'css', sel: '.karte', prop: 'flex-basis', wert: '^[1-9][\\d.]*(px|rem|em)$', label: '`.karte` hat eine Grundbreite' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Frag dich bei jeder Gruppe: Welches Element ist das **Elternelement** der Dinge, die ich anordnen will? Genau dort gehört Flexbox hin.',
        '`display: flex` an `.leiste`, `.links` und `.karten`. In der Leiste: `justify-content: space-between` und `align-items: center`. In `.karten`: `flex-wrap: wrap` und `gap`. Jede `.karte` bekommt `flex: 1 1 180px` (wachsen, schrumpfen, Grundbreite).',
        { text: 'Skelett:', sprache: 'css', code: `.leiste {
  display: ___;
  justify-content: ___;
  align-items: ___;
}

.links {
  display: flex;
  gap: ___;
}

.karten {
  display: flex;
  flex-wrap: ___;
  gap: ___;
}

.karte {
  flex: ___ ___ ___px;
}` },
        { text: 'Ein vergleichbares Beispiel – eine **Fußleiste** mit Copyright links und Social-Links rechts, darüber eine Reihe von Preis-Kacheln:', sprache: 'css', code: `.fuss {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.social {
  display: flex;
  gap: 8px;
}

.preise {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.preis {
  flex: 1 1 220px;
}`, erklaerung: 'Das Muster ist immer dasselbe: Flexbox an den Container, Verteilung mit `justify-content`, Ausrichtung mit `align-items`, Abstand mit `gap`, und `flex` an die Items, die wachsen sollen.' },
      ],
      loesung: {
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.leiste {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #0f172a;
}

.logo {
  color: white;
  font-weight: bold;
}

.links {
  display: flex;
  gap: 16px;
}

.links a {
  color: #5eead4;
}

.karten {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px;
}

.karte {
  flex: 1 1 180px;
  padding: 16px;
  background: white;
  border-radius: 10px;
}`,
        erklaerung: 'Die Leiste verteilt Logo und Link-Gruppe auf die beiden Enden und zentriert sie vertikal. Die Link-Gruppe ist selbst ein Flex-Container mit `gap`. Die Karten brechen um und wachsen mit `flex: 1 1 180px` so, dass jede Zeile gefüllt ist – auf breiten Bildschirmen vier nebeneinander, auf dem Handy eine pro Zeile.',
      },
    },
    zusatzaufgabe: {
      titel: 'justify-content ausprobieren',
      text: 'Im Startcode stehen drei Kästen in einem Flex-Container. Ändere den Wert von `justify-content` nacheinander in `flex-start`, `center`, `flex-end`, `space-between`, `space-around` und `space-evenly`. Beschreibe jeden Wert in einem Kommentar mit eigenen Worten. Danach dasselbe mit `align-items`.',
      start: { html: '<div class="box">\n  <div>1</div>\n  <div class="gross">2</div>\n  <div>3</div>\n</div>', css: '.box {\n  display: flex;\n  justify-content: flex-start;\n  align-items: stretch;\n  height: 160px;\n  background: #e2e8f0;\n}\n\n.box div {\n  width: 60px;\n  background: teal;\n  color: white;\n}\n\n.box .gross {\n  height: 100px;\n}\n\n/* flex-start:\n   center:\n   flex-end:\n   space-between:\n   space-around:\n   space-evenly: */' },
    },
    quiz: [
      { typ: 'mc', frage: 'Welche Elemente werden durch `display: flex` angeordnet?', optionen: ['Das Element selbst', 'Seine direkten Kinder', 'Alle Nachfahren, auch Enkel', 'Seine Geschwister'], richtig: 1,
        erklaerung: 'Nur die **direkten Kinder** werden zu Flex-Items. Enkel bleiben unbeeinflusst – sie werden erst angeordnet, wenn ihr eigenes Elternelement ebenfalls `display: flex` bekommt.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Ein Container hat `display: flex; flex-direction: column; justify-content: center;`. In welche Richtung werden die Items zentriert?', optionen: ['Horizontal', 'Vertikal', 'Gar nicht', 'In beide Richtungen'], richtig: 1,
        erklaerung: 'Bei `column` verläuft die Hauptachse von oben nach unten. `justify-content` wirkt auf die Hauptachse – also **vertikal**. Für horizontales Zentrieren bräuchtest du hier `align-items: center`.' },
      { typ: 'mc', frage: 'Was ist der Vorteil von `gap` gegenüber `margin` an jedem Item?', optionen: ['`gap` ist schneller', '`gap` erzeugt Abstand nur **zwischen** den Items, nicht am Rand', '`gap` funktioniert auch ohne Flexbox', 'Es gibt keinen Unterschied'], richtig: 1,
        erklaerung: 'Mit `margin` entsteht auch vor dem ersten oder nach dem letzten Item Abstand, den man dann wieder entfernen muss. `gap` setzt ihn genau dazwischen.' },
      { typ: 'text', frage: 'Ein Kollege schreibt `display: flex` an jede Karte, damit die Karten nebeneinander stehen. Es funktioniert nicht. Erkläre ihm, warum, und was er ändern muss.',
        muster: '`display: flex` ordnet die **Kinder** des Elements an, an dem es steht. An jeder Karte ordnet es also den Inhalt der Karte (Überschrift, Text) an – nicht die Karten selbst. Damit die Karten nebeneinander stehen, gehört `display: flex` an das **gemeinsame Elternelement** der Karten, z. B. `.karten`.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Regel für `.mitte`, die ihren Inhalt horizontal **und** vertikal zentriert (mit Flexbox).', sprache: 'css', pruefen: ['\\.mitte\\s*\\{', 'display\\s*:\\s*flex', 'justify-content\\s*:\\s*center', 'align-items\\s*:\\s*center'], muster: `.mitte {
  display: flex;
  justify-content: center;
  align-items: center;
}`, erklaerung: 'Flex-Container, Hauptachse mittig, Querachse mittig. Damit vertikales Zentrieren sichtbar wird, braucht der Container zusätzlich eine Höhe.', tipp: 'Drei Deklarationen: Container, Hauptachse, Querachse.' },
    ],
    abschluss: {
      gelernt: ['`display: flex` am Elternelement ordnet die direkten Kinder an.', 'Hauptachse (`flex-direction`) und Querachse; `justify-content` vs. `align-items`.', '`gap` für Abstände zwischen Items.', '`flex-wrap: wrap` und `flex: 1 1 200px` für Reihen, die sich selbst anpassen.'],
      begriffe: [
        { begriff: 'Flex-Container', erklaerung: 'Element mit `display: flex`.' },
        { begriff: 'Flex-Item', erklaerung: 'Direktes Kind eines Flex-Containers.' },
        { begriff: 'Hauptachse', erklaerung: 'Richtung der Anordnung (`row` oder `column`).' },
        { begriff: 'justify-content', erklaerung: 'Verteilung entlang der Hauptachse.' },
        { begriff: 'align-items', erklaerung: 'Ausrichtung entlang der Querachse.' },
        { begriff: 'gap', erklaerung: 'Abstand zwischen den Items.' },
        { begriff: 'flex', erklaerung: 'Kurzform für Wachsen, Schrumpfen und Grundbreite.' },
      ],
      wiederholen: ['Vorhersagen, wie `justify-content` bei `column` wirkt.', 'Eine Navigationsleiste mit Logo links und Links rechts ohne Vorlage bauen.'],
      bonus: 'Spiele **Flexbox Froggy** (flexboxfroggy.com, kostenlos, keine Anmeldung, auch auf Deutsch). Notiere dir in der Wissenssammlung die Eigenschaft, die dich am meisten überrascht hat.',
      vorschau: 'In **Lektion 18** kommt CSS Grid: Layouts in Zeilen **und** Spalten gleichzeitig – perfekt für Dashboards und Galerien.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 18
  {
    id: 'l18', nr: 18, phase: 2, dauer: 40,
    titel: 'CSS Grid',
    ziel: 'Du baust zweidimensionale Layouts mit `display: grid`, legst Spalten mit `fr`, `repeat()` und `minmax()` fest, benennst Bereiche mit `grid-template-areas` und weißt, wann Grid und wann Flexbox passt.',
    warum: 'Dashboards, Bildergalerien, ganze Seitenlayouts mit Kopf, Seitenleiste und Fuß: Grid macht das mit wenigen Zeilen. Dein Praxisprojekt in Phase 4 ist genau so ein Dashboard.',
    bezug: 'Flexbox (Lektion 17) ordnet in **einer** Richtung an. Grid ordnet in **zwei** Richtungen gleichzeitig an. Viele Begriffe kennst du schon: `gap`, `justify-…`, `align-…`.',
    erklaerung: [
      {
        titel: 'Ein Raster aus Zeilen und Spalten',
        text: 'Mit `display: grid` wird ein Element zum **Grid-Container**. Seine direkten Kinder werden in ein Raster einsortiert.\n\n`grid-template-columns` legt die Spalten fest – ein Wert pro Spalte:\n\n- `grid-template-columns: 200px 1fr;` – erste Spalte 200px, zweite nimmt den Rest.\n- `fr` (*fraction*, Anteil) verteilt den **freien Platz**: `1fr 2fr` heißt, die zweite Spalte bekommt doppelt so viel wie die erste.\n\n`grid-template-rows` funktioniert genauso für Zeilen. `gap` setzt den Abstand zwischen Zellen.',
        analogie: 'Grid ist wie ein **Schachbrett** oder eine Tabelle in Excel: Du legst zuerst die Spalten und Zeilen fest, dann stellst du die Figuren (Elemente) in die Felder.',
        code: `.seite {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 16px;
}`,
        sprache: 'css',
      },
      {
        titel: 'repeat() und minmax()',
        text: '- `repeat(4, 1fr)` – vier gleich breite Spalten, kurz für `1fr 1fr 1fr 1fr`.\n- `minmax(150px, 1fr)` – eine Spalte ist mindestens 150px, darf aber bis zu einem Anteil wachsen.\n\nKombiniert ergibt das eine der nützlichsten Zeilen in ganz CSS:',
        code: `.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}`,
        sprache: 'css',
        analogie: '`auto-fill` heißt: „So viele Spalten, wie hineinpassen." Auf dem Handy werden es zwei, auf dem großen Monitor acht – ganz ohne Media Queries.',
      },
      {
        titel: 'Bereiche benennen mit grid-template-areas',
        text: 'Statt mit Zeilen- und Spaltennummern zu rechnen, kannst du das Layout **wie eine Zeichnung** beschreiben. Jede Zeichenkette ist eine Zeile, jedes Wort eine Zelle. Gleiche Namen nebeneinander bilden einen gemeinsamen Bereich.\n\nDie Kinder ordnest du mit `grid-area: name;` einem Bereich zu.',
        code: `.seite {
  display: grid;
  grid-template-columns: 200px 1fr;
  grid-template-areas:
    "kopf  kopf"
    "menue inhalt"
    "fuss  fuss";
}

.kopf { grid-area: kopf; }`,
        sprache: 'css',
        achtung: 'Jede Zeile in `grid-template-areas` muss gleich viele Wörter haben wie es Spalten gibt, und Bereiche müssen rechteckig sein. Sonst ignoriert der Browser die ganze Angabe.',
      },
      {
        titel: 'Grid oder Flexbox?',
        text: '- **Flexbox**: eine Richtung, Inhalt bestimmt die Größe (Navigationsleiste, Button-Gruppe, Kartenreihe).\n- **Grid**: zwei Richtungen, das Raster bestimmt die Größe (Seitenlayout, Dashboard, Galerie mit gleich großen Kacheln).\n\nIn der Praxis kombiniert man beides: Grid für das große Seitenlayout, Flexbox für die Anordnung **innerhalb** der Bereiche.',
      },
    ],
    andersErklaert: 'Denk an den **Grundriss einer Wohnung**, den du auf Karopapier zeichnest:\n\n- Zuerst legst du die Spalten und Zeilen des Karopapiers fest (`grid-template-columns`, `grid-template-rows`).\n- Dann schreibst du in die Kästchen, welcher Raum wohin kommt: oben über die ganze Breite „Flur", darunter links „Küche", rechts „Wohnzimmer" – das ist `grid-template-areas`.\n- Zum Schluss stellst du die Möbel in die Räume: `grid-area: kueche`.\n\n`fr` ist dabei wie „ein Teil vom Rest": Wenn das Wohnzimmer `2fr` und die Küche `1fr` bekommt, ist das Wohnzimmer doppelt so breit.',
    beispiele: [
      {
        titel: 'Dashboard-Layout mit benannten Bereichen',
        sprache: 'css',
        html: `<div class="seite">
  <header class="kopf">Kopf</header>
  <nav class="seitenleiste">Menü</nav>
  <main class="inhalt">Inhalt</main>
  <footer class="fuss">Fuß</footer>
</div>`,
        code: `.seite {
  display: grid;
  grid-template-columns: 180px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "kopf kopf"
    "menue inhalt"
    "fuss fuss";
  gap: 10px;
  min-height: 300px;
}

.kopf { grid-area: kopf; background: #99f6e4; }
.seitenleiste { grid-area: menue; background: #c7d2fe; }
.inhalt { grid-area: inhalt; background: #f1f5f9; }
.fuss { grid-area: fuss; background: #fde68a; }`,
        zeilen: {
          2: 'Die Seite wird zum Grid-Container.',
          3: 'Zwei Spalten: links fest 180px, rechts der ganze Rest (`1fr`).',
          4: 'Drei Zeilen: Kopf und Fuß so hoch wie ihr Inhalt (`auto`), die Mitte nimmt den Rest.',
          5: 'Jetzt wird das Layout **gezeichnet** – eine Zeichenkette pro Zeile.',
          7: 'Zweite Zeile: links das Menü, rechts der Inhalt.',
          9: '`gap` gilt zwischen allen Zeilen und Spalten.',
          13: '`grid-area` legt den Kopf in den Bereich „kopf" – er erstreckt sich über beide Spalten.',
        },
        variante: {
          titel: 'Variante: Menü rechts statt links',
          code: `.seite {
  display: grid;
  grid-template-columns: 1fr 180px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "kopf kopf"
    "inhalt menue"
    "fuss fuss";
  gap: 10px;
  min-height: 300px;
}

.kopf { grid-area: kopf; background: #99f6e4; }
.seitenleiste { grid-area: menue; background: #c7d2fe; }
.inhalt { grid-area: inhalt; background: #f1f5f9; }
.fuss { grid-area: fuss; background: #fde68a; }`,
          erklaerung: 'Nur die Spaltenbreiten und die Zeichnung ändern sich – das HTML bleibt gleich. Genau das ist die Stärke von Grid: Das Layout steht im CSS, nicht in der Reihenfolge des HTML.',
        },
        fehler: [
          { titel: 'Ungleich lange Zeilen', code: `grid-template-areas:
  "kopf kopf"
  "menue"
  "fuss fuss";`, erklaerung: 'Die zweite Zeile hat nur ein Wort, die Spalten sind aber zwei. Die ganze Angabe ist ungültig und wird ignoriert – alle Bereiche stapeln sich untereinander.' },
          { titel: 'Grid am falschen Element', code: `.kopf {
  display: grid;
  grid-area: kopf;
}`, erklaerung: '`display: grid` gehört an den Container (`.seite`), `grid-area` an die Kinder. Hier wird der Kopf selbst zum Grid – der Seite fehlt das Raster.' },
        ],
      },
      {
        titel: 'Galerie, die sich selbst anpasst',
        sprache: 'css',
        html: `<div class="galerie">
  <div></div><div></div><div></div><div></div>
  <div></div><div></div><div></div><div></div>
</div>`,
        code: `.galerie {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 8px;
}

.galerie div {
  aspect-ratio: 1;
  background: #0d9488;
  border-radius: 6px;
}`,
        zeilen: {
          2: 'Grid-Container für die Kacheln.',
          3: 'So viele Spalten, wie hineinpassen – jede mindestens 120px, der Rest wird gerecht verteilt. Zieh das Fenster schmaler und breiter!',
          4: 'Abstand zwischen allen Kacheln.',
          8: '`aspect-ratio: 1` macht jede Kachel quadratisch – die Höhe folgt der Breite.',
        },
      },
    ],
    aufgabe: {
      titel: 'Dein Lern-Dashboard',
      text: 'Baue mit Grid ein Dashboard-Layout: Kopf oben, Menü links, Hauptbereich rechts, Fuß unten. Im Hauptbereich sollen die Abzeichen als Galerie erscheinen, die sich an die Breite anpasst.',
      anforderungen: [
        '`.dashboard` ist ein Grid-Container mit Spalten, die `fr` verwenden.',
        '`.dashboard` beschreibt das Layout mit `grid-template-areas` und den Bereichen `kopf`, `menue`, `haupt` und `fuss`.',
        '`.kopf`, `.menue`, `.haupt` und `.fuss` werden mit `grid-area` ihren Bereichen zugeordnet.',
        '`.dashboard` hat Abstand per `gap`.',
        '`.abzeichen` ist ein Grid mit `repeat(auto-fill, minmax(...))` (oder `auto-fit`).',
      ],
      erlaubt: ['`display: grid`, `grid-template-columns`, `grid-template-rows`, `grid-template-areas`, `grid-area`, `gap`, `repeat()`, `minmax()`'],
      start: {
        html: `<div class="dashboard">
  <header class="kopf"><h1>Mein Lern-Dashboard</h1></header>
  <aside class="menue">Lernpfad<br>Labor<br>Erfolge</aside>
  <main class="haupt">
    <h2>Abzeichen</h2>
    <div class="abzeichen">
      <div>HTML</div><div>CSS</div><div>Flex</div><div>Grid</div><div>JS</div><div>API</div>
    </div>
  </main>
  <footer class="fuss">Weiter so!</footer>
</div>`,
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #e2e8f0;
}

.kopf, .menue, .haupt, .fuss {
  padding: 12px;
  background: white;
  border-radius: 8px;
}

.kopf h1 {
  margin: 0;
  font-size: 1.4rem;
}

.abzeichen div {
  padding: 16px;
  text-align: center;
  background: #ccfbf1;
  border-radius: 8px;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.dashboard', prop: 'display', wert: '^grid$', label: '`.dashboard` ist ein Grid-Container' },
        { typ: 'css', sel: '.dashboard', prop: 'grid-template-columns', wert: 'fr', label: '`.dashboard`: Spalten mit `fr`' },
        { typ: 'css', sel: '.dashboard', prop: 'grid-template-areas', wert: 'kopf[\\s\\S]*menue[\\s\\S]*haupt[\\s\\S]*fuss', label: '`.dashboard`: `grid-template-areas` mit kopf, menue, haupt, fuss' },
        { typ: 'css', sel: '.kopf', prop: 'grid-row-start', wert: '^kopf$', label: '`.kopf` im Bereich `kopf`' },
        { typ: 'css', sel: '.menue', prop: 'grid-row-start', wert: '^menue$', label: '`.menue` im Bereich `menue`' },
        { typ: 'css', sel: '.haupt', prop: 'grid-row-start', wert: '^haupt$', label: '`.haupt` im Bereich `haupt`' },
        { typ: 'css', sel: '.fuss', prop: 'grid-row-start', wert: '^fuss$', label: '`.fuss` im Bereich `fuss`' },
        { typ: 'css', sel: '.dashboard', prop: ['row-gap', 'gap'], label: '`.dashboard` hat Abstand per `gap`' },
        { typ: 'css', sel: '.abzeichen', prop: 'display', wert: '^grid$', label: '`.abzeichen` ist ein Grid-Container' },
        { typ: 'css', sel: '.abzeichen', prop: 'grid-template-columns', wert: 'repeat\\(\\s*auto-(fill|fit)\\s*,\\s*minmax\\(', label: '`.abzeichen`: `repeat(auto-fill, minmax(...))`' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Zeichne das Layout zuerst auf Papier als Raster: Wie viele Spalten und Zeilen brauchst du? Welcher Bereich liegt in welchen Zellen? Diese Zeichnung kannst du fast wörtlich in `grid-template-areas` übernehmen.',
        'Am Container: `display: grid`, `grid-template-columns` (z. B. `200px 1fr`), `grid-template-areas` mit drei Zeilen aus je zwei Wörtern und `gap`. An jedem Bereich: `grid-area: name;`. Für die Galerie: `grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));`.',
        { text: 'Skelett:', sprache: 'css', code: `.dashboard {
  display: ___;
  grid-template-columns: ___ ___;
  grid-template-areas:
    "___ ___"
    "___ ___"
    "___ ___";
  gap: ___;
}

.kopf  { grid-area: ___; }
.menue { grid-area: ___; }
.haupt { grid-area: ___; }
.fuss  { grid-area: ___; }

.abzeichen {
  display: grid;
  grid-template-columns: repeat(___, minmax(___, 1fr));
  gap: ___;
}` },
        { text: 'Ein vergleichbares Layout – eine **Blogseite** mit Seitenleiste rechts:', sprache: 'css', code: `.blog {
  display: grid;
  grid-template-columns: 3fr 1fr;
  grid-template-areas:
    "titel  titel"
    "artikel seite";
  gap: 20px;
}

.titel   { grid-area: titel; }
.artikel { grid-area: artikel; }
.seite   { grid-area: seite; }`, erklaerung: 'Der Titel nimmt die ganze erste Zeile ein, weil er in beiden Spalten steht. Der Artikel bekommt drei Teile der Breite, die Seitenleiste einen. Übertrage das auf vier Bereiche in drei Zeilen.' },
      ],
      loesung: {
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #e2e8f0;
}

.dashboard {
  display: grid;
  grid-template-columns: 180px 1fr;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "kopf kopf"
    "menue haupt"
    "fuss fuss";
  gap: 12px;
  min-height: 100vh;
  padding: 12px;
}

.kopf { grid-area: kopf; }
.menue { grid-area: menue; }
.haupt { grid-area: haupt; }
.fuss { grid-area: fuss; }

.kopf, .menue, .haupt, .fuss {
  padding: 12px;
  background: white;
  border-radius: 8px;
}

.kopf h1 {
  margin: 0;
  font-size: 1.4rem;
}

.abzeichen {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 10px;
}

.abzeichen div {
  padding: 16px;
  text-align: center;
  background: #ccfbf1;
  border-radius: 8px;
}`,
        erklaerung: 'Das große Layout steht als „Zeichnung" in `grid-template-areas`: Kopf und Fuß über beide Spalten, dazwischen Menü und Hauptbereich. Jedes Kind wird per `grid-area` einsortiert. Die Abzeichen bilden ein eigenes, inneres Grid, das so viele Spalten erzeugt, wie Platz ist.',
      },
    },
    zusatzaufgabe: {
      titel: 'fr verstehen',
      text: 'Im Startcode stehen drei farbige Spalten. Ändere `grid-template-columns` nacheinander auf `1fr 1fr 1fr`, `1fr 2fr 1fr`, `100px 1fr 1fr` und `repeat(3, 1fr)`. Beschreibe in einem Kommentar, wie sich die Breiten verändern.',
      start: { html: '<div class="raster">\n  <div>A</div>\n  <div>B</div>\n  <div>C</div>\n</div>', css: '.raster {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 8px;\n}\n\n.raster div {\n  padding: 20px;\n  background: #a5b4fc;\n  text-align: center;\n}\n\n/* Beobachtungen: */' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was bedeutet `grid-template-columns: 1fr 3fr;`?', optionen: ['Eine Spalte 1px, eine 3px breit', 'Zwei Spalten; die zweite bekommt dreimal so viel freien Platz wie die erste', 'Drei Spalten', 'Eine Spalte, die über drei Zeilen geht'], richtig: 1,
        erklaerung: '`fr` steht für einen Anteil am freien Platz. 1fr + 3fr = 4 Teile; die erste Spalte bekommt ein Viertel, die zweite drei Viertel.' },
      { typ: 'mc', frage: 'Wann ist Grid besser geeignet als Flexbox?', optionen: ['Für eine Reihe von Buttons', 'Für ein Seitenlayout mit Zeilen **und** Spalten', 'Zum Zentrieren eines einzelnen Elements', 'Grid ist immer besser'], richtig: 1,
        erklaerung: 'Grid ist für zweidimensionale Layouts gedacht. Für eine einzelne Reihe ist Flexbox meist einfacher. Häufig kombiniert man beides.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Das Layout funktioniert nicht – alle Bereiche stehen untereinander. Warum?', code: `.seite {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-areas:
    "kopf kopf"
    "menue inhalt fuss";
}`, sprache: 'css', optionen: ['`grid-template-areas` braucht Kommas', 'Die zweite Zeile hat drei Wörter, es gibt aber nur zwei Spalten – die Angabe ist ungültig', 'Bereichsnamen müssen großgeschrieben werden', '`1fr` ist bei Areas verboten'], richtig: 1,
        erklaerung: 'Jede Zeile muss gleich viele Zellen haben wie es Spalten gibt. Ist die Zeichnung ungültig, verwirft der Browser die ganze Eigenschaft.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Eine Galerie hat `grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));` und ist 650px breit (ohne gap). Wie viele Spalten entstehen?', optionen: ['2', '3', '4', '6'], richtig: 1,
        erklaerung: 'Es passen drei Spalten zu mindestens 200px hinein (600px). Eine vierte (800px) passt nicht. Die drei Spalten teilen sich dann die 650px gleichmäßig.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Regel für `.raster`, die ein Grid mit **vier gleich breiten Spalten** und 10px Abstand erzeugt. Nutze `repeat()`.', sprache: 'css', pruefen: ['\\.raster\\s*\\{', 'display\\s*:\\s*grid', 'grid-template-columns\\s*:\\s*repeat\\(\\s*4\\s*,\\s*1fr\\s*\\)', 'gap\\s*:\\s*10px'], muster: `.raster {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}`, erklaerung: '`repeat(4, 1fr)` ist die Kurzform für vier gleich breite Spalten.', tipp: 'repeat(Anzahl, Breite)' },
    ],
    abschluss: {
      gelernt: ['`display: grid` ordnet direkte Kinder in Zeilen und Spalten an.', '`fr` verteilt freien Platz; `repeat()` und `minmax()` sparen Schreibarbeit und machen Raster flexibel.', '`grid-template-areas` beschreibt Layouts wie eine Zeichnung; `grid-area` ordnet zu.', 'Grid für zwei Dimensionen, Flexbox für eine – oft kombiniert.'],
      begriffe: [
        { begriff: 'Grid-Container', erklaerung: 'Element mit `display: grid`.' },
        { begriff: 'fr', erklaerung: 'Anteil am freien Platz.' },
        { begriff: 'repeat()', erklaerung: 'Wiederholt Spalten- oder Zeilenangaben.' },
        { begriff: 'minmax()', erklaerung: 'Mindest- und Höchstgröße einer Spur.' },
        { begriff: 'auto-fill', erklaerung: 'So viele Spalten, wie hineinpassen.' },
        { begriff: 'grid-template-areas', erklaerung: 'Layout als benannte Bereiche.' },
        { begriff: 'grid-area', erklaerung: 'Ordnet ein Element einem Bereich zu.' },
      ],
      wiederholen: ['Ein Seitenlayout mit `grid-template-areas` ohne Vorlage schreiben.', 'Entscheiden, ob Grid oder Flexbox passt.'],
      bonus: 'Spiele **Grid Garden** (cssgridgarden.com, kostenlos, auch auf Deutsch). Erweitere danach dein Dashboard: Auf schmalen Bildschirmen soll das Menü unter dem Kopf stehen (Tipp: Das geht später elegant mit einer Media Query in Lektion 24 – versuche schon einmal, die passende zweite Version von `grid-template-areas` aufzuschreiben).',
      vorschau: 'In **Lektion 19** gestaltest du Oberflächen mit Farbverläufen und Schatten – vom Sternenhimmel bis zur leuchtenden Sonne.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 19
  {
    id: 'l19', nr: 19, phase: 2, dauer: 35,
    titel: 'Hintergründe und Schatten',
    ziel: 'Du gestaltest Hintergründe mit Farben, linearen und radialen Verläufen sowie mehreren Ebenen, steuerst Größe und Position mit `background-size` und setzt `box-shadow` und `text-shadow` gezielt für Tiefe und Leuchteffekte ein.',
    warum: 'Verläufe und Schatten geben Oberflächen Tiefe und Struktur: Karten, die leicht schweben, Buttons, die sich abheben, ein Hero-Bereich mit Stimmung. Richtig dosiert wirkt eine Seite damit sofort hochwertiger – übertrieben wirkt sie schnell unruhig.',
    bezug: 'Bisher waren deine Flächen einfarbig. Heute lernst du Verläufe und Schatten kennen – damit bekommt die Sonne aus den vorigen Lektionen endlich ihr Leuchten.',
    erklaerung: [
      {
        titel: 'Farbe oder Bild?',
        text: '`background-color` setzt eine einfarbige Fläche. `background-image` legt ein **Bild** darüber – und für CSS ist auch ein **Farbverlauf** ein Bild.\n\nDie Kurzform `background` kann beides: `background: #0b1020;` oder `background: linear-gradient(...);`.',
        achtung: '`background-color: linear-gradient(...)` funktioniert **nicht** – ein Verlauf ist ein Bild, keine Farbe. Nutze `background-image` oder die Kurzform `background`.',
      },
      {
        titel: 'Lineare und radiale Verläufe',
        text: '- `linear-gradient(richtung, farbe1, farbe2, …)` – Verlauf entlang einer Linie. Richtung z. B. `to bottom`, `to right` oder `45deg`. Hinter jeder Farbe kann eine Position stehen: `#312e81 60%`.\n- `radial-gradient(form at position, farbe1, farbe2)` – Verlauf von einem Punkt nach außen, z. B. `circle at 30% 30%` für einen Lichtpunkt oben links.',
        code: `.himmel {
  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);
}

.kugel {
  background: radial-gradient(circle at 30% 30%, white, steelblue);
}`,
        sprache: 'css',
        analogie: 'Ein linearer Verlauf ist wie ein **Abendhimmel**: oben dunkel, unten orange. Ein radialer Verlauf ist wie eine **Taschenlampe** auf einer Wand: innen hell, nach außen dunkler.',
      },
      {
        titel: 'Mehrere Ebenen und Größe',
        text: '`background-image` kann mehrere Bilder (oder Verläufe) gleichzeitig enthalten, getrennt durch Kommas. Das erste liegt **oben**.\n\n- `background-size` – Größe einer Kachel, z. B. `200px 160px`, oder `cover` (füllt die Fläche, schneidet notfalls ab).\n- `background-repeat` – ob und wie sich das Bild wiederholt (Standard: wiederholen).\n- `background-position` – wo das Bild sitzt, z. B. `center`.',
      },
      {
        titel: 'box-shadow und text-shadow',
        text: '`box-shadow: x y unschärfe ausdehnung farbe;`\n\n- **x / y** – Verschiebung nach rechts / unten\n- **Unschärfe** (*blur*) – je größer, desto weicher\n- **Ausdehnung** (*spread*, optional) – vergrößert den Schatten\n- **Farbe** – meist halbtransparent mit `rgba()`\n- optional `inset` – Schatten nach innen\n\nMehrere Schatten trennst du mit Kommas – so entsteht ein Leuchten in mehreren Stufen.\n\n`text-shadow: x y unschärfe farbe;` funktioniert genauso für Text (ohne spread und inset).',
        code: `.karte {
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
}

.sonne {
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);
}`,
        sprache: 'css',
        achtung: 'Weniger ist mehr: Harte, schwarze Schatten (`5px 5px 0 black`) wirken schnell billig. Für Karten nimm große Unschärfe und wenig Deckkraft.',
      },
    ],
    andersErklaert: 'Stell dir eine **Bühne** vor:\n\n- `background-color` ist die gestrichene Rückwand.\n- `background-image` sind bemalte Leinwände, die du davor aufhängst – mehrere hintereinander sind möglich, die vorderste verdeckt die hinteren.\n- Ein Verlauf ist eine Leinwand, auf der die Farbe sanft ineinander übergeht.\n- `box-shadow` ist der Schatten, den ein Scheinwerfer hinter einem Gegenstand auf den Boden wirft: Weit weg und weich, wenn der Gegenstand schwebt; scharf und dicht, wenn er auf dem Boden steht.\n- Ein farbiger Schatten ohne Verschiebung (`0 0 40px orange`) ist kein Schatten mehr, sondern ein **Leuchten**.',
    beispiele: [
      {
        titel: 'Sonnenaufgang mit schwebender Karte',
        sprache: 'css',
        html: `<div class="himmel">
  <div class="sonne"></div>
  <h1>Sonnenaufgang</h1>
</div>
<div class="karte">Ich schwebe dank Schatten.</div>`,
        code: `.himmel {
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);
}

.sonne {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff7c2, #f59e0b);
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);
}

h1 {
  color: white;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
}

.karte {
  margin: 24px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.15);
}`,
        zeilen: {
          7: 'Linearer Verlauf von oben nach unten: Nachtblau → Violett (bei 60 %) → Orange.',
          14: 'Radialer Verlauf mit hellem Punkt oben links – die Sonne wirkt dadurch kugelig.',
          15: '**Zwei** Schatten ohne Verschiebung, durch Komma getrennt: ein enges, kräftiges und ein weites, schwaches Leuchten.',
          20: 'Ein leichter Textschatten verbessert die Lesbarkeit auf unruhigem Hintergrund.',
          28: 'Typischer Karten-Schatten: nach unten verschoben, sehr weich, kaum deckend. Die Karte scheint zu schweben.',
        },
        variante: {
          titel: 'Variante: harter Schatten',
          code: `.himmel {
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom, #0b1020, #312e81 60%, #f97316);
}

.sonne {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff7c2, #f59e0b);
  box-shadow: 0 0 20px rgba(245, 158, 11, 0.9), 0 0 60px rgba(245, 158, 11, 0.5);
}

h1 {
  color: white;
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.6);
}

.karte {
  margin: 24px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 8px 8px 0 black;
}`,
          erklaerung: 'Ohne Unschärfe und mit voller Deckkraft wirkt der Schatten wie ein aufgeklebter schwarzer Kasten. Das kann als bewusster Stil („Brutalismus") funktionieren – für ein ruhiges, professionelles Design ist der weiche Schatten besser.',
        },
        fehler: [
          { titel: 'Verlauf als Farbe', code: `.himmel {
  background-color: linear-gradient(navy, orange);
}`, erklaerung: 'Ein Verlauf ist ein Bild. Als `background-color` ist er ungültig, und der Browser ignoriert die Zeile. Das Labor meldet: „Der Wert ist für background-color ungültig".' },
          { titel: 'Komma vergessen', code: `.sonne {
  box-shadow: 0 0 20px orange 0 0 60px yellow;
}`, erklaerung: 'Ohne Komma liest der Browser alles als **einen** Schatten mit zu vielen Werten – die ganze Angabe ist ungültig.' },
        ],
      },
      {
        titel: 'Sternenhimmel aus mehreren Verläufen',
        sprache: 'css',
        html: '<div class="sterne"></div>',
        code: `.sterne {
  height: 160px;
  background-color: #05070f;
  background-image:
    radial-gradient(2px 2px at 20px 30px, white, transparent),
    radial-gradient(1px 1px at 90px 70px, white, transparent),
    radial-gradient(2px 2px at 150px 120px, #cbd5e1, transparent);
  background-size: 200px 160px;
}`,
        zeilen: {
          3: 'Die dunkle Grundfarbe liegt ganz hinten.',
          4: 'Drei **Ebenen** in einem `background-image`, getrennt durch Kommas.',
          5: 'Ein winziger radialer Verlauf von Weiß zu Transparent ergibt einen Stern an Position 20px/30px.',
          8: 'Jede Kachel ist 200×160px groß und wird wiederholt – aus drei Sternen wird ein ganzer Himmel.',
        },
      },
    ],
    aufgabe: {
      titel: 'Weltraum-Startseite',
      text: 'Gib der Startseite Tiefe und Stimmung. Das HTML und das Layout sind fertig – du ergänzt Verläufe und Schatten.',
      anforderungen: [
        '`.hero` bekommt einen **linearen** Verlauf als Hintergrund.',
        '`.sonne` bekommt einen **radialen** Verlauf als Hintergrund.',
        '`.sonne` leuchtet mit **mindestens zwei** Schatten (durch Komma getrennt).',
        'Die Überschrift `h1` bekommt einen `text-shadow`.',
        '`.karte` bekommt einen weichen `box-shadow` und abgerundete Ecken.',
      ],
      erlaubt: ['`background`, `background-color`, `background-image`, `background-size`, `linear-gradient()`, `radial-gradient()`, `box-shadow`, `text-shadow`, `border-radius`'],
      start: {
        html: `<section class="hero">
  <div class="sonne"></div>
  <h1>Willkommen im All</h1>
</section>
<section class="infos">
  <div class="karte"><h2>Sonne</h2><p>Ein Stern aus Wasserstoff und Helium.</p></div>
  <div class="karte"><h2>Erde</h2><p>Unser blauer Heimatplanet.</p></div>
</section>`,
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.hero {
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: #0b1020;
}

.sonne {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: orange;
}

h1 {
  color: white;
}

.infos {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 24px;
}

.karte {
  flex: 1 1 220px;
  padding: 20px;
  background: white;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.hero', prop: 'background-image', wert: 'linear-gradient', label: '`.hero`: linearer Verlauf' },
        { typ: 'css', sel: '.sonne', prop: 'background-image', wert: 'radial-gradient', label: '`.sonne`: radialer Verlauf' },
        { typ: 'css', sel: '.sonne', prop: 'box-shadow', wert: 'px\\s*,', label: '`.sonne`: mindestens zwei Schatten', tipp: 'Mehrere Schatten werden durch ein Komma getrennt.' },
        { typ: 'css', sel: ['h1', '.hero h1'], prop: 'text-shadow', label: '`h1`: Textschatten' },
        { typ: 'css', sel: '.karte', prop: 'box-shadow', label: '`.karte`: Schatten' },
        { typ: 'css', sel: '.karte', prop: 'border-top-left-radius', label: '`.karte`: abgerundete Ecken' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Überlege für jedes Element: Brauche ich eine Fläche (Hintergrund) oder einen Schatten? Und soll der Verlauf von einer Seite zur anderen gehen oder von einem Punkt nach außen?',
        'Hero: `background: linear-gradient(to bottom, farbe1, farbe2);`. Sonne: `background: radial-gradient(circle at 35% 35%, hell, dunkel);` und `box-shadow: 0 0 20px farbe, 0 0 60px farbe;`. Überschrift: `text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);`. Karte: `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);` und `border-radius`.',
        { text: 'Skelett:', sprache: 'css', code: `.hero {
  background: ___(to bottom, ___, ___);
}

.sonne {
  background: ___(circle at 35% 35%, ___, ___);
  box-shadow: 0 0 ___ ___, 0 0 ___ ___;
}

h1 {
  text-shadow: ___ ___ ___ ___;
}

.karte {
  box-shadow: 0 ___ ___ rgba(0, 0, 0, ___);
  border-radius: ___;
}` },
        { text: 'Das Beispiel „Sonnenaufgang mit schwebender Karte" in Abschnitt C enthält alle Techniken. Ein weiteres vergleichbares Beispiel – ein **leuchtender Button**:', sprache: 'css', code: `.neon {
  background: linear-gradient(135deg, #22d3ee, #6366f1);
  color: white;
  border-radius: 999px;
  box-shadow: 0 0 10px rgba(34, 211, 238, 0.8), 0 0 30px rgba(99, 102, 241, 0.5);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
}`, erklaerung: 'Ein diagonaler Verlauf, zwei Schatten für ein gestuftes Leuchten und ein feiner Textschatten für bessere Lesbarkeit.' },
      ],
      loesung: {
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.hero {
  min-height: 50vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to bottom, #05070f, #1e1b4b 70%, #4c1d95);
}

.sonne {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #fff7c2, #f59e0b);
  box-shadow: 0 0 25px rgba(245, 158, 11, 0.9), 0 0 80px rgba(245, 158, 11, 0.45);
}

h1 {
  color: white;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
}

.infos {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  padding: 24px;
}

.karte {
  flex: 1 1 220px;
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.12);
}`,
        erklaerung: 'Der Hero bekommt einen Nachthimmel-Verlauf. Die Sonne wirkt durch den versetzten radialen Verlauf kugelig und leuchtet in zwei Stufen. Der Textschatten hebt die Überschrift ab. Die Karten schweben dank weichem, kaum deckendem Schatten.',
      },
    },
    zusatzaufgabe: {
      titel: 'Schatten-Regler',
      text: 'Im Startcode hat die Box einen Schatten mit vier Zahlen. Verändere **immer nur eine Zahl** und beobachte die Wirkung: x, y, Unschärfe, Ausdehnung. Schreibe zu jeder Zahl einen Kommentar, was sie bewirkt. Probiere zum Schluss `inset`.',
      start: { html: '<div class="box">Schatten</div>', css: 'body { padding: 40px; background: #f1f5f9; }\n\n.box {\n  width: 160px;\n  padding: 30px;\n  background: white;\n  box-shadow: 0 10px 20px 0 rgba(0, 0, 0, 0.2);\n}\n\n/* x:\n   y:\n   Unschärfe:\n   Ausdehnung: */' },
    },
    quiz: [
      { typ: 'mc', frage: 'Warum funktioniert `background-color: linear-gradient(red, blue);` nicht?', optionen: ['Rot und Blau passen nicht zusammen', 'Ein Verlauf ist für CSS ein **Bild**, keine Farbe', 'Es fehlt eine Richtung', 'Verläufe gibt es nur bei Text'], richtig: 1,
        erklaerung: 'Verläufe gehören zu `background-image` (oder zur Kurzform `background`). Als Farbe sind sie ungültig, und die Zeile wird ignoriert.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie wirkt dieser Schatten?', code: `box-shadow: 0 0 40px orange;`, sprache: 'css', optionen: ['Ein harter Schatten nach rechts unten', 'Ein gleichmäßiges orangefarbenes Leuchten rundherum', 'Gar nicht, weil x und y 0 sind', 'Ein Schatten nach innen'], richtig: 1,
        erklaerung: 'Ohne Verschiebung (x = 0, y = 0), aber mit großer Unschärfe verteilt sich der Schatten gleichmäßig um das Element – er wirkt wie ein Leuchten.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Die Sonne soll zweifach leuchten, leuchtet aber gar nicht. Warum?', code: `.sonne {
  box-shadow: 0 0 20px orange 0 0 60px gold;
}`, sprache: 'css', optionen: ['Zwei Schatten sind nicht erlaubt', 'Zwischen den beiden Schatten fehlt das Komma', '`gold` ist keine gültige Farbe', 'Es fehlt `inset`'], richtig: 1,
        erklaerung: 'Mehrere Schatten werden durch Kommas getrennt. Ohne Komma ist der Wert ungültig, und die ganze Zeile wird verworfen.' },
      { typ: 'text', frage: 'Woran erkennt man einen gut gemachten Karten-Schatten in einem ruhigen, professionellen Design? Nenne mindestens zwei Merkmale.',
        muster: 'Er ist **weich** (große Unschärfe), **dezent** (geringe Deckkraft, z. B. `rgba(0, 0, 0, 0.1)`), meist leicht **nach unten** verschoben (wie Licht von oben) und nicht reines Schwarz. Er hebt die Karte vom Hintergrund ab, ohne Aufmerksamkeit auf sich selbst zu ziehen.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Deklaration für einen Hintergrund, der **von links nach rechts** von `navy` zu `teal` verläuft.', sprache: 'css', pruefen: ['background(-image)?\\s*:\\s*linear-gradient\\(', 'to right', 'navy', 'teal'], muster: 'background: linear-gradient(to right, navy, teal);',
        erklaerung: 'Die Richtung `to right` steht als erstes Argument, danach die Farben in Reihenfolge.', tipp: 'linear-gradient(Richtung, Farbe1, Farbe2)' },
    ],
    abschluss: {
      gelernt: ['Verläufe sind Bilder: `background-image` oder `background`, nicht `background-color`.', '`linear-gradient` mit Richtung und Farbstopps, `radial-gradient` von einem Punkt aus.', 'Mehrere Hintergrund-Ebenen und mehrere Schatten werden mit Kommas getrennt.', '`box-shadow`: x, y, Unschärfe, Ausdehnung, Farbe – weich und dezent wirkt professionell.'],
      begriffe: [
        { begriff: 'background-image', erklaerung: 'Bild oder Verlauf als Hintergrund.' },
        { begriff: 'linear-gradient', erklaerung: 'Farbverlauf entlang einer Richtung.' },
        { begriff: 'radial-gradient', erklaerung: 'Farbverlauf von einem Punkt nach außen.' },
        { begriff: 'Farbstopp', erklaerung: 'Farbe mit Position in einem Verlauf, z. B. `violet 60%`.' },
        { begriff: 'background-size', erklaerung: 'Größe einer Hintergrundkachel, z. B. `cover`.' },
        { begriff: 'box-shadow', erklaerung: 'Schatten oder Leuchten um ein Element.' },
        { begriff: 'text-shadow', erklaerung: 'Schatten hinter Text.' },
      ],
      wiederholen: ['Die vier Zahlen von `box-shadow` erklären.', 'Einen Verlauf mit drei Farben und Richtung aus dem Kopf schreiben.'],
      bonus: 'Baue einen Sternenhimmel mit **fünf** Sterngrößen als Hintergrund für das Weltall im Projekt „Sonnensystem". Experimentiere mit `background-size`: Was passiert, wenn du zwei Ebenen unterschiedliche Kachelgrößen gibst? (Tipp: `background-size` akzeptiert ebenfalls eine Kommaliste.)',
      vorschau: 'In **Lektion 20** sprichst du Zustände wie „Maus darüber" oder „Tastaturfokus" an und erzeugst mit `::before` und `::after` Inhalte nur mit CSS.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 20
  {
    id: 'l20', nr: 20, phase: 2, dauer: 40,
    titel: 'Pseudoklassen und Pseudoelemente',
    ziel: 'Du sprichst Zustände (`:hover`, `:focus-visible`, `:active`) und Positionen (`:first-child`, `:last-child`, `:nth-child()`) gezielt an und erzeugst mit `::before` und `::after` zusätzliche Inhalte nur mit CSS.',
    warum: 'Ohne Pseudoklassen gäbe es keine Hover-Effekte, keinen sichtbaren Tastaturfokus und keine Zebrastreifen in Tabellen. Ein sichtbarer Fokus ist außerdem Pflicht für Barrierefreiheit: Wer die Tastatur benutzt, muss sehen, wo er gerade ist.',
    bezug: 'Mit Selektoren sprichst du bisher Elemente an, die im HTML stehen. Heute kommen Zustände wie „Maus darüber" und Inhalte dazu, die nur im CSS existieren. Dabei lernst du den Unterschied zwischen **einem** Doppelpunkt (Pseudoklasse) und **zwei** Doppelpunkten (Pseudoelement).',
    erklaerung: [
      {
        titel: 'Pseudoklassen: Zustände und Positionen',
        text: 'Eine **Pseudoklasse** beginnt mit **einem** Doppelpunkt und wählt Elemente in einem bestimmten **Zustand** oder an einer bestimmten **Position** aus – ohne dass du dafür eine Klasse ins HTML schreiben musst.\n\nZustände:\n\n- `:hover` – die Maus ist über dem Element\n- `:focus-visible` – das Element hat den Tastaturfokus (z. B. per Tab-Taste)\n- `:active` – das Element wird gerade geklickt\n- `:checked`, `:disabled` – bei Formularfeldern',
        code: `.knopf:hover {
  background: #0f766e;
}

.knopf:focus-visible {
  outline: 3px solid orange;
}`,
        sprache: 'css',
        achtung: 'Entferne **nie** den Fokus-Rahmen (`outline: none`), ohne einen sichtbaren Ersatz zu schaffen. Menschen, die mit der Tastatur navigieren, wissen sonst nicht mehr, wo sie sind. Und: Auf Touch-Geräten gibt es kein echtes `:hover` – wichtige Informationen dürfen nie nur beim Darüberfahren sichtbar sein.',
      },
      {
        titel: 'Positionen: first-child, last-child, nth-child',
        text: '- `li:first-child` – das erste Kind seines Elternelements (wenn es ein `li` ist)\n- `li:last-child` – das letzte Kind\n- `li:nth-child(2)` – das zweite Kind\n- `li:nth-child(even)` oder `li:nth-child(2n)` – jedes gerade (2., 4., 6. …)\n- `li:nth-child(odd)` – jedes ungerade\n\nDas ist perfekt für Zebrastreifen in Listen und Tabellen.',
        analogie: '`:nth-child` ist wie das **Durchzählen** in einer Schulklasse: „Alle mit gerader Nummer treten vor." Die Schüler müssen dafür kein Namensschild tragen – ihre Position reicht.',
      },
      {
        titel: 'Pseudoelemente: ::before und ::after',
        text: 'Ein **Pseudoelement** beginnt mit **zwei** Doppelpunkten und erzeugt ein **zusätzliches, unsichtbares Kind** im Element – als erstes (`::before`) oder letztes (`::after`) Kind. Es existiert nicht im HTML, nur im CSS.\n\nPflicht ist die Eigenschaft `content`. Ohne `content` erscheint das Pseudoelement **nicht** – auch nicht, wenn es Größe und Farbe hat. Für reine Deko schreibst du `content: "";`.',
        code: `.pflicht::after {
  content: " *";
  color: crimson;
}`,
        sprache: 'css',
        achtung: 'Inhalte aus `::before`/`::after` sind reine Dekoration. Wichtige Informationen gehören ins HTML – manche Vorlesesoftware liest CSS-Inhalte gar nicht oder nicht verlässlich vor.',
      },
      {
        titel: 'Weitere nützliche Pseudoelemente',
        text: '- `::placeholder` – der graue Beispieltext in Eingabefeldern\n- `::selection` – markierter Text\n- `::first-letter`, `::first-line` – erster Buchstabe oder erste Zeile eines Textes',
      },
    ],
    andersErklaert: 'Denk an ein **Theater**:\n\n- Eine **Pseudoklasse** (ein Doppelpunkt) ist wie eine Regieanweisung, die vom Moment abhängt: „Wenn das Publikum klatscht (`:hover`), verbeugt sich der Schauspieler." Oder: „Der erste Schauspieler in der Reihe (`:first-child`) trägt einen Hut." Die Schauspieler sind dieselben – nur ihr Zustand oder ihre Position zählt.\n- Ein **Pseudoelement** (zwei Doppelpunkte) ist wie ein **Requisit**, das die Bühnentechnik dazustellt: Es steht nicht im Drehbuch (HTML), erscheint aber auf der Bühne – vor (`::before`) oder hinter (`::after`) dem Schauspieler. Ohne Requisit auf der Liste (`content`) wird nichts aufgestellt.',
    beispiele: [
      {
        titel: 'Zebraliste, Button-Zustände und Tipp-Symbol',
        sprache: 'css',
        html: `<ul class="liste">
  <li>Merkur</li>
  <li>Venus</li>
  <li>Erde</li>
  <li>Mars</li>
</ul>
<a class="knopf" href="#">Mehr erfahren</a>
<p class="tipp">Pseudoelemente erzeugen Inhalte nur mit CSS.</p>`,
        code: `.liste li:nth-child(even) {
  background: #f1f5f9;
}

.liste li:first-child {
  font-weight: bold;
}

.knopf {
  display: inline-block;
  padding: 8px 16px;
  background: teal;
  color: white;
}

.knopf:hover {
  background: #0f766e;
}

.knopf:focus-visible {
  outline: 3px solid orange;
  outline-offset: 2px;
}

.tipp::before {
  content: "Tipp: ";
  font-weight: bold;
  color: teal;
}`,
        zeilen: {
          1: '`:nth-child(even)` – jedes **gerade** Listenelement (Venus, Mars) bekommt einen Hintergrund.',
          5: '`:first-child` – nur Merkur wird fett.',
          16: '`:hover` – fahr in der Vorschau mit der Maus über den Button.',
          20: '`:focus-visible` – klicke in die Vorschau und drücke die **Tab-Taste**: Der Button bekommt einen orangefarbenen Rahmen.',
          25: '`::before` – zwei Doppelpunkte: ein neues Pseudoelement **vor** dem Text.',
          26: 'Ohne `content` wäre das Pseudoelement unsichtbar. Hier ist sein Inhalt der Text „Tipp: ".',
        },
        variante: {
          titel: 'Variante: content vergessen',
          code: `.liste li:nth-child(even) {
  background: #f1f5f9;
}

.liste li:first-child {
  font-weight: bold;
}

.knopf {
  display: inline-block;
  padding: 8px 16px;
  background: teal;
  color: white;
}

.knopf:hover {
  background: #0f766e;
}

.knopf:focus-visible {
  outline: 3px solid orange;
  outline-offset: 2px;
}

.tipp::before {
  font-weight: bold;
  color: teal;
}`,
          erklaerung: 'Nur die `content`-Zeile fehlt – und das „Tipp: " ist verschwunden, obwohl Farbe und Schrift noch da sind. Ohne `content` wird kein Pseudoelement erzeugt.',
        },
        fehler: [
          { titel: 'Leerzeichen vor dem Doppelpunkt', code: `.knopf :hover {
  background: #0f766e;
}`, erklaerung: 'Mit Leerzeichen heißt der Selektor: „ein Element **innerhalb** von `.knopf`, über dem die Maus ist". Der Button selbst reagiert nicht. Pseudoklassen werden direkt angehängt: `.knopf:hover`.' },
          { titel: 'Fokus entfernt', code: `button:focus {
  outline: none;
}`, erklaerung: 'So sieht niemand mehr, welcher Button gerade per Tastatur ausgewählt ist. Wenn dir der Standard-Rahmen nicht gefällt, gestalte einen eigenen mit `:focus-visible` – entfernen ist keine Lösung.' },
        ],
      },
      {
        titel: 'Pflichtfeld-Sternchen mit ::after',
        sprache: 'css',
        html: `<label class="pflicht" for="mail">E-Mail</label>
<input id="mail" name="mail" required>`,
        code: `.pflicht::after {
  content: " *";
  color: crimson;
}`,
        zeilen: {
          1: '`::after` hängt ein Pseudoelement **hinter** den Text des Labels.',
          2: 'Das Sternchen wird per CSS erzeugt – im HTML steht nur „E-Mail". So bleibt der Text sauber, und alle Pflichtfelder bekommen das Zeichen automatisch.',
        },
      },
    ],
    aufgabe: {
      titel: 'Interaktive Planetenliste',
      text: 'Mach die Liste und das Formular lebendiger – nur mit Pseudoklassen und Pseudoelementen. Das HTML bleibt unverändert. Teste den Fokus mit der **Tab-Taste** in der Vorschau.',
      anforderungen: [
        'Jedes zweite (gerade) Listenelement bekommt einen Hintergrund.',
        'Das erste Listenelement wird fett.',
        '`.knopf` ändert beim Darüberfahren seine Hintergrundfarbe.',
        '`.knopf` bekommt bei Tastaturfokus einen sichtbaren `outline` (mit `:focus-visible`).',
        '`.hinweis` bekommt mit `::before` einen vorangestellten Text oder ein Zeichen.',
        'Jedes Label mit der Klasse `pflicht` bekommt mit `::after` ein Sternchen `*`.',
      ],
      erlaubt: ['`:hover`, `:focus-visible`, `:first-child`, `:nth-child()`', '`::before`, `::after` mit `content`'],
      start: {
        html: `<h1>Planeten</h1>
<ul class="planeten">
  <li>Merkur</li>
  <li>Venus</li>
  <li>Erde</li>
  <li>Mars</li>
  <li>Jupiter</li>
</ul>
<p class="hinweis">Klicke auf einen Planeten für Details.</p>
<form>
  <label for="name" class="pflicht">Dein Name</label>
  <input id="name" name="name" required>
  <button type="submit" class="knopf">Speichern</button>
</form>`,
        css: `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
}

.planeten {
  list-style: none;
  padding: 0;
  max-width: 300px;
}

.planeten li {
  padding: 8px 12px;
}

.knopf {
  padding: 8px 16px;
  border: 0;
  border-radius: 6px;
  background: #0d9488;
  color: white;
}
`,
      },
      checks: [
        { typ: 'css', selRe: 'li:nth-child\\((even|2n)\\)', prop: ['background-color', 'background-image'], label: 'Gerade Listenelemente haben einen Hintergrund (`:nth-child(even)`)' },
        { typ: 'css', selRe: 'li:first-child', prop: 'font-weight', wert: 'bold|[6-9]00', label: 'Erstes Listenelement fett (`:first-child`)' },
        { typ: 'css', selRe: '\\.knopf:hover', prop: ['background-color', 'background-image'], label: '`.knopf:hover` ändert den Hintergrund' },
        { typ: 'css', selRe: '\\.knopf:focus-visible', prop: 'outline-style', wert: 'solid|dashed|dotted|double', label: '`.knopf:focus-visible` hat einen sichtbaren `outline`' },
        { typ: 'css', selRe: '\\.hinweis::before', prop: 'content', wert: '^"[^"]+"$', label: '`.hinweis::before` mit Inhalt' },
        { typ: 'css', selRe: '\\.pflicht::after', prop: 'content', wert: '\\*', label: '`.pflicht::after` mit Sternchen' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Unterscheide zwei Fragen: Will ich ein **vorhandenes** Element in einem bestimmten Zustand oder an einer bestimmten Position treffen? Oder will ich etwas **Neues** hinzufügen, das nicht im HTML steht?',
        'Vorhandenes in einem Zustand oder an einer Position → **Pseudoklasse** mit einem Doppelpunkt: `li:nth-child(even)`, `li:first-child`, `.knopf:hover`, `.knopf:focus-visible`. Etwas Neues → **Pseudoelement** mit zwei Doppelpunkten und `content`: `.hinweis::before`, `.pflicht::after`.',
        { text: 'Skelett:', sprache: 'css', code: `.planeten li:nth-child(___) {
  background: ___;
}

.planeten li:___ {
  font-weight: bold;
}

.knopf:___ {
  background: ___;
}

.knopf:___ {
  outline: ___ ___ ___;
}

.hinweis::___ {
  content: "___";
}

.pflicht::___ {
  content: " ___";
  color: crimson;
}` },
        { text: 'Ein vergleichbares Beispiel – eine **Tabelle mit Zebrastreifen** und Links mit Pfeil:', sprache: 'css', code: `tr:nth-child(odd) {
  background: #f8fafc;
}

th:first-child {
  text-align: left;
}

a:hover {
  text-decoration: underline;
}

a:focus-visible {
  outline: 2px dashed teal;
}

.weiter::after {
  content: " →";
}`, erklaerung: 'Positionen und Zustände mit einem Doppelpunkt, neuer Inhalt mit zwei Doppelpunkten und `content`. Genau diese Muster brauchst du für deine Liste.' },
      ],
      loesung: {
        css: `body {
  font-family: system-ui, sans-serif;
  padding: 20px;
}

.planeten {
  list-style: none;
  padding: 0;
  max-width: 300px;
}

.planeten li {
  padding: 8px 12px;
}

.planeten li:nth-child(even) {
  background: #f1f5f9;
}

.planeten li:first-child {
  font-weight: bold;
}

.hinweis::before {
  content: "Tipp: ";
  font-weight: bold;
  color: #0d9488;
}

.pflicht::after {
  content: " *";
  color: crimson;
}

.knopf {
  padding: 8px 16px;
  border: 0;
  border-radius: 6px;
  background: #0d9488;
  color: white;
}

.knopf:hover {
  background: #0f766e;
}

.knopf:focus-visible {
  outline: 3px solid orange;
  outline-offset: 2px;
}`,
        erklaerung: 'Zebrastreifen und Fettdruck nutzen die Position in der Liste, der Button reagiert auf Maus und Tastatur. Das Tipp-Wort und das Sternchen entstehen mit `::before` und `::after` – ohne das HTML zu verändern. Der Fokus-Rahmen ist deutlich sichtbar und mit `outline-offset` etwas abgesetzt.',
      },
    },
    zusatzaufgabe: {
      titel: 'Ein oder zwei Doppelpunkte?',
      text: 'Im Startcode stehen sechs Selektoren ohne Doppelpunkte. Ergänze bei jedem einen oder zwei Doppelpunkte und schreibe als Kommentar, ob es eine Pseudoklasse (Zustand/Position) oder ein Pseudoelement (neuer Inhalt) ist. Prüfe in der Vorschau, ob es wirkt.',
      start: { html: '<ul><li>A</li><li>B</li><li>C</li></ul>\n<a href="#">Link</a>\n<p>Text</p>', css: '/* Ergänze die Doppelpunkte */\nli first-child { color: crimson; }\nli nth-child(2) { color: teal; }\na hover { color: orange; }\np before { content: "> "; }\np after { content: " <"; }\nli last-child { font-weight: bold; }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was ist der Unterschied zwischen `:hover` und `::before`?', optionen: ['Es gibt keinen', '`:hover` wählt ein Element in einem Zustand aus; `::before` erzeugt ein neues Pseudoelement', '`:hover` ist neuer als `::before`', '`::before` funktioniert nur mit Links'], richtig: 1,
        erklaerung: 'Ein Doppelpunkt = Pseudoklasse (Zustand oder Position eines vorhandenen Elements). Zwei Doppelpunkte = Pseudoelement (zusätzlicher, im HTML nicht vorhandener Teil).' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Welche Listeneinträge werden farbig?', code: `<ul>
  <li>1</li><li>2</li><li>3</li><li>4</li><li>5</li>
</ul>

li:nth-child(odd) { color: teal; }`, sprache: 'css', optionen: ['2 und 4', '1, 3 und 5', 'Nur 1', 'Alle'], richtig: 1,
        erklaerung: '`odd` heißt ungerade: der 1., 3. und 5. Eintrag. `even` (gerade) wären 2 und 4.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Das Sternchen erscheint nicht. Warum?', code: `.pflicht::after {
  color: crimson;
  font-weight: bold;
}`, sprache: 'css', optionen: ['`::after` funktioniert nur bei Bildern', 'Die Eigenschaft `content` fehlt', 'Es muss `:after` mit einem Doppelpunkt heißen', '`crimson` ist keine Farbe'], richtig: 1,
        erklaerung: 'Ohne `content` wird kein Pseudoelement erzeugt. Richtig: `content: " *";`.' },
      { typ: 'text', frage: 'Warum sollte man den Fokus-Rahmen nicht einfach mit `outline: none` entfernen? Was ist die bessere Lösung?',
        muster: 'Der Fokus-Rahmen zeigt Menschen, die mit der **Tastatur** navigieren (z. B. wegen motorischer Einschränkungen oder aus Gewohnheit), welches Element gerade ausgewählt ist. Ohne ihn sind sie orientierungslos – die Seite ist dann nicht barrierefrei. Besser ist es, mit `:focus-visible` einen eigenen, gut sichtbaren Fokus-Stil zu gestalten, der zum Design passt.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Regel, die hinter jedem Link mit der Klasse `extern` das Zeichen „↗" anzeigt.', sprache: 'css', pruefen: ['\\.extern::after\\s*\\{', 'content\\s*:\\s*"[^"]*↗[^"]*"'], muster: `.extern::after {
  content: " ↗";
}`, erklaerung: '`::after` erzeugt ein Pseudoelement hinter dem Linktext, `content` bestimmt, was darin steht.', tipp: 'Pseudoelement mit zwei Doppelpunkten und der Eigenschaft content.' },
    ],
    abschluss: {
      gelernt: ['Ein Doppelpunkt = Pseudoklasse: Zustand (`:hover`, `:focus-visible`) oder Position (`:first-child`, `:nth-child()`).', 'Zwei Doppelpunkte = Pseudoelement: `::before` und `::after` brauchen immer `content`.', 'Fokus nie entfernen – mit `:focus-visible` gut sichtbar gestalten.', 'CSS-Inhalte sind Dekoration; wichtige Informationen gehören ins HTML.'],
      begriffe: [
        { begriff: 'Pseudoklasse', erklaerung: 'Wählt Elemente nach Zustand oder Position aus (`:hover`).' },
        { begriff: 'Pseudoelement', erklaerung: 'Erzeugt einen zusätzlichen Teil eines Elements (`::before`).' },
        { begriff: ':focus-visible', erklaerung: 'Element hat den Tastaturfokus.' },
        { begriff: ':nth-child()', erklaerung: 'Auswahl nach Position, z. B. `even`, `odd`, `3`.' },
        { begriff: 'content', erklaerung: 'Inhalt eines Pseudoelements – Pflicht.' },
        { begriff: 'outline', erklaerung: 'Rahmen außerhalb des Box-Modells, oft für den Fokus.' },
      ],
      wiederholen: ['Ein oder zwei Doppelpunkte – den Unterschied erklären.', '`:nth-child(even)` und `:nth-child(odd)` vorhersagen.'],
      bonus: 'Baue mit `::before` einen **farbigen Punkt** vor jedem Listeneintrag statt der normalen Aufzählungszeichen: `list-style: none;` an der Liste, dann `li::before` mit `content: "";`, Breite, Höhe, `border-radius: 50%` und `display: inline-block`. Gib jedem dritten Punkt mit `li:nth-child(3n)::before` eine andere Farbe.',
      vorschau: 'In **Lektion 21** lässt du Zustandsänderungen weich ablaufen: Mit `transition` wird aus dem harten Farbwechsel beim Hover eine sanfte Animation. Diese Lektion ist im Lernpfad geplant und wird als Nächstes ausgearbeitet.',
    },
  },
]);
