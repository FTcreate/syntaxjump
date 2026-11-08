/* Code-Labor: Editor + Dateiwechsel (HTML/CSS/JS) + Live-Vorschau + Fehlerausgabe + Versionen
   Python-Modus (tabs: ['py']): statt der Vorschau gibt es ein Ausgabe-Terminal und ein Feld für Eingaben;
   ausgeführt wird über CA.python (Pyodide in der Sandbox).
   C++-Modus (tabs: ['cpp']): wie Python mit Terminal und Eingabefeld; übersetzt und ausgeführt über CA.cpp (Clang in der Sandbox).
   SQL-Modus (tabs: ['sql']): Ergebnistabellen statt Vorschau; ausgeführt wird über CA.sql (SQLite in der Sandbox)
   auf einer frischen Kopie der Beispieldatenbank (opts.datenbank).
   Wird im Bereich "Code-Labor", in Lektionen und in Projekten verwendet.
   Der Code jedes Labors wird unter einem eigenen Schlüssel gespeichert (z. B. "lektion:l03"). */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});
  const { h, debounce, formatDateTime, clone } = CA.util;
  const t = (s, w) => CA.sprache.t(s, w);
  const LABELS = { html: 'index.html', css: 'style.css', js: 'script.js', py: 'main.py', sql: 'abfrage.sql', cpp: 'main.cpp' };
  const LEER = { html: '', css: '', js: '', py: '', sql: '', cpp: '' };
  const MAX_VERSIONS = 25;

  function createLab(container, opts) {
    const app = CA.app;
    const store = app.store;
    const tabs = opts.tabs || ['html', 'css'];
    const isPy = tabs.includes('py');
    const isSql = tabs.includes('sql');
    const isCpp = tabs.includes('cpp');
    const isTerm = isPy || isCpp;   // Programme mit Terminal und Eingabefeld
    const laufzeit = isPy ? CA.python : isCpp ? CA.cpp : isSql ? CA.sql : null;
    const start = Object.assign({}, LEER, opts.start);

    if (!store.state.labor[opts.key]) store.state.labor[opts.key] = { files: clone(start), versionen: [] };
    const slot = store.state.labor[opts.key];
    slot.files = Object.assign({}, LEER, slot.files);
    if (isTerm && slot.stdin == null) slot.stdin = opts.stdin || '';
    if (isSql) slot.db = opts.datenbank || slot.db || (CA.inhalt.datenbanken[0] || {}).id;
    let pyRows = [];
    let current = tabs[0];
    let consoleRows = [];
    let lintRows = [];
    let lastRun = null;
    const autoDefault = store.state.einstellungen.autoVorschau;
    let auto = autoDefault && !(slot.files.js || '').trim();

    // --- Aufbau -----------------------------------------------------------
    const tabBtns = tabs.map((tab) => h('button', { class: 'lab-tab', type: 'button', 'data-tab': tab, onclick: () => switchTab(tab) }, LABELS[tab]));
    const autoBox = h('input', { type: 'checkbox', checked: auto, onchange: (e) => { auto = e.target.checked; if (auto && !(slot.files.js || '').trim()) run(); } });
    const exampleSel = opts.beispiele && opts.beispiele.length
      ? h('select', { class: 'btn-s', style: 'width:auto;padding:4px 8px', 'aria-label': t('Beispiel laden'), onchange: (e) => { const b = opts.beispiele[e.target.value]; if (b) loadExample(b); e.target.value = ''; } },
        h('option', { value: '' }, t('Beispiel laden …')), opts.beispiele.map((b, i) => h('option', { value: i }, t(b.name))))
      : null;
    const verList = h('div', { class: 'ver-list hidden', role: 'menu' });
    const verBtn = h('button', { class: 'btn btn-s', type: 'button', 'aria-haspopup': 'true', onclick: (e) => { e.stopPropagation(); toggleVersions(); } }, t('Versionen ▾'));
    const bar = h('div', { class: 'lab-bar' },
      h('div', { class: 'lab-tabs', role: 'tablist' }, tabBtns),
      h('button', { class: 'btn btn-primary btn-s', type: 'button', title: t('Strg+Enter'), onclick: () => run(true) }, t('▶ Ausführen')),
      laufzeit ? null : h('label', { class: 'row small muted', style: 'gap:6px;cursor:pointer', title: t('Vorschau beim Tippen automatisch aktualisieren (nur HTML/CSS – JavaScript startet immer erst mit „Ausführen")') }, autoBox, 'Auto'),
      h('div', { class: 'spacer' }),
      exampleSel,
      h('button', { class: 'btn btn-s', type: 'button', onclick: copyCurrent }, t('Kopieren')),
      h('button', { class: 'btn btn-s', type: 'button', onclick: () => saveVersion('Manuell gesichert', true) }, t('Version sichern')),
      h('div', { class: 'ver-menu' }, verBtn, verList),
      h('button', { class: 'btn btn-s btn-ghost', type: 'button', onclick: resetCode }, t('Zurücksetzen')),
    );
    const editHost = h('div', { class: 'lab-edit' });
    const pyStatus = h('span', { class: 'py-status' });
    const pyTerm = h('pre', { class: 'py-term', 'aria-live': 'polite', 'aria-label': t('Ausgabe des Programms') });
    const eingabeWort = isCpp ? 'cin' : 'input()';
    const pyStdin = h('textarea', { class: 'py-stdin mono', rows: 3, spellcheck: 'false', placeholder: t('Eine Zeile pro {wort}-Eingabe, z. B.\nAnna\n25', { wort: eingabeWort }),
      'aria-label': t('Eingaben für {wort}, eine Zeile pro Eingabe', { wort: eingabeWort }), oninput: (e) => { slot.stdin = e.target.value; persist(); } });
    if (isTerm) pyStdin.value = slot.stdin || '';
    const sqlOut = h('div', { class: 'sql-out', 'aria-live': 'polite' });
    const dbWahl = isSql && opts.datenbankWahl && CA.inhalt.datenbanken.length > 1
      ? h('select', { class: 'btn-s', style: 'width:auto;padding:3px 6px', 'aria-label': t('Beispieldatenbank wählen'), onchange: (e) => { setDatenbank(e.target.value); zeigeDatenbank(); } },
        CA.inhalt.datenbanken.map((d) => h('option', { value: d.id, selected: d.id === slot.db }, d.titel)))
      : null;
    const dbName = h('span', { class: 'tiny' });
    const prevHost = isTerm
      ? h('div', { class: 'lab-prev py' },
        h('div', { class: 'lab-prev-head' }, h('span', null, t('Ausgabe')), h('span', { class: 'spacer' }), pyStatus),
        pyTerm,
        h('label', { class: 'py-stdin-wrap' }, h('span', { class: 'tiny' }, isCpp ? t('Eingaben für cin – eine Zeile pro Eingabe') : t('Eingaben für input() – eine Zeile pro Aufruf')), pyStdin))
      : isSql
      ? h('div', { class: 'lab-prev py sql' },
        h('div', { class: 'lab-prev-head' }, h('span', null, t('Ergebnis')), h('span', { class: 'spacer' }), pyStatus),
        sqlOut,
        h('div', { class: 'sql-fuss' }, dbWahl || dbName, h('span', { class: 'spacer' }),
          h('button', { class: 'btn btn-xs', type: 'button', title: t('Alle Tabellen der Beispieldatenbank mit Spalten und Inhalt anzeigen'), onclick: () => zeigeDatenbank() }, t('Datenbank ansehen'))))
      : h('div', { class: 'lab-prev' }, h('div', { class: 'lab-prev-head' }, h('span', null, t('Vorschau')), h('span', { class: 'spacer' }), h('span', { title: t('Dein Code läuft isoliert in einer Sandbox. Siehe Einstellungen → Sicherheit.') }, 'Sandbox ✓')));
    const out = h('div', { class: 'lab-out', 'aria-live': 'polite' });
    const lab = h('div', { class: 'lab' }, bar, h('div', { class: 'lab-body' + (opts.tall ? ' tall' : '') }, editHost, prevHost), out);
    container.appendChild(lab);

    const editor = CA.editor.createEditor(editHost, {
      value: slot.files[current],
      lang: current,
      label: t('Code-Editor') + ' ' + LABELS[current],
      onChange: (v) => {
        slot.files[current] = v;
        persist();
        lint();
        // JavaScript läuft nur über „Ausführen" – sonst könnten halbfertige Schleifen die Seite einfrieren
        if (auto && !(slot.files.js || '').trim()) autoRun();
        opts.onChange && opts.onChange(getFiles());
      },
      onRun: () => run(true),
      vorschlaege: () => store.state.einstellungen.vorschlaege !== false,
      // In SQL kennen die Vorschläge auch die Tabellen und Spalten der Beispieldatenbank
      woerter: () => (isSql && CA.inhalt.datenbank(slot.db) ? CA.vorschlaege.sqlWoerter(CA.inhalt.datenbank(slot.db).sql) : []),
    });
    editor.setFontSize(store.state.einstellungen.schriftgroesse || 14);

    const preview = laufzeit ? null : CA.sandbox.createPreview(prevHost, (type, args) => {
      consoleRows.push({ typ: type === 'error' ? 'err' : type === 'warn' ? 'warn' : 'log', k: t(type === 'error' ? 'Fehler' : type === 'warn' ? 'Warnung' : 'Konsole'), text: args.join(' ') });
      if (consoleRows.length > 200) consoleRows.shift();
      renderOut();
    });

    // Status der Laufzeit anzeigen (lädt / bereit / Fehler) und sie schon vorab laden
    const rtName = isPy ? 'Python' : isCpp ? 'C++' : 'SQL';
    const STATUS_TEXT = { aus: '', laedt: '{name} wird geladen …', bereit: '{name} bereit ✓', fehler: '{name} nicht verfügbar' };
    let pyLaeuft = false;
    const zeigeStatus = () => {
      const f = laufzeit.status === 'laedt' && laufzeit.fortschritt != null ? ' ' + laufzeit.fortschritt + ' %' : '';
      pyStatus.textContent = pyLaeuft && laufzeit.status === 'bereit' ? t(isCpp ? 'übersetzt und läuft …' : 'läuft …') : t(STATUS_TEXT[laufzeit.status] || '', { name: rtName }) + f;
    };
    const stopBeobachten = laufzeit ? laufzeit.beobachten(zeigeStatus) : null;
    if (laufzeit) { laufzeit.ensure(); zeigeStatus(); }

    const persist = debounce(() => store.save(), 400);
    const autoRun = debounce(() => run(false), 450);
    const closeVersions = () => verList.classList.add('hidden');
    document.addEventListener('click', closeVersions);

    // --- Funktionen ---------------------------------------------------------
    function getFiles() { return { html: slot.files.html, css: slot.files.css, js: slot.files.js, py: slot.files.py, sql: slot.files.sql, cpp: slot.files.cpp }; }

    function switchTab(tab) {
      current = tab;
      editor.setLang(tab);
      editor.value = slot.files[tab] || '';
      editor.textarea.setAttribute('aria-label', t('Code-Editor') + ' ' + LABELS[tab]);
      tabBtns.forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
      tabBtns.forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'));
      lint();
    }

    function lint() {
      const f = getFiles();
      const rows = [];
      // Python und SQL werden nicht statisch geprüft – Fehler kommen aus dem letzten Lauf
      if (laufzeit) rows.push(...pyRows);
      if (tabs.includes('html')) rows.push(...CA.linter.lintHTML(f.html));
      if (tabs.includes('css') && f.css) {
        const sup = typeof CSS !== 'undefined' && CSS.supports;
        rows.push(...CA.linter.lintCSS(f.css, sup ? {
          supports: (p) => CSS.supports(p, 'inherit'),
          supportsValue: (p, v) => CSS.supports(p, v),
        } : {}));
      }
      // Nur Syntaxprüfung: new Function() übersetzt den Code, führt ihn aber nicht aus
      if (tabs.includes('js') && f.js) rows.push(...CA.linter.lintJS(f.js, (src) => new Function(src)));
      lintRows = rows;
      const marks = {};
      for (const r of rows) if (r.datei === current && r.zeile) marks[r.zeile] = r.typ === 'error' ? 'err' : (marks[r.zeile] || 'warn');
      editor.setMarkers(marks);
      renderOut();
      return rows;
    }

    function renderOut() {
      out.innerHTML = '';
      for (const r of lintRows) {
        const row = h('div', { class: 'out-row ' + (r.typ === 'error' ? 'err' : 'warn'), style: r.zeile ? 'cursor:pointer' : null, title: r.zeile ? t('Zur Zeile springen') : null,
          onclick: () => { if (!r.zeile) return; if (r.datei !== current && tabs.includes(r.datei)) switchTab(r.datei); editor.gotoLine(r.zeile); } },
          h('span', { class: 'out-k' }, t(r.typ === 'error' ? 'Fehler' : 'Hinweis')),
          h('span', { class: 'out-msg', html: CA.util.inline(LABELS[r.datei] + (r.zeile ? ' · ' + t('Zeile {nr}', { nr: r.zeile }) : '') + ': ' + t(r.text)) }));
        out.appendChild(row);
      }
      for (const c of consoleRows) {
        out.appendChild(h('div', { class: 'out-row ' + c.typ }, h('span', { class: 'out-k' }, c.k), h('span', { class: 'out-msg' }, c.text)));
      }
      out.scrollTop = out.scrollHeight;
    }

    // Python und C++: Programm ausführen und wie in einem Terminal anzeigen
    async function runTerminal() {
      pyLaeuft = true;
      zeigeStatus();
      if (laufzeit.status !== 'bereit') pyTerm.textContent = isCpp
        ? t('Der C++-Compiler wird beim ersten Start geladen (etwa 22 MB). Das kann je nach Verbindung eine halbe bis ganze Minute dauern – danach übersetzt er jedes Programm in ein bis zwei Sekunden …')
        : t('Python wird beim ersten Start geladen (einige MB). Meist dauert das nur Sekunden – bei langsamer Verbindung auch bis zu einer Minute. Danach geht es schnell …');
      const code = (isCpp ? slot.files.cpp : slot.files.py) || '';
      const r = await laufzeit.run(code, { stdin: slot.stdin || '' });
      pyLaeuft = false;
      zeigeStatus();
      pyTerm.innerHTML = '';
      pyTerm.appendChild(document.createTextNode(r.anzeige || ''));
      pyRows = [];
      if (r.fehler) {
        pyTerm.appendChild(h('span', { class: 'py-err' }, (r.anzeige && !r.anzeige.endsWith('\n') ? '\n' : '') + (r.fehler.roh || t(r.fehler.typ) + ': ' + t(r.fehler.meldung))));
        pyRows = [{ typ: 'error', datei: isCpp ? 'cpp' : 'py', zeile: r.fehler.zeile, text: '**' + t(r.fehler.typ) + '**' + (r.fehler.meldung ? ' – ' + t(r.fehler.meldung) : '') + '. ' + t(r.fehler.erklaerung) }];
      } else if (!r.anzeige) {
        pyTerm.appendChild(h('span', { class: 'tiny' }, isCpp
          ? t('(Das Programm lief fehlerfrei, hat aber nichts ausgegeben. Für Ausgaben nutzt du std::cout.)')
          : t('(Das Programm lief fehlerfrei, hat aber nichts ausgegeben. Für Ausgaben nutzt du print().)')));
      }
      if (isCpp && !r.fehler && r.exitCode) pyTerm.appendChild(h('span', { class: 'tiny' }, '\n' + t('(Programm beendet mit Rückgabewert {n} – üblich ist 0 für „alles in Ordnung".)', { n: r.exitCode })));
      // Warnungen des Compilers: Das Programm läuft, aber etwas ist verdächtig
      (r.warnungen || []).forEach((w) => pyRows.push({ typ: 'warn', datei: 'cpp', zeile: w.zeile, text: w.text + ' – ' + t(w.erklaerung) }));
      lint();
      if (r.ok && code.trim()) {
        app.unlock(isCpp ? 'erstes-cpp' : 'erstes-python');
        if (isPy && /^\s*def\s+\w+\s*\(/m.test(code)) app.unlock('erste-funktion');
        if (isCpp && /^\s*[\w:<>]+\s+(?!main\b)\w+\s*\([^;{]*\)\s*\{/m.test(code)) app.unlock('erste-funktion');
      }
      return r;
    }

    // SQL: Ergebnistabellen anzeigen
    function tabelle(spalten, zeilen) {
      return h('div', { class: 'sql-tab-wrap' }, h('table', { class: 'sql-tab' },
        h('thead', null, h('tr', null, spalten.map((s) => h('th', null, s)))),
        h('tbody', null, zeilen.map((z) => h('tr', null, z.map((v) => (v === null
          ? h('td', { class: 'sql-null' }, 'NULL')
          : h('td', { class: typeof v === 'number' ? 'num' : null }, String(v)))))))));
    }

    function satzAnzeige(s) {
      const kurz = s.sql.replace(/\s+/g, ' ').trim();
      const code = h('code', null, kurz.length > 80 ? kurz.slice(0, 77) + ' …' : kurz);
      if (s.art === 'befehl') {
        return h('div', { class: 'sql-satz sql-befehl' }, '✓ ', code, s.geaendert != null ? ' – ' + t(s.geaendert === 1 ? '{n} Zeile geändert' : '{n} Zeilen geändert', { n: s.geaendert }) : ' – ' + t('ausgeführt'));
      }
      const n = s.zeilen.length;
      return h('div', { class: 'sql-satz' },
        h('div', { class: 'sql-cap' }, code, h('span', { class: 'tiny' }, (s.abgeschnitten ? t('mehr als') + ' ' : '') + t(n === 1 ? '{n} Zeile' : '{n} Zeilen', { n }))),
        n ? tabelle(s.spalten, s.zeilen) : h('div', { class: 'tiny sql-leer' }, t('Keine Zeilen gefunden – keine Zeile erfüllt die Bedingung. Spalten: {spalten}', { spalten: s.spalten.join(', ') })),
        s.abgeschnitten ? h('div', { class: 'tiny sql-leer' }, t('Angezeigt werden nur die ersten Zeilen.')) : null);
    }

    function zeigeDbName() {
      const db = CA.inhalt.datenbank(slot.db);
      dbName.textContent = db ? t('Datenbank') + ': ' + db.titel : '';
    }

    function setDatenbank(id) {
      if (!isSql || !id || !CA.inhalt.datenbank(id)) return;
      slot.db = id;
      store.save();
      zeigeDbName();
    }

    async function zeigeDatenbank() {
      const db = CA.inhalt.datenbank(slot.db);
      pyLaeuft = true;
      zeigeStatus();
      const r = await CA.sql.run('', { datenbank: slot.db, tabellen: true });
      pyLaeuft = false;
      zeigeStatus();
      sqlOut.innerHTML = '';
      if (db) sqlOut.appendChild(h('div', { class: 'tiny sql-info', html: CA.util.inline(t('**Beispieldatenbank „{titel}"** – {text} Jeder Lauf startet mit genau diesem Stand; Änderungen bleiben nicht erhalten.', { titel: db.titel, text: db.beschreibung })) }));
      (r.tabellen || []).forEach((tab) => sqlOut.appendChild(h('div', { class: 'sql-satz' },
        h('div', { class: 'sql-cap' }, h('b', null, tab.name), h('span', { class: 'tiny' }, t('{n} Zeilen', { n: tab.anzahl }) + ' · ' + tab.spalten.map((s) => s.name + (s.pk ? ' (' + t('Schlüssel') + ')' : '')).join(', '))),
        tabelle(tab.spalten.map((s) => s.name), tab.zeilen))));
      if (r.fehler) sqlOut.appendChild(h('div', { class: 'py-err' }, t(r.fehler.typ) + ': ' + t(r.fehler.meldung)));
    }

    async function runSql() {
      pyLaeuft = true;
      zeigeStatus();
      if (CA.sql.status !== 'bereit') { sqlOut.innerHTML = ''; sqlOut.appendChild(h('div', { class: 'tiny' }, t('SQL wird beim ersten Start geladen (etwa 1 MB). Das dauert meist nur Sekunden …'))); }
      const code = slot.files.sql || '';
      const r = await CA.sql.run(code, { datenbank: slot.db });
      pyLaeuft = false;
      zeigeStatus();
      sqlOut.innerHTML = '';
      r.saetze.forEach((s) => sqlOut.appendChild(satzAnzeige(s)));
      pyRows = [];
      if (r.fehler) {
        sqlOut.appendChild(h('div', { class: 'py-err sql-satz' }, (r.fehler.zeile ? t('Zeile {nr}', { nr: r.fehler.zeile }) + ' – ' : '') + t(r.fehler.typ) + ': ' + t(r.fehler.meldung)));
        pyRows = [{ typ: 'error', datei: 'sql', zeile: r.fehler.zeile, text: '**' + t(r.fehler.typ) + '** – ' + t(r.fehler.meldung) + '. ' + t(r.fehler.erklaerung) }];
      } else if (!r.saetze.length) {
        sqlOut.appendChild(h('div', { class: 'tiny' }, t('Keine Anweisung gefunden. Schreibe zum Beispiel: SELECT * FROM spiele;')));
      }
      lint();
      if (r.ok && r.saetze.some((s) => s.art === 'abfrage')) app.unlock('erste-abfrage');
      return r;
    }

    function run(manual) {
      if (laufzeit) {
        lastRun = Date.now();
        if (!manual) {
          if (isTerm && !pyTerm.textContent) pyTerm.appendChild(h('span', { class: 'tiny' }, t('Klicke auf „▶ Ausführen" (oder Strg+Enter), um dein Programm zu starten.')));
          if (isSql && !sqlOut.childNodes.length) sqlOut.appendChild(h('div', { class: 'tiny' }, t('Klicke auf „▶ Ausführen" (oder Strg+Enter), um deine Abfrage zu starten. Mit „Datenbank ansehen" siehst du alle Tabellen.')));
          lint();
          return Promise.resolve(null);
        }
        const p = isTerm ? runTerminal() : runSql();
        p.then(() => opts.onRun && opts.onRun(getFiles()));
        return p;
      }
      consoleRows = [];
      const files = getFiles();
      const hasJS = !!(files.js || '').trim();
      // Ohne Knopfdruck nur HTML und CSS anzeigen, JavaScript erst mit „Ausführen"
      preview.render(manual || !hasJS ? files : Object.assign({}, files, { js: '' }));
      if (!manual && hasJS) consoleRows.push({ typ: 'log', k: t('Hinweis'), text: t('JavaScript ist vorhanden und startet erst, wenn du auf „Ausführen" klickst (oder Strg+Enter drückst).') });
      lastRun = Date.now();
      const rows = lint();
      if (manual) detectAchievements(files, rows);
      opts.onRun && opts.onRun(files);
    }

    // Erfolge, die im Labor entstehen, werden aus dem echten Code abgeleitet
    function detectAchievements(files, rows) {
      const css = files.css + '\n' + ((files.html.match(/<style[^>]*>([\s\S]*?)<\/style>/gi) || []).join('\n'));
      const cssErrors = rows.some((r) => r.datei === 'css' && r.typ === 'error');
      const kf = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
      if (!cssErrors && kf.some((name) => new RegExp('animation(-name)?\\s*:[^;}]*\\b' + name + '\\b').test(css))) app.unlock('erste-animation');
      const js = files.js + '\n' + ((files.html.match(/<script[^>]*>([\s\S]*?)<\/script>/gi) || []).join('\n'));
      if (/function\s+[\w$]+\s*\(|(const|let)\s+[\w$]+\s*=\s*(\([^)]*\)|[\w$]+)\s*=>/.test(js)) {
        const runAt = lastRun;
        setTimeout(() => {
          if (runAt !== lastRun) return;
          if (!consoleRows.some((c) => c.typ === 'err') && !rows.some((r) => r.datei === 'js')) app.unlock('erste-funktion');
        }, 1200);
      }
    }

    async function copyCurrent() {
      const ok = await CA.util.copyText(slot.files[current] || '');
      app.toast(ok ? t('{datei} kopiert.', { datei: LABELS[current] }) : t('Kopieren nicht möglich – markiere den Code und nutze Strg+C.'), ok ? '' : 'err');
    }

    function saveVersion(label, notify) {
      const f = getFiles();
      const last = slot.versionen[slot.versionen.length - 1];
      if (last && last.files.html === f.html && last.files.css === f.css && last.files.js === f.js && (last.files.py || '') === (f.py || '') && (last.files.sql || '') === (f.sql || '') && (last.files.cpp || '') === (f.cpp || '')) {
        if (notify) app.toast(t('Diese Version ist bereits gesichert.'));
        return;
      }
      slot.versionen.push({ ts: Date.now(), label, files: clone(f) });
      if (slot.versionen.length > MAX_VERSIONS) slot.versionen.shift();
      store.save();
      if (notify) app.toast(t('Version gesichert.'));
    }

    function setFiles(files, label) {
      saveVersion(label || 'Automatisch vor Änderung');
      slot.files = Object.assign({}, LEER, clone(files));
      store.save();
      switchTab(tabs.includes(current) ? current : tabs[0]);
      run(false);
    }

    function resetCode() {
      if (!confirm(t('Code auf den Startzustand zurücksetzen? Dein aktueller Stand wird vorher als Version gesichert.'))) return;
      setFiles(start, 'Vor dem Zurücksetzen');
      app.toast(t('Code zurückgesetzt. Unter „Versionen" findest du deinen vorherigen Stand.'));
    }

    function loadExample(b) {
      if (!confirm(t('Beispiel „{name}" laden? Dein aktueller Stand wird vorher als Version gesichert.', { name: t(b.name) }))) return;
      setFiles(b.files, 'Vor Beispiel „' + b.name + '"');
      if (isTerm) { slot.stdin = b.stdin || ''; pyStdin.value = slot.stdin; store.save(); }
      if (isSql && b.datenbank) setDatenbank(b.datenbank);
    }

    function toggleVersions() {
      verList.innerHTML = '';
      if (!slot.versionen.length) verList.appendChild(h('div', { class: 'tiny', style: 'padding:8px 10px' }, t('Noch keine gesicherten Versionen. Versionen entstehen automatisch vor dem Zurücksetzen oder Laden eines Beispiels – oder mit „Version sichern".')));
      [...slot.versionen].reverse().forEach((v) => {
        verList.appendChild(h('button', { type: 'button', role: 'menuitem', onclick: () => {
          if (!confirm(t('Diese Version wiederherstellen? Dein aktueller Stand wird vorher gesichert.'))) return;
          setFiles(v.files, 'Vor Wiederherstellung');
          app.toast(t('Version vom {datum} wiederhergestellt.', { datum: formatDateTime(v.ts) }));
        } }, t(v.label), h('span', { class: 'tiny' }, formatDateTime(v.ts))));
      });
      verList.classList.toggle('hidden');
    }

    if (isSql) zeigeDbName();
    switchTab(current);
    run(false);

    return {
      getFiles,
      setFiles,
      setDatenbank,
      run,
      lint,
      editor,
      destroy() { document.removeEventListener('click', closeVersions); if (preview) preview.destroy(); if (stopBeobachten) stopBeobachten(); },
    };
  }

  CA.lab = { createLab, LABELS };
})();
