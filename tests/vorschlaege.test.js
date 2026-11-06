// Prüft die Vorschläge beim Tippen (js/vorschlaege.js)
const test = require('node:test');
const assert = require('node:assert/strict');
const CA = require('./laden');

const { finden, vorbereiten, sqlWoerter } = CA.vorschlaege;
const labels = (r) => (r ? r.items.map((i) => i.label) : []);

test('HTML: nach „<" werden Tags vorgeschlagen, html mit lang und Einrückung', () => {
  const r = finden('html', '<!doctype html>\n<ht', '');
  assert.equal(r.laenge, 3);
  assert.deepEqual(labels(r), ['html']);
  assert.match(r.items[0].einfuegen, /^<html lang="de">\n\t\$0\n<\/html>$/);
  assert.ok(labels(finden('html', '<', '')).length >= 5, 'nach „<" allein gibt es eine Auswahl');
});

test('HTML: Attribute im öffnenden Tag, nicht in Anführungszeichen oder Text', () => {
  assert.ok(labels(finden('html', '<html ', '')).includes('lang'), '<html + Leerzeichen → lang');
  assert.deepEqual(labels(finden('html', '<img s', '')), ['src', 'style']);
  assert.equal(finden('html', '<a href="se', ''), null, 'innerhalb von Anführungszeichen');
  assert.equal(finden('html', '<p>Hallo welt', ''), null, 'im Text nach einem fertigen Tag');
});

test('HTML: Doctype, Grundgerüst und passendes Schluss-Tag', () => {
  assert.deepEqual(labels(finden('html', '<!Doc', '')), ['doctype']);
  assert.equal(finden('html', '!', '').items[0].info, 'HTML-Grundgerüst');
  assert.deepEqual(labels(finden('html', '<div>\n  <p>Text</p>\n</', '')), ['div']);
});

test('HTML: eingebettetes CSS wird als CSS behandelt', () => {
  const r = finden('html', '<style>\n  h1 {\n    col', '');
  assert.deepEqual(labels(r), ['color']);
  assert.equal(r.items[0].einfuegen, 'color: $0;');
});

test('CSS: Eigenschaften im Block, Werte nach dem Doppelpunkt, Selektoren außerhalb', () => {
  assert.deepEqual(labels(finden('css', '.box {\n  disp', '')), ['display']);
  assert.deepEqual(labels(finden('css', '.box {\n  display: f', '')), ['flex']);
  assert.deepEqual(labels(finden('css', 'bo', '')), ['body']);
  assert.equal(finden('css', '.box {\n  color: red;\n}\n', ''), null);
});

test('JavaScript: Mitglieder nach dem Punkt und Schlüsselwörter', () => {
  assert.deepEqual(labels(finden('js', 'console.l', '')), ['log']);
  assert.ok(labels(finden('js', 'document.', '')).includes('querySelector'));
  assert.deepEqual(labels(finden('js', 'fun', '')), ['function']);
});

test('Python: Funktionen, Blöcke mit Sprungmarken und Methoden nach dem Punkt', () => {
  assert.deepEqual(labels(finden('py', 'pri', '')), ['print']);
  assert.equal(finden('py', 'if', '').items[0].einfuegen, 'if $1:\n\t$0');
  assert.ok(labels(finden('py', 'namen.app', '')).includes('append'));
  assert.equal(finden('py', 'x = 3.', ''), null, 'Kommazahl ist kein Methodenaufruf');
});

test('SQL: Schlüsselwörter groß, Tabellen und Spalten aus der Beispieldatenbank', () => {
  assert.deepEqual(labels(finden('sql', 'sel', '')), ['SELECT']);
  const woerter = sqlWoerter(CA.inhalt.datenbank('spieleshop').sql);
  assert.ok(woerter.includes('spiele') && woerter.includes('bewertung') && woerter.includes('kunde_id'));
  assert.ok(labels(finden('sql', 'SELECT * FROM spi', '', woerter)).includes('spiele'));
});

