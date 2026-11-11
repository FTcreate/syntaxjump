/* Englische Fassung der Lektionen sq 1–5 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "sq01": {
  "en": true,
  "warum": "Almost every app stores its data in a database: user accounts, orders, messages, high scores. SQL is the language you use to query this data – and it has been used for decades in practically every company, from development to data analysis and project management.",
  "bezug": "If you have ever worked with a spreadsheet, you know the principle: columns with headings, rows with values below them. A database table looks just the same – only you query it with commands instead of clicking.",
  "erklaerung": [
   {
    "titel": "Tables, rows and columns",
    "text": "A **database** consists of **tables**. Our example is a small game shop with the tables `games`, `customers` and `orders`.\n\n- Every **column** has a name and a fixed kind of content, for example `title` (text) or `price` (number).\n- Every **row** is an entry – here a game with all its values.\n\nWith the **“View database”** button in the lab you can see all tables and their contents at any time.",
    "analogie": "A table is like a **class list**: at the top are the headings (name, birthday, class), below them one row per person. The database is the folder in which several such lists are kept."
   },
   {
    "titel": "SELECT … FROM …",
    "text": "A query starts with `SELECT`. After it you name the **columns** you want to see, and after `FROM` the **table**.\n\n- `SELECT * FROM games;` – the asterisk `*` means “all columns”.\n- `SELECT title, price FROM games;` – only these two columns, separated by a comma.\n\nThe result is a table again – the **result table**. The database itself isn’t changed.",
    "code": "SELECT title, price\nFROM games;",
    "achtung": "There is a **comma** between the column names, but none after the last column. `SELECT title, price, FROM games` causes a syntax error."
   },
   {
    "titel": "How to write it",
    "text": "- SQL commands like `SELECT` and `FROM` may be written in lower or upper case. **UPPER CASE** is usual – that way you see immediately what is a command and what is a name.\n- Line breaks don’t matter. Longer queries are written over several lines.\n- A **semicolon** `;` ends a statement. With several statements it is required.\n- Comments start with two hyphens: `-- this is a comment`."
   }
  ],
  "andersErklaert": "Imagine a **librarian** who only responds to precise requests. You don’t say “Give me something”, but: “**Show me** (SELECT) **title and price** (the columns) **from the games shelf** (FROM games).”\n\nThey don’t take anything off the shelf or rearrange anything – they just write you a list with exactly the details you asked for. That list is your result table.",
  "beispiele": [
   {
    "titel": "Querying selected columns",
    "code": "-- Which games are there, and from which studio?\nSELECT title, studio\nFROM games;",
    "zeilen": {
     "1": "A **comment**: it explains the query and is ignored by the database.",
     "2": "`SELECT` and the columns you want, separated by commas. The order here determines the order in the result.",
     "3": "`FROM` names the table. The semicolon ends the statement."
    },
    "variante": {
     "titel": "Variant: all columns with *",
     "code": "-- Which games are there, and from which studio?\nSELECT *\nFROM games;",
     "erklaerung": "With `*` you get **all** columns in the order of the table: id, title, genre, year, price, rating, studio. Handy for exploring – but in real programs you usually name the columns explicitly so that it is clear which data is needed."
    },
    "fehler": [
     {
      "titel": "Comma forgotten",
      "code": "SELECT title studio\nFROM games;",
      "erklaerung": "Without a comma SQL reads `studio` as a **new name** for the column `title` (more on that in SQL 2). There is no error – but only one column, with the wrong heading. Tricky!"
     },
     {
      "titel": "Table name misspelt",
      "code": "SELECT title, studio\nFROM game;",
      "erklaerung": "The table is called `games`. The message is `no such table: game`. Use “View database” to check exactly what the tables are called."
     }
    ]
   },
   {
    "titel": "Several queries one after the other",
    "code": "SELECT name, city FROM customers;\nSELECT id, customer_id, game_id FROM orders;",
    "zeilen": {
     "1": "The first statement – it ends with a semicolon.",
     "2": "The second statement. In the lab each query gets its own result table."
    }
   }
  ],
  "aufgabe": {
   "titel": "The game list",
   "text": "The shop needs a simple overview of its range. Write a query that shows the **title**, the **genre** and the **year of release** for **all games** – exactly these three columns in this order.\n\nTip: with “View database” you find out what the columns are called.",
   "anforderungen": [
    "The query reads from the table `games`.",
    "The result has exactly the columns `title`, `genre` and `year` – in this order.",
    "All 12 games are in the result.",
    "Don’t use `*`, name the columns instead."
   ],
   "erlaubt": [
    "`SELECT`, `FROM`",
    "Comments with `--`"
   ],
   "start": {
    "sql": "-- Show title, genre and year of release of all games\n"
   },
   "checks": [
    {
     "label": "A query `SELECT … FROM games`"
    },
    {
     "label": "The columns are named (no `*`)"
    },
    {
     "label": "Columns `title`, `genre`, `year` in this order"
    },
    {
     "label": "All 12 games with the right values"
    }
   ],
   "hilfen": [
    "A query needs two parts: **what** you want to see (the columns) and **where from** (the table). What exactly are the three columns called in the table?",
    "The columns are called `title`, `genre` and `year`. Write them after `SELECT`, separated by commas, and the table name `games` after `FROM`.",
    {
     "text": "Skeleton:",
     "code": "SELECT ___, ___, ___\nFROM ___;"
    },
    {
     "text": "A comparable example with the table `customers`:",
     "code": "SELECT name, city, age\nFROM customers;",
     "erklaerung": "Three columns, separated by commas, from one table. Your game list works exactly the same way – just with different names."
    }
   ],
   "loesung": {
    "sql": "-- Show title, genre and year of release of all games\nSELECT title, genre, year\nFROM games;",
    "erklaerung": "`SELECT` names the three columns in the order you want, `FROM` the table. Because there is no condition, all 12 rows are in the result. The order of the columns in the result follows the order after `SELECT` – not the order in the table."
   }
  },
  "zusatzaufgabe": {
   "titel": "Exploring the other tables",
   "text": "Query all columns of the table `orders`. Which columns do you think refer to the other tables? (That’s the topic of phase 3.)",
   "start": {
    "sql": "-- All columns of the orders\n"
   }
  },
  "quiz": [
   {
    "frage": "What is a **row** in a database table?",
    "optionen": [
     "A heading like “price”",
     "A single entry, e.g. a game with all its values",
     "A whole table",
     "An SQL command"
    ],
    "erklaerung": "Columns are the properties (title, price …), rows the individual entries. A row contains one value for every column."
   },
   {
    "art": "Prediction",
    "frage": "How many columns does the result of this query have?",
    "code": "SELECT title, price, studio\nFROM games;",
    "optionen": [
     "1",
     "3",
     "7",
     "12"
    ],
    "erklaerung": "Exactly the three named columns are returned. 12 would be the number of **rows**, 7 the number of all columns in the table."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this query report a syntax error?",
    "code": "SELECT title, price,\nFROM games;",
    "optionen": [
     "FROM has to be written in lower case",
     "There is one comma too many after the last column",
     "A * is missing",
     "The query has to be on one line"
    ],
    "erklaerung": "After the comma SQL expects another column but finds `FROM`. Upper and lower case and line breaks, on the other hand, don’t matter."
   },
   {
    "frage": "Why do real programs usually name the columns individually instead of writing `SELECT *`?",
    "muster": "Because that way you get exactly the data you need – no more. It is clearer, faster with large tables and safer: if a new column is added later (for example a password hash), it doesn’t end up in the result by accident. Also, when reading the query you see immediately which data is used."
   },
   {
    "art": "Practice",
    "frage": "Write a query that shows the name and city of all entries in the table `customers`.",
    "erklaerung": "Two columns after SELECT, separated by a comma, and the table after FROM.",
    "tipp": "SELECT column, column FROM table;",
    "muster": "SELECT name, city FROM customers;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "A database consists of tables with columns and rows.",
    "`SELECT columns FROM table;` returns a result table.",
    "`*` stands for all columns.",
    "Commands are usually written in upper case; comments start with `--`."
   ],
   "begriffe": [
    {
     "begriff": "Database",
     "erklaerung": "An organised collection of data in tables."
    },
    {
     "begriff": "Table",
     "erklaerung": "Data in columns (properties) and rows (entries)."
    },
    {
     "begriff": "SQL",
     "erklaerung": "Structured Query Language – the language for database queries."
    },
    {
     "begriff": "SELECT",
     "erklaerung": "The command for querying data."
    },
    {
     "begriff": "Result table",
     "erklaerung": "The table a query returns."
    }
   ],
   "wiederholen": [
    "Listing the columns of the table `games` without looking."
   ],
   "bonus": "Query all three tables one after the other in **one** run (three statements with semicolons). Which table has the most rows?",
   "vorschau": "In **SQL 2** you calculate directly in the query – for example a sale price – and give the new columns clear names."
  }
 },
 "sq02": {
  "en": true,
  "warum": "Often the numbers you need aren’t ready-made in the table: discounted prices, prices with tax, age from the year of birth. Instead of exporting the data and recalculating it, the database calculates it for all rows at once in a fraction of a second.",
  "bezug": "In SQL 1 you chose columns with `SELECT`. Now **calculated** columns join the existing ones.",
  "erklaerung": [
   {
    "titel": "Calculating in SELECT",
    "text": "After `SELECT` you may write not only column names but also **expressions**: `price * 2`, `price + 5`, `year - 2000`. SQL calculates the expression for each row separately.\n\nThe operators: `+`, `-`, `*`, `/`.",
    "code": "SELECT title, price, price * 2\nFROM games;",
    "achtung": "If you divide two **whole** numbers, SQLite does integer division: `7 / 2` gives `3`. With a decimal number it works: `7 / 2.0` gives `3.5`. Decimal numbers are written with a **dot**."
   },
   {
    "titel": "Rounding with ROUND()",
    "text": "`ROUND(value, places)` rounds to the given number of decimal places. `ROUND(23.992, 2)` gives `23.99`. For amounts of money you almost always round to 2 places.\n\n`ROUND` is a **function**: a name followed by the values it should work with in brackets."
   },
   {
    "titel": "New names with AS",
    "text": "In the result a calculated column is named after its expression, for example `price * 2`. With `AS` you give it a clear name – an **alias**:\n\n`SELECT price * 2 AS double_price FROM games;`\n\nYou can also rename existing columns: `title AS game`. The table itself doesn’t change – only the heading in the result.",
    "analogie": "An alias is like a **name label on a jar** in the fridge: the contents stay the same, but everyone understands at once what’s inside."
   }
  ],
  "andersErklaert": "Imagine a **price list at the checkout**. The table only contains the normal prices. For a sale, the cashier writes into a new column next to it: “price times 0.8” – for every row – and the heading “sale price” above it.\n\nThat’s exactly what `SELECT title, price, price * 0.8 AS sale_price` does: the database calculates for every row and writes the heading above it. The original price list stays untouched.",
  "beispiele": [
   {
    "titel": "Price with VAT",
    "code": "SELECT title,\n       price AS net,\n       ROUND(price * 1.19, 2) AS gross\nFROM games;",
    "zeilen": {
     "1": "A normal column. Spreading several columns over several lines makes long queries more readable.",
     "2": "The existing column `price` gets the heading `net` in the result.",
     "3": "For every row `price * 1.19` is calculated, rounded to 2 places and called `gross`.",
     "4": "As always: the table after `FROM`."
    },
    "variante": {
     "titel": "Variant: without ROUND and without AS",
     "code": "SELECT title,\n       price,\n       price * 1.19\nFROM games;",
     "erklaerung": "The result is mathematically the same, but the column is called `price * 1.19` and contains values like `35.6881`. Hard for people to read – that’s why you round and rename."
    },
    "fehler": [
     {
      "titel": "Comma instead of a dot",
      "code": "SELECT title, price * 1,19 AS gross\nFROM games;",
      "erklaerung": "SQL reads `price * 1` as one column and `19 AS gross` as another – two wrong columns appear instead of one correct one. Always write decimal numbers with a **dot**: `1.19`."
     },
     {
      "titel": "Bracket forgotten",
      "code": "SELECT title, ROUND(price * 1.19, 2 AS gross\nFROM games;",
      "erklaerung": "The bracket of `ROUND(` is never closed: syntax error. Every opening bracket needs a closing one."
     }
    ]
   },
   {
    "titel": "Joining texts",
    "code": "SELECT title || ' (' || year || ')' AS display\nFROM games;",
    "zeilen": {
     "1": "`||` joins texts together. Result e.g. `Star Voyager (2021)`. Fixed texts go in **single** quotation marks.",
     "2": "The table that title and year come from."
    }
   }
  ],
  "aufgabe": {
   "titel": "The sale list",
   "text": "The shop is planning a sale: **20 % off everything**. Create a list with the **title**, the **normal price** and the **sale price** of every game.\n\nThe sale price is the price times `0.8`, rounded to **2 decimal places**. In the result the column should be called `sale_price`.",
   "anforderungen": [
    "Columns in the result: `title`, `price`, `sale_price` – in this order.",
    "The sale price is rounded with `ROUND(…, 2)`.",
    "The calculated column gets the name `sale_price` with `AS`.",
    "All 12 games are included."
   ],
   "erlaubt": [
    "`SELECT`, `FROM`, `AS`",
    "Operators and `ROUND()`"
   ],
   "start": {
    "sql": "-- Title, price and sale price (20 % cheaper) of all games\nSELECT title, price\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Uses `ROUND()`"
    },
    {
     "label": "Alias `AS sale_price`"
    },
    {
     "label": "Columns `title`, `price`, `sale_price`"
    },
    {
     "label": "All sale prices are right, e.g. Star Voyager 29.99 → 23.99"
    }
   ],
   "hilfen": [
    "You need a third column that doesn’t exist in the table. Which expression calculates a 20 % discount? And how does the new column get a name?",
    "20 % off means: 80 % remains – so `price * 0.8`. Put this expression into `ROUND(…, 2)` and add `AS sale_price`.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, price, ROUND(___ * ___, ___) AS ___\nFROM games;"
    },
    {
     "text": "A comparable example – **price in cents**:",
     "code": "SELECT title, price, ROUND(price * 100, 0) AS cents\nFROM games;",
     "erklaerung": "A calculated column with an expression, `ROUND` and an alias. For the sale price you only change the factor, the places and the name."
    }
   ],
   "loesung": {
    "sql": "-- Title, price and sale price (20 % cheaper) of all games\nSELECT title, price, ROUND(price * 0.8, 2) AS sale_price\nFROM games;",
    "erklaerung": "For every row `price * 0.8` is calculated (80 % of the price remains), rounded to cents with `ROUND(…, 2)` and named with `AS`. The table itself doesn’t change – the sale prices only exist in the result table."
   }
  },
  "zusatzaufgabe": {
   "titel": "How old is the game?",
   "text": "For every game, print the title and its age in years (as of 2026). The column should be called `age_in_years`.",
   "start": {
    "sql": "SELECT title\nFROM games;\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "Which value does `ROUND(12.3456, 1)` return?",
    "optionen": [
     "`12`",
     "`12.3`",
     "`12.35`",
     "`12.4`"
    ],
    "erklaerung": "Rounded to **one** decimal place: 12.3 (the 4 after it rounds down)."
   },
   {
    "frage": "What does `AS` do in `SELECT price AS net FROM games;`?",
    "optionen": [
     "The column is permanently renamed in the table",
     "The column is only called `net` in the result",
     "A new column is created in the table",
     "It searches for the value net"
    ],
    "erklaerung": "An alias only applies to the result table. The stored table stays unchanged."
   },
   {
    "art": "Prediction",
    "frage": "What does `SELECT 7 / 2;` give in SQLite?",
    "code": "SELECT 7 / 2;",
    "optionen": [
     "`3.5`",
     "`3`",
     "`4`",
     "Error"
    ],
    "erklaerung": "Two whole numbers are divided as integers, the remainder is dropped. With `7 / 2.0` you get 3.5."
   },
   {
    "frage": "Why does it make sense to calculate sale prices in the query instead of storing them as a separate column in the table?",
    "muster": "Because the sale price always follows from the normal price. If you also stored it, you would have to remember to change it with every price change – otherwise the values no longer match. If you calculate it in the query, it is always up to date, and for a different sale (e.g. 30 %) you only change the query."
   },
   {
    "art": "Practice",
    "frage": "Print the title and double the price of all games. The calculated column should be called `doubled`.",
    "erklaerung": "An expression in SELECT, named with AS.",
    "tipp": "expression AS name",
    "muster": "SELECT title, price * 2 AS doubled FROM games;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "You may calculate in `SELECT`; the expression is calculated for every row.",
    "`ROUND(value, places)` rounds.",
    "`AS` gives columns a new name in the result.",
    "`||` joins texts; decimal numbers are written with a dot."
   ],
   "begriffe": [
    {
     "begriff": "Expression",
     "erklaerung": "A calculation like `price * 0.8`."
    },
    {
     "begriff": "Function",
     "erklaerung": "A command with brackets, e.g. `ROUND(x, 2)`."
    },
    {
     "begriff": "Alias",
     "erklaerung": "A new name for a column in the result (`AS`)."
    },
    {
     "begriff": "Integer division",
     "erklaerung": "Dividing two whole numbers without a remainder: `7 / 2` gives `3`."
    }
   ],
   "wiederholen": [
    "Explaining why `price * 1,19` doesn’t work."
   ],
   "bonus": "Use `||` to build a column `ad_text` that shows e.g. `Dragon Path – now only €47.99`. Tip: the sale price can be calculated directly inside the concatenation.",
   "vorschau": "In **SQL 3** you filter with `WHERE`: instead of all games you only see those that meet a condition."
  }
 },
 "sq03": {
  "en": true,
  "warum": "Real tables don’t have 12 rows but thousands or millions. Nobody wants to see them all – you are always looking for something specific: today’s orders, the customers from Berlin, the products under €20. That’s why `WHERE` is the most important part of almost every query.",
  "bezug": "So far you chose the **columns** with `SELECT`. Now `WHERE` chooses the **rows**. You may already know the comparisons from `if` conditions in other languages.",
  "erklaerung": [
   {
    "titel": "The WHERE clause",
    "text": "`WHERE` comes **after** `FROM`. A condition follows it. For every row the database checks: is the condition true? Only then does the row go into the result.",
    "code": "SELECT title, price\nFROM games\nWHERE price < 10;",
    "analogie": "`WHERE` is like a **sieve**: all rows are poured in, but only the ones that fit through the holes come out at the bottom."
   },
   {
    "titel": "Comparison operators",
    "text": "- `=` equal (in SQL only **one** equals sign)\n- `<>` or `!=` not equal\n- `<` less than, `>` greater than\n- `<=` less than or equal, `>=` greater than or equal"
   },
   {
    "titel": "Comparing texts",
    "text": "Texts go in **single** quotation marks: `WHERE genre = 'Sports'`. Without quotation marks SQL thinks `Sports` is a column name and reports `no such column: Sports`.\n\nWhen comparing with `=`, the exact spelling matters: `'sports'` finds nothing because the genre is called `Sports`.",
    "code": "SELECT title, studio\nFROM games\nWHERE studio = 'Blockworks';",
    "achtung": "The order of the parts is fixed: `SELECT … FROM … WHERE …`. A `WHERE` before `FROM` causes a syntax error."
   }
  ],
  "andersErklaert": "Imagine a **bouncer** who has a rule on a note: “Only games under €20 get in.”\n\nThe games queue up one after the other. The bouncer looks at each one’s price, compares it with the rule and says “in” or “stay outside”. Whoever gets in ends up in the result table. The rule on the note is the condition after `WHERE`.",
  "beispiele": [
   {
    "titel": "Well-rated games",
    "code": "SELECT title, rating\nFROM games\nWHERE rating >= 4.5;",
    "zeilen": {
     "1": "Which columns should be in the result – as before.",
     "2": "From which table.",
     "3": "The condition: only rows with a rating of **at least** 4.5 remain. Result: Star Voyager, Cooking Chaos, Dragon Path."
    },
    "variante": {
     "titel": "Variant: > instead of >=",
     "code": "SELECT title, rating\nFROM games\nWHERE rating > 4.5;",
     "erklaerung": "With `>`, Star Voyager (exactly 4.5) drops out. With limits always think: does the limit itself belong to it?"
    },
    "fehler": [
     {
      "titel": "Text without quotation marks",
      "code": "SELECT title\nFROM games\nWHERE genre = Sports;",
      "erklaerung": "SQL looks for a **column** called `Sports`: `no such column: Sports`. Texts belong in single quotation marks: `'Sports'`."
     },
     {
      "titel": "Double equals sign",
      "code": "SELECT title\nFROM games\nWHERE year == 2023;",
      "erklaerung": "SQLite does accept `==`, but in most other databases it’s an error. The SQL standard is **one** `=`."
     }
    ]
   },
   {
    "titel": "Everything except one genre",
    "code": "SELECT title, genre\nFROM games\nWHERE genre <> 'Sports';",
    "zeilen": {
     "3": "`<>` means “not equal”: all games whose genre is **not** Sports – 10 out of 12."
    }
   }
  ],
  "aufgabe": {
   "titel": "Bargains under €20",
   "text": "For an advertising page “Games under €20” the shop needs a list. Show the **title** and **price** of all games that cost **less than €20**.",
   "anforderungen": [
    "Columns in the result: `title` and `price`.",
    "Only games with a price **below** €20 (19.99 is included, 20 isn’t).",
    "The condition is in a `WHERE` clause."
   ],
   "erlaubt": [
    "`SELECT`, `FROM`, `WHERE`",
    "Comparison operators"
   ],
   "start": {
    "sql": "-- Title and price of all games under €20\nSELECT title, price\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Uses `WHERE`"
    },
    {
     "label": "Columns `title` and `price`"
    },
    {
     "label": "Exactly the 6 games under €20 (including the free game)"
    }
   ],
   "hilfen": [
    "The query in the starter code already shows the right columns – but all games. What do you need to add so that only some of the rows remain? And where does it go?",
    "After `FROM games` add the line `WHERE price < 20`. Make sure the semicolon only comes at the very end.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, price\nFROM games\nWHERE ___ ___ ___;"
    },
    {
     "text": "A comparable example – **older games**:",
     "code": "SELECT title, year\nFROM games\nWHERE year < 2020;",
     "erklaerung": "Same structure: columns, table, condition with `<`. For your task you compare the price instead of the year."
    }
   ],
   "loesung": {
    "sql": "-- Title and price of all games under €20\nSELECT title, price\nFROM games\nWHERE price < 20;",
    "erklaerung": "`WHERE price < 20` only lets through rows whose price is really less than 20. Shadow Forest at 19.99 is included, and so is the free game Retro Racer at 0. If you had written `<= 20`, the result would be the same with this data – but not any more with a game for exactly €20."
   }
  },
  "zusatzaufgabe": {
   "titel": "Games from one studio",
   "text": "Show the title and year of release of all games from the studio `Rapid Studios`.",
   "start": {
    "sql": "SELECT title, year\nFROM games;\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How many rows does this query return with our sample database?",
    "code": "SELECT title\nFROM games\nWHERE genre = 'Sports';",
    "optionen": [
     "0",
     "1",
     "2",
     "12"
    ],
    "erklaerung": "Two games have the genre Sports: Turbo League and Mini Golf Mania."
   },
   {
    "art": "Find the bug",
    "frage": "This query reports `no such column: Horror`. Why?",
    "code": "SELECT title\nFROM games\nWHERE genre = Horror;",
    "optionen": [
     "The column genre doesn’t exist",
     "Horror isn’t in single quotation marks",
     "A second = is missing",
     "WHERE has to come before FROM"
    ],
    "erklaerung": "Without quotation marks SQL thinks `Horror` is a column name. Correct: `WHERE genre = 'Horror'`."
   },
   {
    "frage": "Which condition finds all games that cost **at least** €30?",
    "optionen": [
     "`WHERE price > 30`",
     "`WHERE price >= 30`",
     "`WHERE price => 30`",
     "`WHERE price = 30`"
    ],
    "erklaerung": "`>=` means “greater than or equal”. `=>` doesn’t exist in SQL."
   },
   {
    "frage": "Why is it better to filter with `WHERE` in the database than to fetch all rows and then sort them out in the program?",
    "muster": "Because the database is specialised in it and only sends back the matching rows. With large tables of millions of rows the program would otherwise have to load, transfer and search huge amounts of data – that is slow and wastes memory. Also, the database can filter especially fast using indexes."
   },
   {
    "art": "Practice",
    "frage": "Show the names of all customers from `Cologne` (table `customers`, column `city`).",
    "erklaerung": "Text in single quotation marks, written exactly as in the table.",
    "tipp": "WHERE column = 'Text'",
    "muster": "SELECT name FROM customers WHERE city = 'Cologne';"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`WHERE` filters rows and comes after `FROM`.",
    "Comparisons: `=`, `<>`, `<`, `>`, `<=`, `>=`.",
    "Texts go in single quotation marks and must match exactly.",
    "Watch out for `<` or `<=` at limits."
   ],
   "begriffe": [
    {
     "begriff": "WHERE",
     "erklaerung": "A clause that filters rows by a condition."
    },
    {
     "begriff": "Condition",
     "erklaerung": "An expression that is true or false for every row."
    },
    {
     "begriff": "Comparison operator",
     "erklaerung": "Characters like `=`, `<>` or `>=`."
    },
    {
     "begriff": "Clause",
     "erklaerung": "A part of a query, e.g. `FROM` or `WHERE`."
    }
   ],
   "wiederholen": [
    "Explaining the difference between choosing columns (SELECT) and choosing rows (WHERE)."
   ],
   "bonus": "Find all customers who have been with the shop **since 2024** (column `since`, date as text like `2024-01-05`). Tip: date texts in this format can be compared with `>=` – why does that work?",
   "vorschau": "In **SQL 4** you combine several conditions with `AND` and `OR` – and learn the short forms `IN` and `BETWEEN`."
  }
 },
 "sq04": {
  "en": true,
  "warum": "Real questions almost always have several conditions: “customers from Berlin **and** over 18”, “orders from January **or** February”. If you mix up `AND` and `OR` or forget brackets, you get wrong results – without any error message. That’s exactly why this lesson is especially worthwhile.",
  "bezug": "In SQL 3 you had one condition after `WHERE`. Now you combine several of them.",
  "erklaerung": [
   {
    "titel": "AND, OR and NOT",
    "text": "- `A AND B` – **both** conditions must be true\n- `A OR B` – **at least one** must be true\n- `NOT A` – reverses the condition",
    "code": "SELECT title, genre, price\nFROM games\nWHERE genre = 'Sports' AND price < 10;",
    "analogie": "`AND` is like needing an ID **and** a ticket at the entrance – both are required. `OR` is like “pay by card **or** cash” – one is enough."
   },
   {
    "titel": "Precedence and brackets",
    "text": "`AND` binds **more strongly** than `OR` – like multiplication before addition. The condition\n\n`genre = 'Sports' OR genre = 'Party' AND price < 20`\n\nis read as `Sports OR (Party AND under 20)` – so all sports games, no matter how expensive. What was probably meant:\n\n`(genre = 'Sports' OR genre = 'Party') AND price < 20`",
    "achtung": "As soon as you mix `AND` and `OR`, **always** use brackets. It costs nothing and prevents silent mistakes."
   },
   {
    "titel": "Short forms: IN and BETWEEN",
    "text": "- `genre IN ('Sports', 'Party', 'Horror')` is the short form of three comparisons joined with `OR`.\n- `year BETWEEN 2019 AND 2022` means `year >= 2019 AND year <= 2022` – **both limits are included**.\n- Both can be reversed with `NOT`: `NOT IN (…)`, `NOT BETWEEN … AND …`.",
    "code": "SELECT title, year\nFROM games\nWHERE year BETWEEN 2019 AND 2021;"
   }
  ],
  "andersErklaert": "Imagine a **party invitation with rules**:\n\n- “Come if you have time **and** feel like it” – only those who meet both come (`AND`).\n- “Bring crisps **or** drinks” – one of the two is enough (`OR`).\n- “Guests from class 8a, 8b **or** 8c” is long-winded – shorter: “from one of these classes: 8a, 8b, 8c” (`IN`).\n- “Everyone between 13 and 15 years old, both ages included” (`BETWEEN`).\n\nAnd if you write “class 8a or 8b and with a bike” – do you mean that only 8b needs a bike? With brackets it’s unambiguous.",
  "beispiele": [
   {
    "titel": "Brackets decide",
    "code": "SELECT title, genre, price\nFROM games\nWHERE (genre = 'Sports' OR genre = 'Party')\n  AND price < 30;",
    "zeilen": {
     "3": "The bracket groups the two genres: Sports **or** Party.",
     "4": "In addition the price must be below 30 – for **both** genres. Result: Cooking Chaos and Mini Golf Mania."
    },
    "variante": {
     "titel": "Variant: without brackets",
     "code": "SELECT title, genre, price\nFROM games\nWHERE genre = 'Sports' OR genre = 'Party'\n  AND price < 30;",
     "erklaerung": "Now it means “Sports **or** (Party and under 30)”. Turbo League at 49.99 slips into the result because the price condition only applies to Party now. No error, but a wrong result."
    },
    "fehler": [
     {
      "titel": "OR with half a comparison",
      "code": "SELECT title\nFROM games\nWHERE genre = 'Sports' OR 'Party';",
      "erklaerung": "Each side of `OR` needs a complete comparison: `genre = 'Sports' OR genre = 'Party'` – or shorter `genre IN ('Sports', 'Party')`. As written here, `'Party'` is evaluated on its own as a condition and the result is wrong."
     },
     {
      "titel": "BETWEEN with swapped limits",
      "code": "SELECT title\nFROM games\nWHERE year BETWEEN 2022 AND 2019;",
      "erklaerung": "The smaller limit has to come first. Like this the condition is `year >= 2022 AND year <= 2019` – no number meets that, the result is empty."
     }
    ]
   },
   {
    "titel": "Excluding with NOT IN",
    "code": "SELECT title, studio\nFROM games\nWHERE studio NOT IN ('Blockworks', 'Rapid Studios');",
    "zeilen": {
     "3": "All games that come from **neither** of the two studios."
    }
   }
  ],
  "aufgabe": {
   "titel": "For strategy fans",
   "text": "A customer is looking for games that make you think: from the genres **Strategy, Building or Role-playing**, released **from 2019 up to and including 2023**.\n\nShow the **title**, **genre** and **year** of these games.",
   "anforderungen": [
    "Columns in the result: `title`, `genre`, `year`.",
    "The genres are given with `IN (…)`.",
    "The period is given with `BETWEEN … AND …`.",
    "Both conditions must apply at the same time."
   ],
   "erlaubt": [
    "`WHERE`, `AND`, `OR`, `NOT`",
    "`IN`, `BETWEEN`, brackets"
   ],
   "start": {
    "sql": "-- Strategy, Building or Role-playing, released 2019 to 2023\nSELECT title, genre, year\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Uses `IN (…)`"
    },
    {
     "label": "Uses `BETWEEN … AND …`"
    },
    {
     "label": "Columns `title`, `genre`, `year`"
    },
    {
     "label": "Exactly 3 games: Pixel Builder, Dragon Path, Castle Siege (limit years 2019 and 2023 included)"
    }
   ],
   "hilfen": [
    "Two conditions that must **both** apply: one for the genre, one for the year. For each there is a short form that saves you a lot of typing.",
    "Genre: `genre IN ('Strategy', 'Building', 'Role-playing')`. Year: `year BETWEEN 2019 AND 2023`. Joined with `AND` after `WHERE`.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, genre, year\nFROM games\nWHERE genre IN (___, ___, ___)\n  AND year BETWEEN ___ AND ___;"
    },
    {
     "text": "A comparable example – **cheap games from certain studios**:",
     "code": "SELECT title, studio, price\nFROM games\nWHERE studio IN ('Think Tank', 'Fogworks')\n  AND price BETWEEN 10 AND 20;",
     "erklaerung": "An `IN` list for the allowed values, a `BETWEEN` for the range, joined with `AND`. Texts in single quotation marks, numbers without."
    }
   ],
   "loesung": {
    "sql": "-- Strategy, Building or Role-playing, released 2019 to 2023\nSELECT title, genre, year\nFROM games\nWHERE genre IN ('Strategy', 'Building', 'Role-playing')\n  AND year BETWEEN 2019 AND 2023;",
    "erklaerung": "`IN` replaces three comparisons joined with `OR`, `BETWEEN` includes both limit years. Galaxy Tactics (2018) and Ocean Station (2024) drop out because of the year. If you had written the genres with `OR` without brackets, the year condition would only apply to the last genre – a typical silent mistake."
   }
  },
  "zusatzaufgabe": {
   "titel": "Exclusion list",
   "text": "Show all games that are **not** from the genres Sports and Racing and have at least 4.0 stars.",
   "start": {
    "sql": "SELECT title, genre, rating\nFROM games;\n"
   }
  },
  "quiz": [
   {
    "frage": "Which condition means the same as `price BETWEEN 10 AND 20`?",
    "optionen": [
     "`price > 10 AND price < 20`",
     "`price >= 10 AND price <= 20`",
     "`price >= 10 OR price <= 20`",
     "`price = 10 OR price = 20`"
    ],
    "erklaerung": "BETWEEN includes both limits. With OR every number would qualify."
   },
   {
    "art": "Prediction",
    "frage": "How is this condition evaluated?",
    "code": "WHERE a = 1 OR b = 2 AND c = 3",
    "optionen": [
     "`(a = 1 OR b = 2) AND c = 3`",
     "`a = 1 OR (b = 2 AND c = 3)`",
     "From left to right without precedence",
     "Not at all – it’s an error"
    ],
    "erklaerung": "AND binds more strongly than OR. If you mean something else, you have to use brackets."
   },
   {
    "art": "Find the bug",
    "frage": "What is wrong with this condition?",
    "code": "WHERE city = 'Berlin' OR 'Hamburg'",
    "optionen": [
     "Nothing",
     "The complete comparison `city = …` is missing after OR",
     "OR has to be written in lower case",
     "Cities mustn’t be in quotation marks"
    ],
    "erklaerung": "Each side needs a complete comparison. Shorter and safer: `city IN ('Berlin', 'Hamburg')`."
   },
   {
    "frage": "Why can a missing bracket with `AND` and `OR` be particularly dangerous?",
    "muster": "Because the query still runs without errors and returns a result – just a wrong one. There is no error message to warn you. If such results are used for reports or decisions, the mistake may go unnoticed for a long time. That’s why you always use brackets when mixing AND and OR and check the result with spot checks."
   },
   {
    "art": "Practice",
    "frage": "Show all names from the table `customers` whose city is `Berlin` or `Leipzig` – using `IN`.",
    "erklaerung": "IN checks whether the value appears in the list.",
    "tipp": "column IN ('A', 'B')",
    "muster": "SELECT name FROM customers WHERE city IN ('Berlin', 'Leipzig');"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`AND`: all conditions; `OR`: at least one; `NOT`: reversal.",
    "`AND` binds more strongly than `OR` – use brackets for mixed conditions.",
    "`IN (…)` checks against a list.",
    "`BETWEEN a AND b` includes both limits."
   ],
   "begriffe": [
    {
     "begriff": "Logical operator",
     "erklaerung": "`AND`, `OR`, `NOT` – combine conditions."
    },
    {
     "begriff": "Precedence",
     "erklaerung": "Which operator is evaluated first (AND before OR)."
    },
    {
     "begriff": "IN",
     "erklaerung": "Checks whether a value appears in a list."
    },
    {
     "begriff": "BETWEEN",
     "erklaerung": "Checks whether a value lies in a range (limits included)."
    }
   ],
   "wiederholen": [
    "Being able to explain the variant “without brackets” from section C."
   ],
   "bonus": "Write the solution of the task **without** `IN` and `BETWEEN` – only with `=`, `>=`, `<=`, `AND`, `OR` and brackets. Compare both results. Which version is easier to read?",
   "vorschau": "In **SQL 5** you search for **patterns** in texts (`LIKE`) and meet `NULL` – the value for “unknown”, which behaves completely differently from all others."
  }
 },
 "sq05": {
  "en": true,
  "warum": "Search fields in apps often work with patterns: “all products that contain *mouse*.” And missing values occur all the time in real data – form fields left empty, products not yet rated. If you don’t understand `NULL`, you get wrong numbers without noticing.",
  "bezug": "With `=` from SQL 3 you only find **exactly** equal texts. `LIKE` is the flexible counterpart. You may already have noticed `NULL` for Ocean Station in “View database”.",
  "erklaerung": [
   {
    "titel": "LIKE and wildcards",
    "text": "`LIKE` compares with a **pattern**. Two wildcards:\n\n- `%` stands for **any number of** characters (including none)\n- `_` stands for **exactly one** character\n\nExamples:\n\n- `title LIKE 'S%'` – starts with S\n- `title LIKE '%er'` – ends in “er”\n- `title LIKE '%ball%'` – contains “ball” somewhere\n- `title LIKE '_o%'` – the second letter is o",
    "code": "SELECT title\nFROM games\nWHERE title LIKE '%Path%';",
    "achtung": "In SQLite, `LIKE` does **not** distinguish between upper and lower case for normal letters: `'%path%'` also finds “Dragon Path”. Other databases sometimes behave differently."
   },
   {
    "titel": "NULL means “unknown”",
    "text": "`NULL` is not a value like 0 or an empty text, it means: **nothing is here – the value is unknown.** Ocean Station is new and has no rating yet, so it says `NULL` there.\n\nThe special thing: every comparison with `NULL` gives “unknown” again – so it is **never** true. Even `NULL = NULL` isn’t true.\n\nThat’s why there are separate checks:\n\n- `rating IS NULL` – the value is missing\n- `rating IS NOT NULL` – the value is there",
    "analogie": "Imagine a survey where someone left the question about their age blank. Is this person older than 18? **We don’t know.** Are they the same age as another person who also left the field blank? **We don’t know that either.** That’s exactly how SQL thinks about `NULL`."
   },
   {
    "titel": "NULL and filters",
    "text": "Because comparisons with `NULL` are never true, rows with `NULL` drop out of **every** normal comparison:\n\n- `WHERE rating < 4` doesn’t find Ocean Station.\n- But `WHERE rating >= 4` **doesn’t find it either**.\n\nIf you want to cover all rows, you have to take `NULL` into account explicitly with `IS NULL`."
   }
  ],
  "andersErklaert": "Think of a **test that hasn’t been marked yet**. Nothing is entered next to the name in the grade list yet.\n\n- Did the person get an A? We don’t know.\n- Did they do worse than a D? We don’t know that either.\n- If you ask “Who has **no** grade entered?”, you get a clear answer.\n\n`IS NULL` is exactly that last question. And `LIKE` is like searching a name index: “everyone whose surname starts with M” – `'M%'`.",
  "beispiele": [
   {
    "titel": "Patterns in titles",
    "code": "SELECT title, genre\nFROM games\nWHERE title LIKE '%a%'\n  AND title NOT LIKE '% % %';",
    "zeilen": {
     "3": "`%a%`: titles that contain an “a” somewhere (also “A”, because LIKE ignores upper and lower case).",
     "4": "`NOT LIKE '% % %'`: titles **without** a second space – so no three-word names like “Mini Golf Mania”."
    },
    "variante": {
     "titel": "Variant: = instead of LIKE",
     "code": "SELECT title, genre\nFROM games\nWHERE title = '%a%'\n  AND title NOT LIKE '% % %';",
     "erklaerung": "With `=`, `%` isn’t a wildcard but a completely normal character. It searches for a game literally called “%a%” – the result is empty."
    },
    "fehler": [
     {
      "titel": "Asterisk instead of percent",
      "code": "SELECT title\nFROM games\nWHERE title LIKE 'S*';",
      "erklaerung": "Many people know `*` as a wildcard from file search. In `LIKE`, however, the wildcard is `%`. Like this it searches for a title that is literally “S*”."
     },
     {
      "titel": "Comparing with = NULL",
      "code": "SELECT title\nFROM games\nWHERE rating = NULL;",
      "erklaerung": "No error, but **always** an empty result: `= NULL` is never true. Correct: `WHERE rating IS NULL`."
     }
    ]
   },
   {
    "titel": "Finding missing values",
    "code": "SELECT title, rating\nFROM games\nWHERE rating IS NULL;",
    "zeilen": {
     "3": "`IS NULL` finds rows without a value – here Ocean Station, which has no rating yet."
    }
   }
  ],
  "aufgabe": {
   "titel": "New and unrated",
   "text": "For the home page the shop is looking for two kinds of games in **one** list:\n\n- all games whose **title starts with S** (for a “S for Summer” sale)\n- all games that **don’t have a rating yet** (to invite people to rate them)\n\nShow the **title** and **rating** of these games.",
   "anforderungen": [
    "Columns in the result: `title`, `rating`.",
    "The first letter is checked with `LIKE` and `%`.",
    "Missing ratings are found with `IS NULL` – not with `= NULL`.",
    "A game appears if **one** of the two conditions applies."
   ],
   "erlaubt": [
    "`LIKE`, `%`, `_`",
    "`IS NULL`, `IS NOT NULL`",
    "`AND`, `OR`, `NOT`"
   ],
   "start": {
    "sql": "-- Title starts with S or rating is missing\nSELECT title, rating\nFROM games;\n"
   },
   "checks": [
    {
     "label": "Uses `LIKE 'S%'`"
    },
    {
     "label": "Uses `IS NULL`"
    },
    {
     "label": "No `= NULL` (that is never true)"
    },
    {
     "label": "Columns `title` and `rating`"
    },
    {
     "label": "Exactly 3 games: Star Voyager, Shadow Forest and Ocean Station (without a rating)"
    }
   ],
   "hilfen": [
    "Two conditions – but this time it’s enough if **one** applies. Which logical operator fits? And how do you check “missing” correctly in SQL?",
    "First condition: `title LIKE 'S%'`. Second condition: `rating IS NULL`. Joined with `OR`.",
    {
     "text": "Skeleton:",
     "code": "SELECT title, rating\nFROM games\nWHERE title ___ '___'\n   OR rating ___ ___;"
    },
    {
     "text": "A comparable example with the table `customers`:",
     "code": "SELECT name, city\nFROM customers\nWHERE name LIKE 'M%'\n   OR city IS NULL;",
     "erklaerung": "A pattern for the first letter and a check for missing values, joined with OR. For the task you swap the table, columns and letter."
    }
   ],
   "loesung": {
    "sql": "-- Title starts with S or rating is missing\nSELECT title, rating\nFROM games\nWHERE title LIKE 'S%'\n   OR rating IS NULL;",
    "erklaerung": "`LIKE 'S%'` finds all titles that start with S – no matter what comes after. `IS NULL` finds Ocean Station, whose rating is missing. With `= NULL` the second condition would never be true and Ocean Station would be missing. `OR` makes sure that one of the conditions is enough."
   }
  },
  "zusatzaufgabe": {
   "titel": "Studios with “works”",
   "text": "Show all games whose studio ends in `works` and that have a rating.",
   "start": {
    "sql": "SELECT title, studio, rating\nFROM games;\n"
   }
  },
  "quiz": [
   {
    "frage": "Which pattern finds all titles that **end in “er”**?",
    "optionen": [
     "`LIKE 'er%'`",
     "`LIKE '%er'`",
     "`LIKE '%er%'`",
     "`LIKE '_er'`"
    ],
    "erklaerung": "`%` at the front stands for any number of characters, after that “er” has to be the end. `_er` would only find three-letter words."
   },
   {
    "art": "Prediction",
    "frage": "How many rows does this query return if the column `rating` contains exactly one NULL value?",
    "code": "SELECT title\nFROM games\nWHERE rating = NULL;",
    "optionen": [
     "0",
     "1",
     "11",
     "Error"
    ],
    "erklaerung": "A comparison with `= NULL` is never true – not even for NULL values. Correct would be `IS NULL`."
   },
   {
    "frage": "Ocean Station has no rating (`NULL`). In which result does the game appear?",
    "optionen": [
     "`WHERE rating < 4`",
     "`WHERE rating >= 4`",
     "`WHERE rating IS NULL`",
     "In all three"
    ],
    "erklaerung": "With normal comparisons NULL always drops out – in both directions. Only `IS NULL` finds it."
   },
   {
    "frage": "What is the difference between `NULL`, the number `0` and an empty text `''`?",
    "muster": "`0` is a known value: zero euros, zero points. An empty text `''` is also known: nothing was entered on purpose. `NULL`, on the other hand, means “unknown” or “not present” – the value isn’t known. That’s why a free game with price 0 is something completely different from a game whose price is missing, and comparisons with NULL are never true."
   },
   {
    "art": "Practice",
    "frage": "Show the titles of all games whose title contains the word `Golf`.",
    "erklaerung": "Percent signs on both sides: any text may come before and after.",
    "tipp": "LIKE '%…%'",
    "muster": "SELECT title FROM games WHERE title LIKE '%Golf%';"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`LIKE` compares with patterns; `%` = any number of characters, `_` = exactly one.",
    "`NULL` means “unknown” – comparisons with it are never true.",
    "Missing values are found with `IS NULL` or `IS NOT NULL`.",
    "With normal filters NULL values silently drop out."
   ],
   "begriffe": [
    {
     "begriff": "LIKE",
     "erklaerung": "Comparing a text with a pattern."
    },
    {
     "begriff": "Wildcard",
     "erklaerung": "`%` (any number of characters) and `_` (one character)."
    },
    {
     "begriff": "NULL",
     "erklaerung": "A marker for a missing, unknown value."
    },
    {
     "begriff": "IS NULL",
     "erklaerung": "Checks whether a value is missing."
    }
   ],
   "wiederholen": [
    "Explaining why Ocean Station appears neither with `< 4` nor with `>= 4`."
   ],
   "bonus": "Count in your head: how many games does `WHERE rating >= 4` return, and how many `WHERE rating < 4`? Does the sum come to 12? Check it with two queries in the lab – and explain the result.",
   "vorschau": "In **SQL 6** you bring order into the results: sorting with `ORDER BY` and limiting with `LIMIT` – for example for a top-3 list."
  }
 }
});
