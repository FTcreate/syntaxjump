/* SQL im Browser mit sql.js (SQLite als WebAssembly)
   Gleicher Sicherheitsaufbau wie bei Python (siehe python.js):
   1. Unsichtbares <iframe sandbox="allow-scripts"> ohne allow-same-origin – kein Zugriff auf die App.
   2. Darin ein Web Worker mit SQLite. Hängt eine Abfrage (z. B. endlose Rekursion),
      wird nur der Worker nach dem Zeitlimit beendet und neu gestartet.
   3. Eine Content-Security-Policy erlaubt Netzwerkzugriffe nur zum CDN, von dem sql.js geladen wird.
   Jeder Lauf bekommt eine frische Datenbank im Arbeitsspeicher: Erst wird die Beispieldatenbank
   der Lektion angelegt, dann läuft dein SQL. Nichts davon wird dauerhaft gespeichert. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const VERSION = '1.10.3';
  const CDN = 'https://cdn.jsdelivr.net/npm/sql.js@' + VERSION + '/dist/';
  const ZEITLIMIT = 5000;   // ms pro Lauf
  const MAX_ZEILEN = 500;   // Ergebniszeilen pro Abfrage, die angezeigt werden

  // Läuft im Worker: lädt sql.js und führt Anweisungen einzeln aus,
  // damit jede Abfrage ihr eigenes Ergebnis und jeder Fehler seine Zeile bekommt.
  const WORKER = `
    importScripts('${CDN}sql-wasm.js');
    let SQL = null;
    const bereit = initSqlJs({ locateFile: (f) => '${CDN}' + f })
      .then((s) => { SQL = s; postMessage({ t: 'bereit' }); })
      .catch((e) => postMessage({ t: 'ladefehler', msg: String(e && e.message || e) }));

    function zeileVon(code, rest) {
      const vorne = code.length - rest.length + (rest.match(/^(\\s|--[^\\n]*)*/) || [''])[0].length;
      return code.slice(0, vorne).split('\\n').length;
    }

    function ausfuehren(db, code, saetze) {
      const it = db.iterateStatements(code);
      let rest = code;
      for (;;) {
        let schritt;
        try { schritt = it.next(); } catch (e) { e.zeile = zeileVon(code, rest); throw e; }
        if (schritt.done) break;
        const stmt = schritt.value;
        try {
          const spalten = stmt.getColumnNames();
          if (spalten.length) {
            const zeilen = [];
            let abgeschnitten = false;
            while (stmt.step()) {
              if (zeilen.length >= ${MAX_ZEILEN}) { abgeschnitten = true; break; }
              zeilen.push(stmt.get());
            }
            saetze.push({ art: 'abfrage', sql: stmt.getSQL(), spalten, zeilen, abgeschnitten });
          } else {
            stmt.step();
            const aendert = /^\\s*(insert|update|delete|replace)\\b/i.test(stmt.getSQL());
            saetze.push({ art: 'befehl', sql: stmt.getSQL(), geaendert: aendert ? db.getRowsModified() : null });
          }
        } catch (e) {
          e.zeile = zeileVon(code, rest);
          throw e;
        } finally {
          stmt.free();
        }
        rest = it.getRemainingSQL();
      }
    }

    function tabellenLesen(db) {
      const namen = db.exec("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name");
      return (namen[0] ? namen[0].values : []).map(([name]) => {
        const info = db.exec('PRAGMA table_info("' + name + '")')[0];
        const inhalt = db.exec('SELECT * FROM "' + name + '" LIMIT 100')[0];
        const anzahl = db.exec('SELECT COUNT(*) FROM "' + name + '"')[0].values[0][0];
        return {
          name,
          spalten: info ? info.values.map((v) => ({ name: v[1], typ: v[2], pk: !!v[5] })) : [],
          zeilen: inhalt ? inhalt.values : [],
          anzahl,
        };
      });
    }

    onmessage = async (e) => {
      const a = e.data;
      await bereit;
      if (!SQL) return postMessage({ t: 'ergebnis', id: a.id, ok: false, saetze: [], fehler: { meldung: 'LadeFehler' } });
      const db = new SQL.Database();
      const saetze = [];
      let fehler = null, test = null, testFehler = null, tabellen = null;
      try {
        db.exec('PRAGMA foreign_keys = ON;');
        if (a.setup) db.exec(a.setup);
        try { ausfuehren(db, a.code, saetze); }
        catch (err) { fehler = { meldung: String(err && err.message || err), zeile: err && err.zeile || null }; }
        if (!fehler && a.test) {
          test = [];
          try { ausfuehren(db, a.test, test); }
          catch (err) { testFehler = String(err && err.message || err); }
        }
        if (a.tabellen) tabellen = tabellenLesen(db);
      } catch (err) {
        fehler = fehler || { meldung: 'Beispieldatenbank: ' + String(err && err.message || err), zeile: null };
      } finally {
        db.close();
      }
      postMessage({ t: 'ergebnis', id: a.id, ok: !fehler, saetze, fehler, test, testFehler, tabellen });
    };
  `;

  // Läuft im Sandbox-iframe: verwaltet den Worker und das Zeitlimit (wie bei Python)
  const RUNNER = function () {
    var url = URL.createObjectURL(new Blob([CODE], { type: 'text/javascript' }));
    var w = null, bereit = false, job = null;
    function send(m) { m.__sql = 1; parent.postMessage(m, '*'); }
    function abschliessen(m) { if (job) clearTimeout(job.timer); job = null; send(m); }
    function los() {
      job.gesendet = true;
      job.timer = setTimeout(function () {
        w.terminate();
        abschliessen({ t: 'ergebnis', id: job.id, ok: false, saetze: [], zeitlimit: true });
        start();
      }, job.zeitlimit);
      w.postMessage({ id: job.id, code: job.code, setup: job.setup, test: job.test, tabellen: job.tabellen });
    }
    function ladefehler(msg) {
      send({ t: 'ladefehler', msg: msg });
      if (job) abschliessen({ t: 'ergebnis', id: job.id, ok: false, saetze: [], fehler: { meldung: 'LadeFehler' } });
    }
    function start() {
      bereit = false;
      w = new Worker(url);
      send({ t: 'laedt' });
      w.onmessage = function (e) {
        var d = e.data;
        if (d.t === 'bereit') { bereit = true; send(d); if (job && !job.gesendet) los(); }
        else if (d.t === 'ladefehler') ladefehler(d.msg);
        else if (d.t === 'ergebnis' && job && job.id === d.id) abschliessen(d);
      };
      w.onerror = function (e) { ladefehler(e.message || 'Worker-Fehler'); };
    }
    window.addEventListener('message', function (e) {
      if (e.source !== parent) return;
      var a = e.data;
      if (!a || a.__sql !== 1) return;
      job = { id: a.id, code: a.code, setup: a.setup, test: a.test, tabellen: a.tabellen, zeitlimit: a.zeitlimit, gesendet: false };
      if (bereit) los();
    });
    start();
  };

  function runnerDoc() {
    const csp = "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net blob:; worker-src blob:; connect-src https://cdn.jsdelivr.net";
    return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp + '"><script>' +
      'var CODE=' + JSON.stringify(WORKER).replace(/<\//g, '<\\/') + ';(' + RUNNER.toString() + ')();<\/script>';
  }

  let frame = null;
  let frameBereit = null;
  let status = 'aus';            // aus | laedt | bereit | fehler
  let ladefehler = null;
  let zaehler = 0;
  const offen = new Map();
  const beobachter = new Set();
  let warteschlange = Promise.resolve();

  function setStatus(s) { status = s; beobachter.forEach((fn) => { try { fn(s, ladefehler); } catch (e) { /* ignorieren */ } }); }

  function ensure() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('title', 'SQL-Laufzeit (unsichtbar)');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    let meldeBereit;
    frameBereit = new Promise((r) => { meldeBereit = r; });
    window.addEventListener('message', (e) => {
      if (!frame || e.source !== frame.contentWindow) return;
      const d = e.data;
      if (!d || d.__sql !== 1) return;
      meldeBereit();
      if (d.t === 'laedt') setStatus('laedt');
      else if (d.t === 'bereit') { ladefehler = null; setStatus('bereit'); }
      else if (d.t === 'ladefehler') { ladefehler = String(d.msg || ''); setStatus('fehler'); }
      else if (d.t === 'ergebnis' && offen.has(d.id)) { offen.get(d.id)(d); offen.delete(d.id); }
    });
    frame.srcdoc = runnerDoc();
    document.body.appendChild(frame);
    setStatus('laedt');
  }

  // Führt SQL auf einer frischen Kopie der Beispieldatenbank aus.
  // opts: datenbank (id), test (SQL, das danach läuft), tabellen (true = Inhalt aller Tabellen mitliefern)
  function run(code, opts) {
    opts = opts || {};
    ensure();
    const db = CA.inhalt && CA.inhalt.datenbank(opts.datenbank);
    const zeitlimit = opts.zeitlimit || ZEITLIMIT;
    const job = warteschlange.then(() => frameBereit).then(() => new Promise((resolve) => {
      const id = ++zaehler;
      offen.set(id, (d) => resolve(auswerten(d, zeitlimit)));
      frame.contentWindow.postMessage({ __sql: 1, id, code: String(code || ''), setup: db ? db.sql : '', test: opts.test || '', tabellen: !!opts.tabellen, zeitlimit }, '*');
    }));
    warteschlange = job.catch(() => {});
    return job;
  }

  function auswerten(d, zeitlimit) {
    const res = { ok: !!d.ok, saetze: d.saetze || [], test: d.test || null, testFehler: d.testFehler || null, tabellen: d.tabellen || null, fehler: null };
    if (d.zeitlimit) {
      res.fehler = { typ: 'Zeitlimit', meldung: 'Die Abfrage lief länger als ' + Math.round(zeitlimit / 1000) + ' Sekunden.', zeile: null, erklaerung: ERKLAERUNG.Zeitlimit };
    } else if (d.fehler) {
      const meldung = String(d.fehler.meldung || '');
      const typ = meldung === 'LadeFehler' ? 'LadeFehler' : (FEHLERARTEN.find(([re]) => re.test(meldung)) || [null, 'SQL-Fehler'])[1];
      res.fehler = { typ, meldung: typ === 'LadeFehler' ? 'SQL konnte nicht geladen werden.' : meldung, zeile: d.fehler.zeile || null, erklaerung: ERKLAERUNG[typ] };
    }
    return res;
  }

  // SQLite-Meldungen → verständlicher Fehlertyp
  const FEHLERARTEN = [
    [/incomplete input/i, 'Unvollständig'],
    [/unrecognized token/i, 'Unbekanntes Zeichen'],
    [/syntax error/i, 'Syntaxfehler'],
    [/no such table/i, 'Tabelle unbekannt'],
    [/no such column/i, 'Spalte unbekannt'],
    [/no such function/i, 'Funktion unbekannt'],
    [/ambiguous column/i, 'Spalte mehrdeutig'],
    [/misuse of aggregate|aggregate functions are not allowed/i, 'Aggregat falsch eingesetzt'],
    [/UNIQUE constraint failed/i, 'Doppelter Wert'],
    [/NOT NULL constraint failed/i, 'Pflichtfeld leer'],
    [/FOREIGN KEY constraint failed/i, 'Fremdschlüssel verletzt'],
    [/CHECK constraint failed/i, 'Regel verletzt'],
    [/has \d+ columns but \d+ values|values were supplied/i, 'Anzahl passt nicht'],
    [/already exists/i, 'Existiert bereits'],
    [/datatype mismatch/i, 'Datentyp passt nicht'],
  ];

  const ERKLAERUNG = {
    Syntaxfehler: 'SQL versteht diese Stelle nicht. „near …" nennt das Wort, an dem SQL gestolpert ist – der eigentliche Fehler steht oft direkt davor: ein fehlendes Komma zwischen Spalten, ein Tippfehler im Befehl oder eine falsche Reihenfolge (z. B. WHERE vor FROM).',
    Unvollständig: 'Die Anweisung endet zu früh. Fehlt eine schließende Klammer, ein Anführungszeichen oder der Rest der Anweisung (z. B. nach WHERE)?',
    'Unbekanntes Zeichen': 'Ein Zeichen passt nicht. Häufigste Ursache: Ein Text in einfachen Anführungszeichen wurde nicht geschlossen.',
    'Tabelle unbekannt': 'Diese Tabelle gibt es nicht. Prüfe die Schreibweise – mit „Datenbank ansehen" siehst du alle Tabellen.',
    'Spalte unbekannt': 'Diese Spalte gibt es nicht. Prüfe die Schreibweise mit „Datenbank ansehen". Achtung: Texte gehören in **einfache** Anführungszeichen (`\'Sport\'`) – ohne Anführungszeichen hält SQL das Wort für einen Spaltennamen.',
    'Funktion unbekannt': 'Diese Funktion kennt SQLite nicht. Prüfe den Namen – manche Funktionen heißen in anderen Datenbanken anders.',
    'Spalte mehrdeutig': 'Diese Spalte gibt es in mehreren Tabellen. Schreibe den Tabellennamen davor, z. B. `spiele.id`.',
    'Aggregat falsch eingesetzt': 'COUNT, SUM, AVG, MIN und MAX dürfen nicht in WHERE stehen. Bedingungen für Gruppen gehören in HAVING.',
    'Doppelter Wert': 'Diesen Wert gibt es in einer eindeutigen Spalte (z. B. der id) schon.',
    'Pflichtfeld leer': 'Eine Spalte, die nicht leer sein darf (NOT NULL), hat keinen Wert bekommen.',
    'Fremdschlüssel verletzt': 'Der Wert verweist auf einen Eintrag, den es in der anderen Tabelle nicht gibt – oder ein Eintrag wird noch von einer anderen Tabelle gebraucht.',
    'Regel verletzt': 'Der Wert verstößt gegen eine Regel der Tabelle (CHECK), z. B. ein negativer Preis.',
    'Anzahl passt nicht': 'Die Anzahl der Werte passt nicht zur Anzahl der Spalten. Zähle die Spalten in den Klammern und die Werte bei VALUES.',
    'Existiert bereits': 'Eine Tabelle mit diesem Namen gibt es schon.',
    'Datentyp passt nicht': 'Der Wert hat den falschen Typ, z. B. Text in einer Spalte, die eine Zahl als id erwartet.',
    'SQL-Fehler': 'Lies die Meldung genau: Sie nennt meist die Tabelle, Spalte oder Stelle, die nicht passt.',
    LadeFehler: 'SQL wird beim ersten Start aus dem Internet geladen (etwa 1 MB). Prüfe deine Verbindung und versuche es erneut.',
    Zeitlimit: 'Die Abfrage wurde abgebrochen, weil sie zu lange lief. Steckt eine Rekursion ohne Abbruch dahinter?',
  };

  // Werte vergleichbar machen: Zahlen gerundet, NULL als eigener Wert
  const norm = (v) => (v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(Math.round(v * 1e6) / 1e6) : String(v));
  const zeigen = (row) => '(' + row.map((v) => (v === null ? 'NULL' : typeof v === 'string' ? "'" + v + "'" : v)).join(', ') + ')';

  function vergleichen(erg, c) {
    if (!erg) return 'Es kam keine Ergebnistabelle heraus – fehlt ein SELECT?';
    if (c.spalten) {
      const ist = erg.spalten.map((s) => s.toLowerCase());
      const soll = c.spalten.map((s) => s.toLowerCase());
      if (ist.join('|') !== soll.join('|')) return 'Spalten: erwartet „' + c.spalten.join(', ') + '", erhalten „' + erg.spalten.join(', ') + '"';
      if (c.nurSpalten) return null;
    } else if (c.zeilen.length && erg.spalten.length !== c.zeilen[0].length) {
      return 'Erwartet ' + c.zeilen[0].length + ' Spalte(n), erhalten ' + erg.spalten.length + ' (' + erg.spalten.join(', ') + ')';
    }
    let ist = erg.zeilen.map((r) => r.map(norm));
    let soll = c.zeilen.map((r) => r.map(norm));
    if (ist.length !== soll.length) return 'Erwartet ' + soll.length + ' Zeile(n), erhalten ' + ist.length;
    if (c.reihenfolge === false) {
      const key = (r) => JSON.stringify(r);
      ist = ist.slice().sort((a, b) => key(a).localeCompare(key(b)));
      soll = soll.slice().sort((a, b) => key(a).localeCompare(key(b)));
      const i = ist.findIndex((r, n) => key(r) !== key(soll[n]));
      return i === -1 ? null : 'Die Zeilen stimmen nicht überein, z. B. fehlt ' + zeigen(c.zeilen.find((r) => !ist.some((x) => key(x) === key(r.map(norm)))) || c.zeilen[i]);
    }
    const i = ist.findIndex((r, n) => JSON.stringify(r) !== JSON.stringify(soll[n]));
    return i === -1 ? null : 'Zeile ' + (i + 1) + ': erwartet ' + zeigen(c.zeilen[i]) + ', erhalten ' + zeigen(erg.zeilen[i]);
  }

  const letzteAbfrage = (saetze) => (saetze || []).filter((s) => s.art === 'abfrage').pop() || null;

  // Automatische Prüfungen für SQL-Aufgaben
  //   sqlSrc      { muster, min, nicht }                   – Quelltext (ohne Kommentare) enthält Muster, Groß-/Kleinschreibung egal
  //   sqlErgebnis { zeilen, spalten?, reihenfolge?, nurSpalten?, nr? } – letzte (oder nr-te) Ergebnistabelle deines Codes
  //   sqlTest     { abfrage, zeilen, spalten?, reihenfolge? } – Abfrage, die nach deinem Code läuft (z. B. nach INSERT)
  // Prüfmeldungen gleich in der eingestellten Sprache erzeugen
  const tx = (s) => (s && CA.sprache ? CA.sprache.t(s) : s);
  async function pruefen(checks, code, opts) {
    opts = opts || {};
    const cache = new Map();
    const lauf = (test) => {
      if (!cache.has(test)) cache.set(test, run(code, { datenbank: opts.datenbank, test, zeitlimit: opts.zeitlimit }));
      return cache.get(test);
    };
    const ohneKommentare = String(code || '').replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
    const results = [];
    for (const c0 of checks || []) {
      const c = CA.inhalt && CA.inhalt.sprachVariante ? CA.inhalt.sprachVariante(c0) : c0;
      let ok = false;
      let detail = null;
      try {
        if (c.typ === 'sqlSrc') {
          const n = (ohneKommentare.match(new RegExp(c.muster, 'gim')) || []).length;
          ok = c.nicht ? n === 0 : n >= (c.min || 1);
        } else if (c.typ === 'sqlErgebnis' || c.typ === 'sqlTest') {
          const r = await lauf(c.typ === 'sqlTest' ? c.abfrage : '');
          if (r.fehler) detail = tx(r.fehler.typ) + ': ' + tx(r.fehler.meldung);
          else if (r.testFehler) detail = 'Prüfabfrage: ' + r.testFehler;
          else if (c.nr && c.typ === 'sqlErgebnis') {
            // Bestimmte Ergebnistabelle prüfen (1 = erste Abfrage) – für Aufgaben mit mehreren Abfragen
            const erg = r.saetze.filter((s) => s.art === 'abfrage')[c.nr - 1];
            detail = erg ? vergleichen(erg, c) : 'Ergebnistabelle Nr. ' + c.nr + ' fehlt – es gibt nur ' + r.saetze.filter((s) => s.art === 'abfrage').length + ' Abfrage(n).';
            ok = !detail;
          } else {
            detail = vergleichen(letzteAbfrage(c.typ === 'sqlTest' ? r.test : r.saetze), c);
            ok = !detail;
          }
        }
      } catch (e) {
        detail = String(e && e.message || e);
      }
      results.push({ label: c.label, ok, tipp: ok ? null : [c.tipp, tx(detail)].filter(Boolean).join(' – ') || null });
    }
    return results;
  }

  CA.sql = {
    VERSION,
    ensure,
    run,
    pruefen,
    vergleichen,
    ERKLAERUNG,
    get status() { return status; },
    get ladefehler() { return ladefehler; },
    beobachten(fn) { beobachter.add(fn); return () => beobachter.delete(fn); },
    istPruefung: (c) => /^sql/.test(c.typ),
  };
})();
