// Lädt die browserunabhängigen Teile der Akademie in Node (für die Tests).
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DATEIEN = [
  'js/util.js', 'js/sprache.js', 'js/sprache-en.js', 'js/store.js', 'js/game.js', 'js/content.js', 'js/highlight.js', 'js/linter.js', 'js/vorschlaege.js', 'js/vorschlaege-erklaerungen.js', 'js/vorschlaege-erklaerungen-en.js',
  'data/phasen.js', 'data/lektionen-01-05.js', 'data/lektionen-06-10.js', 'data/lektionen-11-15.js',
  'data/lernpfad-16-90.js', 'data/lektionen-16-20.js', 'data/python-lernpfad.js', 'data/python-lektionen-01-05.js', 'data/python-lektionen-06-10.js', 'data/python-lektionen-11-15.js', 'data/python-pruefungen-en.js', 'data/sql-datenbanken.js', 'data/sql-lernpfad.js', 'data/sql-lektionen-01-05.js', 'data/sql-lektionen-06-10.js', 'data/sql-lektionen-11-15.js', 'data/sql-pruefungen-en.js', 'data/cpp-lernpfad.js', 'data/cpp-lektionen-01-05.js', 'data/cpp-lektionen-06-10.js', 'data/cpp-lektionen-11-15.js', 'data/cpp-pruefungen-en.js', 'data/fehlerwerkstatt.js', 'data/projekte.js',
  'data/en/phasen.js', 'data/en/lernpfad-web.js', 'data/en/lernpfad-python.js', 'data/en/lernpfad-sql.js', 'data/en/sql-datenbanken.js', 'data/en/lernpfad-cpp.js', 'data/en/projekte.js', 'data/en/fehlerwerkstatt.js', 'data/en/lektionen-01-05.js', 'data/en/lektionen-06-10.js', 'data/en/lektionen-11-15.js', 'data/en/lektionen-16-20.js', 'data/en/python-lektionen-01-05.js', 'data/en/python-lektionen-06-10.js', 'data/en/python-lektionen-11-15.js', 'data/en/sql-lektionen-01-05.js', 'data/en/sql-lektionen-06-10.js', 'data/en/sql-lektionen-11-15.js', 'data/en/cpp-lektionen-01-05.js', 'data/en/cpp-lektionen-06-10.js', 'data/en/cpp-lektionen-11-15.js',
];

if (!globalThis.CA || !globalThis.CA.inhalt) {
  for (const f of DATEIEN) require(path.join(ROOT, f));
}

module.exports = globalThis.CA;
