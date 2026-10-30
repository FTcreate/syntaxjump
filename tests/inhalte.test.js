// Prüft, dass alle Lerninhalte vollständig und in sich stimmig sind.
const test = require('node:test');
const assert = require('node:assert/strict');
const CA = require('./laden');

const alle = CA.inhalt.alle;
const web = CA.inhalt.lektionenVon('web');
const python = CA.inhalt.lektionenVon('python');
const sql = CA.inhalt.lektionenVon('sql');
const cpp = CA.inhalt.lektionenVon('cpp');
const CHECK_TYPEN = new Set(['element', 'attr', 'css', 'keyframes', 'animation', 'media', 'lintFrei', 'html', 'cssSrc', 'js', 'pySrc', 'pyAusgabe', 'pyTest', 'sqlSrc', 'sqlErgebnis', 'sqlTest', 'cppSrc', 'cppAusgabe']);

function pruefeChecks(checks, wo) {
  assert.ok(Array.isArray(checks) && checks.length > 0, wo + ': keine Prüfungen');
  for (const c of checks) {
    assert.ok(CHECK_TYPEN.has(c.typ), wo + ': unbekannter Prüfungstyp ' + c.typ);
    assert.ok(c.label, wo + ': Prüfung ohne Beschriftung');
    for (const key of ['muster', 'text', 'wert', 'selRe', 'erwartet']) if (c[key]) assert.doesNotThrow(() => new RegExp(c[key]), wo + ': ungültiger Ausdruck ' + c[key]);
    if (c.typ === 'pyTest') assert.ok(c.test, wo + ': pyTest ohne Testcode');
    if (c.typ === 'pyAusgabe') assert.ok(c.erwartet, wo + ': pyAusgabe ohne erwartete Ausgabe');
    if (c.typ === 'sqlErgebnis' || c.typ === 'sqlTest') assert.ok(Array.isArray(c.zeilen) && (c.zeilen.length || c.nurSpalten), wo + ': SQL-Prüfung ohne erwartete Zeilen');
    if (c.typ === 'sqlTest') assert.ok(c.abfrage, wo + ': sqlTest ohne Prüfabfrage');
    if (c.typ === 'cppAusgabe') assert.ok(c.erwartet, wo + ': cppAusgabe ohne erwartete Ausgabe');
  }
}

function pruefeNummerierung(liste, anzahl, praefix) {
  assert.equal(liste.length, anzahl);
  liste.forEach((l, i) => {
    assert.equal(l.nr, i + 1);
    assert.equal(l.id, praefix + String(i + 1).padStart(2, '0'));
    assert.ok(l.titel && l.ziel, l.id + ': Titel und Ziel fehlen');
  });
}

test('Web-Lernpfad: 90 Einheiten, fortlaufend nummeriert, eindeutige ids', () => pruefeNummerierung(web, 90, 'l'));
test('Python-Lernpfad: 30 Einheiten, fortlaufend nummeriert, eindeutige ids', () => pruefeNummerierung(python, 30, 'py'));
test('SQL-Lernpfad: 24 Einheiten, fortlaufend nummeriert, eindeutige ids', () => pruefeNummerierung(sql, 24, 'sq'));
test('C++-Lernpfad: 30 Einheiten, fortlaufend nummeriert, eindeutige ids', () => pruefeNummerierung(cpp, 30, 'cp'));

test('Ids sind über alle Lernbereiche eindeutig', () => {
  assert.equal(new Set(alle.map((l) => l.id)).size, alle.length);
});

test('Phasen decken genau ihre Einheiten ab', () => {
  assert.equal(CA.inhalt.phasenVon('web').length, 6);
  assert.equal(CA.inhalt.phasenVon('python').length, 4);
  assert.equal(CA.inhalt.phasenVon('sql').length, 4);
  assert.equal(CA.inhalt.phasenVon('cpp').length, 4);
  for (const p of CA.inhalt.phasen) {
    const ls = alle.filter((l) => l.phase === p.nr);
    assert.ok(ls.length, 'Phase ' + p.nr + ' ohne Einheiten');
    assert.ok(ls.every((l) => l.track === p.track), 'Phase ' + p.nr + ': Einheiten aus anderem Lernbereich');
    assert.equal(ls[0].nr, p.von, 'Phase ' + p.nr);
    assert.equal(ls[ls.length - 1].nr, p.bis, 'Phase ' + p.nr);
  }
});

