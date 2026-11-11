/* C++ im Browser mit Clang als WebAssembly (@yowasp/clang)
   Ablauf: Dein Code wird mit einem echten Clang-Compiler zu WebAssembly übersetzt und dann ausgeführt.
   Gleicher Sicherheitsaufbau wie bei Python und SQL:
   1. Unsichtbares <iframe sandbox="allow-scripts"> ohne allow-same-origin – kein Zugriff auf die App.
   2. Darin ein Web Worker mit Compiler und Programm. Hängt ein Programm (Endlosschleife),
      wird nur der Worker nach dem Zeitlimit beendet und neu gestartet.
   3. Eine Content-Security-Policy erlaubt Netzwerkzugriffe nur zum CDN, von dem der Compiler geladen wird.
   Das fertige Programm bekommt nur Ein- und Ausgabe (WASI): kein Netzwerk, keine Dateien, keine App.
   Beim ersten Start lädt der Browser den Compiler (etwa 22 MB) und speichert ihn zwischen.
   Hinweis: Die mitgelieferte Standardbibliothek unterstützt keine Exceptions (try/catch). */
(function () {
  const CA = (globalThis.CA = globalThis.CA || {});

  const VERSION = '21.1.4-3';
  const CDN = 'https://cdn.jsdelivr.net/npm/@yowasp/clang@' + VERSION + '/gen/';
  const ZEITLIMIT = 5000;          // ms für die Ausführung des Programms
  const KOMPILIER_LIMIT = 60000;   // ms für das Übersetzen
  const MAX_ZEICHEN = 160000;      // Ausgaben darüber hinaus werden abgebrochen
  const FLAGS = ['-std=c++20', '-fno-exceptions', '-Wall', '-fno-color-diagnostics'];

  // Läuft im Worker: lädt den Compiler, übersetzt und führt aus
  const WORKER = `
    const FLAGS = ${JSON.stringify(FLAGS)};
    let clang = null;
    let letzterAnteil = -1;
    const fortschritt = (s) => {
      const anteil = s.totalLength ? Math.floor(s.doneLength / s.totalLength * 100) : 0;
      if (anteil !== letzterAnteil) { letzterAnteil = anteil; postMessage({ t: 'fortschritt', anteil }); }
    };
    const bereit = import('${CDN}bundle.js')
      .then(async (m) => {
        clang = m;
        // Einmal aufwärmen: lädt den Compiler und seine Bibliotheken
        await m.runClang(['clang++', ...FLAGS, 'w.cpp', '-o', 'w.wasm'], { 'w.cpp': 'int main() { return 0; }' },
          { stdout: null, stderr: null, fetchProgress: fortschritt });
        postMessage({ t: 'bereit' });
      })
      .catch((e) => postMessage({ t: 'ladefehler', msg: String(e && e.message || e) }));

    // Übersetzte Programme merken: Prüfungen mit mehreren Eingaben müssen nur einmal kompilieren
    const cache = new Map();
    async function kompilieren(code) {
      if (cache.has(code)) return cache.get(code);
      let diag = '';
      const dec = new TextDecoder();
      const sammeln = (b) => { if (b) diag += dec.decode(b, { stream: true }); };
      let erg;
      try {
        const files = await clang.runClang(['clang++', ...FLAGS, 'main.cpp', '-o', 'main.wasm'], { 'main.cpp': code }, { stdout: sammeln, stderr: sammeln });
        erg = { ok: true, modul: await WebAssembly.compile(files['main.wasm']), diag };
      } catch (e) {
        if (!e || e.code === undefined) throw e;
        erg = { ok: false, diag };
      }
      cache.set(code, erg);
      if (cache.size > 8) cache.delete(cache.keys().next().value);
      return erg;
    }

    // Minimales WASI (preview1): nur Ein- und Ausgabe, keine Dateien, kein Netzwerk
    class Ende { constructor(code, grund) { this.code = code; this.grund = grund; } }
    function ausfuehren(modul, stdin) {
      const enc = new TextEncoder(), dec = new TextDecoder();
      // Eingaben zeilenweise ausliefern, damit erkennbar ist, wann das Programm auf eine Eingabe wartet
      const zeilen = stdin ? stdin.replace(/\\n$/, '').split('\\n').map((z) => enc.encode(z + '\\n')) : [];
      let zi = 0, rest = null;
      let out = '', anzeige = '';
      let mem = null;
      const dv = () => new DataView(mem.buffer);
      const imp = {
        fd_write(fd, iovs, n, nw) {
          if (fd !== 1 && fd !== 2) return 8;
          let t = 0;
          for (let i = 0; i < n; i++) {
            const p = dv().getUint32(iovs + i * 8, true), l = dv().getUint32(iovs + i * 8 + 4, true);
            const s = dec.decode(new Uint8Array(mem.buffer, p, l));
            out += s; anzeige += s; t += l;
          }
          dv().setUint32(nw, t, true);
          if (anzeige.length > ${MAX_ZEICHEN}) throw new Ende(null, 'ausgabe');
          return 0;
        },
        fd_read(fd, iovs, n, nr) {
          if (fd !== 0) return 8;
          if (!rest && zi < zeilen.length) {
            rest = zeilen[zi++];
            const z = dec.decode(rest);
            anzeige += z;   // Wie im Terminal: Die Eingabe erscheint mit Zeilenumbruch
            out += '\\n';
          }
          let t = 0;
          for (let i = 0; i < n && rest; i++) {
            const p = dv().getUint32(iovs + i * 8, true), l = dv().getUint32(iovs + i * 8 + 4, true);
            const c = Math.min(l, rest.length);
            new Uint8Array(mem.buffer, p, c).set(rest.subarray(0, c));
            rest = c < rest.length ? rest.subarray(c) : null;
            t += c;
          }
          dv().setUint32(nr, t, true);
          return 0;
        },
        proc_exit(code) { throw new Ende(code); },
        args_sizes_get(a, b) { dv().setUint32(a, 0, true); dv().setUint32(b, 0, true); return 0; },
        args_get() { return 0; },
        environ_sizes_get(a, b) { dv().setUint32(a, 0, true); dv().setUint32(b, 0, true); return 0; },
        environ_get() { return 0; },
        fd_close() { return 0; },
        fd_seek() { return 70; },
        fd_fdstat_get(fd, p) {
          if (fd > 2) return 8;
          dv().setUint8(p, 2); dv().setUint16(p + 2, 0, true);
          dv().setBigUint64(p + 8, 0n, true); dv().setBigUint64(p + 16, 0n, true);
          return 0;
        },
        fd_prestat_get() { return 8; },
        fd_prestat_dir_name() { return 8; },
        clock_time_get(id, prec, p) { dv().setBigUint64(p, BigInt(Date.now()) * 1000000n, true); return 0; },
        clock_res_get(id, p) { dv().setBigUint64(p, 1000000n, true); return 0; },
        random_get(p, l) { crypto.getRandomValues(new Uint8Array(mem.buffer, p, l)); return 0; },
        sched_yield() { return 0; },
      };
      const wasi = new Proxy(imp, { get: (o, k) => o[k] || (() => 52) });   // 52 = Funktion nicht unterstützt
      const inst = new WebAssembly.Instance(modul, { wasi_snapshot_preview1: wasi });
      mem = inst.exports.memory;
      let code = 0, absturz = null;
      try { inst.exports._start(); }
      catch (e) {
        if (e instanceof Ende) { if (e.grund === 'ausgabe') absturz = 'Ausgabe zu lang'; else code = e.code; }
        else absturz = String(e && e.message || e);
      }
      return { out, anzeige, code, absturz };
    }

    onmessage = async (e) => {
      const a = e.data;
      await bereit;
      if (!clang) return postMessage({ t: 'ergebnis', id: a.id, ok: false, phase: 'laden' });
      try {
        const k = await kompilieren(a.code);
        if (!k.ok) return postMessage({ t: 'ergebnis', id: a.id, ok: false, phase: 'kompilieren', diag: k.diag });
        postMessage({ t: 'laeuft', id: a.id });
        const r = ausfuehren(k.modul, a.stdin);
        postMessage({ t: 'ergebnis', id: a.id, ok: !r.absturz, phase: 'ausfuehren', diag: k.diag, out: r.out, anzeige: r.anzeige, exitCode: r.code, absturz: r.absturz });
      } catch (err) {
        postMessage({ t: 'ergebnis', id: a.id, ok: false, phase: 'intern', absturz: String(err && err.message || err) });
      }
    };
  `;

  // Läuft im Sandbox-iframe: verwaltet Worker und Zeitlimits (Übersetzen großzügig, Ausführen knapp)
  const RUNNER = function () {
    var url = URL.createObjectURL(new Blob([CODE], { type: 'text/javascript' }));
    var w = null, bereit = false, job = null;
    function send(m) { m.__cpp = 1; parent.postMessage(m, '*'); }
    function abschliessen(m) { if (job) clearTimeout(job.timer); job = null; send(m); }
    function abbrechen(phase) {
      w.terminate();
      abschliessen({ t: 'ergebnis', id: job.id, ok: false, phase: phase, zeitlimit: true });
      start();
    }
    function los() {
      job.gesendet = true;
      job.timer = setTimeout(function () { abbrechen('kompilieren'); }, KOMPILIER_LIMIT);
      w.postMessage({ id: job.id, code: job.code, stdin: job.stdin });
    }
    function ladefehler(msg) {
      send({ t: 'ladefehler', msg: msg });
      if (job) abschliessen({ t: 'ergebnis', id: job.id, ok: false, phase: 'laden' });
    }
    function start() {
      bereit = false;
      w = new Worker(url);
      send({ t: 'laedt' });
      w.onmessage = function (e) {
        var d = e.data;
        if (d.t === 'bereit') { bereit = true; send(d); if (job && !job.gesendet) los(); }
        else if (d.t === 'fortschritt') send(d);
        else if (d.t === 'ladefehler') ladefehler(d.msg);
        else if (d.t === 'laeuft' && job && job.id === d.id) {
          clearTimeout(job.timer);
          job.timer = setTimeout(function () { abbrechen('ausfuehren'); }, job.zeitlimit);
        }
        else if (d.t === 'ergebnis' && job && job.id === d.id) abschliessen(d);
      };
      w.onerror = function (e) { ladefehler(e.message || 'Worker-Fehler'); };
    }
    window.addEventListener('message', function (e) {
      if (e.source !== parent) return;
      var a = e.data;
      if (!a || a.__cpp !== 1) return;
      job = { id: a.id, code: a.code, stdin: a.stdin, zeitlimit: a.zeitlimit, gesendet: false };
      if (bereit) los();
    });
    start();
  };

  function runnerDoc() {
    const csp = "default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net blob:; worker-src blob:; connect-src https://cdn.jsdelivr.net";
    return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + csp + '"><script>' +
      'var KOMPILIER_LIMIT=' + KOMPILIER_LIMIT + ';var CODE=' + JSON.stringify(WORKER).replace(/<\//g, '<\\/') + ';(' + RUNNER.toString() + ')();<\/script>';
  }

  let frame = null;
  let frameBereit = null;
  let status = 'aus';            // aus | laedt | bereit | fehler
  let fortschritt = null;        // 0–100 beim ersten Laden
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
    frame.setAttribute('title', 'C++-Laufzeit (unsichtbar)');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = 'position:absolute;width:0;height:0;border:0;visibility:hidden';
    let meldeBereit;
    frameBereit = new Promise((r) => { meldeBereit = r; });
    window.addEventListener('message', (e) => {
      if (!frame || e.source !== frame.contentWindow) return;
      const d = e.data;
      if (!d || d.__cpp !== 1) return;
      meldeBereit();
      if (d.t === 'laedt') { fortschritt = null; setStatus('laedt'); }
      else if (d.t === 'fortschritt') { fortschritt = d.anteil; setStatus('laedt'); }
      else if (d.t === 'bereit') { ladefehler = null; fortschritt = null; setStatus('bereit'); }
      else if (d.t === 'ladefehler') { ladefehler = String(d.msg || ''); setStatus('fehler'); }
      else if (d.t === 'ergebnis' && offen.has(d.id)) { offen.get(d.id)(d); offen.delete(d.id); }
    });
    frame.srcdoc = runnerDoc();
    document.body.appendChild(frame);
    setStatus('laedt');
  }

  // Übersetzt und startet ein Programm. Aufträge laufen nacheinander.
  function run(code, opts) {
    opts = opts || {};
    ensure();
    const zeitlimit = opts.zeitlimit || ZEITLIMIT;
    const job = warteschlange.then(() => frameBereit).then(() => new Promise((resolve) => {
      const id = ++zaehler;
      const start = Date.now();
      offen.set(id, (d) => resolve(auswerten(d, Date.now() - start, zeitlimit)));
      frame.contentWindow.postMessage({ __cpp: 1, id, code: String(code || ''), stdin: opts.stdin || '', zeitlimit }, '*');
    }));
    warteschlange = job.catch(() => {});
    return job;
  }

  // Compiler-Meldungen zerlegen: „main.cpp:3:12: error: …"
  function meldungen(diag) {
    const liste = [];
    for (const m of String(diag || '').matchAll(/^main\.cpp:(\d+):(\d+): (fatal error|error|warning): (.*)$/gm)) {
      liste.push({ zeile: +m[1], spalte: +m[2], art: m[3] === 'warning' ? 'warnung' : 'fehler', text: m[4] });
    }
    for (const m of String(diag || '').matchAll(/^wasm-ld: error: (.*)$/gm)) liste.push({ zeile: null, spalte: null, art: 'fehler', text: m[1] });
    return liste;
  }

  function auswerten(d, dauer, zeitlimit) {
    const res = { ok: !!d.ok, ausgabe: String(d.out || ''), anzeige: String(d.anzeige || d.out || ''), dauer, fehler: null, warnungen: [], exitCode: d.exitCode || 0, phase: d.phase };
    const liste = meldungen(d.diag);
    res.warnungen = liste.filter((x) => x.art === 'warnung').map((x) => Object.assign(x, { erklaerung: erklaeren(x.text) }));
    const roh = String(d.diag || '').trim();
    if (d.zeitlimit) {
      res.fehler = d.phase === 'kompilieren'
        ? { typ: 'Zeitlimit', meldung: 'Das Übersetzen dauerte zu lange.', zeile: null, erklaerung: 'Der Compiler brauchte ungewöhnlich lange. Versuche es noch einmal – beim ersten Start wird er noch geladen.', roh: '' }
        : { typ: 'Zeitlimit', meldung: 'Das Programm lief länger als ' + Math.round(zeitlimit / 1000) + ' Sekunden.', zeile: null, erklaerung: ERKLAERUNG.Zeitlimit, roh: '' };
    } else if (d.phase === 'laden') {
      res.fehler = { typ: 'LadeFehler', meldung: 'Der C++-Compiler konnte nicht geladen werden.', zeile: null, erklaerung: ERKLAERUNG.LadeFehler, roh: '' };
    } else if (d.phase === 'kompilieren') {
      const erster = liste.find((x) => x.art === 'fehler') || { text: roh.split('\n').pop() || 'Übersetzen fehlgeschlagen', zeile: null };
      const typ = typVon(erster.text);
      res.fehler = { typ, meldung: erster.text, zeile: erster.zeile, erklaerung: ERKLAERUNG[typ] || ERKLAERUNG.Compilerfehler, roh };
    } else if (d.absturz) {
      const typ = /divide by zero|integer overflow/i.test(d.absturz) ? 'Division durch null'
        : /unreachable/i.test(d.absturz) ? 'Programmabbruch'
          : /out of bounds/i.test(d.absturz) ? 'Speicherfehler'
            : /call stack|stack overflow/i.test(d.absturz) ? 'Zu tiefe Rekursion'
              : d.absturz === 'Ausgabe zu lang' ? 'Ausgabe zu lang' : 'Absturz';
      res.fehler = { typ, meldung: d.absturz, zeile: null, erklaerung: ERKLAERUNG[typ] || ERKLAERUNG.Absturz, roh: '' };
    }
    return res;
  }

  // Clang-Meldung → verständlicher Fehlertyp
  const FEHLERARTEN = [
    [/expected ';'/, 'Semikolon fehlt'],
    [/'[^']+' file not found/, 'Include nicht gefunden'],
    [/no (member|type) named '\w+' in namespace 'std'/, 'Include fehlt'],
    [/use of undeclared identifier/, 'Name unbekannt'],
    [/unknown type name/, 'Typ unbekannt'],
    [/missing terminating/, 'Anführungszeichen fehlt'],
    [/expected '[)\]}]'|extraneous closing brace|expected '\{'/, 'Klammer fehlt'],
    [/expected expression/, 'Ausdruck fehlt'],
    [/invalid operands to binary expression|no viable conversion|cannot initialize|incompatible|no viable overloaded/, 'Typen passen nicht'],
    [/no matching function for call|too (few|many) arguments/, 'Falscher Aufruf'],
    [/redefinition of|redeclaration of/, 'Doppelt angelegt'],
    [/undefined symbol: (main|__main_argc_argv)/, 'main fehlt'],
    [/undefined symbol/, 'Funktion fehlt'],
    [/cannot use 'try'|cannot use 'throw'|exceptions? (are )?disabled/i, 'Exceptions nicht verfügbar'],
    [/non-void function does not return a value/, 'return fehlt'],
    [/cannot assign to variable .* with const|read-only variable/, 'Konstante geändert'],
  ];
  function typVon(text) { return (FEHLERARTEN.find(([re]) => re.test(text)) || [null, 'Compilerfehler'])[1]; }

  const WARNUNGEN = [
    [/is uninitialized when used|may be uninitialized/, 'Die Variable hat noch keinen Wert, wird aber schon benutzt. Gib ihr bei der Deklaration einen Startwert, z. B. `int summe = 0;`.'],
    [/unused variable/, 'Diese Variable wird angelegt, aber nie benutzt. Tippfehler im Namen – oder kann sie weg?'],
    [/using the result of an assignment as a condition|parentheses around assignment/, 'In der Bedingung steht `=` (Zuweisung) statt `==` (Vergleich). Das ist fast immer ein Fehler.'],
    [/comparison of integers of different signs/, 'Hier wird eine Zahl mit Vorzeichen mit einer ohne Vorzeichen verglichen (z. B. `int` mit `.size()`). Bei negativen Zahlen kann das falsch ausgehen.'],
    [/implicit conversion .* changes value/, 'Beim Umwandeln geht ein Teil des Werts verloren, z. B. die Nachkommastellen, wenn ein `double` in einem `int` landet.'],
    [/control reaches end of non-void function|non-void function does not return/, 'Die Funktion soll einen Wert zurückgeben, aber nicht jeder Weg endet mit `return`.'],
  ];
  function erklaeren(text) { return (WARNUNGEN.find(([re]) => re.test(text)) || [null, 'Der Compiler hält diese Stelle für verdächtig. Das Programm läuft trotzdem – prüfe aber, ob es wirklich so gemeint ist.'])[1]; }

  const ERKLAERUNG = {
    'Semikolon fehlt': 'In C++ endet jede Anweisung mit einem Semikolon `;`. Der Compiler zeigt oft auf die Zeile **danach** oder auf das Ende der Zeile davor – schau dir beide an.',
    'Include nicht gefunden': 'Diese Bibliothek gibt es nicht. Prüfe den Namen in `#include <…>` – z. B. `<iostream>`, `<string>`, `<vector>`.',
    'Include fehlt': 'Das gesuchte Werkzeug ist in einer Bibliothek, die noch nicht eingebunden ist. Ergänze oben das passende `#include`, z. B. `#include <string>` für `std::string` oder `#include <vector>` für `std::vector`.',
    'Name unbekannt': 'Diesen Namen kennt der Compiler nicht. Tippfehler? Groß-/Kleinschreibung? Wurde die Variable schon deklariert – und im richtigen Block? Bei `cout`, `cin`, `string` und `endl` fehlt oft das `std::` davor.',
    'Typ unbekannt': 'Diesen Datentyp kennt der Compiler nicht. Bei `string` oder `vector` fehlt meist `std::` davor oder das passende `#include`.',
    'Anführungszeichen fehlt': 'Ein Text in Anführungszeichen wurde nicht geschlossen. Texte stehen in doppelten Anführungszeichen `"…"`, einzelne Zeichen in einfachen `\'a\'`.',
    'Klammer fehlt': 'Eine Klammer passt nicht. Zu jeder öffnenden Klammer `( [ {` gehört eine schließende. Die Einrückung hilft dir, den fehlenden Gegenpart zu finden.',
    'Ausdruck fehlt': 'An dieser Stelle erwartet der Compiler einen Wert oder eine Rechnung, findet aber etwas anderes – oft ein überflüssiges Zeichen oder eine fehlende Zahl.',
    'Typen passen nicht': 'Zwei Werte passen nicht zusammen, z. B. Text und Zahl. C++ prüft Typen streng. Wandle bei Bedarf um, etwa mit `std::to_string(zahl)` oder `std::stoi(text)`.',
    'Falscher Aufruf': 'Die Funktion wird mit der falschen Anzahl oder Art von Werten aufgerufen. Vergleiche den Aufruf mit der Definition der Funktion.',
    'Doppelt angelegt': 'Dieser Name wurde im selben Bereich schon einmal deklariert. Jede Variable darf pro Block nur einmal mit Typ angelegt werden – danach nur noch ohne Typ verwenden.',
    'main fehlt': 'Jedes C++-Programm braucht genau eine Funktion `int main()`. Dort startet das Programm.',
    'Funktion fehlt': 'Eine Funktion wird aufgerufen, ist aber nirgends vollständig definiert. Prüfe Name und Parameter.',
    'Exceptions nicht verfügbar': 'Im Browser-Compiler dieser App sind Exceptions (`try`, `throw`, `catch`) abgeschaltet. Melde Fehler stattdessen über Rückgabewerte.',
    'return fehlt': 'Die Funktion verspricht einen Rückgabewert, gibt aber nicht auf jedem Weg einen zurück. Ergänze `return …;`.',
    'Konstante geändert': 'Dieser Wert ist mit `const` als unveränderlich markiert und darf nicht geändert werden.',
    Compilerfehler: 'Lies die Meldung genau: Sie nennt Zeile und Spalte. Der eigentliche Fehler steht manchmal kurz davor.',
    'Division durch null': 'Das Programm hat durch null geteilt. Bei ganzen Zahlen ist das in C++ verboten – prüfe vorher mit `if`, ob der Teiler 0 ist.',
    Programmabbruch: 'Das Programm wurde abgebrochen. Häufige Ursache: Zugriff mit `.at()` auf eine Position, die es nicht gibt, oder ein fehlgeschlagenes `assert`.',
    Speicherfehler: 'Das Programm hat auf Speicher zugegriffen, der ihm nicht gehört – etwa über einen ungültigen Zeiger oder weit außerhalb eines Arrays.',
    'Zu tiefe Rekursion': 'Eine Funktion ruft sich zu oft selbst auf. Fehlt die Abbruchbedingung?',
    'Ausgabe zu lang': 'Das Programm hat sehr viel ausgegeben und wurde gestoppt. Steckt eine Schleife dahinter, die nie endet?',
    Absturz: 'Das Programm ist abgestürzt. Prüfe Array-Grenzen, Zeiger und Divisionen.',
    LadeFehler: 'Der C++-Compiler wird beim ersten Start aus dem Internet geladen (etwa 22 MB). Prüfe deine Verbindung und versuche es erneut.',
    Zeitlimit: 'Das Programm wurde abgebrochen, weil es zu lange lief. Meist steckt eine Endlosschleife dahinter: Ändert sich die Bedingung deiner Schleife wirklich irgendwann? Wartet `cin` auf eine Eingabe, die im Eingabefeld fehlt?',
  };

  // Automatische Prüfungen für C++-Aufgaben
  //   cppSrc     { muster, min, nicht }        – Quelltext (ohne Kommentare) enthält Muster
  //   cppAusgabe { eingabe, erwartet, nicht }  – Programmausgabe passt zum regulären Ausdruck (Flags „im")
  // Prüfmeldungen gleich in der eingestellten Sprache erzeugen
  const tx = (s) => (s && CA.sprache ? CA.sprache.t(s) : s);
  async function pruefen(checks, code, opts) {
    opts = opts || {};
    const cache = new Map();
    const lauf = (stdin) => {
      if (!cache.has(stdin)) cache.set(stdin, run(code, { stdin, zeitlimit: opts.zeitlimit || 3000 }));
      return cache.get(stdin);
    };
    const ohneKommentare = String(code || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/[^\n]*/g, '');
    const results = [];
    for (const c0 of checks || []) {
      const c = CA.inhalt && CA.inhalt.sprachVariante ? CA.inhalt.sprachVariante(c0) : c0;
      let ok = false;
      let detail = null;
      try {
        if (c.typ === 'cppSrc') {
          const n = (ohneKommentare.match(new RegExp(c.muster, 'gm')) || []).length;
          ok = c.nicht ? n === 0 : n >= (c.min || 1);
        } else if (c.typ === 'cppAusgabe') {
          const r = await lauf(c.eingabe || '');
          if (r.fehler) detail = tx(r.fehler.typ) + (r.fehler.zeile ? ' ' + tx('in Zeile') + ' ' + r.fehler.zeile : '') + ': ' + tx(r.fehler.meldung);
          else {
            const hit = new RegExp(c.erwartet, 'im').test(r.ausgabe);
            ok = c.nicht ? !hit : hit;
            if (!ok) detail = 'Ausgabe' + (c.eingabe ? ' bei Eingabe „' + c.eingabe.replace(/\n/g, ' / ') + '"' : '') + ': ' + (r.ausgabe.trim() ? '„' + r.ausgabe.trim().slice(0, 160).replace(/\s*\n\s*/g, ' ⏎ ') + '"' : '(keine)');
          }
        }
      } catch (e) {
        detail = String(e && e.message || e);
      }
      results.push({ label: c.label, ok, tipp: ok ? null : [c.tipp, tx(detail)].filter(Boolean).join(' – ') || null });
    }
    return results;
  }

  CA.cpp = {
    VERSION,
    ensure,
    run,
    pruefen,
    ERKLAERUNG,
    get status() { return status; },
    get fortschritt() { return fortschritt; },
    get ladefehler() { return ladefehler; },
    beobachten(fn) { beobachter.add(fn); return () => beobachter.delete(fn); },
    istPruefung: (c) => /^cpp/.test(c.typ),
  };
})();
