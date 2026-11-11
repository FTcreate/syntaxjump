/* Englische Fassung der Beispieldatenbank (gleiche ids, Zahlen und Beziehungen wie data/sql-datenbanken.js).
   Auf Englisch läuft jede SQL-Abfrage auf diesen Tabellen: games, customers, orders.
   Die Prüfungen der Lektionen haben dafür englische Varianten (data/sql-pruefungen-en.js). Alle Namen und Spiele sind frei erfunden. */
CA.datenEN.datenbanken({
  spieleshop: {
    titel: 'Game shop',
    beschreibung: 'A small online shop for video games: games (`games`), customers (`customers`) and their orders (`orders`).',
    sql: `
CREATE TABLE games (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  genre TEXT NOT NULL,
  year INTEGER,
  price REAL NOT NULL CHECK (price >= 0),
  rating REAL,
  studio TEXT
);
INSERT INTO games VALUES
  (1, 'Star Voyager', 'Adventure', 2021, 29.99, 4.5, 'Northern Light Games'),
  (2, 'Pixel Builder', 'Building', 2019, 14.99, 4.2, 'Blockworks'),
  (3, 'Turbo League', 'Sports', 2023, 49.99, 3.8, 'Rapid Studios'),
  (4, 'Shadow Forest', 'Horror', 2020, 19.99, 4.0, 'Fogworks'),
  (5, 'Cooking Chaos', 'Party', 2022, 24.99, 4.6, 'Blockworks'),
  (6, 'Galaxy Tactics', 'Strategy', 2018, 9.99, 3.9, 'Northern Light Games'),
  (7, 'Dragon Path', 'Role-playing', 2023, 59.99, 4.8, 'Northern Light Games'),
  (8, 'Mini Golf Mania', 'Sports', 2017, 4.99, 3.2, 'Rapid Studios'),
  (9, 'Code Cracker', 'Puzzle', 2021, 12.99, 4.4, 'Think Tank'),
  (10, 'Ocean Station', 'Building', 2024, 39.99, NULL, 'Think Tank'),
  (11, 'Retro Racer', 'Racing', 2016, 0, 3.5, 'Rapid Studios'),
  (12, 'Castle Siege', 'Strategy', 2022, 34.99, 4.1, 'Blockworks');

CREATE TABLE customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  age INTEGER,
  since TEXT
);
INSERT INTO customers VALUES
  (1, 'Mila', 'Hamburg', 17, '2023-02-11'),
  (2, 'Jonas', 'Cologne', 22, '2022-11-30'),
  (3, 'Aylin', 'Berlin', 19, '2024-01-05'),
  (4, 'Finn', 'Hamburg', 15, '2024-03-18'),
  (5, 'Sara', 'Munich', 28, '2021-07-22'),
  (6, 'Luca', 'Berlin', 16, '2024-06-02'),
  (7, 'Emma', 'Leipzig', 24, '2023-09-14'),
  (8, 'Noah', 'Cologne', 31, '2022-04-09');

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id),
  game_id INTEGER NOT NULL REFERENCES games(id),
  order_date TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1
);
INSERT INTO orders VALUES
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
});
