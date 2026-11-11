/* Code-Labor-Seite
   #/labor        – freies Labor mit Beispielen (HTML, CSS, JS)
   #/labor/l03    – Labor mit Aufgabe aus Lektion 3 (Aufgabe, Prüfung und Hilfe neben dem Editor) */
(function () {
  const CA = globalThis.CA;
  const { h, md, inline } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);

  const BEISPIELE = [
    { name: 'Leere HTML-Seite', files: { html: '<!doctype html>\n<html lang="de">\n<head>\n  <meta charset="utf-8">\n  <title>Meine Seite</title>\n</head>\n<body>\n  <h1>Hallo!</h1>\n</body>\n</html>', css: '', js: '' }, filesEN: { html: '<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>My page</title>\n</head>\n<body>\n  <h1>Hello!</h1>\n</body>\n</html>', css: '', js: '' } },
    { name: 'Karte mit Flexbox', files: { html: '<div class="karte">\n  <div class="bild"></div>\n  <div class="text">\n    <h2>Titel</h2>\n    <p>Ein kurzer Beschreibungstext.</p>\n  </div>\n</div>', css: 'body {\n  font-family: system-ui, sans-serif;\n  background: #f1f5f9;\n  padding: 40px;\n}\n\n.karte {\n  display: flex;\n  gap: 16px;\n  background: white;\n  padding: 16px;\n  border-radius: 12px;\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);\n  max-width: 420px;\n}\n\n.bild {\n  width: 80px;\n  height: 80px;\n  border-radius: 8px;\n  background: #2dd4bf;\n}', js: '' } },
    { name: 'Mini-Sonnensystem (Animation)', files: { html: '<div class="weltall">\n  <div class="sonne"></div>\n  <div class="bahn">\n    <div class="erde"></div>\n  </div>\n</div>', css: 'body {\n  margin: 0;\n  background: #0b1020;\n}\n\n.weltall {\n  position: relative;\n  height: 100vh;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}\n\n.sonne {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  background: orange;\n  box-shadow: 0 0 40px orange;\n}\n\n.bahn {\n  position: absolute;\n  width: 260px;\n  height: 260px;\n  border: 1px dashed rgba(255, 255, 255, 0.2);\n  border-radius: 50%;\n  animation: kreisen 8s linear infinite;\n}\n\n.erde {\n  position: absolute;\n  top: -12px;\n  left: 118px;\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  background: dodgerblue;\n}\n\n@keyframes kreisen {\n  from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }\n}', js: '' } },
    { name: 'Erster JavaScript-Test (Konsole)', files: { html: '<button id="knopf">Klick mich</button>\n<p id="ausgabe">Noch nicht geklickt.</p>', css: 'body { font-family: system-ui, sans-serif; padding: 24px; }', js: '// Diese Zeile erscheint unten in der Konsole\nconsole.log("Das Skript läuft!");\n\nconst knopf = document.querySelector("#knopf");\nconst ausgabe = document.querySelector("#ausgabe");\nlet zaehler = 0;\n\nfunction klick() {\n  zaehler = zaehler + 1;\n  ausgabe.textContent = "Geklickt: " + zaehler + " Mal";\n  console.log("Klick Nummer", zaehler);\n}\n\nknopf.addEventListener("click", klick);' }, filesEN: { html: '<button id="knopf">Click me</button>\n<p id="ausgabe">Not clicked yet.</p>', css: 'body { font-family: system-ui, sans-serif; padding: 24px; }', js: '// This line appears in the console below\nconsole.log("The script is running!");\n\nconst button = document.querySelector("#knopf");\nconst output = document.querySelector("#ausgabe");\nlet counter = 0;\n\nfunction click() {\n  counter = counter + 1;\n  output.textContent = "Clicked: " + counter + " times";\n  console.log("Click number", counter);\n}\n\nbutton.addEventListener("click", click);' } },
    { name: 'Fehlersuche: Was ist hier kaputt?', files: { html: '<h1>Fehlersuche</h1>\n<p>Dieser Absatz wird nie geschlossen.\n<img src="https://placehold.co/200x100">\n<div class="box">\n  <p>Text</p>\n', css: '.box {\n  colr: red;\n  padding 20px;\n  margin: 10 px;\n', js: '' }, filesEN: { html: '<h1>Debugging</h1>\n<p>This paragraph is never closed.\n<img src="https://placehold.co/200x100">\n<div class="box">\n  <p>Text</p>\n', css: '.box {\n  colr: red;\n  padding 20px;\n  margin: 10 px;\n', js: '' } },
  ];

  const PY_BEISPIELE = [
    { name: 'Hallo, Python', files: { py: '# Kommentare beginnen mit #\nprint("Hallo, Python!")\nprint("2 + 3 =", 2 + 3)\n' }, filesEN: { py: '# Comments start with #\nprint("Hello, Python!")\nprint("2 + 3 =", 2 + 3)\n' } },
    { name: 'Eingabe mit input()', files: { py: 'name = input("Wie heißt du? ")\nalter = int(input("Wie alt bist du? "))\nprint(f"Hallo {name}! In 10 Jahren bist du {alter + 10}.")\n' }, stdin: 'Alex\n17', filesEN: { py: 'name = input("What is your name? ")\nage = int(input("How old are you? "))\nprint(f"Hello {name}! In 10 years you will be {age + 10}.")\n' } },
    { name: 'Schleife und Bedingung', files: { py: 'for zahl in range(1, 11):\n    if zahl % 2 == 0:\n        print(zahl, "ist gerade")\n    else:\n        print(zahl, "ist ungerade")\n' }, filesEN: { py: 'for number in range(1, 11):\n    if number % 2 == 0:\n        print(number, "is even")\n    else:\n        print(number, "is odd")\n' } },
    { name: 'Eigene Funktion', files: { py: 'def quadrat(x):\n    return x * x\n\nfor i in range(1, 6):\n    print(i, "→", quadrat(i))\n' }, filesEN: { py: 'def square(x):\n    return x * x\n\nfor i in range(1, 6):\n    print(i, "→", square(i))\n' } },
    { name: 'Fehlersuche: Was ist hier kaputt?', files: { py: 'punkte = 85\nif punkte >= 50\n    print("bestanden")\nprint("Ergebnis: " + punkte)\n' }, filesEN: { py: 'points = 85\nif points >= 50\n    print("passed")\nprint("Result: " + points)\n' } },
  ];

  const SQL_BEISPIELE = [
    { name: 'Alle Spiele', datenbank: 'spieleshop', files: { sql: '-- Kommentare beginnen mit zwei Bindestrichen\nSELECT * FROM spiele;\n' }, filesEN: { sql: '-- Comments start with two hyphens\nSELECT * FROM games;\n' } },
    { name: 'Filtern und sortieren', datenbank: 'spieleshop', files: { sql: 'SELECT titel, genre, preis\nFROM spiele\nWHERE preis < 30\nORDER BY preis DESC;\n' }, filesEN: { sql: 'SELECT title, genre, price\nFROM games\nWHERE price < 30\nORDER BY price DESC;\n' } },
    { name: 'Zählen und gruppieren', datenbank: 'spieleshop', files: { sql: 'SELECT genre, COUNT(*) AS anzahl, ROUND(AVG(preis), 2) AS durchschnittspreis\nFROM spiele\nGROUP BY genre\nORDER BY anzahl DESC;\n' }, filesEN: { sql: 'SELECT genre, COUNT(*) AS games, ROUND(AVG(price), 2) AS avg_price\nFROM games\nGROUP BY genre\nORDER BY games DESC;\n' } },
    { name: 'Tabellen verknüpfen (JOIN)', datenbank: 'spieleshop', files: { sql: 'SELECT kunden.name, spiele.titel, bestellungen.datum\nFROM bestellungen\nJOIN kunden ON kunden.id = bestellungen.kunde_id\nJOIN spiele ON spiele.id = bestellungen.spiel_id\nORDER BY bestellungen.datum;\n' }, filesEN: { sql: 'SELECT customers.name, games.title, orders.order_date\nFROM orders\nJOIN customers ON customers.id = orders.customer_id\nJOIN games ON games.id = orders.game_id\nORDER BY orders.order_date;\n' } },
    { name: 'Fehlersuche: Was ist hier kaputt?', datenbank: 'spieleshop', files: { sql: 'SELECT titel preis\nFROM spiele\nWHERE genre = Sport;\n' }, filesEN: { sql: 'SELECT title price\nFROM games\nWHERE genre = Sports;\n' } },
  ];

  const CPP_BEISPIELE = [
    { name: 'Hallo, C++', files: { cpp: '#include <iostream>\n\nint main() {\n    // Kommentare beginnen mit //\n    std::cout << "Hallo, C++!" << std::endl;\n    std::cout << "2 + 3 = " << 2 + 3 << std::endl;\n    return 0;\n}\n' }, filesEN: { cpp: '#include <iostream>\n\nint main() {\n    // Comments start with //\n    std::cout << "Hello, C++!" << std::endl;\n    std::cout << "2 + 3 = " << 2 + 3 << std::endl;\n    return 0;\n}\n' } },
    { name: 'Eingabe mit cin', files: { cpp: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    int alter;\n    std::cout << "Wie heißt du? ";\n    std::cin >> name;\n    std::cout << "Wie alt bist du? ";\n    std::cin >> alter;\n    std::cout << "Hallo " << name << "! In 10 Jahren bist du " << alter + 10 << "." << std::endl;\n    return 0;\n}\n' }, stdin: 'Alex\n17', filesEN: { cpp: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    int age;\n    std::cout << "What is your name? ";\n    std::cin >> name;\n    std::cout << "How old are you? ";\n    std::cin >> age;\n    std::cout << "Hello " << name << "! In 10 years you will be " << age + 10 << "." << std::endl;\n    return 0;\n}\n' } },
    { name: 'Schleife und Bedingung', files: { cpp: '#include <iostream>\n\nint main() {\n    for (int zahl = 1; zahl <= 10; zahl++) {\n        if (zahl % 2 == 0) {\n            std::cout << zahl << " ist gerade" << std::endl;\n        } else {\n            std::cout << zahl << " ist ungerade" << std::endl;\n        }\n    }\n    return 0;\n}\n' }, filesEN: { cpp: '#include <iostream>\n\nint main() {\n    for (int number = 1; number <= 10; number++) {\n        if (number % 2 == 0) {\n            std::cout << number << " is even" << std::endl;\n        } else {\n            std::cout << number << " is odd" << std::endl;\n        }\n    }\n    return 0;\n}\n' } },
    { name: 'Vektor und Funktion', files: { cpp: '#include <iostream>\n#include <vector>\n\nint summe(const std::vector<int>& zahlen) {\n    int s = 0;\n    for (int z : zahlen) {\n        s += z;\n    }\n    return s;\n}\n\nint main() {\n    std::vector<int> punkte = {12, 7, 20, 3};\n    std::cout << "Summe: " << summe(punkte) << std::endl;\n    return 0;\n}\n' }, filesEN: { cpp: '#include <iostream>\n#include <vector>\n\nint sum(const std::vector<int>& numbers) {\n    int s = 0;\n    for (int n : numbers) {\n        s += n;\n    }\n    return s;\n}\n\nint main() {\n    std::vector<int> points = {12, 7, 20, 3};\n    std::cout << "Sum: " << sum(points) << std::endl;\n    return 0;\n}\n' } },
    { name: 'Fehlersuche: Was ist hier kaputt?', files: { cpp: '#include <iostream>\n\nint main() {\n    int punkte = 85\n    if (punkte >= 50) {\n        cout << "bestanden" << std::endl;\n    }\n    return 0;\n}\n' }, filesEN: { cpp: '#include <iostream>\n\nint main() {\n    int points = 85\n    if (points >= 50) {\n        cout << "passed" << std::endl;\n    }\n    return 0;\n}\n' } },
  ];

  // Beispiele in der eingestellten Sprache: filesEN ersetzt auf Englisch files (CA.inhalt.sprachVariante)
  const lokal = (liste) => liste.map((b) => CA.inhalt.sprachVariante(b));

  // Umschalter zwischen Web-, Python-, SQL- und C++-Labor
  function laborWechsel(aktiv) {
    return h('div', { class: 'row', style: 'margin-bottom:12px' },
      h('a', { class: 'chip' + (aktiv === 'web' ? ' on' : ''), href: '#/labor' }, t('Web: HTML, CSS, JavaScript')),
      h('a', { class: 'chip' + (aktiv === 'python' ? ' on' : ''), href: '#/labor/python' }, 'Python'),
      h('a', { class: 'chip' + (aktiv === 'sql' ? ' on' : ''), href: '#/labor/sql' }, 'SQL'),
      h('a', { class: 'chip' + (aktiv === 'cpp' ? ' on' : ''), href: '#/labor/cpp' }, 'C++'));
  }

  const LABOR_INFO = {
    web: 'Dein Experimentierfeld für HTML, CSS und JavaScript. Die Vorschau aktualisiert sich beim Tippen (bei JavaScript nur über „Ausführen", damit kein halbfertiger Code ungewollt läuft). Dein Code wird automatisch gespeichert.',
    python: 'Dein Experimentierfeld für Python. Klicke auf „Ausführen" (Strg+Enter), um dein Programm zu starten. Was dein Programm mit input() einlesen soll, trägst du rechts unten ein – eine Zeile pro Aufruf. Python läuft abgeschirmt im Browser; beim ersten Start wird es einmalig aus dem Internet geladen.',
    sql: 'Dein Experimentierfeld für SQL. Deine Abfragen laufen auf einer Beispieldatenbank – mit „Datenbank ansehen" siehst du alle Tabellen. Jeder Lauf startet mit einer frischen Kopie, du kannst also nichts kaputt machen. SQLite läuft abgeschirmt im Browser und wird beim ersten Start einmalig geladen.',
    cpp: 'Dein Experimentierfeld für C++. Mit „Ausführen" (Strg+Enter) wird dein Programm von einem echten Clang-Compiler übersetzt und gestartet. Was dein Programm mit std::cin einlesen soll, trägst du rechts unten ein – eine Zeile pro Eingabe. Der Compiler läuft abgeschirmt im Browser; beim ersten Start wird er einmalig geladen (etwa 22 MB).',
  };

  CA.views.labor = function (main, params) {
    const app = CA.app;
    main.classList.add('wide');
    const art = params[0] === 'python' || params[0] === 'sql' || params[0] === 'cpp' ? params[0] : 'web';
    const istPython = art === 'python';
    const lesson = params[0] && art === 'web' ? CA.inhalt.lektion(params[0]) : null;
    if (params[0] && art === 'web' && (!lesson || !lesson.voll)) return CA.views.notfound(main);

    if (!lesson) {
      main.appendChild(h('div', { class: 'page-head' }, h('h1', null, t(istPython ? 'Python-Labor' : art === 'sql' ? 'SQL-Labor' : art === 'cpp' ? 'C++-Labor' : 'Code-Labor')),
        h('p', null, t(LABOR_INFO[art]))));
      main.appendChild(laborWechsel(art));
      const host = h('div');
      main.appendChild(host);
      const lab = istPython
        ? CA.lab.createLab(host, { key: 'frei-python', tabs: ['py'], start: lokal(PY_BEISPIELE)[0].files, beispiele: lokal(PY_BEISPIELE), tall: true })
        : art === 'sql'
          ? CA.lab.createLab(host, { key: 'frei-sql', tabs: ['sql'], start: lokal(SQL_BEISPIELE)[0].files, beispiele: lokal(SQL_BEISPIELE), datenbankWahl: true, tall: true })
          : art === 'cpp'
          ? CA.lab.createLab(host, { key: 'frei-cpp', tabs: ['cpp'], start: lokal(CPP_BEISPIELE)[0].files, beispiele: lokal(CPP_BEISPIELE), tall: true })
          : CA.lab.createLab(host, { key: 'frei', tabs: ['html', 'css', 'js'], start: lokal(BEISPIELE)[0].files, beispiele: lokal(BEISPIELE), tall: true });
      if (app.pendingLab) {
        const p = app.pendingLab;
        app.pendingLab = null;
        lab.setFiles(Object.assign({ html: '', css: '', js: '', py: '', sql: '', cpp: '' }, p.files), t('Vor „{name}"', { name: t(p.name) }));
        if (p.datenbank) lab.setDatenbank(p.datenbank);
        app.toast(t('„{name}" ins Labor geladen. Dein vorheriger Stand liegt unter „Versionen".', { name: t(p.name) }));
      }
      main.appendChild(h('div', { class: 'row', style: 'margin-top:12px' },
        h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
          const f = lab.getFiles();
          const titel = prompt(t('Titel für diesen Eintrag in deiner Wissenssammlung:'), t('Mein Code-Experiment'));
          if (!titel) return;
          if (istPython) app.saveKnowledge({ typ: 'loesung', titel, inhalt: t('Aus dem Python-Labor'), code: f.py, sprache: 'py' });
          else if (art === 'sql') app.saveKnowledge({ typ: 'loesung', titel, inhalt: t('Aus dem SQL-Labor'), code: f.sql, sprache: 'sql' });
          else if (art === 'cpp') app.saveKnowledge({ typ: 'loesung', titel, inhalt: t('Aus dem C++-Labor'), code: f.cpp, sprache: 'cpp' });
          else app.saveKnowledge({ typ: 'loesung', titel, inhalt: t('Aus dem Code-Labor'), code: [f.html && '<!-- HTML -->\n' + f.html, f.css && '/* CSS */\n' + f.css, f.js && '// JavaScript\n' + f.js].filter(Boolean).join('\n\n'), sprache: 'html' });
        } }, t('In Wissenssammlung speichern')),
        h('span', { class: 'tiny' }, t('Tastatur: Strg+Enter = Ausführen · Tab = Einrücken · Esc, dann Tab = Editor verlassen'))));
      return () => lab.destroy();
    }

    // Labor mit Aufgabe
    const store = app.store;
    const ls = store.lesson(lesson.id);
    const a = lesson.aufgabe;
    const name = CA.inhalt.name(lesson);
    const istPy = (a.dateien || []).includes('py');
    const istSql = (a.dateien || []).includes('sql');
    const istCpp = (a.dateien || []).includes('cpp');
    store.state.einstellungen.track = lesson.track;
    document.getElementById('crumb').innerHTML = '<b>' + CA.util.esc(t('Code-Labor')) + '</b> · ' + name + ': ' + CA.util.esc(a.titel);
    const page = h('div', { class: 'lab-page' });
    const panel = h('div', { class: 'card task-panel' });
    const labHost = h('div');
    page.append(panel, labHost);
    main.appendChild(page);

    const lab = CA.lab.createLab(labHost, {
      key: 'lektion:' + lesson.id,
      tabs: a.dateien || ['html', 'css'],
      start: a.start,
      stdin: CA.inhalt.sprachVariante(a).stdin,
      datenbank: lesson.datenbank,
      tall: true,
      beispiele: [{ name: 'Startcode der Aufgabe', files: a.start }],
    });

    const checkHost = h('div');
    function renderChecks(results) {
      checkHost.innerHTML = '';
      checkHost.appendChild(CA.ui.checkList(a.checks.map((c) => c.label), results));
    }
    const last = ls.letztePruefung;
    renderChecks(last ? last.map((ok) => ({ ok })) : null);
    const resultNote = h('div');
    const doneBox = h('div');

    function renderDone() {
      doneBox.innerHTML = '';
      if (ls.checkBestanden || ls.loesung) {
        doneBox.appendChild(h('div', { class: 'row', style: 'margin-top:10px' },
          h('a', { class: 'btn btn-primary', href: '#/lektion/' + lesson.id + '/test' }, t('Aufgabe abschließen → Wissenstest')),
          h('button', { class: 'btn btn-s', type: 'button', onclick: () => {
            const f = lab.getFiles();
            app.saveKnowledge({ typ: 'loesung', titel: t('Meine Lösung') + ': ' + a.titel, inhalt: name + ' – ' + lesson.titel,
              code: istPy ? f.py : istSql ? f.sql : istCpp ? f.cpp : [f.html && f.html, f.css && '/* CSS */\n' + f.css].filter(Boolean).join('\n\n'), sprache: istPy ? 'py' : istSql ? 'sql' : istCpp ? 'cpp' : 'html', tags: [name] });
          } }, t('Als beste Lösung merken'))));
      }
    }

    panel.append(
      h('div', { class: 'eyebrow' }, name + ' · ' + t('Aufgabe')),
      h('h2', null, a.titel),
      h('div', { class: 'small', html: md(a.text) }),
      h('h4', null, t('Anforderungen')),
      h('ul', { class: 'small' }, a.anforderungen.map((r) => h('li', { html: inline(r) }))),
      h('h4', null, t('Erlaubt')),
      h('ul', { class: 'small' }, a.erlaubt.map((r) => h('li', { html: inline(r) }))),
      h('h4', null, t('Prüfkriterien')),
      checkHost,
      h('button', { class: 'btn btn-primary', type: 'button', style: 'margin-top:6px', onclick: async (e) => {
        const btn = e.currentTarget;
        btn.disabled = true;
        btn.textContent = t(istPy || istCpp ? 'Prüfe (Programm läuft) …' : istSql ? 'Prüfe (Abfrage läuft) …' : 'Prüfe …');
        try {
          lab.run(true);
          const r = await CA.lessonTools.pruefen(lesson, lab.getFiles());
          renderChecks(r.results);
          resultNote.innerHTML = '';
          const offen = r.results.filter((x) => !x.ok).length;
          resultNote.appendChild(r.ok
            ? CA.ui.note('ok', 'Alle Prüfungen bestanden', istPy || istCpp
              ? 'Sehr gut! Probiere dein Programm ruhig noch mit anderen Eingaben aus. Danach geht es weiter zum Wissenstest.'
              : istSql
              ? 'Sehr gut! Schau dir die Ergebnistabelle noch einmal an: Passt jede Zeile zu deiner Bedingung? Danach geht es weiter zum Wissenstest.'
              : 'Sehr gut! Schau dir deine Vorschau noch einmal an: Sieht das Ergebnis so aus, wie du es erwartet hast? Danach geht es weiter zum Wissenstest.')
            : CA.ui.note('warn', t('{n} Punkt(e) noch offen', { n: offen }), 'Schau dir die offenen Punkte an und vergleiche sie mit deinem Code. Achte auch auf Fehler und Hinweise unter dem Editor. Wenn du festhängst: Die Hilfen unten verraten Schritt für Schritt mehr.'));
          help.render();
          renderDone();
        } finally {
          btn.disabled = false;
          btn.textContent = t('Lösung prüfen');
        }
      } }, t('Lösung prüfen')),
      resultNote,
      doneBox,
      h('h4', { style: 'margin-top:18px' }, t('Hilfe')),
    );
    const help = CA.ui.helpSystem(lesson, { onChange: renderDone });
    panel.appendChild(help.el);
    panel.appendChild(h('div', { style: 'margin-top:14px' }, h('a', { href: '#/lektion/' + lesson.id, class: 'small' }, t('← Zurück zur Lektion'))));
    renderDone();
    return () => lab.destroy();
  };

  CA.labBeispiele = BEISPIELE;
})();
