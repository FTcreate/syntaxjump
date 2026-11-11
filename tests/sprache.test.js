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

// ── Phase 2: englische Inhalte (data/en/) ──────────────────────────────
function rohDaten() {
  // Deutsche Originale: auf Deutsch liefert CA.inhalt die unveränderten Objekte
  return { phasen: CA.inhalt.phasen, alle: CA.inhalt.alle, projekte: CA.inhalt.projekte, werkstatt: CA.inhalt.werkstatt };
}

test('englische Inhalte: jede Phase, jede Einheit, jedes Projekt und jede Werkstatt-Aufgabe', () => {
  const EN2 = CA.datenEN._speicher;
  const de = rohDaten();
  const fehlt = [];
  const pruefe = (wo, orig, u, felder) => {
    if (!u) { fehlt.push(wo + ': keine englische Fassung'); return; }
    for (const f of felder) {
      if (orig[f] == null) continue;
      if (u[f] == null) fehlt.push(wo + ': ' + f + ' fehlt');
      else if (Array.isArray(orig[f]) && (!Array.isArray(u[f]) || u[f].length !== orig[f].length)) fehlt.push(wo + ': ' + f + ' hat nicht gleich viele Einträge');
    }
  };
  for (const p of de.phasen) pruefe('Phase ' + p.nr, p, EN2.phasen.get(String(p.nr)), ['titel', 'kurz', 'beschreibung']);
  for (const l of de.alle) pruefe(l.id, l, EN2.lektionen.get(l.id), l.voll ? ['titel', 'ziel'] : ['titel', 'ziel', 'themen', 'aufgabeIdee', 'bezug']);
  for (const p of de.projekte) {
    const u = EN2.projekte.get(p.id);
    pruefe(p.id, p, u, ['titel', 'kurz', 'beschreibung', 'ziele', 'abschluss', 'eigenerCode']);
    for (const m of p.meilensteine || []) pruefe(p.id + '/' + m.id, Object.assign({}, m, { checks: (m.checks || []).map((c) => c.label) }), u && u.meilensteine && u.meilensteine[m.id], ['titel', 'text', 'hinweise', 'checks']);
  }
  for (const f of de.werkstatt) pruefe(f.id, f, EN2.werkstatt.get(f.id), ['titel', 'thema', 'auftrag', 'hinweis', 'erklaerung']);
  // Keine englischen Einträge zu ids, die es nicht gibt (Tippfehler)
  const ids = new Set(de.alle.map((l) => l.id));
  for (const k of EN2.lektionen.keys()) if (!ids.has(k)) fehlt.push('unbekannte Lektion ' + k);
  for (const k of EN2.projekte.keys()) if (!de.projekte.some((p) => p.id === k)) fehlt.push('unbekanntes Projekt ' + k);
  for (const k of EN2.werkstatt.keys()) if (!de.werkstatt.some((f) => f.id === k)) fehlt.push('unbekannte Werkstatt-Aufgabe ' + k);
  for (const k of EN2.phasen.keys()) if (!de.phasen.some((p) => String(p.nr) === k)) fehlt.push('unbekannte Phase ' + k);
  assert.deepEqual(fehlt, []);
});

test('englische Inhalte werden nur auf Englisch eingeblendet, Prüfungen bleiben gleich', () => {
  const deP = CA.inhalt.projekt('profilseite');
  assert.equal(deP.titel, 'Persönliche Profilseite');
  aufEnglisch(() => {
    const p = CA.inhalt.projekt('profilseite');
    assert.equal(p.titel, 'Personal profile page');
    assert.equal(p._de, deP, '_de zeigt auf das deutsche Original');
    const c = p.meilensteine[0].checks[1];
    assert.equal(c.label, '`lang="en"` or `lang="de"`');
    assert.equal(c.typ, deP.meilensteine[0].checks[1].typ);
    assert.equal(c.wert, deP.meilensteine[0].checks[1].wert);
    assert.equal(CA.inhalt.lektion('l21').titel, 'Hover effects and transitions');
    assert.equal(CA.inhalt.phase(1).titel, 'Understanding HTML');
    assert.equal(CA.inhalt.werkstatt[0].titel, 'The giant page');
    assert.equal(CA.inhalt.werkstatt[0].code, CA.inhalt.werkstatt[0]._de.code, 'Code bleibt unverändert');
    assert.ok(CA.inhalt.hatEN(CA.inhalt.lektion('l21')), 'geplante Einheit mit englischer Gliederung');
    assert.ok(CA.inhalt.hatEN(CA.inhalt.lektion('py01')), 'Python 1–15 sind übersetzt');
    assert.ok(CA.inhalt.hatEN(CA.inhalt.lektion('sq01')), 'SQL 1–15 sind übersetzt');
    assert.ok(CA.inhalt.hatEN(CA.inhalt.lektion('cp01')), 'C++ 1–15 sind übersetzt');
    const ohneEN = CA.inhalt.alle.filter((l) => l.voll && !CA.inhalt.hatEN(l)).map((l) => l.id);
    assert.deepEqual(ohneEN, [], 'jede fertige Lektion hat eine englische Fassung');
  });
  assert.equal(CA.inhalt.lektion('l21').titel, 'Hover-Effekte und Transitions');
});