test('Web 1–20 sowie Python, SQL und C++ jeweils 1–15 sind vollständig ausgearbeitet', () => {
  assert.deepEqual(web.filter((l) => l.voll).map((l) => l.nr), Array.from({ length: 20 }, (_, i) => i + 1));
  assert.deepEqual(python.filter((l) => l.voll).map((l) => l.nr), Array.from({ length: 15 }, (_, i) => i + 1));
  const bis15 = Array.from({ length: 15 }, (_, i) => i + 1);
  assert.deepEqual(sql.filter((l) => l.voll).map((l) => l.nr), bis15);
  assert.deepEqual(cpp.filter((l) => l.voll).map((l) => l.nr), bis15);
});

test('C++-Aufgaben nutzen den C++-Modus und ausführbare Prüfungen; Code ohne Backslashes', () => {
  for (const l of cpp.filter((x) => x.voll)) {
    assert.deepEqual(l.aufgabe.dateien, ['cpp'], l.id);
    assert.ok(l.aufgabe.start.cpp != null && l.aufgabe.loesung.cpp, l.id + ': Start- oder Lösungscode fehlt');
    assert.ok(l.aufgabe.checks.every((c) => /^cpp/.test(c.typ)), l.id + ': fremde Prüfung in C++-Aufgabe');
    assert.ok(l.aufgabe.checks.some((c) => c.typ === 'cppAusgabe'), l.id + ': keine Prüfung der Ausgabe');
    assert.ok(/int\s+main\s*\(/.test(l.aufgabe.loesung.cpp), l.id + ': Lösung ohne main');
  }
});

test('SQL-Aufgaben nutzen den SQL-Modus, ausführbare Prüfungen und eine vorhandene Beispieldatenbank', () => {
  for (const l of sql) assert.ok(CA.inhalt.datenbank(l.datenbank), l.id + ': Beispieldatenbank fehlt');
  for (const l of sql.filter((x) => x.voll)) {
    assert.deepEqual(l.aufgabe.dateien, ['sql'], l.id);
    assert.ok(l.aufgabe.start.sql != null && l.aufgabe.loesung.sql, l.id + ': Start- oder Lösungscode fehlt');
    assert.ok(l.aufgabe.checks.every((c) => /^sql/.test(c.typ)), l.id + ': fremde Prüfung in SQL-Aufgabe');
    assert.ok(l.aufgabe.checks.some((c) => (c.typ === 'sqlErgebnis' || c.typ === 'sqlTest') && c.zeilen.length), l.id + ': keine Prüfung des Ergebnisses');
  }
});

test('Python-Aufgaben nutzen den Python-Modus und ausführbare Prüfungen', () => {
  for (const l of python.filter((x) => x.voll)) {
    assert.deepEqual(l.aufgabe.dateien, ['py'], l.id);
    assert.ok(l.aufgabe.start.py != null && l.aufgabe.loesung.py, l.id + ': Start- oder Lösungscode fehlt');
    assert.ok(l.aufgabe.checks.every((c) => /^py/.test(c.typ)), l.id + ': Web-Prüfung in Python-Aufgabe');
  }
});

test('Geplante Einheiten sind keine leeren Platzhalter', () => {
  for (const l of alle.filter((x) => !x.voll)) {
    assert.ok(l.themen && l.themen.length >= 3, l.id + ': zu wenige Themen');
    assert.ok(l.aufgabeIdee && l.aufgabeIdee.length > 20, l.id + ': keine Aufgabenidee');
  }
});

for (const l of alle.filter((x) => x.voll)) {
  test(CA.inhalt.name(l) + ' hat alle Bereiche A–G', () => {
    const wo = l.id;
    assert.ok(l.warum, wo + ': A – warum fehlt');
    assert.ok(l.erklaerung.length >= 2, wo + ': B – zu wenig Erklärung');
    assert.ok(l.andersErklaert, wo + ': alternative Erklärung fehlt');
    assert.ok(l.beispiele.length >= 1, wo + ': C – keine Beispiele');
    const mitZeilen = l.beispiele.some((b) => b.zeilen && Object.keys(b.zeilen).length >= 2);
    assert.ok(mitZeilen, wo + ': C – keine Zeilenerklärungen');
    for (const b of l.beispiele) {
      const n = b.code.split('\n').length;
      for (const z of Object.keys(b.zeilen || {})) assert.ok(+z >= 1 && +z <= n, wo + ': Zeilenerklärung ' + z + ' außerhalb des Codes');
    }
    const a = l.aufgabe;
    assert.ok(a.titel && a.text && a.anforderungen.length && a.erlaubt.length, wo + ': D – Aufgabe unvollständig');
    assert.ok(a.start && (a.start.html != null || a.start.py != null || a.start.sql != null || a.start.cpp != null), wo + ': D – kein Startcode');
    pruefeChecks(a.checks, wo + ' Aufgabe');
    assert.equal(a.hilfen.length, 4, wo + ': E – es müssen vier Hilfestufen sein');
    assert.equal(typeof a.hilfen[0], 'string');
    assert.equal(typeof a.hilfen[1], 'string');
    assert.ok(a.hilfen[2].code, wo + ': E – Hilfe 3 braucht ein Code-Skelett');
    assert.ok(a.loesung && (a.loesung.html || a.loesung.css || a.loesung.py || a.loesung.sql || a.loesung.cpp) && a.loesung.erklaerung, wo + ': E – Musterlösung unvollständig');
    assert.ok(l.quiz.length >= 3 && l.quiz.length <= 5, wo + ': F – 3 bis 5 Fragen');
    const typen = new Set(l.quiz.map((q) => q.typ));
    assert.ok(typen.size >= 2, wo + ': F – Fragetypen sollen gemischt sein');
    for (const q of l.quiz) {
      assert.ok(q.frage, wo + ': Frage ohne Text');
      if (q.typ === 'mc') {
        assert.ok(q.optionen.length >= 3, wo + ': zu wenige Optionen');
        assert.ok(q.richtig >= 0 && q.richtig < q.optionen.length, wo + ': richtige Antwort außerhalb');
        assert.ok(q.erklaerung, wo + ': MC ohne Erklärung');
      } else if (q.typ === 'text') {
        assert.ok(q.muster, wo + ': Erklärfrage ohne Musterantwort');
      } else if (q.typ === 'code') {
        assert.ok(q.pruefen.length && q.muster, wo + ': Praxisfrage unvollständig');
        for (const p of q.pruefen) assert.ok(new RegExp(p, 'i').test(q.muster), wo + ': Musterlösung besteht eigene Prüfung nicht: ' + p);
      } else assert.fail(wo + ': unbekannter Fragetyp ' + q.typ);
    }
    const g = l.abschluss;
    assert.ok(g.gelernt.length && g.begriffe.length && g.wiederholen.length && g.bonus && g.vorschau, wo + ': G – Abschluss unvollständig');
  });
}

test('Fehlerwerkstatt: Fehlerzeilen liegen im Code', () => {
  assert.ok(CA.inhalt.werkstatt.length >= 10);
  for (const f of CA.inhalt.werkstatt) {
    const n = f.code.split('\n').length;
    assert.ok(f.fehlerZeilen.length >= 1);
    for (const z of f.fehlerZeilen) assert.ok(z >= 1 && z <= n, f.id + ': Zeile ' + z);
    assert.ok(f.hinweis && f.erklaerung && f.korrektur, f.id);
    assert.notEqual(f.code, f.korrektur, f.id + ': Korrektur identisch mit Fehlercode');
  }
});

test('Projekte: jede Phase hat Projekt und Boss-Aufgabe; ausgearbeitete haben prüfbare Meilensteine', () => {
  for (const p of CA.inhalt.phasen.map((x) => x.nr)) {
    const ps = CA.inhalt.projekte.filter((x) => x.phase === p);
    assert.ok(ps.some((x) => !x.boss), 'Phase ' + p + ': Praxisprojekt fehlt');
    assert.ok(ps.some((x) => x.boss), 'Phase ' + p + ': Boss-Aufgabe fehlt');
  }
  for (const pr of CA.inhalt.projekte.filter((x) => !x.geplant)) {
    assert.ok(pr.start && pr.meilensteine.length >= 3, pr.id);
    pr.meilensteine.forEach((m) => pruefeChecks(m.checks, pr.id + '/' + m.id));
    if (pr.boss) assert.ok(!pr.loesung, pr.id + ': Boss-Aufgaben haben keine Musterlösung');
  }
});
