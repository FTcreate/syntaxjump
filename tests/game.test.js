const test = require('node:test');
const assert = require('node:assert/strict');
const CA = require('./laden');

const G = CA.game;
const neu = () => CA.storeLib.createStore(CA.storeLib.memoryStorage()).load();
const lektion = (id) => CA.inhalt.lektion(id);

test('XP werden pro Schlüssel nur einmal vergeben', () => {
  const s = neu().state;
  assert.equal(G.grantXP(s, 'a', 10, 'x'), true);
  assert.equal(G.grantXP(s, 'a', 10, 'x'), false);
  assert.equal(G.totalXP(s), 10);
});

test('Level-Berechnung', () => {
  assert.equal(G.levelFor(0).level.nr, 1);
  assert.equal(G.levelFor(299).level.nr, 1);
  assert.equal(G.levelFor(300).level.nr, 2);
  assert.equal(G.levelFor(300).level.name, 'HTML Builder');
  assert.equal(G.levelFor(999999).level.nr, 7);
  assert.equal(G.levelFor(999999).next, null);
  const mitte = G.levelFor(1150);
  assert.ok(mitte.progress > 0.4 && mitte.progress < 0.6);
});

test('Status: selbstständig, mit Hilfe, mit Lösung', () => {
  assert.equal(G.lessonStatus({ hilfe: 0, loesung: false }), 'selbststaendig');
  assert.equal(G.lessonStatus({ hilfe: 2, loesung: false }), 'mit_hilfe');
  assert.equal(G.lessonStatus({ hilfe: 4, loesung: true }), 'mit_loesung');
});

test('Abschluss mit Hilfe: gleiche Basis-XP, kein Selbstständig-Bonus, keine Strafe', () => {
  const st = neu();
  const l = lektion('l01');
  const ls = st.lesson('l01');
  ls.hilfe = 3;
  ls.checkBestanden = true;
  const xp = G.completeLesson(st.state, l, ls);
  assert.deepEqual(xp, [G.XP.LEKTION]);
  assert.equal(ls.status, 'mit_hilfe');
});

test('Abschluss selbstständig gibt Zusatzbonus – aber nur mit bestandener Aufgabe', () => {
  const st = neu();
  const ls = st.lesson('l02');
  ls.checkBestanden = true;
  assert.deepEqual(G.completeLesson(st.state, lektion('l02'), ls), [G.XP.LEKTION, G.XP.SELBST]);
  const ls3 = st.lesson('l03');
  assert.deepEqual(G.completeLesson(st.state, lektion('l03'), ls3), [G.XP.LEKTION]);
});

test('Wiederholen einer Lektion gibt keine doppelten XP, Verlauf wächst', () => {
  const st = neu();
  const l = lektion('l01');
  const ls = st.lesson('l01');
  ls.loesung = true;
  G.completeLesson(st.state, l, ls);
  G.restartLesson(ls);
  assert.equal(ls.loesung, false);
  ls.checkBestanden = true;
  const xp = G.completeLesson(st.state, l, ls);
  assert.deepEqual(xp, [G.XP.SELBST], 'nur der Selbstständig-Bonus kommt beim besseren Durchgang dazu');
  assert.equal(ls.verlauf.length, 2);
  assert.equal(ls.status, 'selbststaendig');
});

test('Quizquote und Wiederholungsvorschläge', () => {
  const st = neu();
  const l = lektion('l01');
  const ls = st.lesson('l01');
  assert.equal(G.quizQuote(ls, l), null);
  l.quiz.forEach((q, i) => { ls.quiz[i] = { wert: 0, punkte: i === 0 ? 1 : 0 }; });
  assert.ok(G.quizQuote(ls, l) < 0.6);
  ls.checkBestanden = true;
  G.completeLesson(st.state, l, ls);
  const a = G.analyse(st.state, CA.inhalt.alle);
  assert.equal(a.wiederholen[0].lesson.id, 'l01');
  assert.ok(a.schwierigkeiten.some((x) => x.id === 'l01'));
  assert.equal(a.next.id, 'l02');
});

test('Herausforderung wird nach drei sicheren, selbstständigen Lektionen vorgeschlagen', () => {
  const st = neu();
  let t = 1000;
  for (const id of ['l01', 'l02', 'l03']) {
    const l = lektion(id);
    const ls = st.lesson(id);
    ls.checkBestanden = true;
    l.quiz.forEach((q, i) => { ls.quiz[i] = { wert: 0, punkte: 1 }; });
    G.completeLesson(st.state, l, ls, (t += 1000));
  }
  assert.equal(G.analyse(st.state, CA.inhalt.alle).herausforderungVorschlag, true);
  st.state.einstellungen.herausforderung = true;
  assert.equal(G.analyse(st.state, CA.inhalt.alle).herausforderungVorschlag, false);
});

test('Lernbereiche: nächste Lektion und Zähler gelten pro Bereich', () => {
  const st = neu();
  const web = G.analyse(st.state, CA.inhalt.alle, 'web');
  const py = G.analyse(st.state, CA.inhalt.alle, 'python');
  assert.equal(web.next.id, 'l01');
  assert.equal(py.next.id, 'py01');
  assert.equal(web.totalCount, 90);
  assert.equal(py.totalCount, 30);
  assert.equal(CA.inhalt.name(CA.inhalt.lektion('py03')), 'Python 3');
  assert.equal(CA.inhalt.nachbarn('py01').prev, null, 'Python 1 hat keinen Vorgänger aus dem Web-Bereich');
  assert.equal(CA.inhalt.nachbarn('l90').next, null, 'nach Web 90 kommt nicht Python 1');
});

test('Wiederholungsliste ohne Duplikate', () => {
  const s = neu().state;
  G.addReview(s, 'l01', 2);
  G.addReview(s, 'l01', 2);
  assert.equal(s.wiederholung.length, 1);
  G.removeReview(s, 'l01', 2);
  assert.equal(s.wiederholung.length, 0);
});

test('Lernserie: zählt bis heute bzw. gestern, Lücken beenden die Serie', () => {
  const heute = new Date(2026, 9, 27, 12);
  assert.equal(G.streak(['2026-10-25', '2026-10-26', '2026-10-27'], heute), 3);
  assert.equal(G.streak(['2026-10-25', '2026-10-26'], heute), 2, 'heute noch nicht gelernt: Serie bleibt bestehen');
  assert.equal(G.streak(['2026-10-20', '2026-10-27'], heute), 1);
  assert.equal(G.streak([], heute), 0);
});

test('Erfolge werden aus dem Stand berechnet und nur einmal vergeben', () => {
  const st = neu();
  st.lesson('l01').checkBestanden = true;
  st.state.werkstatt.f01 = { geloest: true };
  const ctx = { lessons: CA.inhalt.alle };
  const erste = G.evaluateAchievements(st.state, ctx).map((e) => e.id);
  assert.ok(erste.includes('erste-seite'));
  assert.ok(erste.includes('erster-fehler'));
  assert.deepEqual(G.evaluateAchievements(st.state, ctx), []);
});

test('Geplante Erfolge sind als solche markiert', () => {
  const api = G.ERFOLGE.find((e) => e.id === 'erster-api');
  assert.ok(api.geplant, 'nicht erreichbare Erfolge dürfen nicht als erreichbar erscheinen');
  assert.equal(new Set(G.ERFOLGE.map((e) => e.id)).size, G.ERFOLGE.length);
});
