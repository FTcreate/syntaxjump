const test = require('node:test');
const assert = require('node:assert/strict');
const CA = require('./laden');

const { createStore, memoryStorage, KEY, BACKUP_KEY, SCHEMA_VERSION, migrate } = CA.storeLib;

test('neuer Speicher startet mit Standardwerten', () => {
  const store = createStore(memoryStorage()).load();
  assert.equal(store.state.schemaVersion, SCHEMA_VERSION);
  assert.deepEqual(store.state.wissen, []);
  assert.equal(store.warnung, null);
});

test('speichern und wieder laden ergibt denselben Stand', () => {
  const mem = memoryStorage();
  const a = createStore(mem).load();
  a.lesson('l01').hilfe = 2;
  a.state.wissen.push({ id: 'x', titel: 'Test' });
  a.save();
  const b = createStore(mem).load();
  assert.equal(b.state.lektionen.l01.hilfe, 2);
  assert.equal(b.state.wissen[0].titel, 'Test');
});

test('vor jedem Speichern wird der vorherige Stand als Backup behalten', () => {
  const mem = memoryStorage();
  const s = createStore(mem).load();
  s.state.profil.name = 'Erster';
  s.save();
  s.state.profil.name = 'Zweiter';
  s.save();
  assert.equal(JSON.parse(mem.getItem(BACKUP_KEY)).profil.name, 'Erster');
  assert.equal(JSON.parse(mem.getItem(KEY)).profil.name, 'Zweiter');
});

test('beschädigte Daten: Backup wird geladen, Original bleibt erhalten', () => {
  const mem = memoryStorage();
  const s = createStore(mem).load();
  s.state.profil.name = 'Gesichert';
  s.save();
  s.save(); // Backup enthält jetzt "Gesichert"
  mem.setItem(KEY, '{kaputt');
  const r = createStore(mem).load();
  assert.equal(r.state.profil.name, 'Gesichert');
  assert.match(r.warnung, /Sicherungsstand wurde wiederhergestellt/);
  assert.ok(mem.keys().some((k) => k.startsWith(KEY + '.defekt-')), 'defekte Daten werden aufbewahrt');
});

test('beschädigte Daten ohne Backup: neuer Stand und Warnung, nichts gelöscht', () => {
  const mem = memoryStorage();
  mem.setItem(KEY, 'nicht json');
  const r = createStore(mem).load();
  assert.equal(r.state.schemaVersion, SCHEMA_VERSION);
  assert.match(r.warnung, /konnte nicht gelesen werden/);
  assert.ok(mem.keys().some((k) => k.startsWith(KEY + '.defekt-')));
});

test('Migration: alter Stand ohne Version wird aufgefüllt', () => {
  const alt = { lektionen: { l01: { hilfe: 1 } }, wissen: 'kaputt' };
  const neu = migrate(alt);
  assert.equal(neu.schemaVersion, SCHEMA_VERSION);
  assert.equal(neu.lektionen.l01.hilfe, 1);
  assert.equal(neu.lektionen.l01.loesung, false, 'fehlende Felder werden ergänzt');
  assert.deepEqual(neu.wissen, [], 'falscher Typ wird repariert');
  assert.equal(neu.einstellungen.autoVorschau, true);
});

test('Stand aus einer neueren Version wird nicht still überschrieben', () => {
  assert.throws(() => migrate({ schemaVersion: SCHEMA_VERSION + 1 }), /neueren Version/);
});

test('Export und Import', () => {
  const a = createStore(memoryStorage()).load();
  a.state.profil.name = 'Export';
  const text = a.export();
  const b = createStore(memoryStorage()).load();
  b.import(text);
  assert.equal(b.state.profil.name, 'Export');
  assert.throws(() => b.import('{"app":"lernapp","daten":null}'));
});

test('Sicherungsdateien aus der ersten Version (Kennung coding-akademie) bleiben importierbar', () => {
  const b = createStore(memoryStorage()).load();
  b.import(JSON.stringify({ app: 'coding-akademie', daten: { schemaVersion: 1, profil: { name: 'Alt' } } }));
  assert.equal(b.state.profil.name, 'Alt');
});

test('Zurücksetzen bewahrt den alten Stand unter eigenem Schlüssel', () => {
  const mem = memoryStorage();
  const s = createStore(mem).load();
  s.state.profil.name = 'Vorher';
  s.save();
  s.reset();
  assert.equal(s.state.profil.name, '');
  assert.ok(mem.keys().some((k) => k.startsWith(KEY + '.vor-reset-')));
});

test('Speicherfehler (z. B. voller Speicher) führt zu Warnung statt Absturz', () => {
  const mem = memoryStorage();
  const s = createStore({ getItem: mem.getItem, setItem: () => { throw new Error('QuotaExceeded'); } }).load();
  assert.equal(s.save(), false);
  assert.match(s.warnung, /Speichern fehlgeschlagen/);
});
