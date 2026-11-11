/* Englische Fassung der Lektionen sq 6–10 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "sq06": {
  "en": true,
  "warum": "Leaderboards, “newest first”, “cheapest offers”, “top 10”: almost every list in an app is sorted and often limited to a few entries. Without `ORDER BY` the order of a result isn’t guaranteed – it can change at any time.",
  "bezug": "So far you have chosen columns (SQL 1–2) and filtered rows (SQL 3–5). Now you decide the **order**.",
  "erklaerung": [
   {
    "titel": "ORDER BY",
    "text": "`ORDER BY` comes **after** `WHERE` and decides the order:\n\n- `ORDER BY price` or `ORDER BY price ASC` – ascending (smallest value first)\n- `ORDER BY price DESC` – descending (largest value first)\n\nTexts are sorted alphabetically, numbers by size.",
    "code": "SELECT title, price\nFROM games\nWHERE price > 0\nORDER BY price DESC;",
    "achtung": "Without `ORDER BY` there is **no** guaranteed order. That results have looked sorted by `id` so far is a coincidence of storage, not a promise."
   },
   {
    "titel": "Sorting by several columns",
    "text": "In a tie the next column decides: `ORDER BY year DESC, price ASC` sorts by year first (newest first); for the same year the cheaper game comes first. Every column gets its own direction."
   },
   {
    "titel": "LIMIT and OFFSET",
    "text": "`LIMIT 3` only returns the first three rows – **after** sorting. Together with `ORDER BY` this gives you top lists.\n\n`LIMIT 3 OFFSET 3` skips the first three and shows the next three – that’s how pages like “page 2” work.",
    "analogie": "`ORDER BY` lines up all runners by their time, `LIMIT 3` only calls the first three onto the podium."
   }
  ],
  "andersErklaert": "Imagine a **stack of game cards**. `ORDER BY rating DESC` sorts the stack so that the best card is on top. `LIMIT 3` then takes the top three cards.\n\nThe order matters: first sort, then take. If you took three cards first and then sorted them, you would only have three random cards in a nice order – not the best three. SQL automatically does it the right way round.",
  "beispiele": [
   {
    "titel": "Newest games first",
    "code": "SELECT title, year, price\nFROM games\nORDER BY year DESC, price ASC\nLIMIT 4;",
    "zeilen": {
     "3": "First by year descending (2024 first). For the same year (2023: Turbo League and Dragon Path) the price decides – ascending.",
     "4": "Only the first four rows of the sorted list."
    },
    "variante": {
     "titel": "Variant: without a second sort column",
     "code": "SELECT title, year, price\nFROM games\nORDER BY year DESC\nLIMIT 4;",
     "erklaerung": "Without `price ASC` the order of Turbo League and Dragon Path (both 2023) isn’t fixed. So in ties always give a second column if the order matters."
    },
    "fehler": [
     {
      "titel": "ORDER BY before WHERE",
      "code": "SELECT title, price\nFROM games\nORDER BY price\nWHERE price > 10;",
      "erklaerung": "The order of the clauses is fixed: `SELECT … FROM … WHERE … ORDER BY … LIMIT …`. Here SQL reports a syntax error at `WHERE`."
     },
     {
      "titel": "LIMIT without ORDER BY",
      "code": "SELECT title, rating\nFROM games\nLIMIT 3;",
      "erklaerung": "No error, but no top list: you get any three games, not the best ones. For “the best three” you have to sort first."
     }
    ]
   },
   {
    "titel": "Where do NULL values end up?",
    "code": "SELECT title, rating\nFROM games\nORDER BY rating;",
    "zeilen": {
     "3": "Sorted ascending. In SQLite `NULL` counts as the smallest value – so Ocean Station without a rating is **right at the top**. With `DESC` it would be right at the bottom."
    }
   }
  ],
  "aufgabe": {
   "titel": "The top 3",
   "text": "For the home page the shop needs the **three best-rated games** – the best first. Show the **title** and **rating**.",
   "anforderungen": [
    "Columns: `title`, `rating`.",
    "Sorted by rating, the best first.",
    "Exactly three rows."
   ],
   "erlaubt": [
    "`ORDER BY … ASC/DESC`",
    "`LIMIT`"
   ],
   "start": {
    "sql": "-- The three best-rated games\nSELECT title, rating\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Sorted with `ORDER BY rating DESC`"
    },
    {
     "label": "Limited with `LIMIT 3`"
    },
    {
     "label": "Dragon Path (4.8), Cooking Chaos (4.6), Star Voyager (4.5) – in this order"
    }
   ],
   "hilfen": [
    "Two steps: first sort the whole list so that the best game is at the top. Then keep only the start of the list.",
    "`ORDER BY rating DESC` sorts in descending order, `LIMIT 3` keeps the first three rows. Both come after `FROM games`, the semicolon at the very end.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, rating\nFROM games\nORDER BY ___ ___\nLIMIT ___;"
    },
    {
     "text": "A comparable example – **the three cheapest games**:",
     "code": "SELECT title, price\nFROM games\nORDER BY price ASC\nLIMIT 3;",
     "erklaerung": "Sorted in ascending order, the cheapest are at the top; `LIMIT 3` cuts off after three rows. For the best rating you need the opposite direction."
    }
   ],
   "loesung": {
    "sql": "-- The three best-rated games\nSELECT title, rating\nFROM games\nORDER BY rating DESC\nLIMIT 3;",
    "erklaerung": "`ORDER BY rating DESC` puts the highest rating at the top, `LIMIT 3` keeps the first three rows. Ocean Station without a rating is right at the bottom with `DESC` and therefore doesn’t get in the way. With ascending order, on the other hand, it would have ended up in first place."
   }
  },
  "zusatzaufgabe": {
   "titel": "Page 2",
   "text": "Show places 4 to 6 of the rating list. Tip: `OFFSET`.",
   "start": {
    "sql": "SELECT title, rating\nFROM games\nORDER BY rating DESC;\n"
   }
  },
  "quiz": [
   {
    "frage": "Which clause sorts in descending order?",
    "optionen": [
     "`ORDER BY price`",
     "`ORDER BY price ASC`",
     "`ORDER BY price DESC`",
     "`SORT price DOWN`"
    ],
    "erklaerung": "`DESC` = descending. Without a direction it sorts in ascending order."
   },
   {
    "art": "Find the bug",
    "frage": "Why is this query faulty?",
    "code": "SELECT title\nFROM games\nLIMIT 5\nORDER BY title;",
    "optionen": [
     "`LIMIT` has to come after `ORDER BY`",
     "`title` can’t be sorted",
     "`LIMIT` needs a bracket",
     "`WHERE` is missing"
    ],
    "erklaerung": "The order is fixed: `… WHERE … ORDER BY … LIMIT`."
   },
   {
    "art": "Prediction",
    "frage": "What does `ORDER BY year DESC, title ASC` do with two games from the same year?",
    "optionen": [
     "A random order",
     "The alphabetically earlier game first",
     "The alphabetically later game first",
     "An error"
    ],
    "erklaerung": "In a tie in the first column the second decides – here alphabetically ascending."
   },
   {
    "frage": "Why isn’t `LIMIT 10` on its own enough for a “top 10” list?",
    "muster": "Because LIMIT only cuts off the first rows but doesn’t decide which rows are at the front. Without ORDER BY the order isn’t guaranteed – you would get any ten entries. For a real top 10 you first have to sort by the right criterion with ORDER BY, for example in descending order of points."
   },
   {
    "art": "Practice",
    "frage": "Show the names of all customers sorted alphabetically.",
    "erklaerung": "ORDER BY without a direction sorts in ascending order, i.e. alphabetically for text.",
    "tipp": "ORDER BY column",
    "muster": "SELECT name FROM customers ORDER BY name;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`ORDER BY column ASC/DESC` decides the order; ascending if not specified.",
    "Several sort columns decide in a tie.",
    "`LIMIT n` keeps the first n rows, `OFFSET` skips rows.",
    "Without `ORDER BY` the order isn’t guaranteed."
   ],
   "begriffe": [
    {
     "begriff": "ORDER BY",
     "erklaerung": "Sorts the result."
    },
    {
     "begriff": "ASC / DESC",
     "erklaerung": "Ascending / descending."
    },
    {
     "begriff": "LIMIT",
     "erklaerung": "Limits the number of result rows."
    },
    {
     "begriff": "OFFSET",
     "erklaerung": "Skips a number of rows, e.g. for pages."
    }
   ],
   "wiederholen": [
    "Writing down the order of all clauses so far: SELECT, FROM, WHERE, ORDER BY, LIMIT."
   ],
   "bonus": "Show the **cheapest paid** game – i.e. the cheapest one that costs more than €0. You need `WHERE`, `ORDER BY` and `LIMIT` together for that.",
   "vorschau": "In **SQL 7** you remove duplicate values with `DISTINCT` and use `CASE` to create your own categories like “cheap”, “medium” and “expensive”."
  }
 },
 "sq07": {
  "en": true,
  "warum": "Filter menus in apps need every category exactly once (“Which genres are there?”). And reports often work with classes instead of exact numbers: price classes, age groups, traffic-light colours. SQL does both without changing the data.",
  "bezug": "`CASE` works like an `if`-`else if`-`else` chain – just inside a query. You know calculated columns with `AS` from SQL 2.",
  "erklaerung": [
   {
    "titel": "DISTINCT",
    "text": "`SELECT DISTINCT genre FROM games;` returns each genre **only once**, even if there are several games in it.\n\nWith several columns the **combination** counts: `SELECT DISTINCT genre, studio` only removes rows that are the same in both columns.",
    "analogie": "`DISTINCT` is like a **stamp at the entrance**: whoever already has a stamp isn’t counted a second time."
   },
   {
    "titel": "CASE WHEN",
    "text": "With `CASE` you set a value for every row according to rules:",
    "code": "SELECT title,\n       CASE\n         WHEN rating >= 4.5 THEN 'Top'\n         WHEN rating >= 4.0 THEN 'Good'\n         ELSE 'Solid'\n       END AS verdict\nFROM games;",
    "achtung": "As with `if` chains, the **first** matching condition applies. So check from the strictest to the loosest. And don’t forget `END` – otherwise you get a syntax error."
   },
   {
    "titel": "CASE and NULL",
    "text": "No normal condition is true for `NULL` – such rows end up in the `ELSE`. Without `ELSE` the result is then `NULL`. If you want to handle missing values specifically, check `WHEN rating IS NULL THEN 'new'` first."
   }
  ],
  "andersErklaert": "Imagine a **letter-sorting machine**: every letter passes a row of signs. “Over 1 kg? → parcel slot.” “Over 500 g? → large letter.” “Otherwise → standard letter.” The letter ends up at the **first** matching sign.\n\nThat’s exactly how `CASE` goes through every row and writes the matching label into a new column. And `DISTINCT` is the question: “Which slots are actually in use?” – each slot named only once.",
  "beispiele": [
   {
    "titel": "All genres – each only once",
    "code": "SELECT DISTINCT genre\nFROM games\nORDER BY genre;",
    "zeilen": {
     "1": "`DISTINCT` removes duplicates: Building, Sports and Strategy each appear twice but are shown only once.",
     "3": "Sorted alphabetically: Adventure, Building, Horror … up to Strategy."
    },
    "variante": {
     "titel": "Variant: without DISTINCT",
     "code": "SELECT genre\nFROM games\nORDER BY genre;",
     "erklaerung": "Now all 12 rows come – with repetitions. That would be useless for a selection menu."
    },
    "fehler": [
     {
      "titel": "END forgotten",
      "code": "SELECT title,\n       CASE WHEN price > 30 THEN 'expensive' ELSE 'okay'\nFROM games;",
      "erklaerung": "Every `CASE` ends with `END`. Without `END` SQL reports a syntax error, usually at `FROM`."
     },
     {
      "titel": "Wrong order of the conditions",
      "code": "SELECT title, price,\n       CASE\n         WHEN price > 10 THEN 'medium'\n         WHEN price > 40 THEN 'expensive'\n         ELSE 'cheap'\n       END AS class\nFROM games;",
      "erklaerung": "No error, but a wrong result: Dragon Path (59.99) already meets `> 10` and becomes “medium”. The stricter condition `> 40` has to come first."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Price classes",
   "text": "The shop wants to assign every game to a **price class**. Show the **title**, **price** and the new column `price_class`:\n\n- `free` – price exactly 0\n- `cheap` – under €15\n- `medium` – under €40\n- `expensive` – everything above",
   "anforderungen": [
    "Columns: `title`, `price`, `price_class`.",
    "The class is calculated with `CASE WHEN … END`.",
    "All 12 games appear."
   ],
   "erlaubt": [
    "`CASE WHEN … THEN … ELSE … END`",
    "`AS`"
   ],
   "start": {
    "sql": "-- Title, price and price class of all games\nSELECT title, price\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Uses `CASE WHEN … END`"
    },
    {
     "label": "The column is called `price_class`"
    },
    {
     "label": "Columns `title`, `price`, `price_class`"
    },
    {
     "label": "Every game has the right class (e.g. Retro Racer: free, Ocean Station 39.99: medium)"
    }
   ],
   "hilfen": [
    "Four classes, so three conditions and an `ELSE`. In which order do you have to check so that a free game doesn’t end up as “cheap”?",
    "First `WHEN price = 0 THEN 'free'`, then `WHEN price < 15 THEN 'cheap'`, then `WHEN price < 40 THEN 'medium'`, finally `ELSE 'expensive'`. After that `END AS price_class`.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, price,\n       CASE\n         WHEN price = ___ THEN 'free'\n         WHEN price < ___ THEN 'cheap'\n         WHEN ___ THEN 'medium'\n         ELSE ___\n       END AS ___\nFROM games;"
    },
    {
     "text": "A comparable example – **age groups of the customers**:",
     "code": "SELECT name, age,\n       CASE\n         WHEN age < 16 THEN 'young'\n         WHEN age < 25 THEN 'young adult'\n         ELSE 'adult'\n       END AS age_group\nFROM customers;",
     "erklaerung": "The conditions are checked from top to bottom, the first match wins. `ELSE` catches the rest, `END AS` names the new column."
    }
   ],
   "loesung": {
    "sql": "-- Title, price and price class of all games\nSELECT title, price,\n       CASE\n         WHEN price = 0 THEN 'free'\n         WHEN price < 15 THEN 'cheap'\n         WHEN price < 40 THEN 'medium'\n         ELSE 'expensive'\n       END AS price_class\nFROM games;",
    "erklaerung": "The conditions are checked from top to bottom. Because `price = 0` comes first, Retro Racer becomes “free” and not “cheap”. `WHEN price < 40` doesn’t also need `price >= 15` – cheaper games were already sorted in before."
   }
  },
  "zusatzaufgabe": {
   "titel": "Cities of the customers",
   "text": "In which cities do customers live? Each city should appear only once, sorted alphabetically.",
   "start": {
    "sql": "SELECT city\nFROM customers;\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How many rows does `SELECT DISTINCT studio FROM games;` return if 12 games come from 5 different studios?",
    "optionen": [
     "1",
     "5",
     "12",
     "17"
    ],
    "erklaerung": "Every studio appears exactly once."
   },
   {
    "frage": "What happens with `CASE` if no condition applies and there is no `ELSE`?",
    "optionen": [
     "A syntax error",
     "The row is removed",
     "The value is `NULL`",
     "The first condition is taken"
    ],
    "erklaerung": "Without a matching `WHEN` and without `ELSE`, `CASE` returns the value `NULL`."
   },
   {
    "art": "Find the bug",
    "frage": "Which class does a game for €50 get here?",
    "code": "CASE WHEN price > 20 THEN 'medium'\n     WHEN price > 40 THEN 'expensive'\n     ELSE 'cheap' END",
    "optionen": [
     "`expensive`",
     "`medium`",
     "`cheap`",
     "`NULL`"
    ],
    "erklaerung": "The first matching condition wins: 50 > 20 is true, so “medium”. The stricter condition has to come first."
   },
   {
    "frage": "Why is it often better to calculate categories like price classes with `CASE` in the query instead of storing them as a column in the table?",
    "muster": "Because the class follows from the price. If it were stored, you would have to change it with every price change, otherwise the data contradicts itself. With CASE it is always up to date, and the limits can be changed without touching the table – for example for another report with different classes."
   },
   {
    "art": "Practice",
    "frage": "Show each city from the table `customers` only once.",
    "erklaerung": "DISTINCT right after SELECT removes duplicate rows.",
    "tipp": "SELECT DISTINCT …",
    "muster": "SELECT DISTINCT city FROM customers;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`DISTINCT` removes duplicate rows (with several columns the combination counts).",
    "`CASE WHEN … THEN … ELSE … END` calculates a value according to rules.",
    "The first matching condition wins – strictest first.",
    "Without `ELSE` a case that doesn’t match gives `NULL`."
   ],
   "begriffe": [
    {
     "begriff": "DISTINCT",
     "erklaerung": "Removes duplicate result rows."
    },
    {
     "begriff": "CASE",
     "erklaerung": "A case distinction inside a query."
    },
    {
     "begriff": "WHEN / THEN",
     "erklaerung": "Condition and result of a case."
    },
    {
     "begriff": "Categorising",
     "erklaerung": "Dividing values into groups, e.g. price classes."
    }
   ],
   "wiederholen": [
    "Explaining why `price = 0` comes before `price < 15` in the solution."
   ],
   "bonus": "For every game print `new` if it has no rating, otherwise `Top` (from 4.5), `Good` (from 4.0) or `Solid`. Where does the `IS NULL` check have to go?",
   "vorschau": "In **SQL 8** you summarise many rows into one number: counting, adding up, average, minimum and maximum."
  }
 },
 "sq08": {
  "en": true,
  "warum": "How many orders were there? What is the average price? When was the first order? Key figures like these are on every dashboard and in every report. The database calculates them directly – even with millions of rows.",
  "bezug": "So far every result row was based on one row of the table. Aggregate functions summarise **many rows into one**. `ROUND` from SQL 2 helps with rounding.",
  "erklaerung": [
   {
    "titel": "The five aggregate functions",
    "text": "- `COUNT(*)` – number of rows\n- `SUM(column)` – sum\n- `AVG(column)` – average\n- `MIN(column)` / `MAX(column)` – smallest / largest value (also for texts and dates)\n\nThe result is **one** row with the calculated values.",
    "code": "SELECT COUNT(*) AS orders,\n       SUM(quantity) AS items,\n       MIN(order_date) AS first\nFROM orders;",
    "analogie": "Aggregate functions are like the **summary at the end of a receipt**: instead of looking at every item, you read off the number of items and the total."
   },
   {
    "titel": "COUNT(*) and COUNT(column)",
    "text": "`COUNT(*)` counts **all** rows. `COUNT(rating)` only counts rows in which `rating` is **not NULL**.\n\n`SUM`, `AVG`, `MIN` and `MAX` also skip `NULL` values: the average of the ratings is calculated only from the ratings that exist.",
    "achtung": "Mixing normal columns and aggregate functions without `GROUP BY` (`SELECT title, MAX(price)`) is an error in most databases. SQLite does allow it, but the result is easy to misunderstand. You learn how to count per group in SQL 9."
   },
   {
    "titel": "Combining with WHERE",
    "text": "`WHERE` filters **before** summarising: `SELECT COUNT(*) FROM games WHERE genre = 'Sports';` only counts the sports games."
   }
  ],
  "andersErklaert": "Imagine a **test** that has just been marked. The teacher doesn’t want to read out every grade, just the summary:\n\n- How many took the test? → `COUNT(*)`\n- How many tests have been marked already? → `COUNT(grade)` (unmarked ones don’t have a grade yet)\n- What is the average? → `AVG(grade)`\n- Best and worst grade? → `MIN(grade)`, `MAX(grade)`\n\nThe individual tests stay in the pile – you just get one row with the key figures.",
  "beispiele": [
   {
    "titel": "Evaluating ratings",
    "code": "SELECT COUNT(*) AS games,\n       COUNT(rating) AS with_rating,\n       ROUND(AVG(rating), 2) AS average,\n       MAX(rating) AS best\nFROM games;",
    "zeilen": {
     "1": "All 12 rows are counted.",
     "2": "Only 11 – Ocean Station has no rating and is skipped.",
     "3": "The average of the 11 existing ratings, rounded to 2 places.",
     "4": "The highest rating: 4.8."
    },
    "variante": {
     "titel": "Variant: with WHERE",
     "code": "SELECT COUNT(*) AS games,\n       COUNT(rating) AS with_rating,\n       ROUND(AVG(rating), 2) AS average,\n       MAX(rating) AS best\nFROM games\nWHERE studio = 'Blockworks';",
     "erklaerung": "Now only the three games by Blockworks are summarised. `WHERE` takes effect **before** counting."
    },
    "fehler": [
     {
      "titel": "Aggregate in WHERE",
      "code": "SELECT title\nFROM games\nWHERE price = MAX(price);",
      "erklaerung": "Aggregate functions mustn’t be in `WHERE`, because `WHERE` checks every row individually before anything is summarised. Message: `misuse of aggregate`. You learn how to do it properly with subqueries in SQL 17."
     },
     {
      "titel": "Bracket forgotten",
      "code": "SELECT COUNT * FROM games;",
      "erklaerung": "Functions need brackets: `COUNT(*)`. Without brackets SQL doesn’t understand the statement."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Key figures of the shop",
   "text": "For a dashboard the shop needs **one row** with five key figures about all games:\n\n- `game_count` – the number of all games\n- `rated` – the number of games **with** a rating\n- `avg_price` – the average price, rounded to 2 places\n- `max_price` – the highest price\n- `oldest_year` – the earliest year of release",
   "anforderungen": [
    "Exactly one result row with the five columns in this order.",
    "`rated` only counts games whose rating isn’t `NULL`.",
    "The average is rounded with `ROUND(…, 2)`."
   ],
   "erlaubt": [
    "`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`",
    "`ROUND`, `AS`"
   ],
   "start": {
    "sql": "-- Five key figures about all games\nSELECT COUNT(*) AS game_count\nFROM games;\n"
   },
   "checks": [
    {
     "label": "`COUNT(rating)` only counts existing ratings"
    },
    {
     "label": "Uses `AVG`"
    },
    {
     "label": "Columns `game_count`, `rated`, `avg_price`, `max_price`, `oldest_year`"
    },
    {
     "label": "Values: 12, 11, 25.24, 59.99, 2016"
    }
   ],
   "hilfen": [
    "Every key figure is an aggregate function with its own name, all of them side by side after `SELECT`. For “with a rating”, think about how `COUNT(*)` and `COUNT(column)` differ.",
    "`COUNT(*) AS game_count, COUNT(rating) AS rated, ROUND(AVG(price), 2) AS avg_price, MAX(price) AS max_price, MIN(year) AS oldest_year`.",
    {
     "text": "Skeleton:",
     "code": "SELECT COUNT(*) AS game_count,\n       COUNT(___) AS rated,\n       ROUND(___(price), 2) AS avg_price,\n       ___(price) AS max_price,\n       ___(year) AS oldest_year\nFROM games;"
    },
    {
     "text": "A comparable example – **key figures of the orders**:",
     "code": "SELECT COUNT(*) AS orders,\n       SUM(quantity) AS items,\n       MIN(order_date) AS first,\n       MAX(order_date) AS last\nFROM orders;",
     "erklaerung": "Several aggregate functions side by side, each with its own name. The result is exactly one row."
    }
   ],
   "loesung": {
    "sql": "-- Five key figures about all games\nSELECT COUNT(*) AS game_count,\n       COUNT(rating) AS rated,\n       ROUND(AVG(price), 2) AS avg_price,\n       MAX(price) AS max_price,\n       MIN(year) AS oldest_year\nFROM games;",
    "erklaerung": "`COUNT(*)` counts all 12 rows, `COUNT(rating)` only the 11 with a rating. `AVG(price)` forms the average of all prices – the free game counts with 0 and lowers it. All functions are side by side, so exactly one row is created."
   }
  },
  "zusatzaufgabe": {
   "titel": "Sales to one customer",
   "text": "How many items has the customer with id 5 ordered in total? Use `SUM(quantity)` and `WHERE customer_id = 5`.",
   "start": {
    "sql": "SELECT *\nFROM orders;\n"
   }
  },
  "quiz": [
   {
    "frage": "What does `COUNT(rating)` count?",
    "optionen": [
     "All rows",
     "Only rows in which rating isn’t NULL",
     "The sum of the ratings",
     "The different ratings"
    ],
    "erklaerung": "COUNT(column) skips NULL values. For different values you would need COUNT(DISTINCT rating)."
   },
   {
    "art": "Prediction",
    "frage": "A table has the values 2, 4 and NULL in the column `x`. What does `AVG(x)` return?",
    "optionen": [
     "`2`",
     "`3`",
     "`NULL`",
     "`6`"
    ],
    "erklaerung": "NULL is skipped: (2 + 4) / 2 = 3."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this query report an error?",
    "code": "SELECT title FROM games WHERE price > AVG(price);",
    "optionen": [
     "AVG doesn’t exist",
     "Aggregate functions mustn’t be in WHERE",
     "price isn’t a number",
     "An alias is missing"
    ],
    "erklaerung": "WHERE checks every row individually before anything is summarised. For “more expensive than the average” you need a subquery (SQL 17)."
   },
   {
    "frage": "Why can `COUNT(*)` give a different result from `COUNT(rating)` – and when is which version right?",
    "muster": "COUNT(*) counts all rows, COUNT(rating) only those with an existing value – NULL is skipped. If you want to know how many games there are, you use COUNT(*). If you want to know how many have been rated already, you use COUNT(rating). So the difference shows how many values are missing."
   },
   {
    "art": "Practice",
    "frage": "Count how many customers live in `Hamburg`. The column should be called `number`.",
    "erklaerung": "WHERE filters first, then COUNT(*) counts the remaining rows.",
    "tipp": "COUNT(*) … WHERE …",
    "muster": "SELECT COUNT(*) AS number FROM customers WHERE city = 'Hamburg';"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`COUNT`, `SUM`, `AVG`, `MIN`, `MAX` summarise many rows into one.",
    "`COUNT(*)` counts all rows, `COUNT(column)` only non-NULL values.",
    "Aggregate functions skip NULL.",
    "`WHERE` filters before summarising; aggregates don’t belong in `WHERE`."
   ],
   "begriffe": [
    {
     "begriff": "Aggregate function",
     "erklaerung": "A function that summarises many values into one."
    },
    {
     "begriff": "COUNT",
     "erklaerung": "Counts rows or values."
    },
    {
     "begriff": "AVG",
     "erklaerung": "Average."
    },
    {
     "begriff": "Key figure",
     "erklaerung": "A summarised number, e.g. for a dashboard."
    }
   ],
   "wiederholen": [
    "Explaining why `rated` is 11 and not 12."
   ],
   "bonus": "Calculate the **total value** of the range if exactly one copy of every game is sold – and the same without the free game. Does the sum change? And the average?",
   "vorschau": "In **SQL 9** you no longer count across all games but **per group**: how many games does each genre have?"
  }
 },
 "sq09": {
  "en": true,
  "warum": "“Sales per month”, “orders per customer”, “games per genre”: most analyses compare groups with each other. `GROUP BY` is the most important tool for that – and the basis of every pivot table.",
  "bezug": "In SQL 8 you summarised across **all** rows. `GROUP BY` does the same for each group separately.",
  "erklaerung": [
   {
    "titel": "Forming groups",
    "text": "`GROUP BY genre` divides the rows into groups with the same genre. Every aggregate function is then calculated **per group**, and every group becomes **one** result row.",
    "code": "SELECT genre, COUNT(*) AS games\nFROM games\nGROUP BY genre;",
    "analogie": "`GROUP BY` is like **sorting laundry into baskets**: all T-shirts in one basket, all socks in another. Then you count each basket separately."
   },
   {
    "titel": "What may go in SELECT",
    "text": "After `GROUP BY`, `SELECT` may only contain:\n\n- the grouping column(s) – here `genre`\n- aggregate functions – `COUNT(*)`, `AVG(price)` …\n\nAnother column like `title` has **several** values per group – which one should be shown? Most databases report an error here; SQLite silently shows any one value. Don’t rely on it.",
    "achtung": "The order of the clauses: `SELECT … FROM … WHERE … GROUP BY … ORDER BY … LIMIT`."
   },
   {
    "titel": "Sorting groups",
    "text": "With `ORDER BY` you sort the groups – even by the alias of an aggregate function: `ORDER BY games DESC`. In a tie a second column helps: `ORDER BY games DESC, genre ASC`."
   }
  ],
  "andersErklaert": "Imagine a **school party** where everyone is supposed to stand together by class: 8a in one corner, 8b in another. Then someone goes from group to group and notes: “8a: 24 people, average age 13.8.”\n\nAt the end the note has one line per class. What **can’t** be on it: a single name – because every class has many names. That’s exactly why `SELECT` may only contain the group itself and summarised values.",
  "beispiele": [
   {
    "titel": "Games per studio",
    "code": "SELECT studio,\n       COUNT(*) AS games,\n       MAX(price) AS most_expensive\nFROM games\nGROUP BY studio\nORDER BY games DESC, studio;",
    "zeilen": {
     "1": "The grouping column may be in `SELECT`.",
     "2": "Counting happens **per studio**.",
     "3": "The maximum is also calculated for each group separately.",
     "5": "Forms one group per studio – 5 studios, so 5 result rows.",
     "6": "Studios with the most games first; in a tie alphabetically."
    },
    "variante": {
     "titel": "Variant: with WHERE",
     "code": "SELECT studio,\n       COUNT(*) AS games,\n       MAX(price) AS most_expensive\nFROM games\nWHERE year >= 2021\nGROUP BY studio\nORDER BY games DESC, studio;",
     "erklaerung": "`WHERE` filters **before** grouping: only games from 2021 on are counted. Studios without matching games disappear completely."
    },
    "fehler": [
     {
      "titel": "GROUP BY before WHERE",
      "code": "SELECT genre, COUNT(*)\nFROM games\nGROUP BY genre\nWHERE price > 10;",
      "erklaerung": "`WHERE` has to come before `GROUP BY`. Here there is a syntax error. Conditions for groups are written with `HAVING` (SQL 10)."
     },
     {
      "titel": "Other column in SELECT",
      "code": "SELECT genre, title, COUNT(*)\nFROM games\nGROUP BY genre;",
      "erklaerung": "SQLite doesn’t report an error, but shows **any** title per genre. The result looks plausible but is meaningless – and an error in almost all other databases."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Comparing genres",
   "text": "For every **genre**, show the number of games (`games`) and the average price (`avg_price`, rounded to 2 places).\n\nSort the genres by number in descending order; with the same number, alphabetically ascending by genre.",
   "anforderungen": [
    "Columns: `genre`, `games`, `avg_price`.",
    "One row per genre with `GROUP BY`.",
    "Sorting: first `games` descending, then `genre` ascending."
   ],
   "erlaubt": [
    "`GROUP BY`",
    "`COUNT`, `AVG`, `ROUND`",
    "`ORDER BY` with several columns"
   ],
   "start": {
    "sql": "-- Number and average price per genre\nSELECT genre\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Groups with `GROUP BY genre`"
    },
    {
     "label": "Columns `genre`, `games`, `avg_price`"
    },
    {
     "label": "9 genres with the right values – in the required order"
    }
   ],
   "hilfen": [
    "One row per genre means: grouping. After that you need two key figures per group – and finally sorting by two criteria.",
    "`COUNT(*) AS games` and `ROUND(AVG(price), 2) AS avg_price`, then `GROUP BY genre` and `ORDER BY games DESC, genre ASC`.",
    {
     "text": "Skeleton:",
     "code": "SELECT genre,\n       ___ AS games,\n       ROUND(___, 2) AS avg_price\nFROM games\nGROUP BY ___\nORDER BY ___ DESC, ___ ASC;"
    },
    {
     "text": "A comparable example – **orders per customer**:",
     "code": "SELECT customer_id,\n       COUNT(*) AS orders,\n       SUM(quantity) AS items\nFROM orders\nGROUP BY customer_id\nORDER BY orders DESC, customer_id ASC;",
     "erklaerung": "You group by the column you want one row for. The key figures are calculated per group, sorting uses two criteria."
    }
   ],
   "loesung": {
    "sql": "-- Number and average price per genre\nSELECT genre,\n       COUNT(*) AS games,\n       ROUND(AVG(price), 2) AS avg_price\nFROM games\nGROUP BY genre\nORDER BY games DESC, genre ASC;",
    "erklaerung": "`GROUP BY genre` forms nine groups; `COUNT` and `AVG` are calculated per group. The second sort column decides in a tie: Building, Sports and Strategy have 2 games each and are listed alphabetically. The other six genres follow with one game each, also in alphabetical order."
   }
  },
  "zusatzaufgabe": {
   "titel": "Customers per city",
   "text": "How many customers live in each city, and how old are they on average?",
   "start": {
    "sql": "SELECT city\nFROM customers;\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How many rows does `SELECT studio, COUNT(*) FROM games GROUP BY studio;` return with 5 different studios?",
    "optionen": [
     "1",
     "5",
     "12",
     "60"
    ],
    "erklaerung": "One row per group, i.e. per studio."
   },
   {
    "frage": "Which columns can safely go in `SELECT` after `GROUP BY genre`?",
    "optionen": [
     "All columns",
     "`genre` and aggregate functions",
     "Only aggregate functions",
     "Only `genre`"
    ],
    "erklaerung": "Other columns have several values per group and aren’t unambiguous."
   },
   {
    "art": "Find the bug",
    "frage": "What is wrong with this query?",
    "code": "SELECT genre, COUNT(*)\nFROM games\nGROUP BY genre\nWHERE year > 2020;",
    "optionen": [
     "COUNT needs a column",
     "WHERE has to come before GROUP BY",
     "genre mustn’t be in SELECT",
     "Nothing"
    ],
    "erklaerung": "Order: SELECT, FROM, WHERE, GROUP BY, ORDER BY, LIMIT."
   },
   {
    "frage": "Explain what `GROUP BY` does with an example of your own.",
    "muster": "GROUP BY puts rows with the same value in a column together into groups and calculates key figures per group. Example: a table of sales has a column month. SELECT month, SUM(amount) FROM sales GROUP BY month returns one row per month with that month’s sales – instead of one row per individual sale."
   },
   {
    "art": "Practice",
    "frage": "Count the orders per game (`game_id`). The number should be called `number`.",
    "erklaerung": "The grouping column is in SELECT and in GROUP BY, the number is counted per group.",
    "tipp": "SELECT column, COUNT(*) … GROUP BY column",
    "muster": "SELECT game_id, COUNT(*) AS number FROM orders GROUP BY game_id;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`GROUP BY` forms groups; aggregate functions calculate per group.",
    "In `SELECT` only grouping columns and aggregate functions.",
    "`WHERE` filters before grouping.",
    "Groups can be sorted by aliases, e.g. `ORDER BY games DESC`."
   ],
   "begriffe": [
    {
     "begriff": "GROUP BY",
     "erklaerung": "Puts rows with the same value together into groups."
    },
    {
     "begriff": "Group",
     "erklaerung": "All rows with the same value in the grouping column."
    },
    {
     "begriff": "Sort order (collation)",
     "erklaerung": "Rules by which texts are sorted – e.g. where accented letters are placed."
    }
   ],
   "wiederholen": [
    "Writing down the complete order of the clauses with GROUP BY."
   ],
   "bonus": "Group by **two** columns: how many games does each studio have in each genre? (`GROUP BY studio, genre`)",
   "vorschau": "In **SQL 10** you filter whole groups with `HAVING` – for example only studios with at least three games."
  }
 },
 "sq10": {
  "en": true,
  "warum": "“Only customers with more than five orders”, “products sold at least ten times”, “months with sales above target”: many analyses ask for groups that meet a condition. If you mix up `WHERE` and `HAVING`, you get errors – or silently wrong numbers.",
  "bezug": "In SQL 8 you learned that aggregate functions mustn’t be in `WHERE`. `HAVING` is meant exactly for that.",
  "erklaerung": [
   {
    "titel": "HAVING",
    "text": "`HAVING` comes after `GROUP BY` and filters **groups** – with conditions that may contain aggregate functions:",
    "code": "SELECT genre, COUNT(*) AS games\nFROM games\nGROUP BY genre\nHAVING COUNT(*) >= 2;",
    "analogie": "`WHERE` is the **bouncer at the entrance** – they check every person individually before they may join a group. `HAVING` is the **referee at the end** – they look at the finished groups and strike out those that are too small."
   },
   {
    "titel": "Order of evaluation",
    "text": "A query isn’t evaluated in the order in which you write it:\n\n1. `FROM` – which table\n2. `WHERE` – filter individual rows\n3. `GROUP BY` – form groups\n4. `HAVING` – filter groups\n5. `SELECT` – calculate columns\n6. `ORDER BY` – sort\n7. `LIMIT` – limit\n\nThat’s why `WHERE` can’t know any groups yet – and `HAVING` can.",
    "achtung": "In SQLite you may also use an alias from `SELECT` in `HAVING` (`HAVING games >= 2`). Many other databases don’t allow that – with `HAVING COUNT(*) >= 2` you are on the safe side everywhere."
   },
   {
    "titel": "WHERE and HAVING together",
    "text": "Both can be combined: `WHERE` decides which rows are counted at all; `HAVING` then decides which groups stay in the result."
   }
  ],
  "andersErklaert": "Imagine a **sports week** in which teams compete:\n\n1. At the entrance, everyone without sports shoes is sent away (`WHERE`).\n2. The rest form teams by class (`GROUP BY`).\n3. Teams with fewer than 5 people may not compete (`HAVING`).\n\nThe order matters: anyone without sports shoes doesn’t count towards the team in the first place – so a class can fall below 5 people because of it.",
  "beispiele": [
   {
    "titel": "Good genres",
    "code": "SELECT genre,\n       COUNT(*) AS games,\n       ROUND(AVG(rating), 2) AS average\nFROM games\nGROUP BY genre\nHAVING AVG(rating) >= 4.0\nORDER BY average DESC;",
    "zeilen": {
     "5": "One group per genre.",
     "6": "Only genres whose average rating is at least 4.0. An aggregate function in a condition – that only works in `HAVING`.",
     "7": "The best genres first."
    },
    "variante": {
     "titel": "Variant: WHERE instead of HAVING",
     "code": "SELECT genre,\n       COUNT(*) AS games,\n       ROUND(AVG(rating), 2) AS average\nFROM games\nWHERE rating >= 4.0\nGROUP BY genre\nORDER BY average DESC;",
     "erklaerung": "A different question! Now all **individual games** under 4.0 are removed first. Sports, for example, disappears completely because both sports games are below 4.0 – Strategy remains with only one game. Numbers and groups change."
    },
    "fehler": [
     {
      "titel": "Aggregate in WHERE",
      "code": "SELECT genre, COUNT(*)\nFROM games\nWHERE COUNT(*) >= 2\nGROUP BY genre;",
      "erklaerung": "`WHERE` doesn’t know any groups yet: `misuse of aggregate`. Conditions for groups belong in `HAVING` after `GROUP BY`."
     },
     {
      "titel": "HAVING before GROUP BY",
      "code": "SELECT genre, COUNT(*)\nFROM games\nHAVING COUNT(*) >= 2\nGROUP BY genre;",
      "erklaerung": "The written order is fixed: `… WHERE … GROUP BY … HAVING … ORDER BY …`. Here there is a syntax error."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Strong studios",
   "text": "The shop is looking for studios for a promotion. Only **paid** games (price above 0) are taken into account. Show all studios that have **at least three** such games:\n\n- `studio`\n- `games` – the number of their paid games\n- `avg_rating` – the average rating, rounded to 2 places\n\nSort by `avg_rating` in descending order.",
   "anforderungen": [
    "Free games are excluded with `WHERE` before grouping.",
    "Groups with fewer than three games are removed with `HAVING`.",
    "Columns: `studio`, `games`, `avg_rating`; sorted by `avg_rating` descending."
   ],
   "erlaubt": [
    "`WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`",
    "`COUNT`, `AVG`, `ROUND`"
   ],
   "start": {
    "sql": "-- Studios with at least three paid games\nSELECT studio, COUNT(*) AS games\nFROM games\nGROUP BY studio;\n"
   },
   "checks": [
    {
     "label": "`WHERE` excludes free games"
    },
    {
     "label": "Uses `HAVING`"
    },
    {
     "label": "Columns `studio`, `games`, `avg_rating`"
    },
    {
     "label": "Exactly Northern Light Games (4.4) and Blockworks (4.3) – Rapid Studios drops out without the free game"
    }
   ],
   "hilfen": [
    "Two filters in two places: one for individual games (before grouping), one for whole studios (after grouping). Which one goes where?",
    "`WHERE price > 0` before `GROUP BY studio`, then `HAVING COUNT(*) >= 3`. The rating: `ROUND(AVG(rating), 2) AS avg_rating`, sorted with `ORDER BY avg_rating DESC`.",
    {
     "text": "Skeleton:",
     "code": "SELECT studio,\n       COUNT(*) AS games,\n       ROUND(AVG(___), 2) AS avg_rating\nFROM games\nWHERE ___\nGROUP BY studio\nHAVING ___\nORDER BY ___ DESC;"
    },
    {
     "text": "A comparable example – **regular customers**:",
     "code": "SELECT customer_id,\n       COUNT(*) AS orders\nFROM orders\nWHERE order_date >= '2024-02-01'\nGROUP BY customer_id\nHAVING COUNT(*) >= 2\nORDER BY orders DESC;",
     "erklaerung": "`WHERE` filters individual orders (only from February), `HAVING` then filters whole customers (at least two orders)."
    }
   ],
   "loesung": {
    "sql": "-- Studios with at least three paid games\nSELECT studio,\n       COUNT(*) AS games,\n       ROUND(AVG(rating), 2) AS avg_rating\nFROM games\nWHERE price > 0\nGROUP BY studio\nHAVING COUNT(*) >= 3\nORDER BY avg_rating DESC;",
    "erklaerung": "`WHERE price > 0` removes the free game Retro Racer **before** counting. As a result Rapid Studios only has two games left and drops out at `HAVING COUNT(*) >= 3`. Without the `WHERE`, Rapid Studios would be in the result with three games – exactly this difference shows when filtering happens."
   }
  },
  "zusatzaufgabe": {
   "titel": "Popular games",
   "text": "Which games (`game_id`) were ordered at least three times in total (sum of `quantity`)?",
   "start": {
    "sql": "SELECT game_id, SUM(quantity) AS copies\nFROM orders\nGROUP BY game_id;\n"
   }
  },
  "quiz": [
   {
    "frage": "What is `HAVING` for?",
    "optionen": [
     "To filter individual rows before grouping",
     "To filter groups after grouping",
     "To rename columns",
     "To join tables"
    ],
    "erklaerung": "HAVING checks conditions for whole groups, also with aggregate functions."
   },
   {
    "art": "Prediction",
    "frage": "In which order does the database evaluate these parts?",
    "optionen": [
     "SELECT → WHERE → GROUP BY → HAVING",
     "FROM → WHERE → GROUP BY → HAVING → SELECT",
     "FROM → GROUP BY → WHERE → HAVING",
     "HAVING → GROUP BY → WHERE → FROM"
    ],
    "erklaerung": "First filter rows, then group, then filter groups, then calculate the output."
   },
   {
    "art": "Find the bug",
    "frage": "Which line causes an error?",
    "code": "SELECT studio, COUNT(*)\nFROM games\nWHERE COUNT(*) > 2\nGROUP BY studio;",
    "optionen": [
     "Line 1",
     "Line 2",
     "Line 3",
     "Line 4"
    ],
    "erklaerung": "Aggregate functions mustn’t be in WHERE. Correct: HAVING COUNT(*) > 2 after GROUP BY."
   },
   {
    "frage": "Explain the difference between `WHERE` and `HAVING` with an example.",
    "muster": "WHERE filters individual rows before grouping; HAVING filters finished groups afterwards and may contain aggregate functions. Example: for orders, WHERE order_date >= '2024-01-01' excludes old orders. HAVING COUNT(*) >= 3 then keeps only customers who ordered at least three times in the remaining period."
   },
   {
    "art": "Practice",
    "frage": "Show all cities from `customers` in which at least two customers live.",
    "erklaerung": "Group by city, then use HAVING to keep only groups with at least two rows.",
    "tipp": "GROUP BY … HAVING COUNT(*) >= 2",
    "muster": "SELECT city, COUNT(*) AS number FROM customers GROUP BY city HAVING COUNT(*) >= 2;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`HAVING` filters groups and may contain aggregate functions.",
    "`WHERE` filters rows before grouping, `HAVING` groups afterwards.",
    "Order of evaluation: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.",
    "Where you filter changes the result."
   ],
   "begriffe": [
    {
     "begriff": "HAVING",
     "erklaerung": "A condition for groups after GROUP BY."
    },
    {
     "begriff": "Order of evaluation",
     "erklaerung": "The order in which the database processes the clauses."
    },
    {
     "begriff": "Filter",
     "erklaerung": "A condition that removes rows or groups."
    }
   ],
   "wiederholen": [
    "Explaining why Rapid Studios is missing from the solution."
   ],
   "bonus": "Rewrite the solution without `WHERE price > 0`. Compare both results and explain each difference in one sentence.",
   "vorschau": "In **SQL 11** you work with texts and dates – for example to analyse orders per month."
  }
 }
});
