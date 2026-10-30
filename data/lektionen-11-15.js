/* Phase 2 – CSS beherrschen: Lektionen 11 bis 15 (ausgearbeitet) */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Lektion 11
  {
    id: 'l11', nr: 11, phase: 2, dauer: 35,
    titel: 'CSS-Syntax und Selektoren',
    ziel: 'Du verstehst den Aufbau einer CSS-Regel und sprichst Elemente gezielt an: über Elementnamen, Klassen, ids, Nachfahren, direkte Kinder und Gruppen. Du weißt, welche Regel gewinnt, wenn zwei sich widersprechen.',
    warum: 'Selektoren sind das Fundament von CSS. Wenn ein Stil „nicht greift", liegt es in den meisten Fällen am Selektor. Wer Selektoren sicher liest, löst die Hälfte aller CSS-Probleme in Sekunden.',
    bezug: 'In Lektion 6 hast du Elementen Klassen wie `class="sonne"` gegeben. Mit `.sonne { ... }` sprichst du sie in CSS an – ein **Klassenselektor**. Und aus Lektion 6 kennst du Eltern, Kinder und Nachfahren. Genau diese Beziehungen nutzt CSS, um Elemente zu finden.',
    erklaerung: [
      {
        titel: 'Aufbau einer CSS-Regel',
        text: 'Eine CSS-Regel besteht aus einem **Selektor** und einem **Deklarationsblock** in geschweiften Klammern. Jede **Deklaration** ist ein Paar aus **Eigenschaft** und **Wert**, getrennt durch einen Doppelpunkt und abgeschlossen mit einem Semikolon.',
        code: `h1 {
  color: navy;
  font-size: 32px;
}`,
        sprache: 'css',
        codeTitel: 'Selektor h1 · zwei Deklarationen',
        analogie: 'Eine CSS-Regel ist wie ein Arbeitsauftrag: **Wer?** (Selektor: „alle Überschriften erster Ordnung") – **Was?** (Deklarationen: „färbe sie dunkelblau, mache sie 32 Pixel groß").',
        achtung: 'Das Semikolon `;` nach jeder Deklaration nicht vergessen. Fehlt es, wird die nächste Zeile als Teil des Werts gelesen – und **beide** Angaben werden ignoriert.',
      },
      {
        titel: 'Wo steht CSS?',
        text: 'Es gibt drei Orte:\n\n- **Externe Datei** `style.css`, eingebunden mit `<link>` (Lektion 9) – der Normalfall.\n- `<style>`-Element im `<head>` – für kleine Tests.\n- `style`-Attribut direkt am Element: `<p style="color: red">` – möglichst vermeiden, weil es schwer zu warten ist.\n\nIm Code-Labor schreibst du CSS im Reiter `style.css`. Das Labor verbindet ihn automatisch mit deinem HTML.',
      },
      {
        titel: 'Die wichtigsten Selektoren',
        text: '- `p` – **Elementselektor**: alle `<p>`\n- `.karte` – **Klassenselektor**: alle Elemente mit `class="karte"`\n- `#kopf` – **id-Selektor**: das eine Element mit `id="kopf"`\n- `nav a` – **Nachfahrenselektor** (Leerzeichen): alle `<a>` irgendwo innerhalb von `<nav>`\n- `ul > li` – **Kindselektor**: nur `<li>`, die *direkt* in einer `<ul>` stehen\n- `h1, h2` – **Gruppierung** (Komma): dieselben Stile für beide\n- `p.hinweis` – **Kombination**: nur `<p>` mit der Klasse `hinweis` (ohne Leerzeichen!)\n- `*` – **Universalselektor**: alle Elemente',
        achtung: '`.karte p` (mit Leerzeichen) heißt: „`<p>` innerhalb von `.karte`". `p.karte` (ohne Leerzeichen) heißt: „`<p>`, das selbst die Klasse `karte` hat". Ein einziges Leerzeichen ändert die Bedeutung komplett.',
      },
      {
        titel: 'Wer gewinnt? Kaskade und Spezifität',
        text: 'Wenn zwei Regeln dieselbe Eigenschaft für dasselbe Element setzen, entscheidet:\n\n1. **Spezifität** – wie genau der Selektor ist: id-Selektor > Klassenselektor > Elementselektor.\n2. Bei gleicher Spezifität gewinnt die **spätere** Regel im Code.\n\nDas „C" in CSS steht für *Cascading*: Stile fließen wie ein Wasserfall von oben nach unten, und genauere Regeln setzen sich durch.',
        code: `p { color: gray; }
.hinweis { color: orange; }   /* gewinnt gegen p */
#wichtig { color: red; }      /* gewinnt gegen .hinweis */`,
        sprache: 'css',
      },
    ],
    andersErklaert: 'Stell dir vor, du bist Lehrer und willst Anweisungen an deine Klasse geben:\n\n- `p { ... }` → „**Alle Schüler**: Bitte aufstehen." (Elementselektor)\n- `.brille { ... }` → „**Alle mit Brille**: Bitte aufstehen." (Klasse – mehrere möglich)\n- `#anna { ... }` → „**Anna**: Bitte aufstehen." (id – genau eine Person)\n- `.reihe1 .brille` → „Alle mit Brille **in Reihe 1**." (Nachfahre)\n\nWenn du zuerst sagst „Alle setzen sich" und dann „Anna bleibt stehen", gilt für Anna die genauere Anweisung. Das ist Spezifität.',
    beispiele: [
      {
        titel: 'Selektoren im Einsatz',
        sprache: 'css',
        html: `<nav>
  <a href="#">Start</a>
  <a href="#">Planeten</a>
</nav>
<h1>Planeten</h1>
<p>Einleitung</p>
<ul class="liste">
  <li>Merkur</li>
  <li class="heimat">Erde</li>
</ul>
<p class="hinweis">Pluto ist kein Planet mehr.</p>
<p id="quelle">Quelle: NASA</p>`,
        code: `p {
  color: #555;
}

.hinweis {
  color: darkorange;
}

#quelle {
  font-size: 12px;
}

nav a {
  margin-right: 12px;
}

.liste > li {
  color: steelblue;
}

li.heimat {
  font-weight: bold;
}

h1, h2 {
  font-family: Georgia, serif;
}`,
        zeilen: {
          1: '**Elementselektor**: alle Absätze werden grau.',
          5: '**Klassenselektor**: Der Hinweis-Absatz wird orange. Er gewinnt gegen `p`, weil eine Klasse spezifischer ist.',
          9: '**id-Selektor**: nur das Element mit `id="quelle"`.',
          13: '**Nachfahrenselektor** (Leerzeichen): nur Links *innerhalb* der Navigation.',
          17: '**Kindselektor** (`>`): nur `<li>`, die direkt in `.liste` stehen.',
          21: '**Kombination** ohne Leerzeichen: ein `<li>`, das selbst die Klasse `heimat` hat.',
          25: '**Gruppierung** (Komma): dieselbe Schrift für h1 und h2.',
        },
        variante: {
          titel: 'Variante: ein Leerzeichen zu viel',
          code: `p {
  color: #555;
}

.hinweis {
  color: darkorange;
}

#quelle {
  font-size: 12px;
}

nav a {
  margin-right: 12px;
}

.liste > li {
  color: steelblue;
}

li .heimat {
  font-weight: bold;
}

h1, h2 {
  font-family: Georgia, serif;
}`,
          erklaerung: '`li .heimat` (mit Leerzeichen) sucht ein Element mit Klasse `heimat` **innerhalb** eines `<li>`. Das gibt es nicht – „Erde" wird nicht mehr fett. Ein klassischer Fehler, der keine Fehlermeldung erzeugt.',
        },
        fehler: [
          { titel: 'Punkt vergessen', code: `hinweis {
  color: orange;
}`, erklaerung: 'Ohne Punkt sucht CSS nach einem **Element** namens `<hinweis>` – das gibt es nicht. Klassen brauchen immer den Punkt `.`, ids die Raute `#`.' },
          { titel: 'Doppelpunkt oder Semikolon fehlt', code: `p {
  color red;
  font-size: 14px
  margin: 0;
}`, erklaerung: 'Zeile 2: Doppelpunkt fehlt. Zeile 3: Semikolon fehlt, deshalb wird `margin: 0` als Teil des font-size-Werts gelesen. Das Labor zeigt dir beide Fehler an.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Gestalte die Planetenliste',
      text: 'Das HTML ist fertig – du schreibst nur CSS. Nutze für jede Anforderung den **passenden** Selektor. Ändere das HTML nicht.',
      anforderungen: [
        'Alle Absätze `<p>` bekommen die Textfarbe `dimgray`.',
        'Überschriften `h1` und `h2` bekommen gemeinsam (mit **einer** Regel) die Farbe `midnightblue`.',
        'Alle Elemente mit der Klasse `planet` bekommen die Schriftstärke `bold`.',
        'Das Element mit der id `sonne` bekommt die Farbe `orange`.',
        'Nur Links **in der Navigation** bekommen die Farbe `teal`.',
        'Nur `<li>`, die **direkt** in `.liste` stehen, bekommen `font-size: 18px`.',
      ],
      erlaubt: ['Element-, Klassen-, id-, Nachfahren- und Kindselektoren, Gruppierung', 'Die Eigenschaften `color`, `font-weight`, `font-size`'],
      start: {
        html: `<nav>
  <a href="#">Start</a>
  <a href="#">Planeten</a>
</nav>
<h1>Unser Sonnensystem</h1>
<p>Im Zentrum steht die <span id="sonne">Sonne</span>.</p>
<h2>Die Planeten</h2>
<ul class="liste">
  <li class="planet">Merkur</li>
  <li class="planet">Venus</li>
  <li class="planet">Erde
    <ul>
      <li>Mond</li>
    </ul>
  </li>
</ul>
<p>Mehr dazu auf <a href="#">dieser Seite</a>.</p>`,
        css: '/* Schreibe hier deine Regeln */\n',
      },
      checks: [
        { typ: 'css', sel: 'p', prop: 'color', wert: 'dimgray', label: '`p` → Farbe `dimgray`' },
        { typ: 'cssSrc', muster: '(h1\\s*,\\s*h2|h2\\s*,\\s*h1)\\s*\\{[^}]*color\\s*:\\s*midnightblue', label: '`h1, h2` gruppiert → Farbe `midnightblue`', tipp: 'Gruppierung heißt: beide Selektoren durch Komma getrennt vor **einem** Block.' },
        { typ: 'css', sel: '.planet', prop: 'font-weight', wert: 'bold|700', label: '`.planet` → `font-weight: bold`' },
        { typ: 'css', sel: '#sonne', prop: 'color', wert: 'orange', label: '`#sonne` → Farbe `orange`' },
        { typ: 'css', sel: 'nav a', prop: 'color', wert: 'teal', label: '`nav a` → Farbe `teal`' },
        { typ: 'css', sel: '.liste>li', prop: 'font-size', wert: '18px', label: '`.liste > li` → `font-size: 18px`' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler (Doppelpunkte, Semikolons, Klammern)' },
      ],
      hilfen: [
        'Übersetze jede Anforderung in eine Frage: Wen will ich treffen – alle eines Typs, alle einer Gruppe, genau eines, oder nur die an einem bestimmten Ort? Daraus ergibt sich die Art des Selektors.',
        'Typ → `p`. Gruppe (Klasse) → `.planet`. Genau eines (id) → `#sonne`. An einem Ort → Nachfahre mit Leerzeichen `nav a`. Nur direkte Kinder → `.liste > li`. Zwei Elemente mit einer Regel → Komma `h1, h2`.',
        { text: 'Skelett:', sprache: 'css', code: `p {
  color: ___;
}

___, ___ {
  color: midnightblue;
}

.___ {
  font-weight: bold;
}

___sonne {
  color: orange;
}

nav ___ {
  color: teal;
}

.liste ___ li {
  font-size: 18px;
}` },
        { text: 'Vergleichbares Beispiel mit anderen Elementen:', sprache: 'css', code: `/* alle Zitate */
blockquote { color: gray; }

/* zwei Elemente, eine Regel */
h3, h4 { color: darkgreen; }

/* nur Bilder im Footer */
footer img { width: 40px; }

/* nur direkte Kinder der Tabelle */
.tabelle > tr { background: #eee; }`, erklaerung: 'Der Selektor beschreibt immer: **wen** und **wo**. Leerzeichen = irgendwo darin, `>` = direkt darin, Komma = beide.' },
      ],
      loesung: {
        css: `p {
  color: dimgray;
}

h1, h2 {
  color: midnightblue;
}

.planet {
  font-weight: bold;
}

#sonne {
  color: orange;
}

nav a {
  color: teal;
}

.liste > li {
  font-size: 18px;
}`,
        erklaerung: 'Jede Regel nutzt den Selektor, der genau die gewünschten Elemente trifft. Achte auf `.liste > li`: Der „Mond" steckt in einer inneren Liste und ist **kein** direktes Kind von `.liste` – er bekommt die 18px nur indirekt über die Vererbung der Schriftgröße vom Eltern-`<li>`. Der Link im letzten Absatz bleibt ungefärbt, weil er nicht in `<nav>` steht.',
      },
    },
    zusatzaufgabe: {
      titel: 'Selektoren übersetzen',
      text: 'Schreibe zu jedem Selektor im Startcode als Kommentar in **deinen Worten**, welche Elemente er trifft. Beispiel: `/* alle Links innerhalb von nav */`. Prüfe deine Vermutung, indem du einer Regel eine auffällige Farbe gibst.',
      start: { html: '<nav><a href="#">A</a></nav>\n<div class="box"><p>Eins</p><p class="x">Zwei</p></div>\n<p class="x">Drei</p>', css: '.box p { }\n\np.x { }\n\n.box > .x { }\n\n#start, .x { }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Welcher Selektor trifft **alle** Elemente mit `class="karte"`?', optionen: ['`karte`', '`#karte`', '`.karte`', '`*karte`'], richtig: 2,
        erklaerung: 'Klassen werden mit Punkt angesprochen: `.karte`. `#karte` wäre eine id, `karte` ohne Zeichen ein Element namens `<karte>`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Welche Farbe hat der Text?', code: `<p class="info" id="eins">Hallo</p>

p { color: black; }
#eins { color: red; }
.info { color: blue; }`, sprache: 'css', optionen: ['schwarz', 'rot', 'blau', 'Der Browser mischt die Farben'], richtig: 1,
        erklaerung: 'Der id-Selektor `#eins` ist am spezifischsten und gewinnt – obwohl `.info` später im Code steht. Die Reihenfolge entscheidet erst bei **gleicher** Spezifität.' },
      { typ: 'mc', frage: 'Was ist der Unterschied zwischen `.menue a` und `.menue > a`?', optionen: ['Keiner', '`.menue a` trifft alle Links darin (auch tief verschachtelt), `.menue > a` nur direkte Kinder', '`>` bedeutet „größer als"', '`.menue > a` trifft Links außerhalb von .menue'], richtig: 1,
        erklaerung: 'Leerzeichen = Nachfahre (beliebig tief). `>` = direktes Kind (genau eine Ebene).' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum wird der Text nicht rot?', code: `p {
  color red;
}`, sprache: 'css', optionen: ['`p` ist kein gültiger Selektor', 'Es fehlt der Doppelpunkt zwischen Eigenschaft und Wert', '`red` ist keine gültige Farbe', 'Es fehlt ein Punkt vor p'], richtig: 1,
        erklaerung: 'Eine Deklaration braucht immer `eigenschaft: wert;`. Ohne Doppelpunkt versteht der Browser die Zeile nicht und ignoriert sie.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe eine Regel, die alle Links `<a>` innerhalb von `<footer>` grau (`gray`) färbt.', sprache: 'css', pruefen: ['footer\\s+a\\s*\\{', 'color\\s*:\\s*gray'], muster: `footer a {
  color: gray;
}`, erklaerung: 'Der Nachfahrenselektor `footer a` trifft alle Links irgendwo innerhalb des Footers.', tipp: 'Nachfahre = zwei Selektoren mit Leerzeichen dazwischen.' },
    ],
    abschluss: {
      gelernt: ['Eine CSS-Regel: Selektor { Eigenschaft: Wert; }', 'Element-, Klassen- (`.`), id- (`#`), Nachfahren- (Leerzeichen), Kind- (`>`) Selektoren und Gruppierung (`,`).', 'Spezifität: id > Klasse > Element; bei Gleichstand gewinnt die spätere Regel.', 'Ein Leerzeichen im Selektor kann die Bedeutung komplett ändern.'],
      begriffe: [
        { begriff: 'Selektor', erklaerung: 'Bestimmt, welche Elemente eine Regel trifft.' },
        { begriff: 'Deklaration', erklaerung: 'Paar aus Eigenschaft und Wert: `color: red;`' },
        { begriff: 'Nachfahrenselektor', erklaerung: '`a b` – b irgendwo innerhalb von a.' },
        { begriff: 'Kindselektor', erklaerung: '`a > b` – b direkt in a.' },
        { begriff: 'Spezifität', erklaerung: 'Gewichtung eines Selektors: id > Klasse > Element.' },
        { begriff: 'Kaskade', erklaerung: 'Regeln, nach denen sich widersprechende Stile aufgelöst werden.' },
      ],
      wiederholen: ['`.a b` vs. `a.b` vs. `.a > b` erklären.', 'Vorhersagen, welche von zwei Regeln gewinnt.'],
      bonus: 'Finde heraus, was der Selektor `li:first-child` und der Selektor `a[href^="https"]` treffen (Tipp: Pseudoklassen und Attributselektoren). Probiere beide im Labor aus. Pseudoklassen sind Thema von Lektion 20.',
      vorschau: 'In **Lektion 12** geht es um Farben und Schrift: Farbangaben in Hex, RGB und HSL, Schriftfamilien mit Ersatzschriften und gute Lesbarkeit durch Zeilenhöhe und Kontrast.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 12
  {
    id: 'l12', nr: 12, phase: 2, dauer: 35,
    titel: 'Farben, Schriftarten und Typografie',
    ziel: 'Du gibst Farben in verschiedenen Formaten an (Name, Hex, RGB, HSL, mit Transparenz), wählst Schriften mit Ersatzschriften und gestaltest gut lesbaren Text mit Größe, Gewicht und Zeilenhöhe.',
    warum: 'Typografie und Farbe entscheiden, ob eine Anwendung professionell und lesbar wirkt. Und Farbcodes wie `#2dd4bf` begegnen dir in jedem Design-Tool, jeder Styleguide-Übergabe und jeder Absprache mit Designern.',
    bezug: 'In Lektion 11 hast du Farben mit Namen wie `orange` gesetzt. Heute lernst du, welche Formate es noch gibt und warum `rgba()` für Leuchteffekte – etwa eine glühende Sonne – so praktisch ist.',
    erklaerung: [
      {
        titel: 'Farbformate',
        text: '- **Name**: `red`, `teal`, `midnightblue` – schnell, aber begrenzt (ca. 140 Namen).\n- **Hex**: `#ff8800` – je zwei Zeichen für Rot, Grün, Blau, von `00` (nichts) bis `ff` (voll). Kurzform: `#f80`.\n- **RGB**: `rgb(255, 136, 0)` – dieselben Anteile als Zahlen von 0 bis 255.\n- **HSL**: `hsl(32, 100%, 50%)` – Farbton (0–360° auf dem Farbkreis), Sättigung, Helligkeit. Gut zum Abwandeln: Helligkeit ändern = hellere/dunklere Variante.\n- **Transparenz**: `rgba(0, 0, 0, 0.5)` oder `hsl(32 100% 50% / 0.5)` – der letzte Wert ist die Deckkraft (0 = unsichtbar, 1 = voll).',
        analogie: 'RGB ist wie das **Mischen von Licht** mit drei Taschenlampen (rot, grün, blau). Alle drei voll = weiß, alle aus = schwarz. HSL ist wie ein **Farbkreis mit zwei Reglern**: erst den Farbton wählen, dann Kräftigkeit und Helligkeit einstellen.',
      },
      {
        titel: 'Schriften mit Ersatzschriften',
        text: '`font-family` nimmt eine **Liste** von Schriften. Der Browser nutzt die erste, die auf dem Gerät verfügbar ist. Am Ende steht immer eine **generische Familie** als letzter Rettungsanker: `serif` (mit Füßchen), `sans-serif` (ohne), `monospace` (gleich breite Zeichen, für Code) oder `system-ui` (Systemschrift).',
        code: `body {
  font-family: "Segoe UI", Arial, sans-serif;
}`,
        sprache: 'css',
        achtung: 'Schriftnamen mit Leerzeichen gehören in Anführungszeichen: `"Segoe UI"`. Generische Familien wie `sans-serif` **nie** in Anführungszeichen – sonst sucht der Browser eine Schrift, die wörtlich „sans-serif" heißt.',
      },
      {
        titel: 'Größe, Gewicht, Zeilenhöhe',
        text: '- `font-size` – Schriftgröße. `16px` ist Standard. Mit `rem` gibst du Größen relativ zur Grundgröße an: `2rem` = doppelt so groß (mehr in Lektion 15).\n- `font-weight` – Strichstärke: `normal` (400), `bold` (700), oder Zahlen von 100 bis 900.\n- `line-height` – Zeilenhöhe. **Ohne Einheit** angeben (z. B. `1.6`): dann ist sie immer das 1,6-Fache der Schriftgröße. Für Fließtext sind Werte zwischen 1.4 und 1.7 gut lesbar.\n- `text-align` – Ausrichtung: `left`, `center`, `right`, `justify`.\n- `letter-spacing`, `text-transform: uppercase` – für kleine Auszeichnungen.',
      },
      {
        titel: 'Kontrast und Vererbung',
        text: 'Text muss sich deutlich vom Hintergrund abheben. Hellgrau auf Weiß sieht elegant aus, ist aber für viele Menschen schwer lesbar. Richtwert für Fließtext: Kontrastverhältnis mindestens **4,5 : 1** (prüfbar mit den Entwicklertools).\n\nGut zu wissen: Schrift- und Farbeigenschaften werden **vererbt**. Setzt du `font-family` und `color` am `body`, übernehmen alle Elemente darin diese Werte – solange sie nicht selbst etwas anderes festlegen.',
      },
    ],
    andersErklaert: 'Denk an das Gestalten einer **Einladungskarte**:\n\n- Die Farbe wählst du im Copyshop entweder per Name („Königsblau"), per Farbnummer (Hex) oder indem du die Mischung beschreibst (RGB).\n- Bei der Schrift sagst du: „Am liebsten Segoe UI. Wenn Sie die nicht haben, Arial. Und wenn gar nichts geht, irgendeine Schrift ohne Füßchen." – das ist die Fallback-Liste.\n- Die Zeilenhöhe ist der Abstand zwischen den Zeilen: zu eng wirkt gequetscht, zu weit zerfällt der Text.\n\nUnd die Vererbung: Wenn du der ganzen Karte sagst „schreib alles in Blau", musst du es nicht jedem Satz einzeln sagen.',
    beispiele: [
      {
        titel: 'Ein gut lesbarer Artikel',
        sprache: 'css',
        html: `<article>
  <p class="label">Astronomie</p>
  <h1>Warum leuchtet die Sonne?</h1>
  <p>In ihrem Inneren verschmelzen Wasserstoffkerne zu Helium. Dabei wird enorm viel Energie frei – als Licht und Wärme.</p>
  <p class="hinweis">Schau niemals direkt in die Sonne.</p>
</article>`,
        code: `body {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 18px;
  line-height: 1.6;
  color: #333333;
  background: #fdfcf8;
}

h1 {
  font-family: system-ui, sans-serif;
  font-weight: 800;
  color: hsl(220, 60%, 25%);
}

.label {
  font-family: system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgb(13, 148, 136);
}

.hinweis {
  background: rgba(255, 140, 0, 0.15);
  padding: 8px;
}`,
        zeilen: {
          2: 'Schriftliste: Georgia, sonst Times New Roman, sonst irgendeine Serifenschrift. Namen mit Leerzeichen in Anführungszeichen.',
          4: 'Zeilenhöhe **ohne Einheit**: das 1,6-Fache der Schriftgröße.',
          5: 'Hex-Farbe für den Text. Fast-Schwarz ist angenehmer als reines `#000`.',
          12: '**HSL**: Farbton 220° (Blau), 60 % Sättigung, 25 % Helligkeit → dunkles Blau.',
          16: '`rem` = relativ zur Grundschriftgröße des Dokuments.',
          17: 'Zeichenabstand in `em` – wächst mit der Schriftgröße mit.',
          18: 'Großbuchstaben per CSS – im HTML bleibt der Text normal geschrieben.',
          19: '**RGB**: dieselbe Türkis-Farbe wie `#0d9488`.',
          23: '**RGBA**: Orange mit nur 15 % Deckkraft – ein dezenter Hintergrund.',
        },
        variante: {
          titel: 'Variante: schlecht lesbar',
          code: `body {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 13px;
  line-height: 1;
  color: #cccccc;
  background: #fdfcf8;
}

h1 {
  font-family: system-ui, sans-serif;
  font-weight: 800;
  color: hsl(220, 60%, 25%);
}

.label {
  font-family: system-ui, sans-serif;
  font-size: 0.75rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgb(13, 148, 136);
}

.hinweis {
  background: rgba(255, 140, 0, 0.15);
  padding: 8px;
}`,
          erklaerung: 'Drei kleine Änderungen machen den Text schwer lesbar: zu kleine Schrift, Zeilenhöhe 1 (die Zeilen kleben aneinander) und Hellgrau auf Weiß (viel zu wenig Kontrast). Öffne beide Versionen im Labor und vergleiche.',
        },
        fehler: [
          { titel: 'Generische Schrift in Anführungszeichen', code: `body {
  font-family: Arial, "sans-serif";
}`, erklaerung: '`"sans-serif"` in Anführungszeichen wird als Schrift mit genau diesem Namen gesucht – die gibt es nicht. Generische Familien ohne Anführungszeichen schreiben.' },
          { titel: 'Hex-Farbe ohne Raute', code: `h1 {
  color: 2dd4bf;
}`, erklaerung: 'Ohne `#` ist der Wert ungültig, und der Browser ignoriert die Zeile. Das Labor meldet: „Der Wert ist für color ungültig".' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Typografie für dein Lernbuch',
      text: 'Gestalte den vorgegebenen Artikel so, dass er gut lesbar und stimmig aussieht. Verwende dabei bewusst **verschiedene Farbformate**.',
      anforderungen: [
        '`body`: eine Schriftliste, die mit einer **generischen Familie** endet (`serif`, `sans-serif`, `system-ui` …).',
        '`body`: eine Zeilenhöhe **ohne Einheit** zwischen 1.4 und 1.8.',
        '`body`: eine Textfarbe als **Hex-Wert**.',
        '`h1`: eine Schriftgröße in `rem`.',
        '`h1`: eine Farbe als `rgb()` oder `hsl()`.',
        '`.merke`: ein halbtransparenter Hintergrund mit `rgba()` oder `hsl(... / ...)`.',
      ],
      erlaubt: ['`font-family`, `font-size`, `font-weight`, `line-height`, `color`, `background`, `text-align`, `letter-spacing`, `padding`'],
      start: {
        html: `<article>
  <h1>Mein Lernbuch: Woche 2</h1>
  <p>Diese Woche habe ich gelernt, wie man Seiten mit HTML gliedert. Jetzt kommt die Gestaltung mit CSS.</p>
  <p class="merke">Merke: Schrift- und Farbangaben werden an Kindelemente vererbt.</p>
  <p>Als Nächstes lerne ich das Box-Modell kennen.</p>
</article>`,
        css: `/* Gestalte body, h1 und .merke */
`,
      },
      checks: [
        { typ: 'css', sel: 'body', prop: 'font-family', wert: '(^|,)\\s*(serif|sans-serif|monospace|system-ui|cursive)\\s*$', label: '`body`: Schriftliste endet mit generischer Familie', tipp: 'Die generische Familie ohne Anführungszeichen ans Ende der Liste setzen.' },
        { typ: 'css', sel: 'body', prop: 'line-height', wert: '^(1\\.[4-7]\\d*|1\\.8)$', label: '`body`: `line-height` ohne Einheit, 1.4 bis 1.8' },
        { typ: 'cssSrc', muster: 'body\\s*\\{[^}]*[^-]color\\s*:\\s*#[0-9a-f]{3,8}', label: '`body`: Textfarbe als Hex-Wert' },
        { typ: 'css', sel: 'h1', prop: 'font-size', wert: 'rem', label: '`h1`: Schriftgröße in `rem`' },
        { typ: 'cssSrc', muster: 'h1\\s*\\{[^}]*[^-]color\\s*:\\s*(rgb|hsl)a?\\(', label: '`h1`: Farbe mit `rgb()` oder `hsl()`' },
        { typ: 'cssSrc', muster: '\\.merke\\s*\\{[^}]*background(-color)?\\s*:\\s*(rgba\\(|hsla\\(|(rgb|hsl)\\([^)]*\\/)', label: '`.merke`: halbtransparenter Hintergrund' },
        { typ: 'lintFrei', datei: 'css', label: 'Keine CSS-Fehler' },
      ],
      hilfen: [
        'Fang beim `body` an: Alles, was du dort festlegst, erben die anderen Elemente. Danach brauchen `h1` und `.merke` nur noch ihre Abweichungen.',
        'Schriftliste: `font-family: "Segoe UI", Arial, sans-serif;`. Zeilenhöhe als reine Zahl, z. B. `1.6`. Hex: `#` plus 3 oder 6 Zeichen. rem: z. B. `2.2rem`. RGB: `rgb(rot, grün, blau)`. Transparenz: `rgba(rot, grün, blau, 0.2)`.',
        { text: 'Skelett:', sprache: 'css', code: `body {
  font-family: ___, ___;
  line-height: ___;
  color: #___;
}

h1 {
  font-size: ___rem;
  color: rgb(___, ___, ___);
}

.merke {
  background: rgba(___, ___, ___, ___);
  padding: 10px;
}` },
        { text: 'Vergleichbares Beispiel für eine **Speisekarte**:', sprache: 'css', code: `body {
  font-family: Garamond, Georgia, serif;
  line-height: 1.5;
  color: #2b2b2b;
}

h1 {
  font-size: 2.5rem;
  color: hsl(10, 70%, 35%);
}

.tagesgericht {
  background: rgba(200, 160, 40, 0.2);
}`, erklaerung: 'Der body legt die Grundlage fest, h1 und die Hervorhebung weichen gezielt ab. Die Transparenz im letzten Block sorgt dafür, dass der Hintergrund dezent bleibt.' },
      ],
      loesung: {
        css: `body {
  font-family: "Segoe UI", Arial, sans-serif;
  line-height: 1.6;
  color: #2a2f36;
  max-width: 640px;
  margin: 0 auto;
  padding: 24px;
}

h1 {
  font-size: 2rem;
  color: hsl(220, 55%, 30%);
}

.merke {
  background: rgba(45, 212, 191, 0.15);
  padding: 10px 14px;
}`,
        erklaerung: 'Die Schriftliste endet mit `sans-serif` als Rettungsanker. Die Zeilenhöhe 1.6 ohne Einheit passt sich jeder Schriftgröße an. Hex für den Fließtext, HSL für die Überschrift, RGBA für den dezenten Merkkasten. `max-width` und `margin: 0 auto` (Vorgriff auf Lektion 13 und 15) begrenzen die Zeilenlänge – auch das verbessert die Lesbarkeit.',
      },
    },
    zusatzaufgabe: {
      titel: 'Eine Farbe, vier Schreibweisen',
      text: 'Gib den vier Absätzen im Startcode dieselbe Farbe – einmal als Name, einmal als Hex, einmal als RGB, einmal als HSL. Wenn alle vier gleich aussehen, hast du es geschafft. Tipp: `teal` ist `#008080`.',
      start: { html: '<p class="a">Name</p>\n<p class="b">Hex</p>\n<p class="c">RGB</p>\n<p class="d">HSL</p>', css: '.a { color: teal; }\n.b { color: ; }\n.c { color: ; }\n.d { color: ; }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was bedeutet der letzte Wert in `rgba(0, 0, 0, 0.3)`?', optionen: ['Helligkeit', 'Deckkraft: 30 % sichtbar', 'Blauanteil', 'Schriftgröße'], richtig: 1,
        erklaerung: 'Der vierte Wert (Alpha) ist die Deckkraft von 0 (unsichtbar) bis 1 (voll). 0.3 = 30 % deckend – ideal für Schatten und dezente Hintergründe.' },
      { typ: 'mc', frage: 'Warum steht am Ende von `font-family` meist `sans-serif` oder `serif`?', optionen: ['Weil der Browser sonst einen Fehler zeigt', 'Als Rettungsanker, falls keine der genannten Schriften verfügbar ist', 'Weil es die schönste Schrift ist', 'Damit die Schrift fett wird'], richtig: 1,
        erklaerung: 'Nicht jedes Gerät hat jede Schrift. Die generische Familie stellt sicher, dass zumindest eine passende Art von Schrift genutzt wird.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Welche Farbe hat der Text im `<span>`?', code: `<p class="intro">Hallo <span>Welt</span></p>

.intro { color: darkgreen; }`, sprache: 'css', optionen: ['schwarz (Standard)', 'dunkelgrün – die Farbe wird vererbt', 'Das span bleibt unsichtbar', 'blau wie ein Link'], richtig: 1,
        erklaerung: '`color` wird **vererbt**: Das `<span>` übernimmt die Farbe seines Elternelements, solange keine eigene Regel etwas anderes sagt.' },
      { typ: 'mc', frage: 'Warum gibt man `line-height` am besten **ohne Einheit** an (z. B. `1.6`)?', optionen: ['Weil Einheiten verboten sind', 'Weil die Zeilenhöhe dann immer relativ zur jeweiligen Schriftgröße berechnet wird – auch bei Kindelementen', 'Weil es kürzer ist', 'Weil sonst der Text verschwindet'], richtig: 1,
        erklaerung: 'Ein Wert ohne Einheit wird als Faktor vererbt. Eine große Überschrift bekommt so automatisch eine passend größere Zeilenhöhe. Mit `px` würde ein fester Wert vererbt, der bei großer Schrift zu eng ist.' },
      { typ: 'text', frage: 'Eine Designerin liefert hellgraue Schrift (#bbbbbb) auf weißem Hintergrund. Was gibst du zu bedenken?',
        muster: 'Der **Kontrast** ist zu gering. Viele Menschen – etwa mit Sehschwäche, auf einem Handy in der Sonne oder einem schlechten Bildschirm – können den Text schwer lesen. Für Fließtext sollte das Kontrastverhältnis mindestens 4,5 : 1 betragen. Ich würde vorschlagen, die Farbe deutlich dunkler zu wählen und den Kontrast mit einem Prüfwerkzeug (z. B. in den Entwicklertools) zu messen.' },
    ],
    abschluss: {
      gelernt: ['Farben als Name, Hex, RGB, HSL – mit Transparenz über rgba/hsl.', 'Schriftlisten enden mit einer generischen Familie.', 'line-height ohne Einheit, gut lesbar zwischen 1.4 und 1.7.', 'Schrift und Farbe werden vererbt; Kontrast ist Pflicht für Lesbarkeit.'],
      begriffe: [
        { begriff: 'Hex-Farbe', erklaerung: '`#rrggbb` – Rot, Grün, Blau als Hexadezimalzahlen.' },
        { begriff: 'RGB / RGBA', erklaerung: 'Farbe aus Rot, Grün, Blau (0–255), optional mit Deckkraft.' },
        { begriff: 'HSL', erklaerung: 'Farbton, Sättigung, Helligkeit.' },
        { begriff: 'Generische Schriftfamilie', erklaerung: '`serif`, `sans-serif`, `monospace` – letzter Rettungsanker.' },
        { begriff: 'line-height', erklaerung: 'Zeilenhöhe; ohne Einheit = Faktor der Schriftgröße.' },
        { begriff: 'Vererbung', erklaerung: 'Kindelemente übernehmen bestimmte Werte vom Elternelement.' },
        { begriff: 'Kontrast', erklaerung: 'Helligkeitsunterschied zwischen Text und Hintergrund.' },
      ],
      wiederholen: ['Eine Farbe in Hex, RGB und HSL lesen können.', 'Erklären, warum die Schriftliste mit einer generischen Familie endet.'],
      bonus: 'Binde eine Google Font ein: Suche auf fonts.google.com eine Schrift aus und füge den angebotenen `<link>` in dein HTML ein (das Labor erlaubt Google Fonts). Nutze sie für die Überschrift. Achtung: Externe Schriften übertragen beim Laden die IP-Adresse an Google – in echten Projekten in der EU bindet man Schriften deshalb oft lokal ein. Notiere das in deiner Wissenssammlung.',
      vorschau: 'In **Lektion 13** lernst du Abstände kennen: `margin`, `padding` und `border` – die drei Werkzeuge, mit denen du Elementen Luft und Rahmen gibst.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 13
  {
    id: 'l13', nr: 13, phase: 2, dauer: 35,
    titel: 'Margin, Padding und Border',
    ziel: 'Du gibst Elementen Innenabstand (`padding`), Rahmen (`border`) und Außenabstand (`margin`), nutzt die Kurzschreibweisen mit einem bis vier Werten und zentrierst Blöcke mit `margin: 0 auto`.',
    warum: 'Abstände machen den Unterschied zwischen „irgendwie zusammengeklebt" und „professionell gestaltet". Kaum eine CSS-Eigenschaft wirst du häufiger schreiben.',
    bezug: 'Bisher klebten deine Elemente direkt aneinander. Heute lernst du Rahmen kennen – inklusive `border-radius`, mit dem aus einem Quadrat ein runder Planet wird – und die zwei Abstände drumherum.',
    erklaerung: [
      {
        titel: 'Drei Schichten um den Inhalt',
        text: '- `padding` – **Innenabstand** zwischen Inhalt und Rahmen. Der Hintergrund des Elements reicht bis in den Innenabstand.\n- `border` – der **Rahmen**.\n- `margin` – **Außenabstand** zu anderen Elementen. Er ist immer durchsichtig.',
        analogie: 'Ein **Bild im Bilderrahmen**: Das Foto ist der Inhalt. Das Passepartout (der weiße Karton um das Foto) ist das **padding**. Der Holzrahmen ist die **border**. Der Abstand zum nächsten Bild an der Wand ist der **margin**.',
      },
      {
        titel: 'Kurzschreibweise: 1 bis 4 Werte',
        text: 'Margin und padding gibt es für jede Seite einzeln (`padding-top`, `-right`, `-bottom`, `-left`) – oder kurz:\n\n- `padding: 10px;` – alle vier Seiten\n- `padding: 10px 20px;` – oben/unten 10, links/rechts 20\n- `padding: 10px 20px 30px;` – oben 10, links/rechts 20, unten 30\n- `padding: 10px 20px 30px 40px;` – oben, rechts, unten, links\n\nMerkhilfe für vier Werte: **im Uhrzeigersinn ab 12 Uhr** (oben, rechts, unten, links).',
        code: `.karte {
  padding: 16px 24px;     /* oben/unten 16, links/rechts 24 */
  margin: 0 0 20px;       /* nur unten 20 */
}`,
        sprache: 'css',
      },
      {
        titel: 'Rahmen und Ecken',
        text: '`border` fasst drei Angaben zusammen: **Breite, Stil, Farbe** – z. B. `border: 2px solid #ccc;`. Stile sind u. a. `solid`, `dashed`, `dotted`. Auch einzelne Seiten sind möglich: `border-left: 4px solid teal;`.\n\n`border-radius` rundet die Ecken ab. `50%` macht aus einem Quadrat einen Kreis – genau wie bei deinen Planeten.',
        achtung: '`border: 2px #ccc;` ohne Stil zeigt **nichts** an, weil der Standard-Stil `none` ist. Der Stil (`solid`) ist Pflicht.',
      },
      {
        titel: 'Zentrieren mit margin: 0 auto',
        text: 'Ein Block-Element mit fester oder maximaler Breite lässt sich horizontal zentrieren, indem links und rechts `auto` als Außenabstand steht. Der Browser verteilt dann den freien Platz gleichmäßig.\n\nZusatzwissen: Treffen zwei vertikale Außenabstände aufeinander, werden sie nicht addiert – der größere gewinnt (*Margin Collapsing*). Wundere dich also nicht, wenn 20px + 20px nur 20px Abstand ergeben.',
        code: `.inhalt {
  max-width: 600px;
  margin: 0 auto;
}`,
        sprache: 'css',
      },
    ],
    andersErklaert: 'Denk an ein **Paket**:\n\n- Der Inhalt ist das, was du verschickst.\n- **padding** ist das Füllmaterial im Karton – es schützt den Inhalt und gehört zum Paket.\n- **border** ist die Kartonwand.\n- **margin** ist der Abstand, den du zwischen zwei Paketen im Regal lässt. Er gehört nicht zum Paket selbst.\n\nWenn du das Paket bunt anmalst (background), wird der Karton bunt – mitsamt Füllmaterial (padding), aber nicht der Platz im Regal (margin).',
    beispiele: [
      {
        titel: 'Eine Infokarte',
        sprache: 'css',
        html: `<div class="karte">
  <h2>Mars</h2>
  <p>Der rote Planet hat zwei kleine Monde.</p>
  <a class="knopf" href="#">Mehr erfahren</a>
</div>
<div class="karte">
  <h2>Venus</h2>
  <p>Der heißeste Planet im Sonnensystem.</p>
</div>`,
        code: `body {
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.karte {
  max-width: 360px;
  margin: 0 auto 20px;
  padding: 20px 24px;
  background: white;
  border: 1px solid #d0d7e2;
  border-left: 5px solid tomato;
  border-radius: 10px;
}

.karte h2 {
  margin: 0 0 8px;
}

.knopf {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 999px;
  background: tomato;
  color: white;
}`,
        zeilen: {
          8: 'Begrenzte Breite – Voraussetzung fürs Zentrieren.',
          9: 'Oben 0, links/rechts `auto` (zentriert), unten 20px Abstand zur nächsten Karte.',
          10: 'Innenabstand: oben/unten 20px, links/rechts 24px.',
          12: 'Rahmen auf allen Seiten: Breite, Stil, Farbe.',
          13: 'Die linke Seite wird danach mit einem dickeren, farbigen Rahmen **überschrieben** (spätere Regel gewinnt).',
          14: 'Abgerundete Ecken.',
          18: 'Browser geben Überschriften einen Standard-Außenabstand. Hier wird er oben entfernt.',
          22: 'Links sind Inline-Elemente. `inline-block` erlaubt, dass vertikales padding Platz einnimmt.',
          24: 'Ein sehr großer Radius ergibt eine „Pillenform".',
        },
        variante: {
          titel: 'Variante: margin statt padding',
          code: `body {
  font-family: system-ui, sans-serif;
  background: #f1f5f9;
}

.karte {
  max-width: 360px;
  margin: 20px auto 20px;
  padding: 0;
  background: white;
  border: 1px solid #d0d7e2;
  border-left: 5px solid tomato;
  border-radius: 10px;
}

.karte h2 {
  margin: 0 0 8px;
}

.knopf {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 999px;
  background: tomato;
  color: white;
}`,
          erklaerung: 'Ohne padding klebt der Text direkt am Rahmen – das sieht sofort gequetscht aus. Abstand **innerhalb** einer Karte ist padding, Abstand **zwischen** Karten ist margin.',
        },
        fehler: [
          { titel: 'Rahmen ohne Stil', code: `.box {
  border: 2px red;
}`, erklaerung: 'Ohne Stil (`solid`, `dashed` …) wird kein Rahmen gezeichnet.' },
          { titel: 'Zentrieren ohne Breite', code: `.box {
  margin: 0 auto;
}`, erklaerung: 'Ein Block-Element ist standardmäßig so breit wie möglich – es gibt keinen freien Platz zu verteilen. Erst mit `width` oder `max-width` funktioniert `margin: 0 auto`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Ein Zitat-Kasten',
      text: 'Gestalte den Zitat-Kasten und den Button im Startcode. Nutze dabei die Kurzschreibweisen.',
      anforderungen: [
        '`.zitat` hat eine `max-width` und ist mit `margin` horizontal zentriert (links und rechts `auto`).',
        '`.zitat` hat einen Innenabstand mit **zwei** Werten (oben/unten und links/rechts unterschiedlich).',
        '`.zitat` hat einen linken Rahmen mit Breite, Stil und Farbe (`border-left`).',
        '`.zitat` hat abgerundete Ecken.',
        '`.knopf` hat einen Innenabstand und abgerundete Ecken.',
      ],
      erlaubt: ['`margin`, `padding`, `border`, `border-left`, `border-radius`, `max-width`, `background`, `color`, `display`'],
      start: {
        html: `<blockquote class="zitat">
  <p>Erst zum Laufen bringen, dann schön machen, dann schnell machen.</p>
  <a class="knopf" href="#">Weitere Zitate</a>
</blockquote>`,
        css: `body {
  font-family: system-ui, sans-serif;
  background: #f4f4f5;
}

.zitat {
  background: white;
}

.knopf {
  display: inline-block;
  background: #0f766e;
  color: white;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.zitat', prop: 'max-width', label: '`.zitat` hat eine `max-width`' },
        { typ: 'css', sel: '.zitat', prop: ['margin-left'], wert: '^auto$', label: '`.zitat`: `margin` links und rechts `auto`' },
        { typ: 'cssSrc', muster: '\\.zitat\\s*\\{[^}]*padding\\s*:\\s*\\S+\\s+\\S+\\s*;', label: '`.zitat`: `padding` mit zwei Werten' },
        { typ: 'css', sel: '.zitat', prop: 'border-left-style', wert: 'solid|dashed|dotted|double', label: '`.zitat`: linker Rahmen mit Stil' },
        { typ: 'css', sel: '.zitat', prop: 'border-left-width', label: '`.zitat`: linker Rahmen mit Breite' },
        { typ: 'css', sel: '.zitat', prop: 'border-top-left-radius', label: '`.zitat`: abgerundete Ecken' },
        { typ: 'css', sel: '.knopf', prop: ['padding-top', 'padding-left'], label: '`.knopf`: Innenabstand' },
        { typ: 'css', sel: '.knopf', prop: 'border-top-left-radius', label: '`.knopf`: abgerundete Ecken' },
      ],
      hilfen: [
        'Überlege für jede Anforderung: Geht es um Platz **im** Kasten, um den **Rand** oder um Platz **außen**? Das bestimmt, ob du padding, border oder margin brauchst.',
        'Zentrieren: `max-width` plus `margin: 0 auto;`. Zwei Werte bei padding: `padding: 16px 24px;`. Linker Rahmen: `border-left: 4px solid farbe;`. Ecken: `border-radius: 8px;`.',
        { text: 'Skelett:', sprache: 'css', code: `.zitat {
  background: white;
  max-width: ___px;
  margin: ___ ___;
  padding: ___ ___;
  border-left: ___ ___ ___;
  border-radius: ___;
}

.knopf {
  display: inline-block;
  background: #0f766e;
  color: white;
  padding: ___;
  border-radius: ___;
}` },
        { text: 'Die Infokarte in Abschnitt C ist ein direkt vergleichbares Beispiel. Schau dir dort besonders die Zeilen 8–14 und 21–25 an (mit „Erklärung anzeigen").', code: '' },
      ],
      loesung: {
        css: `body {
  font-family: system-ui, sans-serif;
  background: #f4f4f5;
}

.zitat {
  background: white;
  max-width: 480px;
  margin: 40px auto;
  padding: 16px 24px;
  border-left: 5px solid #0f766e;
  border-radius: 8px;
}

.knopf {
  display: inline-block;
  background: #0f766e;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
}`,
        erklaerung: '`max-width` plus `margin: 40px auto` zentriert den Kasten und gibt oben und unten Luft. Das padding mit zwei Werten gibt seitlich mehr Raum als oben/unten. `border-left` setzt Breite, Stil und Farbe in einer Zeile.',
      },
    },
    zusatzaufgabe: {
      titel: 'Box mit Farben sichtbar machen',
      text: 'Im Startcode hat jedes Element einen farbigen Hintergrund. Verändere nacheinander `padding`, `border` und `margin` der Box und beobachte, welche Farbe wo erscheint. Schreibe dann als Kommentar: Welcher Abstand übernimmt die Hintergrundfarbe der Box, welcher nicht?',
      start: { html: '<div class="aussen"><div class="box">Inhalt</div></div>', css: '.aussen { background: #fde68a; overflow: auto; }\n.box {\n  background: #93c5fd;\n  padding: 0;\n  border: 0 solid #1e3a8a;\n  margin: 0;\n}' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was bedeutet `margin: 10px 20px;`?', optionen: ['oben 10, unten 20', 'oben/unten 10, links/rechts 20', 'links 10, rechts 20', 'alle Seiten 30'], richtig: 1,
        erklaerung: 'Zwei Werte: Der erste gilt oben und unten, der zweite links und rechts.' },
      { typ: 'mc', frage: 'Welcher Abstand übernimmt die **Hintergrundfarbe** des Elements?', optionen: ['margin', 'padding', 'beide', 'keiner'], richtig: 1,
        erklaerung: 'Der Hintergrund reicht über Inhalt und padding bis unter den Rahmen. Der margin ist immer durchsichtig.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Warum ist kein Rahmen zu sehen?', code: `.box {
  border: 3px blue;
}`, sprache: 'css', optionen: ['3px ist zu dünn', 'Der Rahmenstil (z. B. `solid`) fehlt', '`blue` ist ungültig', 'border braucht immer border-radius'], richtig: 1,
        erklaerung: 'Ohne Stil ist der Rahmen `none`. Richtig: `border: 3px solid blue;`.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Zwei Absätze stehen untereinander. Der erste hat `margin-bottom: 30px`, der zweite `margin-top: 20px`. Wie groß ist der Abstand dazwischen?', optionen: ['50px', '30px', '20px', '10px'], richtig: 1,
        erklaerung: 'Vertikale Außenabstände **fallen zusammen** (Margin Collapsing): Der größere Wert gewinnt. Das überrascht viele – merk es dir für die Fehlersuche.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe die Deklaration, die einem Element oben 0, rechts 8px, unten 16px und links 24px Innenabstand gibt – in einer Zeile.', sprache: 'css', pruefen: ['padding\\s*:\\s*0(px)?\\s+8px\\s+16px\\s+24px'], muster: 'padding: 0 8px 16px 24px;',
        erklaerung: 'Vier Werte im Uhrzeigersinn: oben, rechts, unten, links.', tipp: 'Uhrzeigersinn ab 12 Uhr.' },
    ],
    abschluss: {
      gelernt: ['padding = innen, border = Rahmen, margin = außen.', 'Kurzschreibweise mit 1–4 Werten (im Uhrzeigersinn).', '`border` braucht Breite, Stil und Farbe; `border-radius` rundet Ecken.', '`max-width` + `margin: 0 auto` zentriert Blöcke; vertikale Margins fallen zusammen.'],
      begriffe: [
        { begriff: 'padding', erklaerung: 'Innenabstand zwischen Inhalt und Rahmen.' },
        { begriff: 'margin', erklaerung: 'Außenabstand zu anderen Elementen (durchsichtig).' },
        { begriff: 'border', erklaerung: 'Rahmen: Breite, Stil, Farbe.' },
        { begriff: 'border-radius', erklaerung: 'Abgerundete Ecken; 50 % ergibt einen Kreis.' },
        { begriff: 'margin: 0 auto', erklaerung: 'Zentriert ein Block-Element mit begrenzter Breite.' },
        { begriff: 'Margin Collapsing', erklaerung: 'Vertikale Außenabstände fallen zusammen; der größere gilt.' },
      ],
      wiederholen: ['Die Kurzschreibweise mit drei Werten erklären.', 'Begründen, wann padding und wann margin passt.'],
      bonus: 'Baue drei Buttons: einen mit `border: 2px solid`, einen mit `border: 2px dashed` und einen „Ghost-Button" (transparenter Hintergrund, nur Rahmen). Alle drei sollen gleich groß sein. Was musst du tun, damit der Button ohne Rahmen nicht kleiner ist als die anderen? (Tipp: Lektion 14.)',
      vorschau: 'In **Lektion 14** setzen wir Inhalt, padding, border und margin zum **Box-Modell** zusammen – und lösen das Rätsel, warum ein Element mit `width: 300px` manchmal 350px breit ist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 14
  {
    id: 'l14', nr: 14, phase: 2, dauer: 35,
    titel: 'Das Box-Modell',
    ziel: 'Du berechnest, wie breit ein Element wirklich ist, verstehst den Unterschied zwischen `box-sizing: content-box` und `border-box` und liest das Box-Modell in den Entwicklertools.',
    warum: '„Warum ist mein Element breiter als angegeben?" und „Warum passt das nicht nebeneinander?" gehören zu den häufigsten CSS-Fragen. Mit dem Box-Modell kannst du sie selbst beantworten.',
    bezug: 'In Lektion 13 hast du padding, border und margin einzeln kennengelernt. Das Box-Modell zeigt, wie sie zusammen mit `width` und `height` die tatsächliche Größe bestimmen.',
    erklaerung: [
      {
        titel: 'Jedes Element ist eine Box',
        text: 'Für den Browser ist **jedes** Element ein Rechteck aus vier Schichten, von innen nach außen:\n\n1. **Content** – der Inhalt (Text, Bild)\n2. **Padding**\n3. **Border**\n4. **Margin**\n\nDas gilt auch für runde Planeten: `border-radius` rundet nur die Darstellung ab, die Box bleibt rechteckig.',
      },
      {
        titel: 'Das Rätsel der zusätzlichen Breite',
        text: 'Standardmäßig gilt `box-sizing: content-box`: `width` legt **nur die Breite des Inhalts** fest. Padding und Border kommen **obendrauf**.',
        code: `.box {
  width: 300px;
  padding: 20px;
  border: 5px solid;
}
/* sichtbare Breite: 300 + 2·20 + 2·5 = 350px */`,
        sprache: 'css',
        analogie: 'Wie beim Möbelkauf: Du bestellst ein Regal mit „300 cm Innenmaß". Die Seitenwände kommen dazu – an der Wand braucht es also mehr als 300 cm.',
      },
      {
        titel: 'Die Lösung: box-sizing: border-box',
        text: 'Mit `box-sizing: border-box` gilt `width` für die Box **inklusive** padding und border. Der Inhalt wird entsprechend schmaler. 300px bleiben 300px – egal, wie viel padding du ergänzt.\n\nDas ist so viel intuitiver, dass fast jedes moderne Projekt mit dieser Regel beginnt:',
        code: `*, *::before, *::after {
  box-sizing: border-box;
}`,
        sprache: 'css',
        achtung: 'margin zählt **nie** zur width – auch nicht bei border-box. Er ist immer zusätzlicher Abstand außen.',
      },
      {
        titel: 'Box-Modell in den Entwicklertools',
        text: 'Rechtsklick auf ein Element → „Untersuchen" → Reiter **Berechnet / Computed**. Dort siehst du ein farbiges Diagramm mit Content (blau), Padding (grün), Border (gelb) und Margin (orange) und den echten Pixelwerten. Fährst du mit der Maus über ein Element im DOM-Baum, wird seine Box auf der Seite farbig markiert.',
      },
    ],
    andersErklaert: 'Stell dir eine **Zwiebel** vor: Der Kern ist der Inhalt. Darum liegen Schalen: padding, border, margin.\n\nBei `content-box` sagst du: „Der **Kern** soll 300px groß sein" – die Zwiebel wird durch die Schalen größer.\n\nBei `border-box` sagst du: „Die **ganze Zwiebel bis zur Border-Schale** soll 300px groß sein" – je dicker die Schalen, desto kleiner der Kern.',
    beispiele: [
      {
        titel: 'content-box und border-box im Vergleich',
        sprache: 'css',
        html: `<div class="box a">content-box</div>
<div class="box b">border-box</div>
<div class="lineal"></div>`,
        code: `.box {
  width: 300px;
  padding: 20px;
  border: 5px solid #0f766e;
  margin-bottom: 10px;
  background: #ccfbf1;
}

.a {
  box-sizing: content-box;
}

.b {
  box-sizing: border-box;
}

.lineal {
  width: 300px;
  height: 6px;
  background: crimson;
}`,
        zeilen: {
          2: 'Beide Boxen haben dieselbe width von 300px …',
          3: '… und dieselben 20px padding …',
          4: '… und denselben 5px Rahmen.',
          10: '**content-box** (Standard): sichtbar 350px breit – siehe Lineal.',
          14: '**border-box**: sichtbar genau 300px breit, wie das rote Lineal.',
          18: 'Ein 300px breites Lineal zum Vergleich.',
        },
        variante: {
          titel: 'Variante: border-box für alle',
          code: `*, *::before, *::after {
  box-sizing: border-box;
}

.box {
  width: 300px;
  padding: 20px;
  border: 5px solid #0f766e;
  margin-bottom: 10px;
  background: #ccfbf1;
}

.a {
  box-sizing: content-box;
}

.b {
  box-sizing: border-box;
}

.lineal {
  width: 300px;
  height: 6px;
  background: crimson;
}`,
          erklaerung: 'Die globale Regel am Anfang setzt border-box für alle Elemente. Die Klasse `.a` überschreibt sie hier noch – in echten Projekten würdest du `.a` einfach weglassen.',
        },
      },
    ],
    aufgabe: {
      titel: 'Zwei Spalten, die nebeneinander passen',
      text: 'Im Startcode sollen zwei Spalten **nebeneinander** in einen 600px breiten Container passen (je 50 %). Sie rutschen aber untereinander. Finde mit dem Box-Modell heraus, warum, und repariere es – **ohne** padding oder border zu entfernen und ohne die Breite von 50 % zu ändern.',
      anforderungen: [
        'Eine Regel für alle Elemente (`*`) setzt `box-sizing: border-box`.',
        '`.spalte` behält `width: 50%`, `padding: 20px` und den Rahmen.',
        'Schreibe in einem CSS-Kommentar `/* ... */` die Rechnung, warum es vorher nicht gepasst hat.',
      ],
      erlaubt: ['`box-sizing`', 'CSS-Kommentare'],
      start: {
        html: `<div class="container">
  <div class="spalte">Linke Spalte</div>
  <div class="spalte">Rechte Spalte</div>
</div>`,
        css: `.container {
  width: 600px;
  background: #e2e8f0;
}

.spalte {
  display: inline-block;
  vertical-align: top;
  width: 50%;
  padding: 20px;
  border: 2px solid #334155;
  background: white;
  /* Der negative Außenabstand gleicht die kleine Lücke aus, die zwischen
     inline-block-Elementen durch den Zeilenumbruch im HTML entsteht. */
  margin-right: -4px;
}
`,
      },
      checks: [
        { typ: 'css', selRe: '^\\*$', prop: 'box-sizing', wert: 'border-box', label: '`* { box-sizing: border-box; }`' },
        { typ: 'css', sel: '.spalte', prop: 'width', wert: '^50%$', label: '`.spalte` hat weiterhin `width: 50%`' },
        { typ: 'css', sel: '.spalte', prop: 'padding-left', wert: '^20px$', label: '`.spalte` hat weiterhin `padding: 20px`' },
        { typ: 'css', sel: '.spalte', prop: 'border-left-width', wert: '^2px$', label: '`.spalte` hat weiterhin den Rahmen' },
        { typ: 'cssSrc', muster: '\\/\\*[^*]*(\\d+)[^*]*\\d+[^*]*\\*\\/', label: 'Ein Kommentar mit deiner Rechnung' },
      ],
      erfolgExtra: 'Prüfe zusätzlich in der Vorschau: Stehen die beiden Spalten jetzt nebeneinander?',
      hilfen: [
        'Rechne nach: Wie breit ist **eine** Spalte wirklich, wenn du width, padding und border zusammenzählst? Und passen zwei davon in 600px?',
        '50 % von 600px = 300px Inhalt. Dazu kommen links und rechts je 20px padding und je 2px border. Die Eigenschaft, mit der width die Box **inklusive** padding und border meint, heißt `box-sizing`.',
        { text: 'Skelett – oben in die CSS-Datei:', sprache: 'css', code: `* {
  box-sizing: ___;
}

/* Vorher: 300 + ___ + ___ = ___px pro Spalte,
   zwei Spalten = ___px > 600px */` },
        { text: 'Vergleichbare Rechnung mit anderen Zahlen:', sprache: 'css', code: `/* Container: 900px, drei Karten mit width: 33.33% */
/* Inhalt: 300px + padding 2·15 + border 2·1 = 332px */
/* 3 · 332 = 996px > 900px  → passt nicht */

* {
  box-sizing: border-box;
}
/* jetzt: 300px inklusive padding und border → 3 · 300 = 900 */`, erklaerung: 'Mit border-box zählt die width die Schalen mit. Die Prozentangabe wird so zur echten sichtbaren Breite.' },
      ],
      loesung: {
        css: `* {
  box-sizing: border-box;
}

/* Vorher (content-box): 300px Inhalt + 2·20px padding + 2·2px border = 344px pro Spalte.
   Zwei Spalten = 688px – das passt nicht in 600px. */

.container {
  width: 600px;
  background: #e2e8f0;
}

.spalte {
  display: inline-block;
  vertical-align: top;
  width: 50%;
  padding: 20px;
  border: 2px solid #334155;
  background: white;
  margin-right: -4px;
}`,
        erklaerung: 'Mit `border-box` sind die 50 % (300px) die gesamte sichtbare Breite – padding und border werden nach innen gerechnet. Zwei Spalten ergeben genau 600px. Der Kommentar dokumentiert die Ursache: genau so arbeitet man auch in echten Projekten bei Fehlern.',
      },
    },
    zusatzaufgabe: {
      titel: 'Nachrechnen mit den Entwicklertools',
      text: 'Lade den Startcode, öffne ihn als echte Datei im Browser (oder untersuche die Box in den Entwicklertools) und vergleiche die angezeigte Breite mit deiner eigenen Rechnung. Ändere dann `box-sizing` und rechne erneut.',
      start: { html: '<div class="box">Miss mich</div>', css: '.box {\n  width: 200px;\n  padding: 15px;\n  border: 10px solid orange;\n  margin: 20px;\n}' },
    },
    quiz: [
      { typ: 'mc', art: 'Vorhersage', frage: 'Wie breit ist die Box **sichtbar** (ohne margin)?', code: `.box {
  width: 200px;
  padding: 10px;
  border: 5px solid;
  margin: 30px;
}`, sprache: 'css', optionen: ['200px', '215px', '230px', '290px'], richtig: 2,
        erklaerung: 'content-box (Standard): 200 + 2·10 (padding) + 2·5 (border) = 230px. Der margin kommt außen dazu, zählt aber nicht zur sichtbaren Box.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Dieselbe Box, aber mit `box-sizing: border-box`. Wie breit ist sie jetzt sichtbar?', optionen: ['170px', '200px', '230px', '260px'], richtig: 1,
        erklaerung: 'Bei border-box ist die width die Breite inklusive padding und border: 200px. Der Inhalt ist dann nur noch 200 − 20 − 10 = 170px breit.' },
      { typ: 'mc', frage: 'Zählt `margin` bei `box-sizing: border-box` zur width?', optionen: ['Ja', 'Nein, margin ist immer zusätzlich außen', 'Nur oben und unten', 'Nur bei Bildern'], richtig: 1,
        erklaerung: 'Weder bei content-box noch bei border-box zählt der margin zur width. Er ist immer der Abstand **um** die Box.' },
      { typ: 'text', frage: 'Warum beginnen viele Projekte mit `* { box-sizing: border-box; }`?',
        muster: 'Weil man dann mit width die **tatsächlich sichtbare** Breite eines Elements festlegt. Padding und Border werden nach innen gerechnet und machen das Element nicht unerwartet breiter. Das macht Layouts mit Prozentangaben (z. B. zwei Spalten à 50 %) berechenbar und verhindert, dass Elemente umbrechen oder überstehen.' },
    ],
    abschluss: {
      gelernt: ['Jedes Element ist eine Box: Content, Padding, Border, Margin.', 'content-box (Standard): width = nur Inhalt, padding/border kommen dazu.', 'border-box: width = inklusive padding und border.', 'margin zählt nie zur width. Die Entwicklertools zeigen das Box-Modell.'],
      begriffe: [
        { begriff: 'Box-Modell', erklaerung: 'Content, Padding, Border, Margin – von innen nach außen.' },
        { begriff: 'content-box', erklaerung: 'width bezieht sich nur auf den Inhalt (Standard).' },
        { begriff: 'border-box', erklaerung: 'width schließt padding und border ein.' },
        { begriff: 'box-sizing', erklaerung: 'Eigenschaft, die das Berechnungsmodell wählt.' },
      ],
      wiederholen: ['Die sichtbare Breite einer Box mit gegebenen Werten ausrechnen.', 'Den Unterschied content-box/border-box in einem Satz erklären.'],
      bonus: 'Untersuche mit den Entwicklertools (F12 → Berechnet) drei Elemente auf einer echten Webseite deiner Wahl. Notiere für jedes: width, padding, border, margin und ob die Seite border-box verwendet. Wie viele Seiten setzen `box-sizing: border-box` global?',
      vorschau: 'In **Lektion 15** lernst du die verschiedenen Größeneinheiten kennen: `px`, `%`, `em`, `rem`, `vw`, `vh` – und warum `max-width` oft besser ist als `width`.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 15
  {
    id: 'l15', nr: 15, phase: 2, dauer: 35,
    titel: 'Breite, Höhe und Größenangaben',
    ziel: 'Du wählst die passende Einheit für Größen: `px`, `%`, `em`, `rem`, `vw` und `vh`. Du nutzt `max-width` und `min-height`, damit Layouts auf großen und kleinen Bildschirmen funktionieren, und verstehst `overflow`.',
    warum: 'Webseiten laufen auf Handys, Tablets und riesigen Monitoren. Feste Pixelbreiten brechen dort schnell. Die richtige Einheit ist die Grundlage für Responsive Design (Lektion 23–24).',
    bezug: 'Bisher hast du meist feste Pixelgrößen benutzt. In Lektion 14 hast du gesehen, wie `width: 50%` funktioniert. Heute lernst du, wann welche Einheit sinnvoll ist – zum Beispiel, wie ein Weltall mit `100vh` den ganzen Bildschirm füllt.',
    erklaerung: [
      {
        titel: 'Absolute und relative Einheiten',
        text: '- `px` – **Pixel**, ein fester Wert. Gut für Rahmen, kleine Abstände, Schatten.\n- `%` – **Prozent vom Elternelement**. `width: 50%` = halb so breit wie der Container.\n- `rem` – relativ zur **Schriftgröße des Wurzelelements** (`<html>`, meist 16px). `2rem` = 32px. Ideal für Schriftgrößen und Abstände: Wer im Browser eine größere Schrift einstellt, bekommt alles proportional größer.\n- `em` – relativ zur **Schriftgröße des eigenen Elements**. Praktisch für Abstände, die zur Schrift passen sollen (z. B. padding eines Buttons).\n- `vw` / `vh` – **1 % der Breite/Höhe des Browserfensters** (*viewport width/height*). `100vh` = volle Fensterhöhe.',
        analogie: '`px` ist wie eine Angabe in Zentimetern. `%` ist „die Hälfte des Tisches". `rem` ist „zweimal so groß wie die normale Schrift". `vw`/`vh` sind „ein Viertel der Wand" – egal, wie groß der Raum ist.',
      },
      {
        titel: 'max-width statt width',
        text: '`width: 800px` ist auf einem 375px breiten Handy zu breit – es entsteht ein horizontaler Scrollbalken. `max-width: 800px` heißt dagegen: **höchstens** 800px, aber schmaler, wenn weniger Platz da ist.\n\nGenauso gibt es `min-width`, `min-height` (mindestens so hoch, darf aber wachsen) und `max-height`.\n\nFür Bilder ist diese Regel fast Pflicht:',
        code: `img {
  max-width: 100%;
  height: auto;
}`,
        sprache: 'css',
        achtung: 'Feste Höhen (`height: 200px`) sind bei Textinhalten gefährlich: Ist der Text länger, läuft er über den Rand hinaus. Nimm lieber `min-height`.',
      },
      {
        titel: 'Was passiert bei zu viel Inhalt? overflow',
        text: 'Passt der Inhalt nicht in eine Box mit fester Größe, entscheidet `overflow`:\n\n- `visible` (Standard) – Inhalt ragt sichtbar heraus\n- `hidden` – überstehender Teil wird abgeschnitten\n- `auto` – Scrollbalken erscheinen nur bei Bedarf\n- `scroll` – Scrollbalken immer',
      },
    ],
    andersErklaert: 'Stell dir vor, du richtest ein **Zimmer** ein:\n\n- `px`: „Der Teppich ist 2 Meter breit" – egal wie groß das Zimmer ist. In einem kleinen Zimmer passt er nicht.\n- `%`: „Der Teppich ist halb so breit wie das Zimmer" – passt immer.\n- `max-width`: „Der Teppich ist so breit wie das Zimmer, aber höchstens 3 Meter" – im kleinen Zimmer passt er, im Saal wird er nicht absurd groß.\n- `vh`: „Der Vorhang ist so hoch wie die Wand".\n- `rem`: „Die Bilderrahmen sind doppelt so groß wie ein Standard-Bilderrahmen" – wer überall größere Bilder will, ändert nur den Standard.',
    beispiele: [
      {
        titel: 'Ein flexibles Seitenlayout',
        sprache: 'css',
        html: `<header class="hero">
  <h1>Das Weltall</h1>
  <p>Unendliche Weiten – auf jedem Bildschirm.</p>
</header>
<main class="seite">
  <img src="https://placehold.co/1200x400?text=Galaxie" alt="Platzhalter für ein Galaxienbild">
  <p>Dieser Bereich ist nie breiter als 70 Zeichen – angenehm zu lesen.</p>
  <a class="knopf" href="#">Mehr</a>
</main>`,
        code: `html {
  font-size: 16px;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
}

.hero {
  min-height: 60vh;
  padding: 2rem;
  background: #0b1020;
  color: white;
}

.hero h1 {
  font-size: 3rem;
}

.seite {
  max-width: 70ch;
  margin: 0 auto;
  padding: 1rem;
}

img {
  max-width: 100%;
  height: auto;
}

.knopf {
  display: inline-block;
  font-size: 1.25rem;
  padding: 0.5em 1em;
  background: teal;
  color: white;
}`,
        zeilen: {
          2: 'Grundgröße für `rem`: 1rem = 16px.',
          11: 'Mindestens 60 % der Fensterhöhe – darf aber wachsen, wenn der Inhalt mehr braucht.',
          12: '2rem = 32px Innenabstand.',
          18: '3rem = 48px.',
          22: '`ch` = Breite der Ziffer „0". 70ch ergeben eine gut lesbare Zeilenlänge.',
          27: 'Das Bild ist nie breiter als sein Container – es schrumpft auf dem Handy mit.',
          28: '`height: auto` hält das Seitenverhältnis.',
          34: '`em` beim Button: Das padding wächst mit der Schriftgröße des Buttons mit.',
        },
        variante: {
          titel: 'Variante: alles in festen Pixeln',
          code: `html {
  font-size: 16px;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
}

.hero {
  height: 400px;
  padding: 32px;
  background: #0b1020;
  color: white;
}

.hero h1 {
  font-size: 48px;
}

.seite {
  width: 900px;
  margin: 0 auto;
  padding: 16px;
}

img {
  width: 1200px;
}

.knopf {
  display: inline-block;
  font-size: 20px;
  padding: 8px 16px;
  background: teal;
  color: white;
}`,
          erklaerung: 'Auf einem großen Bildschirm sieht das ähnlich aus. Auf dem Handy aber: Die Seite ist 900px breit, das Bild sogar 1200px – horizontales Scrollen. Teste es im Labor, indem du das Browserfenster schmal ziehst.',
        },
      },
    ],
    aufgabe: {
      titel: 'Eine Startseite für jeden Bildschirm',
      text: 'Mach die Startseite im Startcode flexibel. Teste dein Ergebnis, indem du das Browserfenster schmaler und breiter ziehst (oder die App auf dem Handy öffnest).',
      anforderungen: [
        '`.hero` füllt **mindestens** die halbe Fensterhöhe (Einheit `vh`, Eigenschaft `min-height`).',
        'Die Überschrift in `.hero` hat eine Schriftgröße in `rem`.',
        '`.inhalt` ist höchstens 720px breit (`max-width`) und zentriert.',
        'Bilder sind nie breiter als ihr Container (`max-width: 100%`) und behalten ihr Seitenverhältnis.',
        '`.kasten` hat eine feste Höhe von 120px und zeigt bei zu viel Text einen Scrollbalken statt überzulaufen.',
      ],
      erlaubt: ['`width`, `max-width`, `min-height`, `height`, `overflow`, `font-size`, `margin`, `padding`', 'Einheiten `px`, `%`, `rem`, `em`, `vw`, `vh`'],
      start: {
        html: `<header class="hero">
  <h1>Mein Sonnensystem</h1>
</header>
<main class="inhalt">
  <img src="https://placehold.co/1400x500?text=Sonnensystem" alt="Platzhalter für ein Bild des Sonnensystems">
  <div class="kasten">
    <p>Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun. Die vier inneren Planeten bestehen aus Gestein, die vier äußeren sind Gas- und Eisriesen. Zwischen Mars und Jupiter liegt der Asteroidengürtel. Weit draußen folgen der Kuipergürtel und die Oortsche Wolke.</p>
  </div>
</main>`,
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
}

.hero {
  background: #0b1020;
  color: white;
  padding: 1rem;
}

.kasten {
  border: 1px solid #ccc;
  padding: 0 1rem;
}
`,
      },
      checks: [
        { typ: 'css', sel: '.hero', prop: 'min-height', wert: '^(5\\d|[6-9]\\d|100)(\\.\\d+)?vh$', label: '`.hero`: `min-height` mindestens 50vh' },
        { typ: 'css', sel: ['.hero h1', 'h1'], prop: 'font-size', wert: 'rem$', label: 'Überschrift: Schriftgröße in `rem`' },
        { typ: 'css', sel: '.inhalt', prop: 'max-width', wert: '^720px$', label: '`.inhalt`: `max-width: 720px`' },
        { typ: 'css', sel: '.inhalt', prop: 'margin-left', wert: '^auto$', label: '`.inhalt`: horizontal zentriert' },
        { typ: 'css', sel: ['img', '.inhalt img'], prop: 'max-width', wert: '^100%$', label: 'Bilder: `max-width: 100%`' },
        { typ: 'css', sel: ['img', '.inhalt img'], prop: 'height', wert: '^auto$', label: 'Bilder: `height: auto`' },
        { typ: 'css', sel: '.kasten', prop: 'height', wert: '^120px$', label: '`.kasten`: `height: 120px`' },
        { typ: 'css', sel: '.kasten', prop: ['overflow-y', 'overflow'], wert: '^(auto|scroll)', label: '`.kasten`: Scrollbalken bei Überlauf' },
      ],
      hilfen: [
        'Frag dich bei jeder Größe: Soll sie **fest** sein, sich am **Container** orientieren, an der **Schriftgröße** oder am **Fenster**? Und soll es eine Unter- oder Obergrenze sein?',
        'Fensterhöhe → `vh`, Untergrenze → `min-height`. Schrift → `rem`. Obergrenze für Breite → `max-width`, zentrieren → `margin: 0 auto`. Bilder → `max-width: 100%; height: auto;`. Überlauf → `overflow: auto`.',
        { text: 'Skelett:', sprache: 'css', code: `.hero {
  min-height: ___vh;
}

.hero h1 {
  font-size: ___rem;
}

.inhalt {
  max-width: ___;
  margin: ___ ___;
}

img {
  max-width: ___;
  height: ___;
}

.kasten {
  height: ___;
  overflow: ___;
}` },
        { text: 'Das Beispiel „Ein flexibles Seitenlayout" in Abschnitt C nutzt fast alle Techniken. Neu ist für dich nur `overflow`:', sprache: 'css', code: `.nachrichten {
  height: 200px;
  overflow: auto; /* Scrollbalken nur bei Bedarf */
}`, erklaerung: 'Eine feste Höhe plus `overflow: auto` ergibt einen scrollbaren Bereich – praktisch für Chatverläufe oder lange Listen in kleinen Boxen.' },
      ],
      loesung: {
        css: `body {
  margin: 0;
  font-family: system-ui, sans-serif;
}

.hero {
  background: #0b1020;
  color: white;
  padding: 1rem;
  min-height: 50vh;
}

.hero h1 {
  font-size: 3rem;
}

.inhalt {
  max-width: 720px;
  margin: 0 auto;
  padding: 1rem;
}

img {
  max-width: 100%;
  height: auto;
}

.kasten {
  border: 1px solid #ccc;
  padding: 0 1rem;
  height: 120px;
  overflow: auto;
}`,
        erklaerung: '`min-height: 50vh` füllt mindestens das halbe Fenster und wächst bei Bedarf. `rem` macht die Überschrift skalierbar. `max-width` + `margin: 0 auto` begrenzen und zentrieren den Inhalt. Das Bild schrumpft mit, und der Kasten bekommt bei zu viel Text einen Scrollbalken.',
      },
    },
    zusatzaufgabe: {
      titel: 'Einheiten-Experiment',
      text: 'Im Startcode haben vier Balken die Breiten `300px`, `50%`, `20rem` und `50vw`. Ziehe das Browserfenster breiter und schmaler. Welche Balken verändern sich, welche nicht? Schreibe deine Beobachtung als Kommentar.',
      start: { html: '<div class="b px">300px</div>\n<div class="b pr">50%</div>\n<div class="b rem">20rem</div>\n<div class="b vw">50vw</div>', css: '.b { background: teal; color: white; margin: 6px 0; padding: 4px; }\n.px { width: 300px; }\n.pr { width: 50%; }\n.rem { width: 20rem; }\n.vw { width: 50vw; }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Worauf bezieht sich `rem`?', optionen: ['Auf die Breite des Fensters', 'Auf die Schriftgröße des Wurzelelements `<html>`', 'Auf die Breite des Elternelements', 'Auf die Bildschirmauflösung'], richtig: 1,
        erklaerung: '`rem` = *root em*: ein Vielfaches der Schriftgröße von `<html>` (meist 16px). Ändert jemand die Grundschriftgröße im Browser, skalieren alle rem-Werte mit.' },
      { typ: 'mc', frage: 'Warum ist `max-width: 800px` oft besser als `width: 800px`?', optionen: ['Es ist kürzer', 'Das Element wird auf kleinen Bildschirmen schmaler statt überzustehen', 'Es lädt schneller', 'Es zentriert automatisch'], richtig: 1,
        erklaerung: '`max-width` ist eine Obergrenze: maximal 800px, aber weniger, wenn der Platz fehlt. `width` erzwingt 800px – auf dem Handy entsteht ein horizontaler Scrollbalken.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Ein Kasten hat `height: 100px`, aber der Text darin braucht 200px. Was passiert ohne weitere Angaben?', optionen: ['Der Kasten wächst auf 200px', 'Der Text ragt sichtbar über den Kasten hinaus', 'Der Text wird abgeschnitten', 'Es erscheint ein Scrollbalken'], richtig: 1,
        erklaerung: 'Der Standardwert `overflow: visible` lässt Inhalt herausragen – oft über das nächste Element. Lösungen: `min-height` statt `height` oder `overflow: auto`.' },
      { typ: 'mc', frage: 'Welche Einheit nimmst du, damit ein Bereich **genau die ganze Fensterhöhe** füllt?', optionen: ['`100%`', '`100vh`', '`100rem`', '`100px`'], richtig: 1,
        erklaerung: '`vh` bezieht sich auf das Browserfenster (viewport height). `100%` bezieht sich auf das Elternelement – und dessen Höhe ist oft unbestimmt.' },
      { typ: 'text', frage: 'Ein Sonnensystem soll den ganzen Bildschirm füllen und die Sonne immer in der Mitte stehen – auf dem Handy und auf dem großen Monitor. Welche Einheiten würdest du für das Weltall und für die Größe der Sonne wählen? Begründe.',
        muster: 'Für das Weltall `width: 100vw` (oder 100 %) und `height: 100vh`, damit es immer genau das Fenster füllt. Für die Sonne eine relative Einheit, z. B. `vmin` oder `vw`, damit sie auf kleinen Bildschirmen mitschrumpft – oder eine feste Größe in `px` mit `max-width`, wenn sie eine feste Größe behalten soll. Zentriert wird sie mit Flexbox (Lektion 17), sodass die Mitte unabhängig von der Fenstergröße stimmt.' },
    ],
    abschluss: {
      gelernt: ['px fest, % relativ zum Elternelement, rem zur Grundschrift, em zur eigenen Schrift, vw/vh zum Fenster.', 'max-width und min-height sind flexibler als feste Breiten und Höhen.', 'Bilder: `max-width: 100%; height: auto;`', 'overflow bestimmt, was mit überstehendem Inhalt passiert.'],
      begriffe: [
        { begriff: 'px', erklaerung: 'Feste Einheit (Pixel).' },
        { begriff: '%', erklaerung: 'Prozent vom Elternelement.' },
        { begriff: 'rem', erklaerung: 'Vielfaches der Schriftgröße von `<html>`.' },
        { begriff: 'em', erklaerung: 'Vielfaches der Schriftgröße des eigenen Elements.' },
        { begriff: 'vw / vh', erklaerung: '1 % der Fensterbreite / -höhe.' },
        { begriff: 'max-width', erklaerung: 'Obergrenze der Breite.' },
        { begriff: 'overflow', erklaerung: 'Verhalten bei zu viel Inhalt: visible, hidden, auto, scroll.' },
      ],
      wiederholen: ['Für fünf Situationen die passende Einheit wählen.', 'Erklären, warum feste Höhen bei Text gefährlich sind.'],
      bonus: 'Finde heraus, was die CSS-Funktion `clamp()` macht, und nutze sie für eine Überschrift, die mit dem Fenster wächst, aber nie kleiner als 1.5rem und nie größer als 4rem wird: `font-size: clamp(1.5rem, 5vw, 4rem);`. Teste es durch Ziehen des Fensters.',
      vorschau: 'In **Lektion 16** geht es um Positionierung – `position: relative` und `absolute`, genau das, was du für Sonne, Erde und Mond gebraucht hast.',
    },
  },
]);