// ── Phase 3: ganze Lektionen ──────────────────────────────────────────
test('übersetzte Lektionen: Texte englisch, Prüfregeln und Antworten aus den deutschen Daten', () => {
  const de = CA.inhalt.lektion('l01');
  aufEnglisch(() => {
    const l = CA.inhalt.lektion('l01');
    assert.ok(CA.inhalt.hatEN(l));
    assert.equal(l.aufgabe.titel, 'Your first complete HTML page');
    assert.equal(l.aufgabe.checks.length, de.aufgabe.checks.length);
    l.aufgabe.checks.forEach((c, i) => {
      const d = de.aufgabe.checks[i];
      for (const k of Object.keys(d)) if (k !== 'label' && k !== 'tipp') assert.deepEqual(c[k], d[k], 'Prüfregel ' + k + ' bleibt gleich');
    });
    l.quiz.forEach((q, i) => {
      assert.equal(q.richtig, de.quiz[i].richtig, 'richtige Antwort bleibt');
      assert.deepEqual(q.pruefen, de.quiz[i].pruefen, 'Code-Prüfung bleibt');
      if (q.optionen) assert.equal(q.optionen.length, de.quiz[i].optionen.length);
    });
  });
  assert.equal(CA.inhalt.lektion('l01').aufgabe.titel, de.aufgabe.titel, 'auf Deutsch unverändert');
});

test('übersetzte Lektionen: gleiche Form wie das Original, Code mit gleich vielen Zeilen', () => {
  const EN2 = CA.datenEN._speicher.lektionen;
  const probleme = [];
  const zeilen = (s) => String(s).split('\n').length;
  const vergleiche = (d, e, pfad) => {
    if (e == null) return;
    if (d === undefined) { probleme.push(pfad + ' gibt es nicht'); return; }
    if (typeof e === 'string') {
      if (/(^|\.)(code|html|css|js)$/.test(pfad) && zeilen(d) !== zeilen(e)) probleme.push(pfad + ': Zeilenzahl');
      return;
    }
    if (Array.isArray(e)) {
      if (!Array.isArray(d) || d.length !== e.length) probleme.push(pfad + ': Länge');
      else e.forEach((x, i) => vergleiche(d[i], x, pfad + '[' + i + ']'));
      return;
    }
    for (const k of Object.keys(e)) {
      if (/checks\[\d+\]$/.test(pfad) && k !== 'label' && k !== 'tipp') probleme.push(pfad + '.' + k + ': nur label/tipp');
      if (['richtig', 'pruefen', 'typ', 'sel', 'muster'].includes(k) && !(k === 'muster' && /quiz\[\d+\]$/.test(pfad))) probleme.push(pfad + '.' + k + ': Prüflogik in der Übersetzung');
      vergleiche(d[k], e[k], pfad + '.' + k);
    }
  };
  for (const [id, u] of EN2) {
    if (!u.en) continue;
    const d = CA.inhalt.lektion(id);
    vergleiche(d, Object.assign({}, u, { en: undefined, titel: undefined, ziel: undefined }), id);
  }
  assert.deepEqual(probleme, []);
});

