/* Beispieldatenbanken für den Lernbereich SQL.
   Jeder SQL-Lauf startet mit einer frischen Kopie: Änderungen (INSERT, DELETE …) gehen nach dem Lauf verloren.
   Alle Namen und Spiele sind frei erfunden. */
CA.daten.datenbanken([
  {
    id: 'spieleshop',
    titel: 'Spieleshop',
    beschreibung: 'Ein kleiner Online-Shop für Videospiele: Spiele, Kundinnen und Kunden sowie ihre Bestellungen.',
    sql: `
CREATE TABLE spiele (
  id INTEGER PRIMARY KEY,
  titel TEXT NOT NULL,
  genre TEXT NOT NULL,
  jahr INTEGER,
  preis REAL NOT NULL CHECK (preis >= 0),
  bewertung REAL,
  studio TEXT
);
INSERT INTO spiele VALUES
  (1, 'Sternenfahrer', 'Abenteuer', 2021, 29.99, 4.5, 'Nordlicht Games'),
  (2, 'Pixel-Bauer', 'Aufbau', 2019, 14.99, 4.2, 'Klotzwerk'),
  (3, 'Turbo Liga', 'Sport', 2023, 49.99, 3.8, 'Rasant Studios'),
  (4, 'Schattenwald', 'Horror', 2020, 19.99, 4.0, 'Nebelwerk'),
  (5, 'Kochchaos', 'Party', 2022, 24.99, 4.6, 'Klotzwerk'),
  (6, 'Galaxis Taktik', 'Strategie', 2018, 9.99, 3.9, 'Nordlicht Games'),
  (7, 'Drachenpfad', 'Rollenspiel', 2023, 59.99, 4.8, 'Nordlicht Games'),
  (8, 'Mini Golf Mania', 'Sport', 2017, 4.99, 3.2, 'Rasant Studios'),
  (9, 'Code Knacker', 'Rätsel', 2021, 12.99, 4.4, 'Denkfabrik'),
  (10, 'Ozeanstation', 'Aufbau', 2024, 39.99, NULL, 'Denkfabrik'),
  (11, 'Retro Racer', 'Rennspiel', 2016, 0, 3.5, 'Rasant Studios'),
  (12, 'Burgbelagerung', 'Strategie', 2022, 34.99, 4.1, 'Klotzwerk');

CREATE TABLE kunden (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  stadt TEXT,
  alter_jahre INTEGER,
  seit TEXT
);
INSERT INTO kunden VALUES
  (1, 'Mila', 'Hamburg', 17, '2023-02-11'),
  (2, 'Jonas', 'Köln', 22, '2022-11-30'),
  (3, 'Aylin', 'Berlin', 19, '2024-01-05'),
  (4, 'Finn', 'Hamburg', 15, '2024-03-18'),
  (5, 'Sara', 'München', 28, '2021-07-22'),
  (6, 'Luca', 'Berlin', 16, '2024-06-02'),
  (7, 'Emma', 'Leipzig', 24, '2023-09-14'),
  (8, 'Noah', 'Köln', 31, '2022-04-09');

CREATE TABLE bestellungen (
  id INTEGER PRIMARY KEY,
  kunde_id INTEGER NOT NULL REFERENCES kunden(id),
  spiel_id INTEGER NOT NULL REFERENCES spiele(id),
  datum TEXT NOT NULL,
  menge INTEGER NOT NULL DEFAULT 1
);
INSERT INTO bestellungen VALUES
  (1, 1, 7, '2024-01-12', 1),
  (2, 1, 5, '2024-02-03', 1),
  (3, 2, 3, '2024-02-14', 1),
  (4, 3, 1, '2024-02-20', 1),
  (5, 3, 9, '2024-03-01', 2),
  (6, 4, 2, '2024-03-22', 1),
  (7, 5, 7, '2024-04-02', 1),
  (8, 5, 12, '2024-04-02', 1),
  (9, 5, 6, '2024-04-15', 1),
  (10, 2, 11, '2024-05-08', 1),
  (11, 6, 5, '2024-06-10', 3),
  (12, 7, 4, '2024-06-21', 1),
  (13, 1, 10, '2024-07-01', 1),
  (14, 3, 7, '2024-07-19', 1),
  (15, 2, 7, '2024-08-03', 2);
`,
  },
]);
