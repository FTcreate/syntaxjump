/* Praxisprojekte und Boss-Aufgaben je Phase.
   Ausgearbeitete Projekte haben Startcode und Meilensteine mit automatischen Prüfungen.
   Geplante Projekte (geplant: true) beschreiben Ziel und Umfang und werden mit ihrer Phase ausgearbeitet. */
CA.daten.projekte([
  // ───────────── Phase 1
  {
    id: 'profilseite', phase: 1, titel: 'Persönliche Profilseite',
    kurz: 'Deine eigene Profilseite mit Kopfbereich, Über mich, Hobbys, Tabelle und Kontaktformular – reines HTML.',
    beschreibung: 'Baue Schritt für Schritt eine Profilseite über dich. Sie darf ausgedacht oder echt sein – bedenke aber: Diese Seite ist nur bei dir gespeichert, veröffentliche keine privaten Daten, die du nicht teilen willst.\n\nArbeite die Meilensteine der Reihe nach ab und klicke nach jedem auf „Meilensteine prüfen". Das Aussehen ist egal – Gestaltung kommt in Phase 2.',
    start: { html: '<!-- Deine Profilseite. Beginne mit dem Grundgerüst (Meilenstein 1). -->\n', css: '' },
    meilensteine: [
      { id: 'm1', titel: 'Vollständiges Grundgerüst', text: 'doctype, `lang="de"`, Zeichensatz, Viewport und ein Titel mit deinem Namen.',
        checks: [
          { typ: 'html', muster: '^\\s*(<!--[\\s\\S]*?-->\\s*)*<!doctype html>', label: '`<!doctype html>` am Anfang' },
          { typ: 'attr', sel: 'html', attr: 'lang', wert: '^(de|en)', label: '`lang="de"`' },
          { typ: 'attr', sel: 'head meta[charset]', attr: 'charset', wert: 'utf-8', label: 'Zeichensatz UTF-8' },
          { typ: 'element', sel: 'head meta[name="viewport"]', label: 'Viewport-Angabe' },
          { typ: 'element', sel: 'head > title', text: '\\S', label: 'Titel' },
        ],
        hinweise: ['Lektion 1 und Lektion 9 zeigen dir alle Bestandteile.'] },
      { id: 'm2', titel: 'Kopfbereich mit Navigation', text: 'Ein `<header>` mit deinem Namen als `<h1>` und einer `<nav>` mit Sprungmarken zu **ueber-mich**, **hobbys** und **kontakt**.',
        checks: [
          { typ: 'element', sel: 'header h1', label: '`<header>` mit `<h1>`' },
          { typ: 'element', sel: 'nav a[href="#ueber-mich"]', label: 'Link zu `#ueber-mich`' },
          { typ: 'element', sel: 'nav a[href="#hobbys"]', label: 'Link zu `#hobbys`' },
          { typ: 'element', sel: 'nav a[href="#kontakt"]', label: 'Link zu `#kontakt`' },
        ],
        hinweise: ['Sprungmarken: `href="#ziel"` – das Ziel braucht später die passende `id`.'] },
      { id: 'm3', titel: 'Über mich', text: 'Eine `<section id="ueber-mich">` mit Überschrift, einem Bild mit alt-Text und mindestens zwei Absätzen.',
        checks: [
          { typ: 'element', sel: 'main section#ueber-mich h2', label: 'Section `#ueber-mich` im `<main>` mit `<h2>`' },
          { typ: 'attr', sel: '#ueber-mich img', attr: 'alt', wert: '\\S', label: 'Bild mit alt-Text' },
          { typ: 'element', sel: '#ueber-mich p', min: 2, label: 'Mindestens zwei Absätze' },
        ],
        hinweise: ['Als Bild kannst du `https://placehold.co/200x200?text=Ich` verwenden.', 'Vergiss das `<main>` um deine Abschnitte nicht.'] },
      { id: 'm4', titel: 'Hobbys und Lernstand', text: 'Eine `<section id="hobbys">` mit einer Liste deiner Hobbys (mind. 3) und einer Tabelle „Mein Lernstand" (Thema, Status) mit mindestens zwei Datenzeilen.',
        checks: [
          { typ: 'element', sel: '#hobbys ul > li, #hobbys ol > li', min: 3, label: 'Liste mit mindestens drei Einträgen' },
          { typ: 'element', sel: '#hobbys table caption', label: 'Tabelle mit `<caption>`' },
          { typ: 'element', sel: '#hobbys table thead th', min: 2, label: 'Kopfzeile mit mindestens zwei `<th>`' },
          { typ: 'element', sel: '#hobbys table tbody tr', min: 2, label: 'Mindestens zwei Datenzeilen' },
        ],
        hinweise: ['Lektion 5 zeigt Listen und Tabellen.'] },
      { id: 'm5', titel: 'Kontaktformular', text: 'Eine `<section id="kontakt">` mit einem Formular: Name, E-Mail (Pflicht, `type="email"`), Nachricht und Absende-Button. Jedes Feld mit Label und `name`.',
        checks: [
          { typ: 'element', sel: '#kontakt form', label: 'Formular in `#kontakt`' },
          { typ: 'element', sel: '#kontakt input[type="email"][required][name]', label: 'Pflicht-E-Mail-Feld mit `name`' },
          { typ: 'element', sel: '#kontakt textarea[name]', label: 'Textbereich mit `name`' },
          { typ: 'element', sel: '#kontakt label[for]', min: 3, label: 'Mindestens drei Labels mit `for`' },
          { typ: 'element', sel: '#kontakt button, #kontakt input[type="submit"]', label: 'Absende-Button' },
        ],
        hinweise: ['Lektion 8. Teste das Formular in der Vorschau – die übermittelten Daten erscheinen unter dem Editor.'] },
      { id: 'm6', titel: 'Feinschliff', text: 'Ein `<footer>`, und das HTML ist fehlerfrei. Prüfe selbst, ob alle Sprungmarken funktionieren.',
        checks: [
          { typ: 'element', sel: 'footer', label: '`<footer>` vorhanden' },
          { typ: 'element', sel: 'main', min: 1, max: 1, label: 'Genau ein `<main>`' },
          { typ: 'lintFrei', datei: 'html', label: 'Keine Fehler unter dem Editor' },
        ],
        hinweise: ['Klicke auf eine Fehlermeldung unter dem Editor, um zur Zeile zu springen.'] },
    ],
    abschluss: 'Deine erste vollständige Webseite – komplett von dir geschrieben. Speichere sie in der Wissenssammlung. In Phase 2 bekommt sie ein Design.',
  },
  {
    id: 'boss-1', phase: 1, boss: true, titel: 'Boss: Landingpage für ein Coding-Event',
    kurz: 'Eine komplette Event-Seite aus allen HTML-Themen – ohne Vorlage, ohne Musterlösung.',
    beschreibung: 'Ein Coding-Event braucht eine Webseite. Es gibt keine Vorlage und keine Musterlösung – nur Anforderungen und Hinweise. Plane die Struktur zuerst auf Papier. Dieser Boss prüft, ob du die Themen der Lektionen 1–10 **kombinieren** kannst.',
    start: { html: '<!-- Boss-Aufgabe: Plane erst, dann baue. -->\n', css: '' },
    meilensteine: [
      { id: 'b1', titel: 'Solides Fundament', text: 'Vollständiger Kopf (charset, viewport, description, title) und semantische Grundstruktur: header mit nav, genau ein main, footer.',
        checks: [
          { typ: 'element', sel: 'head meta[name="viewport"]', label: 'Viewport' },
          { typ: 'element', sel: 'head meta[name="description"]', label: 'Beschreibung' },
          { typ: 'element', sel: 'header nav a', min: 3, label: '`<header>` mit `<nav>` (mind. 3 Links)' },
          { typ: 'element', sel: 'main', min: 1, max: 1, label: 'Genau ein `<main>`' },
          { typ: 'element', sel: 'footer', label: '`<footer>`' },
        ] },
      { id: 'b2', titel: 'Programm', text: 'Mindestens drei Programmpunkte als eigenständige Inhalte (jeweils mit eigener Überschrift), dazu ein Zeitplan als Tabelle mit Überschrift, Kopf- und mindestens drei Datenzeilen.',
        checks: [
          { typ: 'element', sel: 'main article', min: 3, label: 'Mindestens drei `<article>`' },
          { typ: 'element', sel: 'main article h2, main article h3', min: 3, label: 'Jeder Programmpunkt hat eine Überschrift' },
          { typ: 'element', sel: 'table caption', label: 'Tabelle mit `<caption>`' },
          { typ: 'element', sel: 'table tbody tr', min: 3, label: 'Mindestens drei Zeilen im Zeitplan' },
        ] },
      { id: 'b3', titel: 'Anmeldung', text: 'Ein Formular mit Name, E-Mail, einer Auswahl des Workshops (Auswahlliste) und einer Gruppe von **Radio-Buttons** für das Erfahrungslevel. Alle Felder beschriftet.',
        checks: [
          { typ: 'element', sel: 'form input[type="email"][required]', label: 'Pflicht-E-Mail-Feld' },
          { typ: 'element', sel: 'form select option', min: 2, label: 'Auswahlliste mit Optionen' },
          { typ: 'element', sel: 'form input[type="radio"][name]', min: 2, label: 'Mindestens zwei Radio-Buttons mit `name`' },
          { typ: 'element', sel: 'form label', min: 4, label: 'Mindestens vier Labels' },
        ] },
      { id: 'b4', titel: 'Medien und Links', text: 'Ein Bild mit aussagekräftigem alt-Text und ein externer Link, der sicher in einem neuen Tab öffnet. Keine Fehler im HTML.',
        checks: [
          { typ: 'attr', sel: 'img', attr: 'alt', wert: '\\S{3,}', label: 'Bild mit alt-Text' },
          { typ: 'element', sel: 'a[target="_blank"][rel~="noopener"]', label: 'Externer Link mit `target="_blank"` und `rel="noopener"`' },
          { typ: 'lintFrei', datei: 'html', label: 'Fehlerfreies HTML' },
        ] },
    ],
    abschluss: 'Boss besiegt! Du kannst HTML-Themen selbstständig kombinieren. Phase 2 wartet.',
  },

  // ───────────── Phase 2
  {
    id: 'sonnensystem', phase: 2, titel: 'Sonnensystem reparieren und erweitern',
    kurz: 'Repariere ein fehlerhaftes Sonnensystem und erweitere es um Erdbahn, Mond und Sternenhimmel.',
    beschreibung: 'Im Startcode steckt ein Sonnensystem – mit **vier Fehlern** und ohne Mond. Repariere es und erweitere es Meilenstein für Meilenstein.\n\nPositionierung (Lektion 16), Flexbox (Lektion 17), Verläufe und Schatten (Lektion 19) und `::before` (Lektion 20) hast du jetzt gelernt. Nur Animationen kommen erst in Lektion 22 – die Hinweise der Meilensteine helfen dir hier weiter.',
    eigenerCode: 'Hast du schon einmal ein eigenes Sonnensystem gebaut? Dann kannst du stattdessen **deinen eigenen Code** verwenden: Kopiere dein HTML in den Reiter index.html und dein CSS in style.css. Die Prüfungen erwarten die Klassen `.weltall`, `.sonne`, `.erdbahn`, `.erde`, `.mondbahn` und `.mond` – benenne deine Klassen bei Bedarf um.',
    start: {
      html: `<div class="weltall">
  <div class="sonne"></div>
  <div class="erdbahn">
    <div class="erde"></div>
  </div>
</div>`,
      css: `/* Sonnensystem – enthält vier Fehler */
body {
  margin: 0;
  background: #05070f;
}

.weltall {
  position: relative;
  height: 100vh;
  display: flex;
  justify-content: center;
}

.sonne {
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, #fff6b0, #ffb300);
  box-shadow: 0 0 40px rgba(255, 179, 0, 0.8);
}

.erdbahn {
  position: absolute;
  width: 320px;
  height: 320px;
  border: 1px rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  animation: umlauf 12s linear infinite;
}

.erde {
  position: absolute;
  top: -14px;
  left: 146px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #7dd3fc, #1d4ed8);
}

@keyframes umlauff {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
`,
    },
    meilensteine: [
      { id: 's1', titel: 'Die Sonne in die Mitte', text: 'Die Sonne steht horizontal, aber nicht vertikal in der Mitte. Zentriere sie in beide Richtungen.',
        checks: [
          { typ: 'css', sel: '.weltall', prop: 'display', wert: 'flex|grid', label: '`.weltall` nutzt Flexbox (oder Grid)' },
          { typ: 'css', sel: '.weltall', prop: 'align-items', wert: 'center', label: '`.weltall`: vertikal zentriert (`align-items`)' },
          { typ: 'css', sel: '.weltall', prop: 'justify-content', wert: 'center', label: '`.weltall`: horizontal zentriert' },
        ],
        hinweise: ['Lektion 17: Bei Flexbox zentriert `justify-content` entlang der Hauptachse und `align-items` entlang der Querachse.'] },
      { id: 's2', titel: 'Eine runde, leuchtende Sonne', text: 'Die Sonne ist eckig. Mach sie rund – das Leuchten ist schon da.',
        checks: [
          { typ: 'css', sel: '.sonne', prop: 'border-top-left-radius', wert: '50%', label: '`.sonne` ist rund (`border-radius: 50%`)' },
          { typ: 'css', sel: '.sonne', prop: 'box-shadow', label: '`.sonne` leuchtet (`box-shadow`)' },
        ],
        hinweise: ['Lektion 13: `border-radius`.'] },
      { id: 's3', titel: 'Sichtbare Erdbahn', text: 'Die Erdbahn ist unsichtbar. Finde heraus, warum, und mach sie als feine Linie sichtbar.',
        checks: [
          { typ: 'css', sel: '.erdbahn', prop: 'border-top-style', wert: 'solid|dashed|dotted', label: '`.erdbahn` hat einen Rahmenstil' },
          { typ: 'css', sel: '.erdbahn', prop: 'border-top-left-radius', wert: '50%', label: '`.erdbahn` ist rund' },
        ],
        hinweise: ['Ein Rahmen braucht Breite, **Stil** und Farbe (Lektion 13).'] },
      { id: 's4', titel: 'Die Erde kreist', text: 'Die Animation ist eingetragen, aber die Erde bewegt sich nicht. Ein Name stimmt nicht.',
        checks: [
          { typ: 'keyframes', label: 'Es gibt eine `@keyframes`-Animation' },
          { typ: 'animation', sel: '.erdbahn', label: '`.erdbahn` nutzt eine Animation, deren `@keyframes` existiert' },
        ],
        hinweise: ['Vergleiche den Namen bei `animation:` mit dem Namen hinter `@keyframes` – Buchstabe für Buchstabe.'] },
      { id: 's5', titel: 'Ein Mond für die Erde', text: 'Ergänze im HTML eine Mondbahn **in** der Erde und darin einen Mond. Die Mondbahn kreist schneller als die Erdbahn.',
        checks: [
          { typ: 'element', sel: '.erde > .mondbahn > .mond', label: 'HTML: `.erde > .mondbahn > .mond`' },
          { typ: 'css', sel: '.erde', prop: 'position', wert: 'absolute|relative', label: '`.erde` ist Bezugspunkt (position)' },
          { typ: 'css', sel: '.mondbahn', prop: 'position', wert: 'absolute', label: '`.mondbahn` ist absolut positioniert' },
          { typ: 'css', sel: '.mond', prop: 'border-top-left-radius', wert: '50%', label: '`.mond` ist rund' },
          { typ: 'animation', sel: '.mondbahn', label: '`.mondbahn` dreht sich (Animation mit existierenden `@keyframes`)' },
        ],
        hinweise: ['Verschachtelung (Lektion 6): Der Mond bewegt sich mit der Erde, weil er in ihr steckt.', 'Du kannst dieselben `@keyframes` wiederverwenden – nur mit kürzerer Dauer.', 'Tipp für die Position: Die Mondbahn ist größer als die Erde und wird mit negativen `top`/`left`-Werten um sie herum zentriert.'] },
      { id: 's6', titel: 'Sternenhimmel', text: 'Gib dem Weltall mit einem Pseudoelement `::before` einen Sternenhimmel (z. B. mit mehreren `radial-gradient` oder `box-shadow`-Punkten).',
        checks: [
          { typ: 'css', selRe: '\\.weltall::?before', prop: 'content', label: '`.weltall::before` mit `content`' },
          { typ: 'css', selRe: '\\.weltall::?before', prop: ['background-image', 'box-shadow'], label: '`.weltall::before` zeichnet Sterne (Hintergrund oder Schatten)' },
        ],
        hinweise: ['Ein Pseudoelement braucht immer `content: ""`, sonst erscheint es nicht.', 'Mehrere Sterne: `background-image: radial-gradient(...), radial-gradient(...);` mit `background-size`.'] },
    ],
    abschluss: 'Dein Sonnensystem läuft – mit kreisender Erde und Mond. Genau diese Techniken vertiefen die Lektionen 16–22.',
  },
  {
    id: 'boss-2', phase: 2, boss: true, geplant: true, titel: 'Boss: Responsive Produktseite',
    kurz: 'Eine Produktseite, die auf Handy, Tablet und Desktop gut aussieht – mit Grid, Flexbox, Media Queries und Animation.',
    beschreibung: 'Gestalte eine Produktseite für ein ausgedachtes Produkt ohne Vorlage. Sie kombiniert Box-Modell, Flexbox, Grid, Media Queries, Hover-Effekte und eine dezente Animation.',
    ziele: ['Einspaltig auf dem Handy, mehrspaltig am Desktop', 'Navigation mit Flexbox, Produktraster mit Grid', 'Gut lesbare Typografie und ausreichender Kontrast', 'Hover- und Fokus-Zustände für alle Buttons', 'Keine horizontale Scrollleiste bei 375px Breite'],
  },

  // ───────────── Phase 3–6 (geplant)
  {
    id: 'aufgabenliste', phase: 3, geplant: true, titel: 'Interaktive Aufgabenliste',
    kurz: 'Aufgaben hinzufügen, abhaken, filtern und löschen – deine erste echte JavaScript-Anwendung.',
    beschreibung: 'Du baust eine Aufgabenliste mit HTML, CSS und JavaScript: Eingabe, Liste, Filter. Der Zustand liegt in einem Array von Objekten und wird bei jeder Änderung neu gezeichnet.',
    ziele: ['Aufgaben über ein Formular hinzufügen (leere Eingaben werden abgelehnt)', 'Aufgaben als erledigt markieren und löschen', 'Filter: Alle / Offen / Erledigt', 'Anzeige der Anzahl offener Aufgaben', 'Saubere Trennung von Zustand und Darstellung'],
  },
  {
    id: 'boss-3', phase: 3, boss: true, geplant: true, titel: 'Boss: Quiz-App',
    kurz: 'Ein Quiz mit Fragen aus einem Array, Punktestand, Auswertung und Neustart.',
    beschreibung: 'Ohne Vorlage: Fragen aus Daten laden, Antworten prüfen, Rückmeldung geben, Ergebnis anzeigen. Kombiniert Arrays, Objekte, Funktionen, Ereignisse und DOM-Manipulation.',
    ziele: ['Fragen als Array von Objekten', 'Antwort prüfen mit Rückmeldung und Erklärung', 'Punktestand und Fortschrittsanzeige', 'Ergebnisseite mit Neustart'],
  },
  {
    id: 'dashboard', phase: 4, geplant: true, titel: 'Dashboard mit mehreren Ansichten',
    kurz: 'Ein kleines Dashboard mit Navigation, mehreren Ansichten, lokaler Speicherung und Daten aus einer API.',
    beschreibung: 'Du baust eine Single-Page-Anwendung mit mindestens drei Ansichten, wiederverwendbaren Komponenten, lokaler Speicherung und einem API-Aufruf mit Lade- und Fehlerzustand.',
    ziele: ['Drei Ansichten mit Hash-Navigation', 'Komponenten für Karten und Listen', 'Einstellungen im localStorage', 'Daten von einer freien API mit Lade- und Fehleranzeige', 'Tastaturbedienbar und responsiv'],
  },
  {
    id: 'boss-4', phase: 4, boss: true, geplant: true, titel: 'Boss: Daten-Dashboard mit Tests',
    kurz: 'Ein Dashboard, das Daten lädt, filtert und darstellt – mit eigenen Tests für die Logik.',
    beschreibung: 'Kombiniert Module, asynchronen Code, Fehlerbehandlung, Barrierefreiheit und automatisierte Tests.',
    ziele: ['Logik in testbaren Funktionen', 'Mindestens fünf automatisierte Tests', 'Robuste Fehlerbehandlung', 'Lighthouse-Barrierefreiheit über 90'],
  },
  {
    id: 'backend-app', phase: 5, geplant: true, titel: 'Notiz-App mit eigenem Backend',
    kurz: 'Eine App, die Notizen über ein eigenes Node.js-Backend in einer SQLite-Datenbank speichert und wieder abruft.',
    beschreibung: 'Du entwickelst Frontend und Backend: Endpunkte für alle CRUD-Operationen, Prüfung der Eingaben auf dem Server, saubere Statuscodes und verständliche Fehlermeldungen im Frontend. Alles läuft lokal und kostenlos.',
    ziele: ['REST-Endpunkte für Notizen (GET, POST, PATCH, DELETE)', 'Speicherung in SQLite', 'Eingabeprüfung auf dem Server', 'Korrekte Statuscodes und Fehlerbehandlung im Frontend', 'Keine Geheimnisse im Frontend-Code'],
  },
  {
    id: 'boss-5', phase: 5, boss: true, geplant: true, titel: 'Boss: API mit Anmeldung',
    kurz: 'Erweitere die Notiz-App um Benutzerkonten: Jeder sieht nur seine eigenen Notizen.',
    beschreibung: 'Kombiniert Authentifizierung, Autorisierung, sichere Passwortspeicherung, Umgebungsvariablen und Datenschutz.',
    ziele: ['Registrierung und Anmeldung', 'Passwörter nur gehasht', 'Autorisierung pro Notiz', 'Datenschutz-Check der gespeicherten Daten'],
  },
  {
    id: 'abschlussprojekt', phase: 6, geplant: true, titel: 'Vollständige Webanwendung',
    kurz: 'Planen, entwickeln, testen und dokumentieren – eine kleine Anwendung von der Anforderung bis zum Release.',
    beschreibung: 'Du durchläufst den kompletten Prozess: Anforderungen und Akzeptanzkriterien, Priorisierung (ANAP-Schema), Aufteilung in Aufgaben, Umsetzung mit Git-Branches, Tests, Review, Release-Plan und Dokumentation.',
    ziele: ['Anforderungen als User Stories mit Akzeptanzkriterien', 'Priorisiertes Backlog', 'Versionierung mit Git und GitHub', 'Automatisierte Tests und Regressionstests', 'README mit Start-Anleitung', 'Release-Checkliste und Rollback-Plan'],
  },
  {
    id: 'boss-6', phase: 6, boss: true, geplant: true, titel: 'Boss: Der Fehler nach dem Release',
    kurz: 'Nach einem Update werden Belohnungen falsch vergeben. Reproduzieren, eingrenzen, zurückrollen, beheben, absichern.',
    beschreibung: 'Ein realistisches Szenario aus dem Alltag eines Software-Teams: Du bekommst eine Anwendung mit Logs, Git-Historie und einem gemeldeten Fehler. Ziel ist ein strukturiertes Vorgehen vom ersten Hinweis bis zum abgesicherten Fix.',
    ziele: ['Fehler reproduzieren und dokumentieren', 'Ursache mit Logs und Git-Historie eingrenzen', 'Rollback-Entscheidung begründen', 'Fix mit Regressionstest', 'Kommunikation an Nutzer und Geschäftsführung formulieren'],
  },
]);
