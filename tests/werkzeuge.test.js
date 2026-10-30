const test = require('node:test');
const assert = require('node:assert/strict');
const CA = require('./laden');

const { esc, md, diffLines, dayKey } = CA.util;
const { lintHTML, lintCSS, lintJS } = CA.linter;

test('esc entschärft HTML', () => {
  assert.equal(esc('<img src=x onerror="a">'), '&lt;img src=x onerror=&quot;a&quot;&gt;');
});

test('md: Absätze, Listen, Inline-Code – ohne HTML durchzulassen', () => {
  const out = md('Hallo `<b>` **fett**\n\n- eins\n- zwei');
  assert.match(out, /<p>Hallo <code>&lt;b&gt;<\/code> <strong>fett<\/strong><\/p>/);
  assert.match(out, /<ul><li>eins<\/li><li>zwei<\/li><\/ul>/);
  assert.doesNotMatch(md('<script>alert(1)</script>'), /<script>/);
});

test('md: Codeblöcke mit ``` werden als vorformatierter Text gezeigt', () => {
  const out = md('Ausgabe:\n\n```\nZeile <1>\n  Zeile 2\n```');
  assert.match(out, /<pre class="md-pre"><code>Zeile &lt;1&gt;\n  Zeile 2<\/code><\/pre>/);
});

test('diffLines erkennt hinzugefügte und entfernte Zeilen', () => {
  const d = diffLines('a\nb\nc', 'a\nx\nc');
  assert.deepEqual(d.map((r) => r.t + r.text), ['=a', '-b', '+x', '=c']);
});

test('dayKey nutzt lokale Zeit', () => {
  assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
});

test('HTML-Linter: korrekter Code ohne Fehler', () => {
  const rows = lintHTML('<!doctype html>\n<html lang="de"><head><meta charset="utf-8"><title>x</title></head>\n<body><p>Hi <strong>du</strong></p><img src="a.png" alt="A"><br></body></html>');
  assert.deepEqual(rows.filter((r) => r.typ === 'error'), []);
});

test('HTML-Linter findet typische Fehler mit Zeilennummer', () => {
  const rows = lintHTML('<h1>Titel</h2>\n<div>\n<p class="a>Text</p>\n<img scr="x.png">\n<p id="x"></p><p id="x"></p>');
  const texte = rows.map((r) => r.zeile + ':' + r.text).join('\n');
  assert.match(texte, /1:.*<\/h2>.*ohne passendes Start-Tag/);
  assert.match(texte, /3:.*Anführungszeichen/);
  assert.match(texte, /4:.*`scr`.*`src`/);
  assert.match(texte, /4:.*ohne `alt`/);
  assert.match(texte, /5:.*id `x`/);
  assert.ok(rows.some((r) => r.typ === 'error' && /wird nie geschlossen/.test(r.text)));
});

test('HTML-Linter: überkreuzte Tags und Schluss-Tag bei leerem Element', () => {
  const rows = lintHTML('<p><strong><em>x</strong></em></p>\n<br></br>');
  assert.ok(rows.some((r) => r.typ === 'error' && /<em>/.test(r.text)));
  assert.ok(rows.some((r) => /braucht kein Schluss-Tag/.test(r.text)));
});

test('HTML-Linter ignoriert Inhalt von script und style', () => {
  const rows = lintHTML('<style>p > a { color: red }</style><script>if (a < b) { x = "<div>"; }</script>');
  assert.deepEqual(rows, []);
});

test('CSS-Linter: gültiges CSS inklusive @media und @keyframes', () => {
  const css = '.a { color: red; }\n@media (max-width: 600px) {\n  .a { color: blue; }\n}\n@keyframes k {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}';
  assert.deepEqual(lintCSS(css), []);
});

test('CSS-Linter findet fehlende Doppelpunkte, Semikolons und Klammern', () => {
  const rows = lintCSS('.a {\n  color red;\n  font-size: 20px\n  margin: 0;\n}\n.b {\n  padding: 10 px;\n');
  const texte = rows.map((r) => r.zeile + ':' + r.typ + ':' + r.text).join('\n');
  assert.match(texte, /2:error:.*Doppelpunkt/);
  assert.match(texte, /3:error:.*Semikolon/);
  assert.match(texte, /7:warn:.*Leerzeichen/);
  assert.match(texte, /6:error:.*nie mit `}` geschlossen/);
});

test('CSS-Linter nutzt optional eine Prüfung unbekannter Eigenschaften', () => {
  const rows = lintCSS('.a { colr: red; }', { supports: (p) => p !== 'colr' });
  assert.match(rows[0].text, /Unbekannte Eigenschaft `colr`/);
});

test('JS-Linter meldet Syntaxfehler, ohne den Code auszuführen', () => {
  let ausgefuehrt = false;
  globalThis.__ca_probe = () => { ausgefuehrt = true; };
  assert.deepEqual(lintJS('__ca_probe();', (src) => new Function(src)), []);
  assert.equal(ausgefuehrt, false);
  assert.equal(lintJS('const = 5;', (src) => new Function(src))[0].typ, 'error');
});

test('Syntaxhervorhebung entschärft HTML und wirft bei keiner Eingabe', () => {
  const out = CA.highlight('<script>alert("x")</script>', 'html');
  assert.doesNotMatch(out, /<script>/);
  for (const lang of ['html', 'css', 'js', 'txt']) assert.equal(typeof CA.highlight('{ <a "b \' /* x', lang), 'string');
});
