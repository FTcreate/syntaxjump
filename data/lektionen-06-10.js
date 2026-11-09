/* Phase 1 – HTML verstehen: Lektionen 6 bis 10 */
CA.daten.lektionen([
  // ───────────────────────────────────────────────────────────── Lektion 6
  {
    id: 'l06', nr: 6, phase: 1, dauer: 35,
    titel: 'Container und Verschachtelung',
    ziel: 'Du verstehst, wie Elemente ineinander verschachtelt werden, kennst die Begriffe **Eltern-, Kind- und Geschwisterelement** und weißt, wann du `<div>` und wann `<span>` nimmst.',
    warum: 'Fast jedes Layout besteht aus verschachtelten Containern. CSS-Selektoren (Lektion 11) und JavaScript (Phase 3) sprechen Elemente über genau diese Beziehungen an. Wer Verschachtelung sicher liest, findet Layoutfehler viel schneller.',
    bezug: 'Seit Lektion 1 verschachtelst du schon: `<title>` steckt in `<head>`, `<head>` in `<html>`. Heute lernst du die Fachbegriffe dafür und warum es eine Rolle spielt, *wo* ein Element steckt – am Beispiel eines Sonnensystems, das dich durch den ganzen Kurs begleitet.',
    erklaerung: [
      {
        titel: 'Verschachtelung: Elemente in Elementen',
        text: 'Ein Element kann andere Elemente enthalten. Dabei gilt die wichtigste Regel von HTML: **Was zuletzt geöffnet wurde, wird zuerst geschlossen.** Elemente dürfen sich nicht überkreuzen.',
        code: `<!-- richtig -->
<p>Das ist <strong>sehr <em>wichtig</em></strong>.</p>

<!-- falsch: überkreuzt -->
<p>Das ist <strong>sehr <em>wichtig</strong></em>.</p>`,
        analogie: 'Wie russische Matroschka-Puppen: Eine Puppe steckt vollständig in der nächsten. Du kannst eine Puppe nicht „halb" in einer anderen haben.',
      },
      {
        titel: 'Familienbegriffe',
        text: 'Verschachtelte Elemente bilden einen **Baum** (*DOM-Baum*). Die Beziehungen werden wie in einer Familie benannt:\n\n- **Elternelement** (*parent*): das Element, in dem ein anderes direkt steckt.\n- **Kindelement** (*child*): ein Element, das direkt in einem anderen steckt.\n- **Geschwister** (*siblings*): Elemente mit demselben Elternelement.\n- **Nachfahren** (*descendants*): Kinder, Enkel, Urenkel …',
        code: `<div class="weltall">        <!-- Eltern von sonne und bahn -->
  <div class="sonne"></div>   <!-- Kind von weltall, Geschwister von bahn -->
  <div class="bahn">          <!-- Kind von weltall -->
    <div class="erde"></div>  <!-- Kind von bahn, Nachfahre von weltall -->
  </div>
</div>`,
      },
      {
        titel: 'div und span: neutrale Container',
        text: '`<div>` und `<span>` haben **keine eigene Bedeutung**. Sie sind reine Behälter, die du mit `class` benennst, um sie später mit CSS zu gestalten.\n\n- `<div>` ist ein **Block-Element**: Es beginnt in einer neuen Zeile und nimmt die ganze verfügbare Breite ein. Für Bereiche und Gruppen.\n- `<span>` ist ein **Inline-Element**: Es fließt im Text mit und ist nur so breit wie sein Inhalt. Für einzelne Wörter oder Textteile.',
        analogie: '`<div>` ist ein **Umzugskarton**, in den du mehrere Dinge packst. `<span>` ist ein **Textmarker**, mit dem du ein paar Wörter in einer Zeile markierst.',
        achtung: 'Ein Block-Element (`<div>`) gehört nicht in ein Inline-Element (`<span>`). Und: In einen Absatz `<p>` darf kein `<div>` – der Browser beendet den Absatz sonst automatisch vor dem div, was zu überraschenden leeren Absätzen führt.',
      },
      {
        titel: 'Einrückung macht Verschachtelung sichtbar',
        text: 'Rücke jedes Kindelement um zwei Leerzeichen weiter ein als sein Elternelement. Dann siehst du auf einen Blick, wo ein Element endet – und vergessene Schluss-Tags fallen sofort auf.',
      },
    ],
    andersErklaert: 'Denk an deinen **Kleiderschrank**: Der Schrank (`div.schrank`) enthält Schubladen (`div.schublade`), in den Schubladen liegen Socken (`div.socken`).\n\n- Die Schublade ist das **Elternelement** der Socken.\n- Die Socken sind **Kinder** der Schublade.\n- Zwei Schubladen nebeneinander sind **Geschwister**.\n\nUnd die Regel „zuletzt geöffnet, zuerst geschlossen"? Du machst erst die Schublade zu, dann die Schranktür. Andersherum klemmt es.',
    beispiele: [
      {
        titel: 'Die Struktur eines Sonnensystems',
        sprache: 'html',
        code: `<div class="weltall">
  <div class="sonne"></div>
  <div class="bahn erdbahn">
    <div class="planet erde">
      <div class="bahn mondbahn">
        <div class="mond"></div>
      </div>
    </div>
  </div>
</div>`,
        css: `.weltall { position: relative; height: 260px; background: #0b1020; }
.sonne { position: absolute; left: 110px; top: 110px; width: 40px; height: 40px; border-radius: 50%; background: orange; }
.erdbahn { position: absolute; left: 30px; top: 30px; width: 200px; height: 200px; border: 1px dashed #445; border-radius: 50%; }
.erde { position: absolute; left: 90px; top: -10px; width: 20px; height: 20px; border-radius: 50%; background: dodgerblue; }
.mondbahn { position: absolute; left: -10px; top: -10px; width: 40px; height: 40px; border: 1px dashed #556; border-radius: 50%; }
.mond { position: absolute; left: 16px; top: -3px; width: 6px; height: 6px; border-radius: 50%; background: #ccc; }`,
        zeilen: {
          1: 'Das äußerste Element: das **Weltall**. Es ist der Vorfahre aller anderen.',
          2: '**Kind** von weltall. Die Sonne ist leer – ihr Aussehen entsteht später komplett durch CSS.',
          3: 'Ein Element mit **zwei Klassen**: `bahn` (alle Bahnen) und `erdbahn` (genau diese). Geschwister der Sonne.',
          4: 'Die Erde steckt **in** ihrer Bahn. Wenn die Bahn sich später dreht, dreht sich die Erde mit – genau das nutzt die Animation in Phase 2.',
          5: 'Die Mondbahn steckt in der **Erde**: Der Mond kreist also um die Erde, nicht um die Sonne.',
          7: 'Das Schließen erfolgt in **umgekehrter Reihenfolge**: zuerst mondbahn …',
          8: '… dann erde …',
          9: '… dann erdbahn …',
          10: '… und zuletzt weltall. Die Einrückung zeigt, welches Schluss-Tag zu welchem Start-Tag gehört.',
        },
        variante: {
          titel: 'Variante: Mond an der falschen Stelle',
          code: `<div class="weltall">
  <div class="sonne"></div>
  <div class="bahn erdbahn">
    <div class="planet erde"></div>
  </div>
  <div class="bahn mondbahn">
    <div class="mond"></div>
  </div>
</div>`,
          erklaerung: 'Hier steht die Mondbahn **neben** der Erdbahn (als Geschwister), statt **in** der Erde. Optisch kann das ähnlich aussehen – aber wenn sich die Erde bewegt, bleibt der Mond stehen. Die Verschachtelung bestimmt das Verhalten.',
        },
        fehler: [
          { titel: 'Schluss-Tag vergessen', code: `<div class="bahn">
  <div class="erde">
</div>`, erklaerung: 'Das innere `<div>` wird nie geschlossen. Das `</div>` schließt nun die Erde statt der Bahn – und alles Folgende landet ungewollt innerhalb der Bahn.' },
        ],
      },
      {
        titel: 'span im Text',
        sprache: 'html',
        code: `<p>Die Sonne ist <span class="zahl">109-mal</span> so groß wie die Erde.</p>
<div class="hinweis">
  <p>Ein div kann mehrere Absätze enthalten.</p>
  <p>Ein span nicht.</p>
</div>`,
        css: `.zahl { background: #fde68a; padding: 0 4px; }
.hinweis { border-left: 4px solid #2dd4bf; padding-left: 12px; }`,
        zeilen: {
          1: '`<span>` markiert nur „109-mal" – der Text fließt normal weiter. Im CSS wird es gelb hinterlegt.',
          2: '`<div>` gruppiert zwei Absätze zu einem Block, der als Ganzes gestaltet wird.',
        },
      },
    ],
    aufgabe: {
      titel: 'Das Sonnensystem als HTML-Baum',
      text: 'Baue die **HTML-Struktur** eines kleinen Sonnensystems – ganz ohne CSS. Es geht nur um die richtige Verschachtelung. (Das Aussehen kommt in Phase 2.) Danach schreibst du einen Satz, in dem ein Wort mit `<span>` markiert ist.',
      anforderungen: [
        'Ein äußerer Container `div` mit der Klasse `weltall`.',
        'Darin direkt: ein `div` mit der Klasse `sonne` und ein `div` mit der Klasse `erdbahn`.',
        'In der Erdbahn: ein `div` mit der Klasse `erde`.',
        'In der Erde: ein `div` mit der Klasse `mondbahn`, darin ein `div` mit der Klasse `mond`.',
        'Unter dem Weltall ein Absatz `<p>`, in dem ein Wort in einem `<span class="hervorhebung">` steht.',
        'Saubere Einrückung und keine Fehlermeldungen unter dem Editor.',
      ],
      erlaubt: ['`<div>`, `<span>`, `<p>`', 'Das Attribut `class`'],
      start: { html: `<!-- Baue hier die Struktur. Tipp: Schreibe immer zuerst Start- UND Schluss-Tag, dann den Inhalt dazwischen. -->
`, css: '' },
      checks: [
        { typ: 'element', sel: 'div.weltall', label: 'Container `.weltall`' },
        { typ: 'element', sel: '.weltall > .sonne', label: '`.sonne` ist direktes Kind von `.weltall`' },
        { typ: 'element', sel: '.weltall > .erdbahn', label: '`.erdbahn` ist direktes Kind von `.weltall`' },
        { typ: 'element', sel: '.erdbahn > .erde', label: '`.erde` steckt direkt in `.erdbahn`' },
        { typ: 'element', sel: '.erde > .mondbahn > .mond', label: '`.mond` steckt in `.mondbahn`, die in `.erde` steckt' },
        { typ: 'element', sel: 'p span.hervorhebung', label: 'Ein `<span class="hervorhebung">` in einem Absatz' },
        { typ: 'lintFrei', datei: 'html', label: 'Keine Fehler (z. B. vergessene Schluss-Tags)' },
      ],
      hilfen: [
        'Zeichne den Baum zuerst auf Papier: Was steckt worin? Fang außen an und arbeite dich nach innen.',
        'Jede Ebene ist ein `<div class="...">`. Ein Kind steht **zwischen** Start- und Schluss-Tag seines Elternelements. Die Erde enthält die Mondbahn, die Mondbahn enthält den Mond. Prüfe am Ende, ob die Anzahl der `<div>` und `</div>` gleich ist.',
        { text: 'Skelett – ergänze die Klassen und die fehlenden Schluss-Tags:', code: `<div class="weltall">
  <div class="___"></div>
  <div class="___">
    <div class="___">
      <div class="___">
        <div class="mond"></div>
      ___
    ___
  ___
</div>
<p>Die Erde ist <span class="___">blau</span>.</p>` },
        { text: 'Ein vergleichbarer Baum – ein **Haus**:', code: `<div class="haus">
  <div class="dach"></div>
  <div class="etage">
    <div class="zimmer">
      <div class="schrank">
        <div class="schublade"></div>
      </div>
    </div>
  </div>
</div>`, erklaerung: 'Jede Ebene ist eine Stufe weiter eingerückt. Die Schluss-Tags stehen in umgekehrter Reihenfolge auf derselben Einrückungshöhe wie ihre Start-Tags – dadurch sieht man sofort, ob eins fehlt.' },
      ],
      loesung: {
        html: `<div class="weltall">
  <div class="sonne"></div>
  <div class="erdbahn">
    <div class="erde">
      <div class="mondbahn">
        <div class="mond"></div>
      </div>
    </div>
  </div>
</div>
<p>Die Erde ist der einzige <span class="hervorhebung">blaue</span> Planet in diesem Modell.</p>`,
        erklaerung: 'Sonne und Erdbahn sind Geschwister im Weltall. Die Erde steckt in der Erdbahn, die Mondbahn in der Erde, der Mond in der Mondbahn. Die Schluss-Tags stehen in umgekehrter Reihenfolge, die Einrückung zeigt die Ebenen. Das `<span>` markiert ein einzelnes Wort im Fließtext.',
      },
    },
    zusatzaufgabe: {
      titel: 'Beziehungen benennen',
      text: 'Schreibe zu jeder Zeile des Startcodes als Kommentar, wer **Eltern**, **Kind** und **Geschwister** ist. Beispiel: `<!-- li ist Kind von ul, Geschwister vom zweiten li -->`.',
      start: { html: '<ul>\n  <li>Erde</li>\n  <li>Mars</li>\n</ul>\n<p>Text mit <span>Markierung</span></p>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was ist bei `<ul><li>Erde</li></ul>` das **Elternelement** von `<li>`?', optionen: ['`<li>` selbst', '`<ul>`', 'Der Text „Erde"', 'Es gibt keins'], richtig: 1,
        erklaerung: '`<li>` steckt direkt in `<ul>` – also ist `<ul>` das Elternelement und `<li>` das Kind.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Welche Zeile ist falsch?', code: `<p>Das ist <em>sehr <strong>wichtig</em></strong>.</p>`, optionen: ['Es fehlt ein `<br>`', '`<em>` und `<strong>` überkreuzen sich', '`<strong>` darf nicht in `<em>` stehen', 'Nichts'], richtig: 1,
        erklaerung: '`<strong>` wurde zuletzt geöffnet, muss also zuerst geschlossen werden: `<em>sehr <strong>wichtig</strong></em>`.' },
      { typ: 'mc', frage: 'Du möchtest **ein einzelnes Wort** in einem Satz farbig hinterlegen. Welches Element passt?', optionen: ['`<div>`', '`<span>`', '`<p>`', '`<section>`'], richtig: 1,
        erklaerung: '`<span>` ist ein Inline-Element und fließt im Text mit. Ein `<div>` würde den Satz in drei Zeilen zerreißen, weil es ein Block-Element ist.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'In der Variante des Beispiels steht die Mondbahn **neben** der Erdbahn statt in der Erde. Was passiert, wenn sich später die Erdbahn dreht?', optionen: ['Der Mond dreht sich mit der Erde mit', 'Der Mond bleibt an seiner Stelle, weil er nicht in der Erde steckt', 'Die Seite zeigt einen Fehler', 'Erde und Mond tauschen die Plätze'], richtig: 1,
        erklaerung: 'Ein Element bewegt sich mit seinem **Elternelement**. Steht der Mond nicht in der Erde, bewegt er sich auch nicht mit ihr. Die Verschachtelung bestimmt das Verhalten.' },
      { typ: 'text', frage: 'Erkläre den Unterschied zwischen einem Block-Element und einem Inline-Element. Nenne je ein Beispiel.',
        muster: 'Ein **Block-Element** beginnt in einer neuen Zeile und nimmt die ganze verfügbare Breite ein, z. B. `<div>`, `<p>` oder `<h1>`. Ein **Inline-Element** fließt im Text mit und ist nur so breit wie sein Inhalt, z. B. `<span>`, `<strong>` oder `<a>`.' },
    ],
    abschluss: {
      gelernt: ['Elemente werden verschachtelt: zuletzt geöffnet, zuerst geschlossen.', 'Eltern, Kind, Geschwister, Nachfahren beschreiben die Beziehungen im DOM-Baum.', '`<div>` = Block-Container, `<span>` = Inline-Markierung.', 'Die Verschachtelung bestimmt später das Verhalten (z. B. was sich mitbewegt).'],
      begriffe: [
        { begriff: 'DOM-Baum', erklaerung: 'Die Baumstruktur aller verschachtelten Elemente einer Seite.' },
        { begriff: 'Elternelement', erklaerung: 'Das Element, in dem ein anderes direkt steckt.' },
        { begriff: 'Kindelement', erklaerung: 'Ein Element, das direkt in einem anderen steckt.' },
        { begriff: 'Geschwister', erklaerung: 'Elemente mit demselben Elternelement.' },
        { begriff: 'Block-Element', erklaerung: 'Neue Zeile, volle Breite (z. B. `<div>`, `<p>`).' },
        { begriff: 'Inline-Element', erklaerung: 'Fließt im Text, so breit wie der Inhalt (z. B. `<span>`).' },
      ],
      wiederholen: ['Einen verschachtelten Baum korrekt schließen.', 'Block- und Inline-Elemente unterscheiden.'],
      bonus: 'Erweitere dein Sonnensystem um den **Mars** mit seinen zwei Monden Phobos und Deimos. Achte darauf, dass beide Monde in der Mars-Struktur stecken. Wie viele `<div>` hat dein Weltall jetzt insgesamt?',
      vorschau: 'In **Lektion 7** lernst du Container mit **Bedeutung** kennen: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`. Sie funktionieren wie `<div>`, sagen aber, *was* der Bereich ist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 7
  {
    id: 'l07', nr: 7, phase: 1, dauer: 35,
    titel: 'Semantisches HTML',
    ziel: 'Du baust Seiten mit bedeutungstragenden Elementen wie `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>` und `<footer>` und kannst erklären, warum das besser ist als nur `<div>`.',
    warum: 'Semantisches HTML macht Seiten zugänglich für Menschen mit Vorlesesoftware, verständlicher für Suchmaschinen und leichter lesbar für Entwickler. Barrierefreiheit ist in vielen Projekten eine Anforderung – teils sogar gesetzlich (z. B. Barrierefreiheitsstärkungsgesetz).',
    bezug: 'Aus Lektion 6 kennst du `<div>` als neutralen Container. Die heutigen Elemente funktionieren technisch genauso – aber sie tragen eine **Bedeutung**, so wie `<strong>` mehr sagt als `<b>` (Lektion 3).',
    erklaerung: [
      {
        titel: 'Was heißt „semantisch"?',
        text: '**Semantik** bedeutet *Bedeutung*. Ein semantisches Element beschreibt, **was** sein Inhalt ist – nicht wie er aussieht.\n\n`<div class="menue">` sagt nur Menschen, die den Code lesen, dass es ein Menü ist. `<nav>` sagt es **allen**: dem Browser, der Vorlesesoftware, der Suchmaschine.',
        analogie: 'Ein Haus, in dem alle Türen gleich aussehen und nur innen mit Bleistift „Küche" draufsteht, ist schwer zu erkunden. Ein Haus mit klaren Türschildern („Küche", „Bad", „Ausgang") versteht jeder sofort – auch jemand, der nichts sieht und die Schilder ertastet.',
      },
      {
        titel: 'Die wichtigsten Bereiche',
        text: '- `<header>` – Kopfbereich (Logo, Titel, oft die Navigation)\n- `<nav>` – Hauptnavigation (Gruppe von Links)\n- `<main>` – der **Hauptinhalt**. Genau **einmal** pro Seite.\n- `<section>` – ein thematischer Abschnitt, meist mit eigener Überschrift\n- `<article>` – ein in sich geschlossener Inhalt, der auch allein stehen könnte (Blogbeitrag, Produktkarte, Kommentar)\n- `<aside>` – Randinformation (Seitenleiste, Tipp-Kasten)\n- `<footer>` – Fußbereich (Impressum, Kontakt, Copyright)',
        code: `<body>
  <header>
    <h1>Mein Blog</h1>
    <nav>...</nav>
  </header>
  <main>
    <article>...</article>
    <aside>...</aside>
  </main>
  <footer>...</footer>
</body>`,
        codeTitel: 'Typischer Aufbau',
      },
      {
        titel: 'section oder article?',
        text: 'Faustregel: Könnte der Inhalt **für sich allein** woanders stehen (etwa in einem Newsfeed) und ergäbe trotzdem Sinn? Dann `<article>`. Ist er ein Kapitel eines größeren Ganzen? Dann `<section>`.\n\nUnd wenn du nur einen Container für die Gestaltung brauchst, ohne dass er eine Bedeutung hat? Dann bleibt `<div>` richtig.',
        achtung: '`<section>` ist kein Ersatz für jedes `<div>`. Ein semantisches Element ohne passende Bedeutung ist genauso irreführend wie ein falsches Türschild.',
      },
    ],
    andersErklaert: 'Stell dir eine **Zeitung** vor:\n\n- Der Zeitungskopf mit Name und Datum ist der `<header>`.\n- Das Inhaltsverzeichnis „Politik · Sport · Kultur" ist die `<nav>`.\n- Der ganze redaktionelle Teil ist `<main>`.\n- Jeder einzelne Artikel ist ein `<article>` – du könntest ihn ausschneiden und er wäre immer noch verständlich.\n- Der Kasten „Wussten Sie schon?" am Rand ist ein `<aside>`.\n- Das Impressum unten ist der `<footer>`.',
    beispiele: [
      {
        titel: 'Blogseite mit semantischen Bereichen',
        sprache: 'html',
        code: `<header>
  <h1>Code-Tagebuch</h1>
  <nav>
    <a href="#neu">Neueste Beiträge</a>
    <a href="#ueber">Über mich</a>
  </nav>
</header>

<main>
  <section id="neu">
    <h2>Neueste Beiträge</h2>
    <article>
      <h3>Tag 6: Verschachtelung</h3>
      <p>Heute habe ich gelernt, was Eltern- und Kindelemente sind.</p>
    </article>
  </section>
  <aside>
    <p>Tipp: Einrückung spart Zeit bei der Fehlersuche.</p>
  </aside>
</main>

<footer>
  <p id="ueber">Geschrieben von einem angehenden Entwickler.</p>
</footer>`,
        zeilen: {
          1: '`<header>` – Kopfbereich der Seite.',
          3: '`<nav>` – die Navigation. Vorlesesoftware kann direkt dorthin springen.',
          9: '`<main>` – der Hauptinhalt. Vorlesesoftware bietet „Zum Hauptinhalt springen" an.',
          10: '`<section>` – ein thematischer Abschnitt mit eigener Überschrift.',
          12: '`<article>` – ein Beitrag, der auch allein Sinn ergäbe.',
          17: '`<aside>` – Randinformation, nicht Teil des eigentlichen Beitrags.',
          22: '`<footer>` – Fußbereich.',
        },
        variante: {
          titel: 'Dieselbe Seite als „div-Suppe"',
          code: `<div class="header">
  <h1>Code-Tagebuch</h1>
  <div class="nav">
    <a href="#neu">Neueste Beiträge</a>
    <a href="#ueber">Über mich</a>
  </div>
</div>

<div class="main">
  <div id="neu">
    <h2>Neueste Beiträge</h2>
    <div class="beitrag">
      <h3>Tag 6: Verschachtelung</h3>
      <p>Heute habe ich gelernt, was Eltern- und Kindelemente sind.</p>
    </div>
  </div>
  <div class="tipp">
    <p>Tipp: Einrückung spart Zeit bei der Fehlersuche.</p>
  </div>
</div>

<div class="footer">
  <p id="ueber">Geschrieben von einem angehenden Entwickler.</p>
</div>`,
          erklaerung: 'Optisch identisch – aber für Browser und Vorlesesoftware nur eine Ansammlung bedeutungsloser Kästen. So sehen viele ältere Seiten (und manche KI-generierte Seiten) aus. Erkennst du jetzt, welche `div` durch welches semantische Element ersetzt wurden?',
        },
        fehler: [
          { titel: 'Mehrere main', code: `<main>Teil 1</main>
<main>Teil 2</main>`, erklaerung: 'Es darf nur ein sichtbares `<main>` pro Seite geben – es gibt ja nur einen Hauptinhalt. Teile davon werden `<section>`.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Aus div-Suppe wird Semantik',
      text: 'Im Startcode ist eine kleine Vereinsseite nur aus `<div>`-Elementen gebaut. Ersetze die `<div>` durch passende semantische Elemente. Der sichtbare Inhalt soll gleich bleiben.',
      anforderungen: [
        'Der Kopfbereich wird `<header>`, das Menü darin `<nav>` (mit allen drei Links).',
        'Der Hauptinhalt wird `<main>` – genau einmal.',
        'Die zwei Neuigkeiten werden je ein `<article>` mit eigener Überschrift.',
        'Der Hinweiskasten wird `<aside>`, der Fußbereich `<footer>`.',
        'Die Klassen `kopf`, `menue`, `inhalt`, `news`, `kasten` und `fuss` werden nicht mehr gebraucht.',
      ],
      erlaubt: ['`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`', 'Alle bisherigen Elemente'],
      start: { html: `<div class="kopf">
  <h1>Schachverein Lernstadt</h1>
  <div class="menue">
    <a href="#news">Neuigkeiten</a>
    <a href="#training">Training</a>
    <a href="#kontakt">Kontakt</a>
  </div>
</div>

<div class="inhalt">
  <h2 id="news">Neuigkeiten</h2>
  <div class="news">
    <h3>Vereinsmeisterschaft</h3>
    <p>Am Samstag beginnt die Vereinsmeisterschaft.</p>
  </div>
  <div class="news">
    <h3>Neue Trainingszeiten</h3>
    <p id="training">Ab Mai trainieren wir dienstags.</p>
  </div>
  <div class="kasten">
    <p>Gäste sind jederzeit willkommen!</p>
  </div>
</div>

<div class="fuss">
  <p id="kontakt">Kontakt: vorstand@example.com</p>
</div>`, css: '' },
      checks: [
        { typ: 'element', sel: 'header h1', label: '`<header>` mit der Hauptüberschrift' },
        { typ: 'element', sel: 'nav a', min: 3, label: '`<nav>` mit den drei Links' },
        { typ: 'element', sel: 'main', min: 1, max: 1, label: 'Genau ein `<main>`' },
        { typ: 'element', sel: 'main article h3', min: 2, label: 'Zwei `<article>` mit eigener Überschrift im `<main>`' },
        { typ: 'element', sel: 'aside', label: 'Ein `<aside>` für den Hinweiskasten' },
        { typ: 'element', sel: 'footer', label: 'Ein `<footer>`' },
        { typ: 'element', sel: '.kopf, .menue, .inhalt, .news, .kasten, .fuss', min: 0, max: 0, label: 'Die alten div-Klassen sind ersetzt' },
        { typ: 'lintFrei', datei: 'html', label: 'Keine Fehler (Start- und Schluss-Tags passen zusammen)' },
      ],
      hilfen: [
        'Geh die Seite von oben nach unten durch und frage bei jedem `<div>`: Was **ist** dieser Bereich? Ein Kopf, ein Menü, ein Hauptinhalt, ein Beitrag, eine Randnotiz, ein Fuß?',
        'Ändere bei jedem `<div>` das Start-Tag **und** das zugehörige Schluss-Tag. Entferne dabei das `class`-Attribut. Die Einrückung hilft dir, das passende `</div>` zu finden.',
        { text: 'Skelett:', code: `<___>
  <h1>Schachverein Lernstadt</h1>
  <___>
    ...Links...
  </___>
</___>

<___>
  <h2 id="news">Neuigkeiten</h2>
  <___>...</___>
  <___>...</___>
  <___>...</___>
</___>

<___>...</___>` },
        { text: 'Ein vergleichbarer Umbau – eine **Produktseite**:', code: `<header>
  <h1>Kaffeerösterei</h1>
  <nav><a href="#sorten">Sorten</a></nav>
</header>
<main>
  <article>
    <h2>Espresso Classico</h2>
    <p>Kräftig und schokoladig.</p>
  </article>
  <aside><p>Versandkostenfrei ab 30 Euro.</p></aside>
</main>
<footer><p>Impressum</p></footer>`, erklaerung: 'Jedes Produkt ist ein `<article>`, weil es auch allein (z. B. in einem Suchergebnis) Sinn ergibt. Die Versandinfo ist Randinformation, also `<aside>`.' },
      ],
      loesung: {
        html: `<header>
  <h1>Schachverein Lernstadt</h1>
  <nav>
    <a href="#news">Neuigkeiten</a>
    <a href="#training">Training</a>
    <a href="#kontakt">Kontakt</a>
  </nav>
</header>

<main>
  <h2 id="news">Neuigkeiten</h2>
  <article>
    <h3>Vereinsmeisterschaft</h3>
    <p>Am Samstag beginnt die Vereinsmeisterschaft.</p>
  </article>
  <article>
    <h3>Neue Trainingszeiten</h3>
    <p id="training">Ab Mai trainieren wir dienstags.</p>
  </article>
  <aside>
    <p>Gäste sind jederzeit willkommen!</p>
  </aside>
</main>

<footer>
  <p id="kontakt">Kontakt: vorstand@example.com</p>
</footer>`,
        erklaerung: 'Jedes `<div>` wurde durch das Element ersetzt, das seine Bedeutung beschreibt. Die Neuigkeiten sind `<article>`, weil jede auch einzeln verständlich ist. Die Klassen werden nicht mehr gebraucht, weil das Element selbst sagt, was es ist.',
      },
    },
    zusatzaufgabe: {
      titel: 'Bereiche zuordnen',
      text: 'Öffne eine Nachrichten-Webseite deiner Wahl. Schreibe im Labor als Liste auf, welche sichtbaren Bereiche du als `header`, `nav`, `main`, `article`, `aside` und `footer` einordnen würdest. Wenn du magst: Prüfe mit F12 (Entwicklertools), ob die Seite diese Elemente wirklich verwendet.',
      start: { html: '<ul>\n  <li>header: </li>\n  <li>nav: </li>\n  <li>main: </li>\n  <li>article: </li>\n  <li>aside: </li>\n  <li>footer: </li>\n</ul>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Welches Element beschreibt den **Hauptinhalt** einer Seite?', optionen: ['`<section>`', '`<main>`', '`<body>`', '`<article>`'], richtig: 1,
        erklaerung: '`<main>` umschließt den Hauptinhalt und kommt genau einmal vor. `<body>` umfasst *alles* Sichtbare, inklusive Kopf und Fuß.' },
      { typ: 'mc', frage: 'Ein Kundenkommentar unter einem Produkt. Welches Element passt am besten?', optionen: ['`<aside>`', '`<article>`', '`<nav>`', '`<header>`'], richtig: 1,
        erklaerung: 'Ein Kommentar ist ein in sich geschlossener Inhalt, der auch allein Sinn ergibt – also `<article>`.' },
      { typ: 'mc', frage: 'Warum ist `<nav>` besser als `<div class="nav">`?', optionen: ['Es sieht automatisch schöner aus', 'Browser und Vorlesesoftware erkennen die Bedeutung „Navigation"', 'Es lädt schneller', 'Links funktionieren nur in `<nav>`'], richtig: 1,
        erklaerung: 'Optisch gibt es keinen Unterschied. Aber Vorlesesoftware kann z. B. direkt zur Navigation springen – bei einem div weiß sie nicht, dass es eine ist.' },
      { typ: 'text', frage: 'Ein Kollege sagt: „Ist doch egal, ob div oder section, sieht doch gleich aus." Was antwortest du?',
        muster: 'Optisch stimmt das, aber HTML beschreibt **Bedeutung**, nicht Aussehen. Semantische Elemente helfen Vorlesesoftware bei der Orientierung, verbessern die Auffindbarkeit in Suchmaschinen und machen den Code für andere Entwickler verständlicher. Barrierefreiheit ist außerdem oft eine verbindliche Anforderung.' },
    ],
    abschluss: {
      gelernt: ['Semantische Elemente beschreiben, was ein Bereich ist.', 'header, nav, main (einmal), section, article, aside, footer.', 'article = für sich allein verständlich, section = Kapitel eines Ganzen.', 'div bleibt richtig, wenn ein Container keine Bedeutung hat.'],
      begriffe: [
        { begriff: 'Semantik', erklaerung: 'Bedeutung eines Elements, unabhängig vom Aussehen.' },
        { begriff: '<main>', erklaerung: 'Hauptinhalt, genau einmal pro Seite.' },
        { begriff: '<article>', erklaerung: 'In sich geschlossener, eigenständiger Inhalt.' },
        { begriff: '<section>', erklaerung: 'Thematischer Abschnitt mit Überschrift.' },
        { begriff: '<aside>', erklaerung: 'Randinformation.' },
        { begriff: 'Barrierefreiheit', erklaerung: 'Nutzbarkeit für alle Menschen, auch mit Einschränkungen.' },
      ],
      wiederholen: ['Für einen beliebigen Inhalt entscheiden: section, article oder div?'],
      bonus: 'Bau die Startseite deines Code-Tagebuchs mit `<header>`, `<nav>`, `<main>`, mindestens drei `<article>` (einer pro Lerntag), einem `<aside>` mit deinem Lieblings-Tipp und einem `<footer>`. Nutze `<time datetime="2026-10-27">` für das Datum jedes Beitrags – finde selbst heraus, wofür das Attribut `datetime` gut ist.',
      vorschau: 'In **Lektion 8** wird es interaktiv: Formulare. Du baust Eingabefelder, Auswahllisten und Checkboxen und lernst, warum jedes Feld ein `<label>` braucht.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 8
  {
    id: 'l08', nr: 8, phase: 1, dauer: 40,
    titel: 'Formulare und Eingabefelder',
    ziel: 'Du baust ein Formular mit Textfeld, E-Mail-Feld, Auswahlliste, Textbereich, Checkbox und Absende-Button. Du verknüpfst jedes Feld mit einem `<label>` und nutzt die eingebaute Prüfung des Browsers mit `required`.',
    warum: 'Formulare sind der Weg, auf dem Daten vom Nutzer zur Anwendung kommen – bei einer Wohnungs-App etwa die Raummaße. Später verarbeitest du diese Daten mit JavaScript (Phase 3) und schickst sie an ein Backend (Phase 5).',
    bezug: 'Du kennst Attribute (Lektion 2) und die eindeutige `id` (Lektion 2 und 4). Bei Formularen arbeiten genau diese zusammen: `<label for="email">` gehört zu `<input id="email">`.',
    erklaerung: [
      {
        titel: 'Das Formular und seine Felder',
        text: '`<form>` umschließt alle Felder, die zusammen abgeschickt werden. Die wichtigsten Feldtypen:\n\n- `<input type="text">` – einzeiliger Text\n- `<input type="email">` – E-Mail-Adresse (der Browser prüft das Format)\n- `<input type="number">` – Zahl\n- `<input type="checkbox">` – Haken setzen (ja/nein)\n- `<input type="radio">` – eine Auswahl aus mehreren (gleicher `name`)\n- `<textarea>` – mehrzeiliger Text\n- `<select>` mit `<option>` – Auswahlliste\n- `<button type="submit">` – Absenden',
      },
      {
        titel: 'label: Beschriftung, die mitdenkt',
        text: 'Jedes Feld braucht eine sichtbare Beschriftung mit `<label>`. Die Verbindung entsteht über `for` und `id`: `<label for="email">` gehört zum Feld mit `id="email"`.\n\nVorteile: Klickt man auf die Beschriftung, springt der Cursor ins Feld (bei Checkboxen wird der Haken gesetzt – größere Klickfläche!). Vorlesesoftware liest beim Feld die richtige Beschriftung vor.',
        achtung: 'Ein `placeholder` (grauer Beispieltext im Feld) ersetzt **kein** Label: Er verschwindet beim Tippen, und dann weiß niemand mehr, was in das Feld gehört.',
      },
      {
        titel: 'name: Unter welchem Namen werden die Daten verschickt?',
        text: 'Beim Absenden werden die Daten als Paare **Name = Wert** übertragen, z. B. `email=anna@example.com`. Den Namen bestimmt das Attribut `name`. **Felder ohne `name` werden nicht mitgeschickt.**\n\nDie Vorschau der App schickt Formulare nicht wirklich ab, zeigt dir aber unter dem Editor, welche Daten verschickt *würden*. Probier es aus!',
        analogie: '`id` ist für die **Seite** (Label-Verknüpfung, Sprungmarken). `name` ist für die **Daten** (unter welchem Etikett der Wert im Paket landet). Oft haben beide denselben Wert – das ist in Ordnung.',
      },
      {
        titel: 'Eingebaute Prüfung',
        text: 'Mit `required` wird ein Feld zur Pflicht. Der Browser verhindert das Absenden und zeigt eine Meldung, wenn es leer ist. `type="email"` prüft zusätzlich das Format, `min`/`max` begrenzen Zahlen.\n\nDiese Prüfung ist bequem, aber **kein Schutz**: Jeder kann sie umgehen. Echte Prüfung muss später immer auch auf dem Server passieren (Phase 5).',
      },
    ],
    andersErklaert: 'Ein Formular ist wie ein **Papierformular beim Amt**:\n\n- Das ganze Blatt ist das `<form>`.\n- Die gedruckte Beschriftung „Vorname:" ist das `<label>`.\n- Das Kästchen zum Ausfüllen ist das `<input>`.\n- Die kleine Nummer neben jedem Kästchen, damit die Sachbearbeiterin weiß, welche Angabe wohin gehört, ist der `name`.\n- „Pflichtfeld *" ist `required`.\n- Der Briefkasten, in den du das Blatt wirfst, ist der Submit-Button.',
    beispiele: [
      {
        titel: 'Anmeldung zum Newsletter',
        sprache: 'html',
        code: `<form>
  <label for="vorname">Vorname</label>
  <input type="text" id="vorname" name="vorname" required>

  <label for="email">E-Mail</label>
  <input type="email" id="email" name="email" placeholder="name@example.com" required>

  <label for="thema">Thema</label>
  <select id="thema" name="thema">
    <option value="html">HTML</option>
    <option value="css">CSS</option>
  </select>

  <input type="checkbox" id="agb" name="agb" required>
  <label for="agb">Ich stimme der Datenschutzerklärung zu.</label>

  <button type="submit">Anmelden</button>
</form>`,
        css: `form { display: grid; gap: 6px; max-width: 320px; font-family: system-ui, sans-serif; }
input, select, button { font: inherit; padding: 6px; }
input[type="checkbox"] { justify-self: start; }`,
        zeilen: {
          1: '`<form>` umschließt alles, was zusammen abgeschickt wird.',
          2: '`for="vorname"` verknüpft die Beschriftung mit dem Feld, das `id="vorname"` hat.',
          3: '`name="vorname"` – unter diesem Namen wird der Wert verschickt. `required` macht das Feld zur Pflicht.',
          6: '`type="email"` prüft das Format. Der `placeholder` ist nur ein Beispiel, kein Label-Ersatz.',
          9: 'Eine Auswahlliste. Der `value` jeder Option wird verschickt, der Text dazwischen angezeigt.',
          14: 'Eine Pflicht-Checkbox. Hier steht das Label **hinter** dem Feld – das ist bei Checkboxen üblich.',
          17: '`type="submit"` schickt das Formular ab. Probier es in der Vorschau aus – mit leeren und ausgefüllten Feldern.',
        },
        variante: {
          titel: 'Variante: ohne Labels und names',
          code: `<form>
  Vorname
  <input type="text" required>

  <input type="email" placeholder="E-Mail" required>

  Thema
  <select>
    <option value="html">HTML</option>
    <option value="css">CSS</option>
  </select>

  <input type="checkbox" required>
  Ich stimme der Datenschutzerklärung zu.

  <button type="submit">Anmelden</button>
</form>`,
          erklaerung: 'Sieht fast gleich aus, hat aber drei Probleme: (1) Ohne `name` werden **keine Daten** verschickt. (2) Ohne `<label>` weiß Vorlesesoftware nicht, was die Felder bedeuten. (3) Das E-Mail-Feld hat nur einen Placeholder – nach dem ersten Buchstaben ist die Beschriftung weg.',
        },
        fehler: [
          { titel: 'for und id passen nicht', code: `<label for="mail">E-Mail</label>
<input type="email" id="email">`, erklaerung: '`for` und `id` müssen **exakt** gleich sein. Hier zeigt das Label ins Leere: Ein Klick auf „E-Mail" bewirkt nichts.' },
          { titel: 'Radio-Buttons mit verschiedenen names', code: `<input type="radio" name="farbe1" value="rot"> Rot
<input type="radio" name="farbe2" value="blau"> Blau`, erklaerung: 'Radio-Buttons gehören nur zusammen (nur einer wählbar), wenn sie **denselben** `name` haben. Hier kann man beide gleichzeitig wählen.' },
        ],
      },
    ],
    aufgabe: {
      titel: 'Anmeldung zur Lerngruppe',
      text: 'Baue ein Anmeldeformular für eine Lerngruppe. Teste es anschließend in der Vorschau: Was passiert, wenn du es leer abschickst? Welche Daten erscheinen unter dem Editor, wenn du es ausgefüllt abschickst?',
      anforderungen: [
        'Ein Textfeld für den Namen mit `id="name"` – Pflichtfeld.',
        'Ein E-Mail-Feld mit `id="email"` – Pflichtfeld.',
        'Eine Auswahlliste mit `id="kurs"` und mindestens drei Optionen (z. B. HTML, CSS, JavaScript).',
        'Ein Textbereich mit `id="nachricht"` für eine optionale Nachricht.',
        'Eine Pflicht-Checkbox mit `id="datenschutz"`.',
        'Jedes dieser fünf Felder hat ein passendes `<label for="...">` **und** ein `name`-Attribut.',
        'Ein Absende-Button.',
      ],
      erlaubt: ['`<form>`, `<label>`, `<input>`, `<select>`, `<option>`, `<textarea>`, `<button>`', 'Die Attribute `type`, `id`, `name`, `for`, `required`, `placeholder`, `value`'],
      start: { html: `<h1>Anmeldung zur Lerngruppe</h1>
<form>

</form>`, css: `form {
  display: grid;
  gap: 8px;
  max-width: 360px;
  font-family: system-ui, sans-serif;
}

input, select, textarea, button {
  font: inherit;
  padding: 6px;
}` },
      checks: [
        { typ: 'element', sel: 'form input#name[type="text"][required], form input#name:not([type])[required]', label: 'Pflicht-Textfeld `#name`' },
        { typ: 'element', sel: 'form input#email[type="email"][required]', label: 'Pflicht-E-Mail-Feld `#email` mit `type="email"`' },
        { typ: 'element', sel: 'form select#kurs option', min: 3, label: 'Auswahlliste `#kurs` mit mindestens drei Optionen' },
        { typ: 'element', sel: 'form textarea#nachricht', label: 'Textbereich `#nachricht`' },
        { typ: 'element', sel: 'form input#datenschutz[type="checkbox"][required]', label: 'Pflicht-Checkbox `#datenschutz`' },
        { typ: 'element', sel: 'label[for="name"], label[for="email"], label[for="kurs"], label[for="nachricht"], label[for="datenschutz"]', min: 5, label: 'Alle fünf Felder haben ein `<label for>`' },
        { typ: 'element', sel: '#name[name], #email[name], #kurs[name], #nachricht[name], #datenschutz[name]', min: 5, label: 'Alle fünf Felder haben ein `name`-Attribut' },
        { typ: 'element', sel: 'form button:not([type]), form button[type="submit"], form input[type="submit"]', label: 'Ein Absende-Button' },
      ],
      hilfen: [
        'Jedes Feld besteht aus zwei Teilen: einer Beschriftung und dem eigentlichen Eingabeelement. Was verbindet die beiden? Und welches Attribut sorgt dafür, dass der Wert überhaupt verschickt wird?',
        'Muster für jedes Feld: `<label for="X">Text</label>` und darunter das Feld mit `id="X" name="X"`. Für Pflichtfelder das Attribut `required` ergänzen. Die Auswahlliste ist `<select>` mit mehreren `<option value="...">`. Die Checkbox ist `<input type="checkbox">`.',
        { text: 'Skelett – ergänze die Lücken:', code: `<label for="name">Name</label>
<input type="___" id="name" name="___" ___>

<label for="___">E-Mail</label>
<input type="___" id="email" name="email" required>

<label for="kurs">Kurs</label>
<select id="kurs" name="kurs">
  <option value="html">HTML</option>
  <___ value="css">CSS</___>
  ___
</select>

<label for="nachricht">Nachricht</label>
<___ id="nachricht" name="nachricht"></___>

<input type="___" id="datenschutz" name="datenschutz" required>
<label for="datenschutz">Ich stimme zu.</label>

<button type="___">Anmelden</button>` },
        { text: 'Ein vergleichbares Formular – eine **Tischreservierung**:', code: `<form>
  <label for="gast">Name</label>
  <input type="text" id="gast" name="gast" required>

  <label for="personen">Personen</label>
  <input type="number" id="personen" name="personen" min="1" max="8" required>

  <label for="uhrzeit">Uhrzeit</label>
  <select id="uhrzeit" name="uhrzeit">
    <option value="18">18 Uhr</option>
    <option value="19">19 Uhr</option>
  </select>

  <button type="submit">Reservieren</button>
</form>`, erklaerung: 'Jedes Feld hat dasselbe Wort in `for`, `id` und `name`. So ist die Beschriftung verknüpft und der Wert wird unter einem klaren Namen verschickt. `min` und `max` begrenzen die Personenzahl.' },
      ],
      loesung: {
        html: `<h1>Anmeldung zur Lerngruppe</h1>
<form>
  <label for="name">Name</label>
  <input type="text" id="name" name="name" required>

  <label for="email">E-Mail</label>
  <input type="email" id="email" name="email" placeholder="name@example.com" required>

  <label for="kurs">Kurs</label>
  <select id="kurs" name="kurs">
    <option value="html">HTML</option>
    <option value="css">CSS</option>
    <option value="js">JavaScript</option>
  </select>

  <label for="nachricht">Nachricht (optional)</label>
  <textarea id="nachricht" name="nachricht" rows="4"></textarea>

  <input type="checkbox" id="datenschutz" name="datenschutz" required>
  <label for="datenschutz">Ich stimme der Datenschutzerklärung zu.</label>

  <button type="submit">Anmelden</button>
</form>`,
        erklaerung: 'Jedes Feld ist über `for`/`id` mit seinem Label verknüpft und hat einen `name`, damit der Wert verschickt wird. Name, E-Mail und Datenschutz sind Pflicht (`required`). Der Browser prüft das E-Mail-Format automatisch. Die Nachricht ist bewusst optional.',
      },
    },
    zusatzaufgabe: {
      titel: 'Label-Experiment',
      text: 'Lade den Startcode ins Labor. Klicke in der Vorschau auf das Wort „Newsletter". Was passiert? Lösche dann das `for`-Attribut und klicke erneut. Beschreibe den Unterschied in einem Kommentar.',
      start: { html: '<input type="checkbox" id="news" name="news">\n<label for="news">Newsletter</label>', css: 'body { font: 18px system-ui, sans-serif; padding: 20px; }' },
    },
    quiz: [
      { typ: 'mc', frage: 'Welches Attribut sorgt dafür, dass der Wert eines Feldes beim Absenden **mitgeschickt** wird?', optionen: ['`id`', '`name`', '`for`', '`placeholder`'], richtig: 1,
        erklaerung: 'Nur Felder mit `name` werden übertragen – als Paar `name=wert`. `id` ist für die Verknüpfung mit dem Label da.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Ein Klick auf „Passwort" setzt den Cursor nicht ins Feld. Warum?', code: `<label for="passwort">Passwort</label>
<input type="password" id="pw" name="passwort">`, optionen: ['`type="password"` unterstützt keine Labels', '`for` und `id` stimmen nicht überein', 'Es fehlt `required`', 'Das Label muss nach dem Feld stehen'], richtig: 1,
        erklaerung: '`for="passwort"` sucht ein Element mit `id="passwort"`. Das Feld hat aber `id="pw"`. Beide Werte müssen exakt gleich sein.' },
      { typ: 'mc', frage: 'Wann nimmst du Radio-Buttons statt Checkboxen?', optionen: ['Wenn mehrere Antworten gleichzeitig möglich sind', 'Wenn genau eine Antwort aus mehreren gewählt werden soll', 'Bei Zahlen', 'Nie, Checkboxen können alles'], richtig: 1,
        erklaerung: 'Radio-Buttons mit gleichem `name` erlauben genau eine Wahl (z. B. Zahlungsart). Checkboxen sind unabhängig voneinander (z. B. Interessen).' },
      { typ: 'text', frage: 'Ein Formular nutzt `required` und `type="email"`. Reicht das, um sicherzustellen, dass nur gültige Daten in der Datenbank landen? Begründe.',
        muster: 'Nein. Die Prüfung im Browser ist nur eine Komfortfunktion für ehrliche Nutzer. Man kann sie leicht umgehen, z. B. mit den Entwicklertools oder indem man Daten direkt an den Server schickt. Deshalb müssen alle Eingaben **zusätzlich auf dem Server** geprüft werden. Das gilt besonders für Sicherheit und Datenschutz.' },
      { typ: 'code', art: 'Praxis', frage: 'Schreibe ein Label „Alter" und ein dazu passendes Zahlenfeld mit id und name `alter`.', pruefen: ['<label[^>]+for\\s*=\\s*"alter"', '<input[^>]+type\\s*=\\s*"number"', '<input[^>]+id\\s*=\\s*"alter"', '<input[^>]+name\\s*=\\s*"alter"'], muster: `<label for="alter">Alter</label>
<input type="number" id="alter" name="alter">`, erklaerung: '`for` und `id` verknüpfen Label und Feld, `name` bestimmt, unter welchem Namen der Wert verschickt wird.', tipp: 'Du brauchst `for` am Label sowie `type`, `id` und `name` am Input.' },
    ],
    abschluss: {
      gelernt: ['`<form>` umschließt alle Felder, die zusammen verschickt werden.', 'Jedes Feld braucht ein `<label for>` passend zur `id`.', 'Nur Felder mit `name` werden verschickt.', '`required` und Feldtypen prüfen im Browser – ersetzen aber nie die Prüfung auf dem Server.'],
      begriffe: [
        { begriff: '<form>', erklaerung: 'Container für zusammengehörige Eingabefelder.' },
        { begriff: '<label>', erklaerung: 'Beschriftung, verknüpft über `for` mit der `id` eines Feldes.' },
        { begriff: 'name', erklaerung: 'Name, unter dem ein Feldwert verschickt wird.' },
        { begriff: 'required', erklaerung: 'Macht ein Feld zum Pflichtfeld.' },
        { begriff: 'placeholder', erklaerung: 'Grauer Beispieltext im Feld – kein Label-Ersatz.' },
        { begriff: 'Validierung', erklaerung: 'Prüfung, ob Eingaben gültig sind (Browser und Server).' },
      ],
      wiederholen: ['Den Unterschied zwischen `id` und `name` erklären.', 'Ein Formularfeld mit Label aus dem Kopf schreiben.'],
      bonus: 'Ergänze dein Formular um eine Gruppe **Radio-Buttons** „Erfahrung: Anfänger / Fortgeschritten / Profi". Finde heraus, wie man sie mit `<fieldset>` und `<legend>` zu einer beschrifteten Gruppe zusammenfasst – das ist die barrierefreie Variante.',
      vorschau: 'In **Lektion 9** setzt du alles zusammen: eine vollständige Webseite mit allen Bausteinen im Kopf, sauberer Struktur und Ordnerorganisation.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 9
  {
    id: 'l09', nr: 9, phase: 1, dauer: 40,
    titel: 'Struktur einer vollständigen Webseite',
    ziel: 'Du baust eine komplette Seite mit allen wichtigen Angaben im `<head>` (Zeichensatz, Viewport, Beschreibung, Stylesheet-Verweis) und einem vollständigen, semantischen `<body>`. Du verstehst, wie ein Webprojekt in Ordnern organisiert ist.',
    warum: 'Wenn du später eine KI ein Projekt erstellen lässt oder eine bestehende Anwendung prüfst, musst du erkennen, ob die Grundlagen stimmen: Ist die Seite auf dem Handy lesbar? Ist sie für Suchmaschinen beschrieben? Wo liegen welche Dateien?',
    bezug: 'Heute kombinierst du alles aus den Lektionen 1–8: Grundgerüst, Attribute, Überschriften, Links, Listen, Semantik und (optional) ein Formular.',
    erklaerung: [
      {
        titel: 'Der vollständige Kopf',
        text: 'Zu `charset` und `title` aus Lektion 1 kommen zwei weitere wichtige Angaben:\n\n- `<meta name="viewport" content="width=device-width, initial-scale=1">` – sagt Handys: „Nutze die echte Bildschirmbreite." Ohne diese Zeile zeigen Smartphones eine winzige Desktop-Version. **Pflicht für jede moderne Seite.**\n- `<meta name="description" content="...">` – eine kurze Beschreibung, die Suchmaschinen oft unter dem Titel anzeigen.\n- `<link rel="stylesheet" href="css/style.css">` – bindet eine CSS-Datei ein. Der Pfad ist relativ (Lektion 4).',
        code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Rezept für einen schnellen Apfelkuchen.">
  <title>Apfelkuchen – Mein Rezeptbuch</title>
  <link rel="stylesheet" href="css/style.css">
</head>`,
        codeTitel: 'Ein vollständiger Kopf',
      },
      {
        titel: 'Ordnerstruktur eines Projekts',
        text: 'Ein typisches kleines Webprojekt ist so organisiert:\n\n- `index.html` – die Startseite (Server liefern sie automatisch aus)\n- `css/style.css` – Gestaltung\n- `js/script.js` – Verhalten (ab Phase 3)\n- `bilder/` – Bilder\n\nDie Trennung von HTML, CSS und JavaScript in eigene Dateien macht Projekte übersichtlich: Jede Datei hat eine Aufgabe.',
        analogie: 'Wie in einer Werkstatt: Werkzeuge in die Werkzeugwand, Schrauben in die Sortierkästen, Pläne in den Ordner. Alles in eine Kiste zu werfen funktioniert auch – bis du etwas suchst.',
        achtung: 'Im Code-Labor dieser App gibt es die Reiter `index.html` und `style.css`. Das Labor verbindet sie automatisch – einen `<link>`-Verweis brauchst du dort nicht. In einem echten Projekt auf deinem Rechner schon.',
      },
      {
        titel: 'Der vollständige Körper',
        text: 'Eine typische Seite folgt diesem Muster:\n\n1. `<header>` mit Seitentitel (`<h1>`) und `<nav>`\n2. `<main>` mit mehreren `<section>` (jede mit `<h2>` und `id` für die Navigation)\n3. optional `<aside>`\n4. `<footer>` mit Kontakt oder Impressum\n\nDie Navigation verlinkt per Sprungmarke auf die Abschnitte (`href="#zutaten"` → `id="zutaten"`).',
      },
    ],
    andersErklaert: 'Denk an ein **Buch**:\n\n- Der `<head>` ist das, was auf dem Buchrücken und im Impressum steht: Titel, Sprache, Format („Taschenbuch" = Viewport), Klappentext (description).\n- `<link rel="stylesheet">` ist der Verweis auf den Einband-Designer.\n- Der `<body>` ist das Buch selbst: Titelseite (header), Inhaltsverzeichnis (nav), Kapitel (sections in main), Fußnoten (aside), Rückseite (footer).',
    beispiele: [
      {
        titel: 'Eine vollständige Rezeptseite',
        sprache: 'html',
        code: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Schneller Apfelkuchen in 60 Minuten.">
  <title>Apfelkuchen – Mein Rezeptbuch</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <header>
    <h1>Apfelkuchen</h1>
    <nav>
      <a href="#zutaten">Zutaten</a>
      <a href="#zubereitung">Zubereitung</a>
    </nav>
  </header>
  <main>
    <section id="zutaten">
      <h2>Zutaten</h2>
      <ul>
        <li>4 Äpfel</li>
        <li>200 g Mehl</li>
      </ul>
    </section>
    <section id="zubereitung">
      <h2>Zubereitung</h2>
      <ol>
        <li>Äpfel schälen</li>
        <li>Teig rühren</li>
      </ol>
    </section>
  </main>
  <footer>
    <p>Rezept von Oma Ilse</p>
  </footer>
</body>
</html>`,
        zeilen: {
          5: 'Der **Viewport**: ohne diese Zeile wirkt die Seite auf dem Handy winzig.',
          6: 'Die **Beschreibung** für Suchmaschinen – ein bis zwei Sätze.',
          7: 'Ein guter Titel: erst der konkrete Inhalt, dann der Name der Website.',
          8: 'Verweis auf die CSS-Datei im Ordner `css`. Ein leeres Element wie `<meta>`.',
          14: 'Sprungmarke zum Abschnitt mit `id="zutaten"` (Zeile 19).',
          19: 'Ein Abschnitt mit `id` als Sprungziel und eigener `<h2>`.',
          21: 'Zutaten: Reihenfolge egal → `<ul>`.',
          28: 'Schritte: Reihenfolge wichtig → `<ol>`.',
        },
        variante: {
          titel: 'Variante: Kopf ohne Viewport und Beschreibung',
          code: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Seite</title>
</head>
<body>
  <h1>Apfelkuchen</h1>
  <a href="#zutaten">Zutaten</a>
  <h2 id="zutaten">Zutaten</h2>
  <p>4 Äpfel, 200 g Mehl</p>
</body>
</html>`,
          erklaerung: 'Funktioniert, aber: kein Viewport (auf dem Handy winzig), keine Beschreibung, nichtssagender Titel, keine Semantik und die Zutaten als Fließtext statt als Liste. So sehen schnell zusammengebaute Seiten oft aus – jetzt erkennst du die Lücken.',
        },
      },
    ],
    aufgabe: {
      titel: 'Eine vollständige Veranstaltungsseite',
      text: 'Baue eine komplette Seite für eine (ausgedachte) Veranstaltung, z. B. einen Coding-Workshop. Nutze alles, was du bisher gelernt hast.',
      anforderungen: [
        'Vollständiges Grundgerüst mit `lang="de"` und `charset`.',
        'Im Kopf: Viewport-Angabe, Beschreibung (`description`) und ein aussagekräftiger Titel.',
        'Ein `<header>` mit `<h1>` und einer `<nav>` mit mindestens zwei Sprungmarken.',
        'Ein `<main>` mit mindestens zwei `<section>`, deren `id` zu den Sprungmarken passt.',
        'Mindestens eine Liste (`<ul>` oder `<ol>`).',
        'Ein `<footer>`.',
        'Keine Fehler unter dem Editor.',
      ],
      erlaubt: ['Alle Elemente aus den Lektionen 1–8'],
      start: { html: '<!-- Baue hier deine vollständige Veranstaltungsseite. -->\n', css: '' },
      checks: [
        { typ: 'html', muster: '^\\s*(<!--[\\s\\S]*?-->\\s*)*<!doctype html>', label: 'Beginnt mit `<!doctype html>`' },
        { typ: 'attr', sel: 'html', attr: 'lang', wert: '^(de|en)', label: '`lang="de"`' },
        { typ: 'attr', sel: 'head meta[charset]', attr: 'charset', wert: 'utf-8', label: 'Zeichensatz UTF-8' },
        { typ: 'attr', sel: 'head meta[name="viewport"]', attr: 'content', wert: 'width=device-width', label: 'Viewport-Angabe mit `width=device-width`' },
        { typ: 'attr', sel: 'head meta[name="description"]', attr: 'content', wert: '\\S+\\s+\\S+', label: 'Beschreibung (`description`) mit Inhalt' },
        { typ: 'element', sel: 'head > title', text: '\\S{4,}', label: 'Aussagekräftiger `<title>`' },
        { typ: 'element', sel: 'header h1', label: '`<header>` mit `<h1>`' },
        { typ: 'element', sel: 'header nav a[href^="#"]', min: 2, label: '`<nav>` mit mindestens zwei Sprungmarken' },
        { typ: 'element', sel: 'main section[id]', min: 2, label: 'Mindestens zwei `<section>` mit `id` im `<main>`' },
        { typ: 'element', sel: 'ul li, ol li', label: 'Mindestens eine Liste' },
        { typ: 'element', sel: 'footer', label: 'Ein `<footer>`' },
        { typ: 'lintFrei', datei: 'html', label: 'Keine Fehler im HTML' },
      ],
      erfolgExtra: 'Zusätzlich solltest du selbst prüfen: Führen die Links in der Navigation wirklich zu den richtigen Abschnitten? (In der Vorschau werden Sprungmarken ausgeführt.)',
      hilfen: [
        'Geh vor wie bei einem Hausbau: zuerst das Fundament (Grundgerüst), dann den Kopf vervollständigen, dann den Körper Bereich für Bereich – header, main, footer.',
        'Im Kopf brauchst du drei `<meta>`-Zeilen: `charset`, `name="viewport"` und `name="description"`. Im Körper: `<header>` mit `<h1>` und `<nav>`, darin Links wie `href="#programm"`. Im `<main>` je eine `<section id="programm">` usw.',
        { text: 'Skelett:', code: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="___" content="width=device-width, initial-scale=1">
  <meta name="___" content="___">
  <title>___</title>
</head>
<body>
  <header>
    <h1>___</h1>
    <nav>
      <a href="#___">___</a>
      <a href="#___">___</a>
    </nav>
  </header>
  <main>
    <section id="___">...</section>
    <section id="___">...</section>
  </main>
  <footer>...</footer>
</body>
</html>` },
        { text: 'Die Rezeptseite aus Abschnitt C ist dein vergleichbares Beispiel. Schau sie dir mit „Erklärung anzeigen" noch einmal an und übertrage die Struktur auf deine Veranstaltung: Statt Zutaten und Zubereitung zum Beispiel „Programm" und „Anmeldung".', code: '' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Eintägiger Workshop: Die erste eigene Webseite mit HTML und CSS.">
  <title>Coding-Workshop für Einsteiger – Lernstadt</title>
</head>
<body>
  <header>
    <h1>Coding-Workshop für Einsteiger</h1>
    <nav>
      <a href="#programm">Programm</a>
      <a href="#ort">Ort und Zeit</a>
    </nav>
  </header>
  <main>
    <section id="programm">
      <h2>Programm</h2>
      <ol>
        <li>Grundgerüst einer Webseite</li>
        <li>Texte, Links und Bilder</li>
        <li>Erste Gestaltung mit CSS</li>
      </ol>
    </section>
    <section id="ort">
      <h2>Ort und Zeit</h2>
      <p>Samstag, 10 bis 16 Uhr, Stadtbibliothek Lernstadt.</p>
    </section>
  </main>
  <footer>
    <p>Fragen an: workshop@example.com</p>
  </footer>
</body>
</html>`,
        erklaerung: 'Der Kopf enthält alle vier wichtigen Angaben. Die Navigation verweist per `#programm` und `#ort` auf die Abschnitte mit passenden ids. Das Programm ist eine geordnete Liste, weil die Reihenfolge zählt. Header, main und footer gliedern die Seite semantisch.',
      },
    },
    zusatzaufgabe: {
      titel: 'Kopf-Checkliste',
      text: 'Schreib im Labor eine Liste der vier wichtigsten Angaben im `<head>` und notiere zu jeder in einem Satz, was ohne sie passieren würde.',
      start: { html: '<ul>\n  <li>charset: </li>\n  <li>viewport: </li>\n  <li>description: </li>\n  <li>title: </li>\n</ul>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Was bewirkt die Viewport-Angabe?', optionen: ['Sie lädt die Seite schneller', 'Sie sorgt dafür, dass Smartphones die echte Bildschirmbreite nutzen', 'Sie zeigt eine Vorschau in Suchmaschinen', 'Sie bindet CSS ein'], richtig: 1,
        erklaerung: 'Ohne Viewport-Angabe tun Smartphones so, als wären sie ein breiter Desktop-Bildschirm, und verkleinern die Seite. Mit `width=device-width` wird die echte Breite genutzt – Voraussetzung für Responsive Design (Lektion 23).' },
      { typ: 'mc', frage: 'Wie bindest du die Datei `style.css` aus dem Ordner `css` in `index.html` ein?', optionen: ['`<style src="css/style.css">`', '`<link rel="stylesheet" href="css/style.css">`', '`<script href="css/style.css">`', '`<css>style.css</css>`'], richtig: 1,
        erklaerung: 'CSS-Dateien werden mit `<link rel="stylesheet" href="...">` im Kopf eingebunden. `<style>` ist für CSS direkt in der HTML-Datei.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Der Link „Programm" springt nicht zum Abschnitt. Warum?', code: `<nav><a href="#Programm">Programm</a></nav>
...
<section id="programm">`, optionen: ['`<nav>` kann keine Sprungmarken', 'Groß-/Kleinschreibung: `Programm` ≠ `programm`', 'Sprungmarken funktionieren nur mit `<div>`', 'Es fehlt `target`'], richtig: 1,
        erklaerung: 'ids unterscheiden Groß- und Kleinschreibung. `#Programm` findet `id="programm"` nicht. Tipp: ids immer klein schreiben.' },
      { typ: 'text', frage: 'Warum trennt man HTML, CSS und JavaScript in verschiedene Dateien und Ordner?',
        muster: 'Jede Datei hat eine klare Aufgabe: HTML die Struktur, CSS die Gestaltung, JavaScript das Verhalten. Dadurch bleibt das Projekt übersichtlich, Änderungen betreffen nur die passende Datei, mehrere Seiten können dieselbe CSS-Datei nutzen und Teammitglieder können parallel arbeiten. Außerdem kann der Browser CSS- und JS-Dateien zwischenspeichern.' },
    ],
    abschluss: {
      gelernt: ['Ein vollständiger Kopf: charset, viewport, description, title, Stylesheet-Link.', 'Typische Projektstruktur: index.html, css/, js/, bilder/.', 'Ein vollständiger Körper: header mit nav, main mit sections, footer.', 'Sprungmarken verbinden Navigation und Abschnitte (Groß-/Kleinschreibung beachten!).'],
      begriffe: [
        { begriff: 'Viewport', erklaerung: 'Sichtbarer Bereich; die Meta-Angabe macht Seiten handytauglich.' },
        { begriff: 'meta description', erklaerung: 'Kurzbeschreibung der Seite für Suchmaschinen.' },
        { begriff: '<link rel="stylesheet">', erklaerung: 'Bindet eine externe CSS-Datei ein.' },
        { begriff: 'index.html', erklaerung: 'Startseite, die Server automatisch ausliefern.' },
        { begriff: 'Projektstruktur', erklaerung: 'Ordnung der Dateien nach Aufgabe (HTML, CSS, JS, Bilder).' },
      ],
      wiederholen: ['Den vollständigen Kopf ohne Vorlage schreiben.', 'Erklären, was ohne Viewport-Angabe passiert.'],
      bonus: 'Lege auf deinem Rechner einen echten Projektordner an: `index.html`, `css/style.css`. Kopiere deine Veranstaltungsseite hinein, binde die CSS-Datei mit `<link>` ein und schreibe in `style.css` nur eine Zeile: `body { background: lightyellow; }`. Öffne `index.html` im Browser. Wird die Seite gelb? Wenn nicht: Prüfe den Pfad!',
      vorschau: '**Lektion 10** ist eine Detektiv-Lektion: Du lernst die typischsten HTML-Fehler kennen, wie du sie mit den Entwicklertools findest – und reparierst eine absichtlich kaputte Seite.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lektion 10
  {
    id: 'l10', nr: 10, phase: 1, dauer: 40,
    titel: 'Typische HTML-Fehler',
    ziel: 'Du erkennst die häufigsten HTML-Fehler, nutzt die Browser-Entwicklertools zur Kontrolle und gehst bei der Fehlersuche **systematisch** vor statt zu raten.',
    warum: 'Fehler gehören zum Programmieren – auch bei Profis und bei KI-generiertem Code. Entscheidend ist, sie schnell und strukturiert zu finden. Diese Fähigkeit ist genau das, was du als Projektverantwortlicher bei der Qualitätssicherung brauchst.',
    bezug: 'In den letzten neun Lektionen hast du bei „Typische Fehler" schon viele Einzelfälle gesehen. Heute ordnen wir sie und üben eine Methode, mit der du auch unbekannte Fehler findest.',
    erklaerung: [
      {
        titel: 'Warum HTML-Fehler tückisch sind',
        text: 'Browser zeigen bei HTML-Fehlern **keine Fehlermeldung**. Sie raten, was gemeint war, und reparieren still. Die Seite sieht dann oft *fast* richtig aus – und das Problem taucht erst später auf, etwa wenn CSS ein Element nicht trifft oder JavaScript ein Element nicht findet.\n\nDeshalb zeigt dir das Code-Labor dieser App unter dem Editor Fehler und Hinweise an. In echten Projekten helfen dir Validatoren (z. B. validator.w3.org) und die Entwicklertools.',
      },
      {
        titel: 'Die zehn häufigsten Fehler',
        text: '1. **Vergessenes Schluss-Tag** – der Rest der Seite landet im falschen Element.\n2. **Überkreuzte Tags** – `<b><i>Text</b></i>`.\n3. **Fehlendes Anführungszeichen** – `class="box>` verschluckt den folgenden Code.\n4. **Tippfehler in Tag- oder Attributnamen** – `<dvi>`, `scr=`, `herf=`.\n5. **Doppelte id** – Sprungmarken und JavaScript finden nur das erste Element.\n6. **Falsche Pfade** – Bild oder CSS wird nicht gefunden (Groß-/Kleinschreibung, Ordner).\n7. **Fehlender alt-Text** – Barrierefreiheit leidet.\n8. **Ungültige Verschachtelung** – `<div>` in `<p>`, `<p>` direkt in `<ul>`.\n9. **Sichtbares im `<head>`**.\n10. **Fehlender Viewport** – Seite auf dem Handy winzig.',
      },
      {
        titel: 'Die Entwicklertools (F12)',
        text: 'Drücke in Chrome, Edge oder Firefox **F12** (oder Rechtsklick → „Untersuchen"). Im Reiter **Elements / Elemente** siehst du den **DOM-Baum**, so wie der Browser ihn *verstanden* hat – inklusive seiner stillen Reparaturen.\n\nUnterschied zur Quelltextansicht (Strg+U): Strg+U zeigt, was du **geschrieben** hast. F12 zeigt, was der Browser **daraus gemacht** hat. Weichen die beiden ab, hast du einen Fehler gefunden.',
        analogie: 'Strg+U ist dein handschriftlicher Einkaufszettel. F12 ist das, was der Verkäufer verstanden und eingepackt hat. Wenn „Bananen" auf dem Zettel steht und Birnen in der Tüte sind, war deine Schrift unleserlich.',
      },
      {
        titel: 'Systematisch statt raten',
        text: 'Eine bewährte Reihenfolge – nicht nur für HTML:\n\n1. **Beobachten:** Was genau ist falsch? Was hätte passieren sollen?\n2. **Eingrenzen:** Ab welcher Stelle stimmt es nicht mehr? Kommentiere Teile aus (`<!-- -->`), bis der Fehler verschwindet.\n3. **Hinweise lesen:** Fehlermeldungen von unten nach oben abarbeiten, mit dem **ersten** Fehler beginnen – Folgefehler verschwinden oft von selbst.\n4. **Eine Änderung, dann testen.** Nie fünf Dinge gleichzeitig ändern.\n5. **Ursache verstehen**, nicht nur Symptom beheben.',
        achtung: 'Wenn du mehrere Fehlermeldungen siehst, fang mit der **ersten** an. Ein einziges vergessenes Schluss-Tag kann zehn Folgefehler erzeugen.',
      },
    ],
    andersErklaert: 'Fehlersuche ist wie die Suche nach einem **Leck im Gartenschlauch**: Du drehst nicht an allen Stellen gleichzeitig. Du verfolgst den Schlauch vom Wasserhahn aus, bis es feucht wird. Genau dort ist das Leck.\n\nIm Code heißt das: Von oben nach unten lesen, bis zum **ersten** Punkt, an dem die Vorschau nicht mehr deiner Erwartung entspricht. Davor ist alles in Ordnung, dort steckt der Fehler.',
    beispiele: [
      {
        titel: 'Eine Seite mit drei versteckten Fehlern',
        sprache: 'html',
        code: `<h1>Meine Hobbys</h2>
<ul>
  <li>Programmieren</li>
  <li>Lesen
  <li>Wandern</li>
</ul>
<p class="hinweis>Mehr folgt bald.</p>
<p>Diese Zeile verschwindet.</p>`,
        zeilen: {
          1: '**Fehler 1:** `<h1>` wird mit `</h2>` geschlossen. Bei Überschriften ist der Browser nachsichtig und schließt die h1 trotzdem – bei anderen Elementen (etwa `<div>…</span>`) geht das schief. Ein Validator meldet es in jedem Fall als Fehler.',
          4: '**Fehler 2:** `</li>` fehlt. Bei `<li>` repariert der Browser das automatisch – ein Beispiel, warum Fehler oft unbemerkt bleiben.',
          7: '**Fehler 3:** Das Anführungszeichen nach `hinweis` fehlt. Der Browser liest jetzt alles bis zum nächsten `"` als Wert der Klasse – hier also den ganzen Rest. Öffne das Beispiel im Labor: Beide Absätze verschwinden.',
        },
        variante: {
          titel: 'Die reparierte Version',
          code: `<h1>Meine Hobbys</h1>
<ul>
  <li>Programmieren</li>
  <li>Lesen</li>
  <li>Wandern</li>
</ul>
<p class="hinweis">Mehr folgt bald.</p>
<p>Diese Zeile verschwindet.</p>`,
          erklaerung: 'Drei kleine Zeichen machen den Unterschied: `1` statt `2`, ein `</li>` und ein `"`. Typisch für HTML-Fehler: klein im Code, groß in der Wirkung.',
        },
      },
      {
        titel: 'Ein Absatz, der sich selbst schließt',
        sprache: 'html',
        code: `<p class="box">
  <div>Inhalt</div>
</p>`,
        css: `.box { border: 2px solid red; padding: 8px; }`,
        zeilen: {
          1: 'Ein Absatz soll einen rot umrandeten Kasten bilden …',
          2: '… aber ein `<div>` darf nicht in einem `<p>` stehen. Der Browser schließt den Absatz **automatisch vor** dem div.',
          3: 'Dieses `</p>` hat jetzt kein passendes Start-Tag mehr – der Browser erzeugt daraus einen **zusätzlichen leeren Absatz**. Ergebnis: ein leerer roter Kasten, darunter der Inhalt ohne Rahmen. Prüfe es im Labor!',
        },
      },
    ],
    aufgabe: {
      titel: 'Repariere die kaputte Profilseite',
      text: 'Der Startcode enthält **acht Fehler** aus der Liste oben. Finde und repariere sie. Geh systematisch vor: Lies die Meldungen unter dem Editor, fang mit dem ersten Fehler an und prüfe nach jeder Änderung die Vorschau.\n\nAchtung: Nicht jeder Fehler erzeugt eine Meldung. Lies den Code auch selbst aufmerksam.',
      anforderungen: [
        'Alle Elemente sind korrekt geschlossen und nicht überkreuzt.',
        'Keine Tippfehler in Tag- und Attributnamen.',
        'Jede id ist eindeutig.',
        'Das Bild hat einen alt-Text.',
        'Die Sprungmarke „Kontakt" funktioniert.',
        'In der Liste stehen direkt nur `<li>`.',
        'Unter dem Editor erscheinen keine Fehler mehr.',
      ],
      erlaubt: ['Alle Elemente aus Phase 1'],
      start: { html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Profil von Alex</title>
</head>
<body>
  <header>
    <h1>Hallo, ich bin Alex</h2>
    <nav>
      <a herf="#hobbys">Hobbys</a>
      <a href="kontakt">Kontakt</a>
    </nav>
  </header>
  <main>
    <img scr="https://placehold.co/160x160?text=Alex">
    <section id="hobbys">
      <h2>Meine Hobbys</h2>
      <ul>
        <p>Am liebsten:</p>
        <li>Programmieren</li>
        <li><strong><em>Klettern</strong></em></li>
      </ul>
    </section>
    <section id="hobbys">
      <h2>Kontakt</h2>
      <p>Schreib mir: alex@example.com</p>
    </section>
  </main>
</body>
</html>`, css: '' },
      checks: [
        { typ: 'html', muster: '<h1>[^<]*<\/h1>', label: 'Die Überschrift `<h1>` wird mit `</h1>` geschlossen' },
        { typ: 'element', sel: 'nav a[href="#hobbys"]', label: 'Der Hobbys-Link hat ein gültiges `href`' },
        { typ: 'element', sel: 'nav a[href="#kontakt"]', label: 'Der Kontakt-Link ist eine Sprungmarke `#kontakt`' },
        { typ: 'element', sel: '#kontakt', label: 'Es gibt ein Element mit `id="kontakt"`' },
        { typ: 'element', sel: '[id="hobbys"]', min: 1, max: 1, label: 'Die id `hobbys` gibt es nur einmal' },
        { typ: 'attr', sel: 'img', attr: 'src', label: 'Das Bild hat ein `src` (nicht `scr`)' },
        { typ: 'attr', sel: 'img', attr: 'alt', wert: '\\S', label: 'Das Bild hat einen alt-Text' },
        { typ: 'element', sel: 'ul > :not(li)', min: 0, max: 0, label: 'In der Liste stehen direkt nur `<li>`' },
        { typ: 'html', muster: '<strong><em>[^<]*<\\/strong>', nicht: true, label: '`<strong>` und `<em>` überkreuzen sich nicht mehr' },
        { typ: 'lintFrei', datei: 'html', label: 'Keine Fehler unter dem Editor' },
      ],
      hilfen: [
        'Fang mit den roten Fehlermeldungen unter dem Editor an – klicke darauf, um zur Zeile zu springen. Danach liest du den Code noch einmal Zeile für Zeile und fragst dich bei jedem Attribut: Ist das richtig geschrieben? Wohin zeigt es?',
        'Gesucht sind: ein falsches Schluss-Tag, zwei Tippfehler in Attributnamen, eine Sprungmarke ohne `#`, eine doppelte id (die zweite Section braucht eine andere), ein fehlender alt-Text, ein `<p>` an verbotener Stelle und zwei überkreuzte Tags.',
        { text: 'Hier sind die betroffenen Zeilen – nur mit Lücken:', code: `<h1>Hallo, ich bin Alex</___>
<a ___="#hobbys">Hobbys</a>
<a href="___kontakt">Kontakt</a>
<img ___="https://placehold.co/160x160?text=Alex" ___="___">
<!-- das <p> gehört VOR die <ul> -->
<li><strong><em>Klettern</___></___></li>
<section id="___">` },
        { text: 'Ein vergleichbares Fehlerbild mit Lösung:', code: `<!-- vorher -->
<h2>Projekte</h3>
<a hre="#neu">Neu</a>
<section id="alt">...</section>
<section id="alt">...</section>

<!-- nachher -->
<h2>Projekte</h2>
<a href="#neu">Neu</a>
<section id="alt">...</section>
<section id="neu">...</section>`, erklaerung: 'Schluss-Tag an das Start-Tag angepasst, Attributname korrigiert, und die zweite Section hat eine eigene id bekommen – die dann auch gleich das Ziel des Links ist.' },
      ],
      loesung: {
        html: `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Profil von Alex</title>
</head>
<body>
  <header>
    <h1>Hallo, ich bin Alex</h1>
    <nav>
      <a href="#hobbys">Hobbys</a>
      <a href="#kontakt">Kontakt</a>
    </nav>
  </header>
  <main>
    <img src="https://placehold.co/160x160?text=Alex" alt="Porträtfoto von Alex">
    <section id="hobbys">
      <h2>Meine Hobbys</h2>
      <p>Am liebsten:</p>
      <ul>
        <li>Programmieren</li>
        <li><strong><em>Klettern</em></strong></li>
      </ul>
    </section>
    <section id="kontakt">
      <h2>Kontakt</h2>
      <p>Schreib mir: alex@example.com</p>
    </section>
  </main>
</body>
</html>`,
        erklaerung: 'Die acht Korrekturen: (1) `</h2>` → `</h1>`, (2) `herf` → `href`, (3) `kontakt` → `#kontakt`, (4) `scr` → `src`, (5) alt-Text ergänzt, (6) `<p>` vor die Liste verschoben, (7) Schluss-Tags in umgekehrter Reihenfolge `</em></strong>`, (8) zweite Section bekommt `id="kontakt"` – dadurch funktioniert auch die Sprungmarke.',
      },
    },
    zusatzaufgabe: {
      titel: 'Ein Fehler nach dem anderen',
      text: 'Der Startcode hat nur **zwei** Fehler. Repariere zuerst nur den ersten (laut Meldung unter dem Editor), beobachte, wie sich die Meldungen ändern, und repariere dann den zweiten. So siehst du, wie ein Fehler Folgefehler erzeugt.',
      start: { html: '<div class="karte">\n  <h2>Titel</h3>\n  <p>Text</p>\n<div class="karte">\n  <h2>Zweite Karte</h2>\n</div>', css: '' },
    },
    quiz: [
      { typ: 'mc', frage: 'Warum zeigt der Browser bei HTML-Fehlern meist **keine** Fehlermeldung?', optionen: ['Weil HTML keine Fehler haben kann', 'Weil Browser fehlertolerant sind und still reparieren', 'Weil Fehlermeldungen nur in Firefox existieren', 'Weil HTML-Fehler die Seite immer komplett leer machen'], richtig: 1,
        erklaerung: 'Browser sind absichtlich fehlertolerant, damit auch fehlerhafte Seiten irgendwie angezeigt werden. Der Nachteil: Fehler bleiben unbemerkt. Deshalb: Linter, Validatoren und Entwicklertools nutzen.' },
      { typ: 'mc', frage: 'Was zeigt dir der Reiter **Elemente** in den Entwicklertools (F12)?', optionen: ['Deinen Code exakt so, wie du ihn geschrieben hast', 'Den DOM-Baum, wie der Browser ihn verstanden hat – inklusive Reparaturen', 'Nur die CSS-Regeln', 'Die Ladezeit der Seite'], richtig: 1,
        erklaerung: 'F12 → Elemente zeigt den aktuellen DOM-Baum. Vergleichst du ihn mit deinem Quelltext (Strg+U), siehst du, wo der Browser etwas anders verstanden hat.' },
      { typ: 'mc', art: 'Fehler finden', frage: 'Unter dem Editor erscheinen fünf Fehlermeldungen. Womit fängst du an?', optionen: ['Mit der letzten Meldung', 'Mit der ersten Meldung – Folgefehler verschwinden oft von selbst', 'Mit der längsten Meldung', 'Ich lösche den Code und fange neu an'], richtig: 1,
        erklaerung: 'Ein früher Fehler (z. B. ein vergessenes Schluss-Tag) kann viele spätere Meldungen auslösen. Wer oben anfängt und nach jeder Korrektur neu prüft, spart Zeit.' },
      { typ: 'mc', art: 'Vorhersage', frage: 'Was passiert bei diesem Code?', code: `<p class="hinweis>Achtung</p>
<p>Wichtiger Text</p>`, optionen: ['Beide Absätze erscheinen normal', 'Nur „Wichtiger Text" erscheint', 'Der Text gerät durcheinander, weil das Anführungszeichen fehlt und der Browser den folgenden Code als Klassenname liest', 'Der Browser zeigt eine Fehlermeldung'], richtig: 2,
        erklaerung: 'Ohne schließendes `"` liest der Browser alles bis zum nächsten `"` als Wert des Attributs. Dadurch verschwindet sichtbarer Text – ein kleiner Fehler mit großer Wirkung.' },
      { typ: 'text', frage: 'Beschreibe in eigenen Worten dein Vorgehen, wenn ein Bild auf deiner Seite nicht angezeigt wird.',
        muster: 'Ich prüfe systematisch: (1) Wird der **alt-Text** angezeigt? Dann existiert das `<img>`, aber die Quelle stimmt nicht. (2) Ist das Attribut richtig geschrieben (`src`, nicht `scr`)? (3) Stimmt der **Pfad** – Ordnername, Dateiname, Endung, Groß-/Kleinschreibung, relativ zur HTML-Datei? (4) In den Entwicklertools (F12) im Reiter **Netzwerk** sehe ich, ob die Bilddatei angefragt wird und ob ein Fehler wie 404 (nicht gefunden) kommt.' },
    ],
    abschluss: {
      gelernt: ['Browser reparieren HTML-Fehler still – deshalb fallen sie oft nicht auf.', 'Die zehn häufigsten Fehler und wie sie sich auswirken.', 'F12 zeigt den DOM-Baum, wie der Browser ihn verstanden hat.', 'Systematisch: beobachten, eingrenzen, ersten Fehler zuerst, eine Änderung, testen.'],
      begriffe: [
        { begriff: 'Fehlertoleranz', erklaerung: 'Browser zeigen auch fehlerhaftes HTML an und reparieren still.' },
        { begriff: 'Entwicklertools', erklaerung: 'Werkzeuge im Browser (F12) zur Untersuchung einer Seite.' },
        { begriff: 'Linter / Validator', erklaerung: 'Programm, das Code auf Fehler prüft.' },
        { begriff: 'Folgefehler', erklaerung: 'Fehler, der nur durch einen früheren Fehler entsteht.' },
        { begriff: 'Eingrenzen', erklaerung: 'Den Bereich, in dem ein Fehler steckt, schrittweise verkleinern.' },
      ],
      wiederholen: ['Die zehn häufigsten Fehler aufzählen können.', 'Das systematische Vorgehen in fünf Schritten erklären.'],
      bonus: 'Geh in die **Fehlerwerkstatt** und löse alle HTML-Aufgaben. Notiere die Fehler, die dir schwergefallen sind, als „Häufiger Fehler" in deiner Wissenssammlung.',
      vorschau: 'Phase 1 ist geschafft! Jetzt wartet das **Praxisprojekt „Persönliche Profilseite"** und die **Boss-Aufgabe** der Phase. Danach beginnt mit **Lektion 11** die Phase 2: CSS – du bringst Farbe und Layout in deine Seiten.',
    },
  },
]);