test('übersetzte Lektionen: auf Englisch bleibt kein deutscher Fließtext übrig', () => {
  const deutsch = /\b(und|der|die|das|nicht|mit|für|ist|eine|einen|wird|auf|zum|zur|du|dein|deine|sind|oder|wenn)\b/;
  const funde = [];
  const pruefe = (o, pfad) => {
    if (typeof o === 'string') {
      if (/(^|\.)(code|html|css|js|start|loesung)(\.|$)/.test(pfad)) return;   // Code bleibt Code
      const text = o.replace(/`[^`]*`/g, '').replace(/[„“"][^„“"”]*[“"”]/g, '');   // Code-Stellen und zitierte Originaltexte ausnehmen
      if (deutsch.test(text)) funde.push(pfad + ': ' + o.slice(0, 80));
      return;
    }
    if (Array.isArray(o)) o.forEach((x, i) => pruefe(x, pfad + '[' + i + ']'));
    else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!['checks_', '_de', 'pruefen', 'muster_'].includes(k)) pruefe(v, pfad + '.' + k);
  };
  aufEnglisch(() => {
    for (const l of CA.inhalt.alle.filter((x) => CA.inhalt.hatEN(x) && x.voll)) {
      const { warum, bezug, erklaerung, andersErklaert, beispiele, aufgabe, zusatzaufgabe, quiz, abschluss } = l;
      pruefe({ warum, bezug, erklaerung, andersErklaert, beispiele, aufgabe: Object.assign({}, CA.inhalt.sprachVariante(aufgabe), { checks: aufgabe.checks.map((c) => ({ label: c.label, tipp: c.tipp })) }), zusatzaufgabe, quiz: quiz.map((q) => ({ frage: q.frage, optionen: q.optionen, erklaerung: q.erklaerung, warumFalsch: q.warumFalsch, tipp: q.tipp, art: q.art, muster: q.typ === 'text' ? q.muster : undefined })), abschluss }, l.id);
    }
  });
  assert.deepEqual(funde, []);
});

test('englische Prüfvarianten (Python) gelten nur auf Englisch', () => {
  const l = CA.inhalt.lektion('py06');
  const c = l.aufgabe.checks[1];
  assert.equal(CA.inhalt.sprachVariante(c).eingabe, '14\nnein', 'Deutsch: deutsche Eingabe');
  assert.match('Einlass', new RegExp(CA.inhalt.sprachVariante(c).erwartet, 'm'));
  aufEnglisch(() => {
    const e = CA.inhalt.sprachVariante(c);
    assert.equal(e.eingabe, '14\nno');
    assert.match('Admitted', new RegExp(e.erwartet, 'm'));
    assert.equal(CA.inhalt.sprachVariante(CA.inhalt.lektion('py09').aufgabe).stdin, 'Earth');
  });
});

test('jede englische Python-Variante passt zu einer vorhandenen Prüfung', () => {
  const fehlt = [];
  for (const l of CA.inhalt.alle.filter((x) => /^py/.test(x.id) && x.aufgabe)) {
    l.aufgabe.checks.forEach((c, i) => {
      for (const k of Object.keys(c)) if (k.endsWith('EN') && !(k.slice(0, -2) in c)) fehlt.push(l.id + ' check ' + i + ' ' + k);
      for (const k of Object.keys(c)) if (k.endsWith('EN')) { try { if (/^(erwartet|muster)EN$/.test(k)) new RegExp(c[k], 'm'); } catch (e) { fehlt.push(l.id + ' ' + k + ' ' + e.message); } }
    });
  }
  assert.deepEqual(fehlt, []);
});

test('SQL auf Englisch: englische Beispieldatenbank und passende Prüfvarianten', () => {
  const de = CA.inhalt.datenbank('spieleshop');
  assert.match(de.sql, /CREATE TABLE spiele/);
  const c = CA.inhalt.lektion('sq01').aufgabe.checks[3];
  assert.equal(CA.inhalt.sprachVariante(c).zeilen[0][0], 'Sternenfahrer');
  aufEnglisch(() => {
    const en = CA.inhalt.datenbank('spieleshop');
    assert.match(en.sql, /CREATE TABLE games/);
    assert.doesNotMatch(en.sql, /spiele|kunden|bestellungen/);
    assert.equal(en.titel, 'Game shop');
    const v = CA.inhalt.sprachVariante(c);
    assert.equal(v.zeilen[0][0], 'Star Voyager');
    assert.equal(v.zeilen.length, c.zeilen.length, 'gleich viele Soll-Zeilen');
  });
});

test('jede SQL-Lektion 1–15 hat auf Englisch nur englische Tabellennamen in Lösung und Prüfungen', () => {
  const fehlt = [];
  aufEnglisch(() => {
    for (let i = 1; i <= 15; i++) {
      const id = 'sq' + String(i).padStart(2, '0');
      const l = CA.inhalt.lektion(id);
      if (/\b(spiele|kunden|bestellungen)\b/.test(l.aufgabe.loesung.sql)) fehlt.push(id + ' Lösung');
      l.aufgabe.checks.forEach((c0, n) => {
        const c = CA.inhalt.sprachVariante(c0);
        if (c.muster && /spiele|kunden|bestellungen|titel|preis|bewertung|stadt|datum|menge/.test(c.muster)) fehlt.push(id + ' check ' + n + ' muster');
        if (c.spalten && c.spalten.some((s) => /titel|preis|bewertung|stadt|datum|menge|anzahl/.test(s))) fehlt.push(id + ' check ' + n + ' spalten');
      });
    }
  });
  assert.deepEqual(fehlt, []);
});