test('C++: std::, Methoden, include und Grundgerüst', () => {
  assert.deepEqual(labels(finden('cpp', 'std::co', '')), ['cout', 'count']);
  assert.ok(labels(finden('cpp', 'zahlen.pu', '')).includes('push_back'));
  assert.ok(labels(finden('cpp', '#inc', '')).includes('#include <iostream>'));
  assert.ok(labels(finden('cpp', 'int ma', '')).includes('int main') || labels(finden('cpp', 'ma', '')).includes('max'), 'main-Vorlage');
  assert.equal(finden('cpp', 'cout', '').items[0].einfuegen, 'std::cout << $0 << std::endl;', 'cout ohne std:: wird ergänzt');
});

test('Eigene Namen aus dem Dokument werden vorgeschlagen', () => {
  const text = 'punktestand = 0\npunktestand = punktestand + 1\npu';
  assert.ok(labels(finden('py', 'punktestand = 0\npu', text)).includes('punktestand'));
});

test('vorbereiten: Einrückung, Zeileneinzug und Sprungmarken', () => {
  const v = vorbereiten('if ($1) {\n\t$0\n}', '    ', '  ');
  assert.equal(v.text, 'if () {\n      \n  }');
  assert.deepEqual(v.ziele, [4, 14], 'erst in die Klammer, dann in die eingerückte nächste Zeile');
  const s = vorbereiten('sort($1.begin(), $1.end());', '  ', '');
  assert.equal(s.text, 'sort(.begin(), .end());', 'mehrfache Marken werden alle entfernt');
  assert.deepEqual(vorbereiten('<br>', '  ', '').ziele, [4], 'ohne Marke ans Ende');
});

test('Jeder eingebaute Vorschlag hat eine eigene Erklärung für das „?"', () => {
  const E = CA.vorschlaegeErklaerungen;
  const katalog = CA.vorschlaege.katalog();
  assert.ok(katalog.length > 250, 'Katalog vollständig geladen');
  const ohne = [...new Set(katalog.filter((it) => !E[it.k]).map((it) => it.k))];
  assert.deepEqual(ohne, [], 'Ohne Erklärung: ' + ohne.join(', '));
  for (const [k, text] of Object.entries(E)) {
    assert.ok(text.length >= 20 && text.length <= 320, k + ': Erklärung zu kurz oder zu lang');
    assert.equal((text.match(/`/g) || []).length % 2, 0, k + ': Backticks nicht paarweise');
  }
  const verwaist = Object.keys(E).filter((k) => !katalog.some((it) => it.k === k) && !/^css:(wert|sel):/.test(k));
  assert.deepEqual(verwaist, [], 'Erklärungen ohne Vorschlag: ' + verwaist.join(', '));
});

test('Gefundene Vorschläge bringen ihre Erklärung mit – auch erzeugte', () => {
  const finden = CA.vorschlaege.finden;
  assert.match(finden('html', '<h', '').items.find((i) => i.label === 'h1').erklaerung, /wichtigste Überschrift/);
  assert.match(finden('html', '<div>\n</', '').items[0].erklaerung, /Schließt das zuletzt geöffnete `<div>`/);
  assert.match(finden('css', '.b {\n  display: fl', '').items[0].erklaerung, /Flexbox/);
  assert.match(finden('py', 'zahl = 1\nza', 'zahl = 1\nza').items.find((i) => i.k === 'eigen').erklaerung, /eigenen Code/);
  assert.match(finden('sql', 'SELECT * FROM spi', '', ['spiele']).items[0].erklaerung, /Beispieldatenbank/);
  for (const [l, v] of [['js', 'console.'], ['cpp', 'std::'], ['cpp', 'v.'], ['py', 'x.'], ['sql', 'SE'], ['html', '<img ']]) {
    for (const it of finden(l, v, '').items) assert.ok(it.erklaerung && it.erklaerung.length >= 10, l + ' ' + it.label + ': keine Erklärung');
  }
});

test('Vorschau zeigt Platzhalter als „…" und Einrückung mit Leerzeichen', () => {
  assert.equal(CA.vorschlaege.vorschau('if ($1) {\n\t$0\n}'), 'if (…) {\n  …\n}');
  assert.equal(CA.vorschlaege.vorschau('#include <iostream>\n'), '#include <iostream>');
});
