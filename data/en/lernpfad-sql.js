/* Englische Fassung des SQL-Lernpfads und der Beispieldatenbank.
   Tabellen- und Spaltennamen der Datenbank (spiele, kunden, preis …) bleiben deutsch, weil Aufgaben und Prüfungen sie nutzen. */
CA.datenEN.datenbanken({
  spieleshop: { titel: 'Game shop', beschreibung: 'A small online shop for video games: games (`spiele`), customers (`kunden`) and their orders (`bestellungen`).' },
});

CA.datenEN.lektionen({
  sq01: { titel: 'Databases and your first SELECT', ziel: 'You understand how a **database** is built from tables, rows and columns, and get data out precisely with `SELECT … FROM …`.' },
  sq02: { titel: 'Calculating and renaming columns', ziel: 'You calculate new values right in the query, round them with `ROUND()` and give columns clear names with `AS`.' },
  sq03: { titel: 'Filtering with WHERE', ziel: 'With `WHERE` you choose only the rows that meet a condition, and you compare numbers and texts correctly.' },
  sq04: { titel: 'Combining conditions', ziel: 'You combine conditions with `AND`, `OR` and `NOT`, set brackets correctly and shorten conditions with `IN` and `BETWEEN`.' },
  sq05: { titel: 'Patterns and missing values', ziel: 'You search for text patterns with `LIKE` and the wildcards `%` and `_`, and you find missing values with `IS NULL` – and know why `= NULL` never works.' },
  sq06: { titel: 'Sorting and limiting', ziel: 'You sort results ascending and descending with `ORDER BY`, also by several columns, and show only the first hits with `LIMIT`.' },
  sq07: { titel: 'Duplicate values and case distinctions', ziel: 'You remove duplicate rows with `DISTINCT` and build new categories right in the query with `CASE WHEN … THEN … ELSE … END`.' },
  sq08: { titel: 'Counting and summarising', ziel: 'You summarise many rows into key figures with the aggregate functions `COUNT`, `SUM`, `AVG`, `MIN` and `MAX` and know how they deal with `NULL`.' },
  sq09: { titel: 'Grouping with GROUP BY', ziel: 'You form groups with `GROUP BY` and calculate key figures for each group – and know which columns are then allowed in `SELECT`.' },
  sq10: { titel: 'Filtering groups with HAVING', ziel: 'You filter groups with `HAVING`, combine it with `WHERE` and know the order in which a query is evaluated.' },
  sq11: { titel: 'Working with texts and dates', ziel: 'You work with texts using `UPPER`, `LOWER`, `LENGTH`, `SUBSTR` and `||`, and analyse dates with `strftime` – for example by month.' },
  sq12: { titel: 'Boss task: shop report', ziel: 'You answer three questions from the shop management with one query each – using everything from phases 1 and 2: filtering, sorting, `CASE`, grouping and `HAVING`.' },
  sq13: { titel: 'Keys and relationships', ziel: 'You understand **primary keys** and **foreign keys**, read relationships between tables and find related data through their ids.' },
  sq14: { titel: 'Joining tables with JOIN', ziel: 'You join two tables with `JOIN … ON …`, put table names in front of ambiguous columns and use short names for tables.' },
  sq15: { titel: 'LEFT JOIN: even without a match', ziel: 'With `LEFT JOIN` you keep all rows of the left table – even without a partner –, recognise missing partners by `NULL` and count correctly with `COUNT(column)`.' },
  sq16: { titel: 'Several tables and analyses', ziel: 'You join three tables and analyse the result with `GROUP BY`.', themen: ['Several JOINs', 'JOIN and GROUP BY', 'Calculating revenue'], aufgabeIdee: 'Revenue per customer.' },
  sq17: { titel: 'Subqueries', ziel: 'You use the result of one query as a value or list in another.', themen: ['Subquery in WHERE', '`IN (SELECT …)`', 'Comparing with the average', '`WITH` for readable queries'], aufgabeIdee: 'Games that are more expensive than the average.' },
  sq18: { titel: 'Inserting data with INSERT', ziel: 'You add new rows with `INSERT INTO … VALUES`.', themen: ['`INSERT INTO`', 'Naming the columns', 'Several rows at once', 'Automatic ids'], aufgabeIdee: 'Add two new games to the range.' },
  sq19: { titel: 'Updating and deleting', ziel: 'You change data with `UPDATE` and delete it with `DELETE` – always with a matching `WHERE`.', themen: ['`UPDATE … SET`', '`DELETE FROM`', 'Why a missing WHERE is dangerous', 'First SELECT, then change'], aufgabeIdee: 'A price promotion for one studio.' },
  sq20: { titel: 'Creating your own tables', ziel: 'You create your own tables with suitable data types using `CREATE TABLE`.', themen: ['`CREATE TABLE`', 'Data types in SQLite', '`PRIMARY KEY`', '`DROP TABLE`'], aufgabeIdee: 'A table for reviews.' },
  sq21: { titel: 'Rules for clean data', ziel: 'You protect data with `NOT NULL`, `UNIQUE`, `CHECK`, `DEFAULT` and foreign keys.', themen: ['Constraints', 'Error messages when rules are broken', '`REFERENCES`'], aufgabeIdee: 'A review table that only allows 1 to 5 stars.' },
  sq22: { titel: 'Good database design', ziel: 'You recognise duplicate and contradictory data and split it sensibly across tables.', themen: ['Avoiding redundancy', 'Normal forms explained simply', 'Planning relationships'], aufgabeIdee: 'Split a messy table into two tables.' },
  sq23: { titel: 'Transactions and indexes', ziel: 'You group changes with transactions and understand what indexes are for.', themen: ['`BEGIN`, `COMMIT`, `ROLLBACK`', 'All or nothing', '`CREATE INDEX`'], aufgabeIdee: 'An order that is only saved completely.' },
  sq24: { titel: 'Final project: your own database', ziel: 'You design a small database on a topic of your choice, fill it and analyse it.', themen: ['Planning tables', 'Creating and filling them', 'Analyses with JOIN and GROUP BY'], aufgabeIdee: 'A database for a library, a club or a game collection.' },
});
