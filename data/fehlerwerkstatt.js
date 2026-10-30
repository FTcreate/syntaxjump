/* Fehlerwerkstatt: Jeder Eintrag enthält fehlerhaften Code, die Nummern der fehlerhaften Zeilen,
   einen Hinweis, eine Erklärung und die korrigierte Fassung. */
CA.daten.werkstatt([
  {
    id: 'f01', sprache: 'html', thema: 'Schluss-Tags',
    titel: 'Die riesige Seite',
    auftrag: 'Ab der Überschrift ist **die ganze Seite** groß und fett. Wo steckt der Fehler?',
    code: `<h1>Willkommen
<p>Schön, dass du da bist.</p>
<p>Hier lernst du HTML.</p>`,
    fehlerZeilen: [1],
    hinweis: 'Welches Element beginnt in Zeile 1 – und wo endet es?',
    erklaerung: 'In Zeile 1 fehlt das Schluss-Tag `</h1>`. Der Browser hält deshalb alles Folgende für einen Teil der Überschrift.',
    korrektur: `<h1>Willkommen</h1>
<p>Schön, dass du da bist.</p>
<p>Hier lernst du HTML.</p>`,
  },
  {
    id: 'f02', sprache: 'html', thema: 'Attribute',
    titel: 'Das unsichtbare Bild',
    auftrag: 'Statt des Bildes erscheint nichts – nicht einmal der alt-Text. Welche Zeile ist falsch?',
    code: `<h2>Unser Team</h2>
<img scr="team.jpg" alt="Das Team beim Sommerfest">
<p>Wir sind fünf Leute.</p>`,
    fehlerZeilen: [2],
    hinweis: 'Lies die Attributnamen in Zeile 2 Buchstabe für Buchstabe.',
    erklaerung: '`scr` ist ein Tippfehler für `src`. Ohne `src` weiß das Bild nicht, welche Datei es laden soll. Unbekannte Attribute ignoriert der Browser kommentarlos.',
    korrektur: `<h2>Unser Team</h2>
<img src="team.jpg" alt="Das Team beim Sommerfest">
<p>Wir sind fünf Leute.</p>`,
  },
  {
    id: 'f03', sprache: 'html', thema: 'Sprungmarken',
    titel: 'Der Link ins Nichts',
    auftrag: 'Ein Klick auf „Zu den Preisen" führt auf eine Fehlerseite statt zum Abschnitt. Finde den Fehler.',
    code: `<nav>
  <a href="#start">Start</a>
  <a href="preise">Zu den Preisen</a>
</nav>
<section id="start">...</section>
<section id="preise">...</section>`,
    fehlerZeilen: [3],
    hinweis: 'Vergleiche die beiden Links in Zeile 2 und 3. Was hat der eine, was dem anderen fehlt?',
    erklaerung: 'Ohne `#` wird `preise` als Datei- oder Ordnername gelesen. Für einen Sprung innerhalb der Seite muss es `href="#preise"` heißen.',
    korrektur: `<nav>
  <a href="#start">Start</a>
  <a href="#preise">Zu den Preisen</a>
</nav>
<section id="start">...</section>
<section id="preise">...</section>`,
  },
  {
    id: 'f04', sprache: 'html', thema: 'Verschachtelung',
    titel: 'Überkreuzt',
    auftrag: 'Die Hervorhebung wirkt seltsam, und der Validator meckert. Welche Zeile ist falsch verschachtelt?',
    code: `<p>
  Das ist <strong>sehr <em>wichtig</strong></em>.
</p>`,
    fehlerZeilen: [2],
    hinweis: 'Welches Element wurde zuletzt geöffnet? Das muss zuerst geschlossen werden.',
    erklaerung: '`<em>` wurde nach `<strong>` geöffnet, muss also **vor** `</strong>` geschlossen werden: `<strong>sehr <em>wichtig</em></strong>`.',
    korrektur: `<p>
  Das ist <strong>sehr <em>wichtig</em></strong>.
</p>`,
  },
  {
    id: 'f05', sprache: 'html', thema: 'Formulare',
    titel: 'Das taube Label',
    auftrag: 'Ein Klick auf „E-Mail" setzt den Cursor nicht ins Feld, und die eingegebene Adresse kommt beim Absenden nie an. **Zwei** Zeilen sind betroffen.',
    code: `<form>
  <label for="mail">E-Mail</label>
  <input type="email" id="email">
  <button type="submit">Senden</button>
</form>`,
    fehlerZeilen: [2, 3],
    hinweis: 'Was verbindet ein Label mit seinem Feld? Und welches Attribut braucht ein Feld, damit sein Wert verschickt wird?',
    erklaerung: '`for="mail"` und `id="email"` passen nicht zusammen – das Label ist mit keinem Feld verknüpft. Außerdem fehlt dem Feld `name`, deshalb wird der Wert nicht mitgeschickt. Beheben lässt es sich in einer der Zeilen oder in beiden; wichtig ist, dass `for` und `id` gleich sind und `name` existiert.',
    korrektur: `<form>
  <label for="email">E-Mail</label>
  <input type="email" id="email" name="email">
  <button type="submit">Senden</button>
</form>`,
  },
  {
    id: 'f06', sprache: 'html', thema: 'Listen',
    titel: 'Die verbotene Zwischenzeile',
    auftrag: 'Diese Liste ist ungültig aufgebaut. Welche Zeile gehört dort nicht hin?',
    code: `<ul>
  <li>Äpfel</li>
  <p>Und außerdem:</p>
  <li>Birnen</li>
</ul>`,
    fehlerZeilen: [3],
    hinweis: 'Was darf **direkt** in einer `<ul>` stehen?',
    erklaerung: 'In einer Liste dürfen direkt nur `<li>`-Elemente stehen. Der Absatz muss entweder vor die Liste oder in ein `<li>`.',
    korrektur: `<ul>
  <li>Äpfel</li>
  <li>Birnen</li>
</ul>
<p>Und außerdem: …</p>`,
  },
  {
    id: 'f07', sprache: 'html', thema: 'Anführungszeichen',
    titel: 'Der verschwundene Text',
    auftrag: 'Der zweite Absatz ist auf der Seite nicht zu sehen. Warum?',
    code: `<p class="intro>Willkommen auf meiner Seite.</p>
<p>Hier erfährst du alles über mich.</p>
<p class="ende">Bis bald!</p>`,
    fehlerZeilen: [1],
    hinweis: 'Zähle die Anführungszeichen in Zeile 1.',
    erklaerung: 'Nach `intro` fehlt das schließende `"`. Der Browser liest deshalb alles bis zum nächsten `"` (in Zeile 3) als Wert des class-Attributs. Ein einziges fehlendes Zeichen verschluckt ganze Absätze.',
    korrektur: `<p class="intro">Willkommen auf meiner Seite.</p>
<p>Hier erfährst du alles über mich.</p>
<p class="ende">Bis bald!</p>`,
  },
  {
    id: 'f08', sprache: 'css', thema: 'Syntax',
    titel: 'Die ignorierte Schriftgröße',
    auftrag: 'Die Farbe wird übernommen, aber weder Schriftgröße noch Abstand. Wo liegt der Fehler?',
    html: '<p class="text">Ein Absatz</p>',
    code: `.text {
  color: navy;
  font-size: 20px
  margin: 0;
}`,
    fehlerZeilen: [3],
    hinweis: 'Was steht am Ende jeder Deklaration – außer in Zeile 3?',
    erklaerung: 'Nach `20px` fehlt das Semikolon. Der Browser liest `20px margin: 0` als einen einzigen (ungültigen) Wert und verwirft **beide** Angaben.',
    korrektur: `.text {
  color: navy;
  font-size: 20px;
  margin: 0;
}`,
  },
  {
    id: 'f09', sprache: 'css', thema: 'Selektoren',
    titel: 'Die Klasse, die nichts tut',
    auftrag: 'Die Karte soll einen Rahmen bekommen, bleibt aber unverändert. Der HTML-Code ist `<div class="karte">`.',
    html: '<div class="karte">Inhalt</div>',
    code: `karte {
  border: 2px solid teal;
  padding: 16px;
}`,
    fehlerZeilen: [1],
    hinweis: 'Wie spricht man in CSS eine **Klasse** an?',
    erklaerung: 'Ohne Punkt sucht der Selektor nach einem Element `<karte>`. Für die Klasse braucht es `.karte`.',
    korrektur: `.karte {
  border: 2px solid teal;
  padding: 16px;
}`,
  },
  {
    id: 'f10', sprache: 'css', thema: 'Rahmen',
    titel: 'Der unsichtbare Rahmen',
    auftrag: 'Der Kasten soll einen roten Rahmen haben. Man sieht aber keinen.',
    html: '<div class="kasten">Achtung</div>',
    code: `.kasten {
  padding: 12px;
  border: 3px red;
  background: #fff5f5;
}`,
    fehlerZeilen: [3],
    hinweis: 'Ein Rahmen braucht drei Angaben. Welche fehlt?',
    erklaerung: 'Der Rahmenstil fehlt. Ohne `solid`, `dashed` o. Ä. ist der Stil `none` – und ein Rahmen ohne Stil wird nicht gezeichnet.',
    korrektur: `.kasten {
  padding: 12px;
  border: 3px solid red;
  background: #fff5f5;
}`,
  },
  {
    id: 'f11', sprache: 'css', thema: 'Box-Modell',
    titel: 'Zu breit für den Container',
    auftrag: 'Zwei Spalten mit je `width: 50%` sollen nebeneinander stehen, rutschen aber untereinander. Welche **Zeile** müsste man ergänzen oder ändern? (Klicke die Zeile an, in die die Lösung gehört.)',
    html: '<div class="spalte">A</div><div class="spalte">B</div>',
    code: `.spalte {
  box-sizing: content-box;
  float: left;
  width: 50%;
  padding: 20px;
}`,
    fehlerZeilen: [2],
    hinweis: 'Rechne: Wie breit wird eine Spalte mit 50 % Breite plus 40px Innenabstand?',
    erklaerung: 'Mit `content-box` kommt das padding zur Breite hinzu: 50 % + 40px – zwei davon sind mehr als 100 %. Mit `box-sizing: border-box` sind die 50 % inklusive padding.',
    korrektur: `.spalte {
  box-sizing: border-box;
  float: left;
  width: 50%;
  padding: 20px;
}`,
  },
  {
    id: 'f12', sprache: 'css', thema: 'Spezifität',
    titel: 'Warum bleibt der Text grau?',
    auftrag: 'Der Hinweis soll orange sein, bleibt aber grau. Der HTML-Code ist `<p id="info" class="hinweis">`. Welche Regel setzt sich durch – und welche Zeile ist deshalb das Problem?',
    html: '<p id="info" class="hinweis">Wichtiger Hinweis</p>',
    code: `#info {
  color: gray;
}

.hinweis {
  color: orange;
}`,
    fehlerZeilen: [2],
    hinweis: 'Welcher Selektor ist spezifischer: id oder Klasse? Die Reihenfolge allein entscheidet hier nicht.',
    erklaerung: 'Der id-Selektor `#info` ist spezifischer als `.hinweis` und gewinnt – egal, dass `.hinweis` später kommt. Die graue Farbe in Zeile 2 muss weg (oder der Hinweis-Stil an die id).',
    korrektur: `#info {
  /* keine Farbe mehr hier */
}

.hinweis {
  color: orange;
}`,
  },
]);
