/* Python im Browser mit Pyodide (Python als WebAssembly)
   Sicherheitsaufbau – drei Schichten:
   1. Ein unsichtbares <iframe sandbox="allow-scripts"> ohne allow-same-origin: anonyme Herkunft,
      kein Zugriff auf den Fortschritt (localStorage) oder die Oberfläche der App.
   2. Darin ein Web Worker, in dem Python läuft. Hängt ein Programm (z. B. Endlosschleife),
      wird nur der Worker nach dem Zeitlimit beendet und neu gestartet – die App bleibt bedienbar.
   3. Eine Content-Security-Policy erlaubt Netzwerkzugriffe nur zum CDN, von dem Pyodide geladen wird.
   Beim ersten Start lädt der Browser Pyodide (einige MB) aus dem Internet und speichert es zwischen.
   Ohne Internetverbindung ist Python deshalb nicht verfügbar – HTML, CSS und JavaScript schon. */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const VERSION = '0.27.7';
  const CDN = 'https://cdn.jsdelivr.net/pyodide/v' + VERSION + '/full/';
  const ZEITLIMIT = 10000;   // ms pro Programmlauf
  const MAX_ZEILEN = 2000;   // Ausgaben über ca. 2000 Zeilen (à 80 Zeichen) werden abgeschnitten

  // Läuft im Worker: lädt Pyodide und führt Code mit eigener Ein- und Ausgabe aus
  const WORKER = `
    importScripts('${CDN}pyodide.js');
    let py = null;
    const bereit = loadPyodide({ indexURL: '${CDN}' })
      .then((p) => { py = p; postMessage({ t: 'bereit' }); })
      .catch((e) => postMessage({ t: 'ladefehler', msg: String(e && e.message || e) }));
    onmessage = async (e) => {
      const auftrag = e.data;
      await bereit;
      if (!py) return postMessage({ t: 'ergebnis', id: auftrag.id, ok: false, out: '', anzeige: '', fehler: 'LadeFehler: Python konnte nicht geladen werden.' });
      // out = reine Programmausgabe (für Prüfungen), anzeige = wie im Terminal inkl. eingetippter Eingaben
      let out = '', anzeige = '', voll = false;
      const dec = new TextDecoder();
      const schreib = (s) => {
        if (voll) return;
        out += s; anzeige += s;
        if (anzeige.length > ${MAX_ZEILEN * 80}) { voll = true; anzeige += '\\n… (weitere Ausgaben abgeschnitten)'; }
      };
      const writer = { write: (buf) => { schreib(dec.decode(buf, { stream: true })); return buf.length; } };
      const zeilen = auftrag.stdin ? auftrag.stdin.replace(/\\n$/, '').split('\\n') : [];
      let i = 0;
      py.setStdin({ stdin: () => {
        if (i >= zeilen.length) return undefined;
        const z = zeilen[i++];
        // Wie im Terminal: Nach der Eingabe (Enter) beginnt eine neue Zeile
        if (!voll) { anzeige += z + '\\n'; out += '\\n'; }
        return z;
      } });
      py.setStdout(writer);
      py.setStderr(writer);
      const ns = py.globals.get('dict')();
      try {
        py.runPython(auftrag.code, { globals: ns });
        if (auftrag.test) py.runPython(auftrag.test, { globals: ns });
        postMessage({ t: 'ergebnis', id: auftrag.id, ok: true, out, anzeige });
      } catch (err) {
        postMessage({ t: 'ergebnis', id: auftrag.id, ok: false, out, anzeige, fehler: String(err && err.message || err) });
      } finally {
        ns.destroy();
      }
    };
  `;

  // Läuft im Sandbox-iframe: verwaltet den Worker und das Zeitlimit.
  // Ein Auftrag wird erst an den Worker gegeben, wenn Python fertig geladen ist –
  // die Ladezeit zählt also nicht zum Zeitlimit des Programms.
  const RUNNER = function () {
    var url = URL.createObjectURL(new Blob([CODE], { type: 'text/javascript' }));
    var w = null, bereit = false, job = null;
    function send(m) { m.__py = 1; parent.postMessage(m, '*'); }
    function abschliessen(m) { if (job) clearTimeout(job.timer); job = null; send(m); }
    function los() {
      job.gesendet = true;
      job.timer = setTimeout(function () {
        w.terminate();
        abschliessen({ t: 'ergebnis', id: job.id, ok: false, out: '', zeitlimit: true });
        start();
      }, job.zeitlimit);
      w.postMessage({ id: job.id, code: job.code, stdin: job.stdin, test: job.test });
    }
    function ladefehler(msg) {
      send({ t: 'ladefehler', msg: msg });
      if (job) abschliessen({ t: 'ergebnis', id: job.id, ok: false, out: '', fehler: 'LadeFehler: Python konnte nicht geladen werden. Besteht eine Internetverbindung?' });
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
      if (!a || a.__py !== 1) return;
      job = { id: a.id, code: a.code, stdin: a.stdin, test: a.test, zeitlimit: a.zeitlimit, gesendet: false };
      if (bereit) los();
    });
    start();
  };

  function runnerDoc() {
    const csp = "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' https://cdn.jsdelivr.net blob:; worker-src blob:; connect-src https://cdn.jsdelivr.net";
    return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp + '"><script>' +
      'var CODE=' + JSON.stringify(WORKER).replace(/<\//g, '<\\/') + ';(' + RUNNER.toString() + ')();<\/script>';
  }

  let frame = null;
  let frameBereit = null;        // Promise: das iframe hat sein Skript gestartet
  let status = 'aus';            // aus | laedt | bereit | fehler
  let ladefehler = null;
  let zaehler = 0;
  const offen = new Map();       // id -> resolve
  const beobachter = new Set();
  let warteschlange = Promise.resolve();

  function setStatus(s) { status = s; beobachter.forEach((fn) => { try { fn(s, ladefehler); } catch (e) { /* ignorieren */ } }); }

  function ensure() {
    if (frame) return;
    frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('title', 'Python-Laufzeit (unsichtbar)');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    let meldeBereit;
    frameBereit = new Promise((r) => { meldeBereit = r; });
    window.addEventListener('message', (e) => {
      if (!frame || e.source !== frame.contentWindow) return;
      const d = e.data;
      if (!d || d.__py !== 1) return;
      meldeBereit(); // Erst jetzt kommen Nachrichten im iframe sicher an
      if (d.t === 'laedt') setStatus('laedt');
      else if (d.t === 'bereit') { ladefehler = null; setStatus('bereit'); }
      else if (d.t === 'ladefehler') { ladefehler = String(d.msg || ''); setStatus('fehler'); }
      else if (d.t === 'ergebnis' && offen.has(d.id)) { offen.get(d.id)(d); offen.delete(d.id); }
    });
    frame.srcdoc = runnerDoc();
    document.body.appendChild(frame);
    setStatus('laedt');
  }

  // Führt Code aus. Aufträge laufen nacheinander (eine Python-Instanz).
  function run(code, opts) {
    opts = opts || {};
    ensure();
    const job = warteschlange.then(() => frameBereit).then(() => new Promise((resolve) => {
      const id = ++zaehler;
      const start = Date.now();
      offen.set(id, (d) => resolve(auswerten(d, Date.now() - start, opts.zeitlimit || ZEITLIMIT)));
      frame.contentWindow.postMessage({ __py: 1, id, code: String(code || ''), stdin: opts.stdin || '', test: opts.test || '', zeitlimit: opts.zeitlimit || ZEITLIMIT }, '*');
    }));
    warteschlange = job.catch(() => {});
    return job;
  }

  // Traceback in verständliche Teile zerlegen
  function auswerten(d, dauer, zeitlimit) {
    const res = { ok: !!d.ok, ausgabe: String(d.out || ''), anzeige: String(d.anzeige || d.out || ''), dauer, fehler: null };
    if (d.zeitlimit) {
      res.fehler = { typ: 'Zeitlimit', meldung: 'Das Programm lief länger als ' + Math.round(zeitlimit / 1000) + ' Sekunden.', zeile: null, erklaerung: ERKLAERUNG.Zeitlimit, roh: '' };
      return res;
    }
    if (!d.ok) {
      const roh = String(d.fehler || '');
      const zeilen = [...roh.matchAll(/File "<exec>", line (\d+)/g)];
      const letzte = roh.trim().split('\n').pop() || '';
      const m = letzte.match(/^(\w+(?:Error|Exception|Interrupt|Exit)?)(?::\s*(.*))?$/);
      const typ = m ? m[1] : 'Fehler';
      res.fehler = {
        typ,
        meldung: m && m[2] ? m[2] : letzte,
        zeile: zeilen.length ? +zeilen[zeilen.length - 1][1] : null,
        erklaerung: ERKLAERUNG[typ] || 'Lies die letzte Zeile der Fehlermeldung: Dort steht, was schiefging. Die Zeilennummer zeigt, wo.',
        roh: roh.replace(/^Traceback[\s\S]*?(?=  File "<exec>")/m, 'Traceback (most recent call last):\n'),
      };
    }
    return res;
  }

  const ERKLAERUNG = {
    SyntaxError: 'Python versteht diese Zeile nicht. Häufig fehlt eine Klammer, ein Anführungszeichen oder ein Doppelpunkt `:` am Ende von `if`, `for`, `while` oder `def`.',
    IndentationError: 'Die Einrückung stimmt nicht. Nach einer Zeile mit `:` müssen die folgenden Zeilen eingerückt sein – üblich sind 4 Leerzeichen, und alle Zeilen eines Blocks gleich weit.',
    TabError: 'Tabulatoren und Leerzeichen wurden gemischt. Nutze für Einrückungen nur Leerzeichen.',
    NameError: 'Dieser Name ist Python unbekannt. Tippfehler? Groß-/Kleinschreibung? Oder wurde die Variable erst später (oder gar nicht) angelegt?',
    TypeError: 'Zwei Werte passen nicht zusammen – zum Beispiel Text + Zahl. Wandle mit `str()` oder `int()` um, oder prüfe die Anzahl der Argumente einer Funktion.',
    ValueError: 'Der Wert hat das falsche Format, zum Beispiel `int("abc")` oder `int("3.5")`.',
    ZeroDivisionError: 'Division durch null ist nicht erlaubt.',
    IndexError: 'Diese Position gibt es in der Liste nicht. Denk daran: Python zählt ab 0, das letzte Element hat die Position `len(liste) - 1`.',
    KeyError: 'Diesen Schlüssel gibt es im Dictionary nicht. Prüfe die Schreibweise oder nutze `.get()`.',
    AttributeError: 'Diese Methode oder Eigenschaft gibt es für diesen Datentyp nicht. Prüfe Schreibweise und Typ (z. B. mit `type()`).',
    EOFError: 'Das Programm wollte mit `input()` etwas einlesen, aber es gab keine Eingabe mehr. Trage im Feld „Eingaben" eine Zeile pro `input()` ein.',
    ModuleNotFoundError: 'Dieses Modul ist hier nicht verfügbar. Im Browser gibt es die Standardbibliothek, aber keine nachinstallierten Pakete.',
    ImportError: 'Der Import hat nicht geklappt. Prüfe den Namen des Moduls bzw. der Funktion.',
    AssertionError: 'Eine Prüfung mit `assert` ist fehlgeschlagen: Das Ergebnis entspricht nicht der Erwartung.',
    RecursionError: 'Eine Funktion ruft sich zu oft selbst auf. Fehlt die Abbruchbedingung?',
    LadeFehler: 'Python wird beim ersten Start aus dem Internet geladen (einige MB). Prüfe deine Verbindung und versuche es erneut. HTML, CSS und JavaScript funktionieren auch offline.',
    Zeitlimit: 'Das Programm wurde abgebrochen. Meist steckt eine Endlosschleife dahinter: Ändert sich die Bedingung deiner `while`-Schleife wirklich irgendwann?',
  };

  // Automatische Prüfungen für Python-Aufgaben (führen den Code in der Sandbox aus)
  //   pySrc     { muster, min, nicht }        – Quelltext enthält Muster (mindestens min-mal)
  //   pyAusgabe { eingabe, erwartet, nicht }  – Ausgabe passt zum regulären Ausdruck
  //   pyTest    { eingabe, test }             – Python-Code (z. B. assert) läuft nach dem Programm fehlerfrei
  // Prüfmeldungen gleich in der eingestellten Sprache erzeugen
  const tx = (s) => (s && CA.sprache ? CA.sprache.t(s) : s);
  async function pruefen(checks, code, opts) {
    opts = opts || {};
    const cache = new Map();
    const lauf = (stdin, test) => {
      const key = stdin + '\u0000' + (test || '');
      if (!cache.has(key)) cache.set(key, run(code, { stdin, test, zeitlimit: opts.zeitlimit || 5000 }));
      return cache.get(key);
    };
    const results = [];
    for (const c0 of checks || []) {
      const c = CA.inhalt && CA.inhalt.sprachVariante ? CA.inhalt.sprachVariante(c0) : c0;
      let ok = false;
      let detail = null;
      try {
        if (c.typ === 'pySrc') {
          const n = (String(code).match(new RegExp(c.muster, 'gm')) || []).length;
          ok = c.nicht ? n === 0 : n >= (c.min || 1);
        } else if (c.typ === 'pyAusgabe') {
          const r = await lauf(c.eingabe || '', '');
          if (r.fehler) detail = tx(r.fehler.typ) + ': ' + tx(r.fehler.meldung);
          else {
            const hit = new RegExp(c.erwartet, 'im').test(r.ausgabe);
            ok = c.nicht ? !hit : hit;
            if (!ok) detail = 'Ausgabe' + (c.eingabe ? ' bei Eingabe „' + c.eingabe.replace(/\n/g, ' / ') + '"' : '') + ': ' + (r.ausgabe.trim() ? '„' + r.ausgabe.trim().slice(0, 160).replace(/\s*\n\s*/g, ' ⏎ ') + '"' : '(keine)');
          }
        } else if (c.typ === 'pyTest') {
          const r = await lauf(c.eingabe || '', c.test);
          ok = !r.fehler;
          if (r.fehler) detail = r.fehler.typ === 'AssertionError' ? (r.fehler.meldung || 'Ergebnis stimmt noch nicht.') : tx(r.fehler.typ) + ': ' + tx(r.fehler.meldung);
        }
      } catch (e) {
        ok = false;
        detail = String(e && e.message || e);
      }
      results.push({ label: c.label, ok, tipp: ok ? null : [c.tipp, tx(detail)].filter(Boolean).join(' – ') || null });
    }
    return results;
  }

  CA.python = {
    VERSION,
    ensure,
    run,
    pruefen,
    ERKLAERUNG,
    get status() { return status; },
    get ladefehler() { return ladefehler; },
    beobachten(fn) { beobachter.add(fn); return () => beobachter.delete(fn); },
    istPruefung: (c) => /^py/.test(c.typ),
  };
})();
