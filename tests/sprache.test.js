// Prüft die englische Oberfläche (js/sprache.js, js/sprache-en.js, js/vorschlaege-erklaerungen-en.js)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const CA = require('./laden');

const ROOT = path.join(__dirname, '..');
const EN = CA.spracheEN;
const platzhalter = (s) => [...String(s).matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();

// Englisch einschalten, Funktion ausführen, danach den vorherigen Zustand wiederherstellen
function aufEnglisch(fn) {
  const vorher = CA.app;
  CA.app = { store: { state: { einstellungen: { sprache: 'en' } } } };
  try { return fn(); } finally { CA.app = vorher; }
}

// Alle Texte, die im Code als t('…') stehen
function tAufrufe() {
  const dateien = [];
  const sammeln = (dir) => fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) sammeln(p);
    else if (e.name.endsWith('.js') && e.name !== 'sprache-en.js') dateien.push(p);
  });
  sammeln(path.join(ROOT, 'js'));
  const texte = [];
  const re = /(?<![\w.$])t\(\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")\s*[,)]/g;
  for (const f of dateien) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(re)) texte.push({ datei: path.relative(ROOT, f), text: Function('return ' + m[1])() });
  }
  return texte;
}

test('jeder Text aus t(…) hat eine englische Übersetzung', () => {
  const S = CA.sprache.SCHLUESSEL.en;
  const fehlt = tAufrufe().filter(({ text }) => !(text in EN) && !(text in S) && text.trim() !== '');
  assert.deepEqual(fehlt.map((x) => x.datei + ': ' + x.text), []);
});

test('Übersetzungen haben dieselben Platzhalter wie der deutsche Text', () => {
  const falsch = Object.entries(EN).filter(([de, en]) => platzhalter(de).join() !== platzhalter(en).join());
  assert.deepEqual(falsch.map(([de]) => de), []);
});

test('keine doppelten Schlüssel im Wörterbuch', () => {
  const src = fs.readFileSync(path.join(ROOT, 'js/sprache-en.js'), 'utf8');
  const schluessel = [...src.matchAll(/^\s*('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")\s*:/gm)].map((m) => Function('return ' + m[1])());
  // Kurzinfos stehen mehrere pro Zeile – die zählen wir zusätzlich
  for (const m of src.matchAll(/,[ \t]+('(?:[^'\\\n]|\\.)*')[ \t]*:[ \t]*'/g)) schluessel.push(Function('return ' + m[1])());
  const doppelt = schluessel.filter((k, i) => schluessel.indexOf(k) !== i);
  assert.deepEqual(doppelt, []);
});

test('Spieltexte (Level, Status, Erfolge, Lernbereiche) sind übersetzt', () => {
  aufEnglisch(() => {
    const t = CA.sprache.t;
    const deutsch = /[äöüÄÖÜß]|\b(der|die|das|und|ist|nicht|mit|für|ein|eine|Lektion|Fehler)\b/;
    const texte = [
      ...CA.game.LEVELS.map((l) => l.name),
      ...Object.values(CA.game.STATUS_TEXT),
      ...CA.game.ERFOLGE.flatMap((e) => [e.titel, e.text, e.geplant].filter(Boolean)),
      ...CA.inhalt.TRACKS.map((x) => x.lang),
    ];
    const offen = texte.filter((s) => deutsch.test(t(s)));
    assert.deepEqual(offen, []);
  });
});

test('Kurzinfos und Erklärungen der Vorschläge gibt es auf Englisch', () => {
  const de = Object.keys(CA.vorschlaegeErklaerungen).sort();
  const en = Object.keys(CA.vorschlaegeErklaerungenEN).sort();
  assert.deepEqual(en, de, 'beide Dateien haben dieselben Schlüssel');
  const infos = new Set(CA.vorschlaege.katalog().map((i) => i.info).filter((i) => i && /[a-zäöü]{2}/i.test(i)));
  const ohne = [...infos].filter((i) => !(i in EN) && /[A-Za-zÄÖÜäöü]{3}/.test(i) && !/^[\w.]+\.$/.test(i));
  assert.deepEqual(ohne, []);
  aufEnglisch(() => {
    const r = CA.vorschlaege.finden('html', '<h', '');
    assert.ok(r.items.every((it) => !/[äöüß]/.test(it.erklaerung)), 'Erklärungen kommen aus der englischen Datei');
    const zu = CA.vorschlaege.finden('html', '<div>\n</', '');
    assert.match(zu.items[0].erklaerung, /^Closes the most recently opened `<div>`/);
  });
});

test('Muster übersetzen zusammengesetzte Texte, auch verschachtelt', () => {
  aufEnglisch(() => {
    const t = CA.sprache.t;
    assert.equal(t('Wissenstest Python 3'), 'Quiz Python 3');
    assert.equal(t('Lektion 4 abgeschlossen'), 'Lesson 4 completed');
    assert.equal(t('Aufgabe aus Lektion 2 bestanden'), 'Task from Lesson 2 passed');
    assert.equal(t('Serie: {n} Tage', { n: 5 }), 'Streak: 5 days');
    assert.equal(t('Unbekannte Eigenschaft `colr` – Tippfehler? Der Browser ignoriert diese Zeile.'), 'Unknown property `colr` – a typo? The browser ignores this line.');
  });
  // Auf Deutsch bleibt alles, wie es ist – nur Platzhalter werden ersetzt
  assert.equal(CA.sprache.t('Serie: {n} Tage', { n: 5 }), 'Serie: 5 Tage');
  assert.equal(CA.sprache.t('Wissenstest Python 3'), 'Wissenstest Python 3');
});

test('Hinweise des Linters erscheinen auf Englisch', () => {
  const html = '<!doctype html>\n<html>\n<body>\n<img src="a.png">\n<foo>x</foo>\n<div>\n<p class="a" id="x">Hi</p>\n<p id="x">Hi</p>\n</body>\n</html>';
  const css = 'body {\n  colr: red;\n  margin: 10 px;\n  color red\n}\n.a { width: 100px }\n}';
  const rows = [...CA.linter.lintHTML(html), ...CA.linter.lintCSS(css)];
  assert.ok(rows.length >= 5, 'genug Meldungen zum Prüfen');
  aufEnglisch(() => {
    const deutsch = rows.map((r) => CA.sprache.t(r.text)).filter((s) => /[äöüß]|\b(der|die|das|und|ist|nicht|fehlt|wird)\b/.test(s));
    assert.deepEqual(deutsch, []);
  });
});

test('gespeicherte XP-Gründe bleiben deutsch (Name der Lektion ohne Übersetzung)', () => {
  const l = CA.inhalt.alle.find((x) => x.track === 'web');
  aufEnglisch(() => {
    assert.equal(CA.inhalt.name(l), 'Lesson ' + l.nr);
    assert.equal(CA.inhalt.name(l, true), 'Lektion ' + l.nr);
  });
});
