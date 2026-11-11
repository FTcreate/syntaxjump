/* Englische Fassung der Lektionen sq 11–15 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "sq11": {
  "en": true,
  "warum": "“Sales per month”, “new customers per year”, “email addresses in lower case”: in real data, texts often have to be made uniform and dates taken apart. If you can do that in SQL, you no longer need a spreadsheet for many reports.",
  "bezug": "With `GROUP BY` from SQL 9 you now group not by an existing column but by a **calculated** value – the month of a date.",
  "erklaerung": [
   {
    "titel": "Text functions",
    "text": "- `UPPER(text)` / `LOWER(text)` – everything upper / lower case\n- `LENGTH(text)` – the number of characters\n- `SUBSTR(text, start, length)` – part of the text; counting starts **at 1**\n- `TRIM(text)` – remove spaces at the edges\n- `a || b` – join texts (you know this from SQL 2)",
    "code": "SELECT name,\n       LOWER(name) || '@gameshop.test' AS email\nFROM customers\nWHERE city = 'Cologne';"
   },
   {
    "titel": "Dates in SQLite",
    "text": "SQLite usually stores dates as text in the format `YYYY-MM-DD`, e.g. `2024-03-22`. This format has two advantages: it sorts correctly alphabetically and can be compared with `<` and `>`.\n\nWith `strftime(format, date)` you take parts out:\n\n- `strftime('%Y', order_date)` – year: `2024`\n- `strftime('%m', order_date)` – month: `03`\n- `strftime('%Y-%m', order_date)` – year and month: `2024-03`",
    "analogie": "A date is like an **address with street and town**: `strftime` cuts out exactly the part you want to sort or group by.",
    "achtung": "Other databases have their own date functions (`EXTRACT`, `DATE_FORMAT`, `TO_CHAR` …). The principle is the same, only the names differ."
   },
   {
    "titel": "Grouping by calculated values",
    "text": "If you give a calculated value an alias, in SQLite you can group and sort by it:\n\n`GROUP BY month ORDER BY month`\n\nThat way many individual orders become one row per month."
   }
  ],
  "andersErklaert": "Imagine a **pile of receipts**, each with a date on it. For the monthly report you put the receipts into slots: one slot for January, one for February … For that you only look at the year and month – the day doesn’t matter. That’s exactly what `strftime('%Y-%m', order_date)` does.\n\nThen you count each slot – that’s `GROUP BY` with `COUNT(*)`.",
  "beispiele": [
   {
    "titel": "Shortening long titles",
    "code": "SELECT UPPER(title) AS upper_title,\n       LENGTH(title) AS length,\n       SUBSTR(title, 1, 3) AS short\nFROM games\nWHERE LENGTH(title) > 12;",
    "zeilen": {
     "1": "The title in capital letters.",
     "2": "The number of characters – spaces count too.",
     "3": "The first three characters: start at position **1**, length 3.",
     "5": "Functions may also be in `WHERE`: only titles with more than 12 characters."
    },
    "variante": {
     "titel": "Variant: start at 0",
     "code": "SELECT UPPER(title) AS upper_title,\n       LENGTH(title) AS length,\n       SUBSTR(title, 0, 3) AS short\nFROM games\nWHERE LENGTH(title) > 12;",
     "erklaerung": "With start 0 SQLite only returns **two** characters (`Pi` instead of `Pix`), because position 0 is before the first character. In SQL counting starts at 1 – unlike lists in Python or arrays in C++."
    },
    "fehler": [
     {
      "titel": "Date in the wrong format",
      "code": "SELECT strftime('%m', '22.03.2024') AS month;",
      "erklaerung": "`strftime` can’t do anything with the format `DD.MM.YYYY` and returns `NULL`. SQLite expects `YYYY-MM-DD`."
     },
     {
      "titel": "+ instead of ||",
      "code": "SELECT title + ' (new)' AS display\nFROM games;",
      "erklaerung": "In SQLite `+` calculates with numbers: texts turn into 0 – the result is `0` everywhere. Texts are joined with `||`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The monthly report",
   "text": "Create a report about the orders **per month**:\n\n- `month` – year and month in the format `2024-03`\n- `orders` – the number of orders\n- `items` – the sum of the quantity ordered\n\nSort chronologically, the oldest month first.",
   "anforderungen": [
    "The month is calculated from `order_date`, e.g. with `strftime('%Y-%m', order_date)`.",
    "You group by this calculated month.",
    "Columns: `month`, `orders`, `items`; sorted by `month`."
   ],
   "erlaubt": [
    "`strftime`, `SUBSTR`",
    "`GROUP BY`, `COUNT`, `SUM`, `ORDER BY`"
   ],
   "start": {
    "sql": "-- Orders and items per month\nSELECT order_date, quantity\nFROM orders;\n"
   },
   "checks": [
    {
     "label": "The month is calculated with `strftime` (or `SUBSTR`)"
    },
    {
     "label": "Uses `GROUP BY`"
    },
    {
     "label": "Columns `month`, `orders`, `items`"
    },
    {
     "label": "Eight months from 2024-01 to 2024-08 with the right numbers, chronologically"
    }
   ],
   "hilfen": [
    "First you need a value that is the same for all orders of the same month – so the date without the day. After that it’s a completely normal grouping as in SQL 9.",
    "`strftime('%Y-%m', order_date) AS month`, plus `COUNT(*) AS orders` and `SUM(quantity) AS items`, then `GROUP BY month ORDER BY month`.",
    {
     "text": "Skeleton:",
     "code": "SELECT strftime('___', order_date) AS month,\n       ___ AS orders,\n       ___ AS items\nFROM orders\nGROUP BY ___\nORDER BY ___;"
    },
    {
     "text": "A comparable example – **customers per year of sign-up**:",
     "code": "SELECT strftime('%Y', since) AS year,\n       COUNT(*) AS new_customers\nFROM customers\nGROUP BY year\nORDER BY year;",
     "erklaerung": "`strftime('%Y', …)` takes the year from the date. After that you group, count and sort by this calculated value."
    }
   ],
   "loesung": {
    "sql": "-- Orders and items per month\nSELECT strftime('%Y-%m', order_date) AS month,\n       COUNT(*) AS orders,\n       SUM(quantity) AS items\nFROM orders\nGROUP BY month\nORDER BY month;",
    "erklaerung": "`strftime('%Y-%m', order_date)` turns `2024-03-22` into the value `2024-03`. That way all orders of a month have the same value and end up in the same group. Because the format starts with the year, `ORDER BY month` automatically sorts chronologically. `COUNT(*)` counts the orders, `SUM(quantity)` the items – in June there are 2 orders with 4 items altogether."
   }
  },
  "zusatzaufgabe": {
   "titel": "Short names",
   "text": "For every customer print a code made of the first two letters of the name in capitals and the city, e.g. `MI-Hamburg`.",
   "start": {
    "sql": "SELECT name, city\nFROM customers;\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does `SUBSTR('Gameshop', 1, 4)` return?",
    "optionen": [
     "`'Game'`",
     "`'ames'`",
     "`'Gam'`",
     "`'shop'`"
    ],
    "erklaerung": "Start at position 1 (the G), four characters long."
   },
   {
    "frage": "Which expression turns `2024-07-19` into the value `2024-07`?",
    "optionen": [
     "`strftime('%Y-%m', order_date)`",
     "`strftime('%m', order_date)`",
     "`UPPER(order_date)`",
     "`LENGTH(order_date)`"
    ],
    "erklaerung": "`%Y` is the year, `%m` the month. The month alone would lump together months of different years."
   },
   {
    "frage": "Why is a date often stored as `YYYY-MM-DD` in databases?",
    "optionen": [
     "Because it is shorter",
     "Because as text it sorts and compares correctly",
     "Because other formats aren’t allowed",
     "Because otherwise SUBSTR doesn’t work"
    ],
    "erklaerung": "From the largest (year) to the smallest (day) – that way the alphabetical order matches the order in time."
   },
   {
    "frage": "Why should you include the year when grouping by month?",
    "muster": "Because otherwise the same months of different years are lumped together: orders from March 2024 and March 2025 then end up in the same group “03”. That gives wrong numbers as soon as the data covers more than one year. With year and month (2024-03) every month stays unique."
   },
   {
    "art": "Practice",
    "frage": "Print all game titles in capital letters. The column should be called `title_upper`.",
    "erklaerung": "UPPER converts to capital letters, AS names the column.",
    "tipp": "UPPER(…) AS …",
    "muster": "SELECT UPPER(title) AS title_upper FROM games;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`UPPER`, `LOWER`, `LENGTH`, `SUBSTR`, `TRIM` and `||` work with texts.",
    "`SUBSTR` counts from 1.",
    "Dates in the format `YYYY-MM-DD`; `strftime` takes out the year, month or day.",
    "You can group and sort by calculated values."
   ],
   "begriffe": [
    {
     "begriff": "Text function",
     "erklaerung": "A function that changes or examines a text."
    },
    {
     "begriff": "strftime",
     "erklaerung": "An SQLite function that returns parts of a date as text."
    },
    {
     "begriff": "ISO date",
     "erklaerung": "The format YYYY-MM-DD, an international standard."
    }
   ],
   "wiederholen": [
    "Explaining why `ORDER BY month` automatically sorts chronologically here."
   ],
   "bonus": "Find the month with the **most items**. Combine the monthly report with `ORDER BY` and `LIMIT` for that.",
   "vorschau": "In **SQL 12** the **boss task** awaits: a shop report made of three queries – with everything from phases 1 and 2, but without a template."
  }
 },
 "sq12": {
  "en": true,
  "warum": "In everyday work you don’t get ready-made tasks with gaps to fill in, but questions in normal language: “Where are our customers?” Translating these questions into queries and checking the result is the real skill – and that’s exactly what you practise here.",
  "bezug": "This lesson brings nothing new, but combines SQL 1–11. If you get stuck, look at the lesson the tool comes from.",
  "erklaerung": [
   {
    "titel": "From the question to the query",
    "text": "For every question go through the same steps:\n\n1. **Which table** contains the answer? → `FROM`\n2. **Which rows** count? → `WHERE`\n3. **Per what** is it evaluated? → `GROUP BY`\n4. **Which groups** remain? → `HAVING`\n5. **What** should be in the result? → `SELECT`\n6. **In which order**, how many? → `ORDER BY`, `LIMIT`\n\nNot every question needs all the steps.",
    "analogie": "It’s like **reading a recipe backwards**: you know what the finished dish should look like and work out which ingredients and steps are needed for it."
   },
   {
    "titel": "Checking results",
    "text": "A query without an error message isn’t necessarily a correct query. Check every result with a **spot check**: use “View database” to see whether a number is right. With small tables, count by hand. Pay particular attention to limits and `NULL`.",
    "achtung": "In this task the app checks **each** of your three result tables separately. The order of the queries matters: first question 1, then 2, then 3."
   }
  ],
  "andersErklaert": "Imagine you are an **intern in a game shop**, and the boss puts a note with three questions in front of you. Nobody tells you which commands you need – but you have already used every single command in the last lessons.\n\nThe trick: tackle each question on its own, run each query on its own and look at it, and only then the next one. If you write all three at once and only test at the end, you are looking for mistakes in three places at the same time.",
  "beispiele": [
   {
    "titel": "A report made of two queries",
    "code": "-- Question A: Which genres have an average rating of 4.0 or more?\nSELECT genre, ROUND(AVG(rating), 2) AS average\nFROM games\nGROUP BY genre\nHAVING AVG(rating) >= 4.0\nORDER BY average DESC;\n\n-- Question B: Which three customers have been with us the longest?\nSELECT name, since\nFROM customers\nORDER BY since\nLIMIT 3;",
    "zeilen": {
     "1": "The question as a comment above the query – that way the report stays understandable.",
     "5": "Filtering groups: `HAVING` from SQL 10.",
     "8": "Every query ends with a semicolon – in the lab each one gets its own result table.",
     "11": "Date texts in the format YYYY-MM-DD sort chronologically (SQL 11)."
    },
    "variante": {
     "titel": "Variant: semicolon forgotten",
     "code": "-- Question A: Which genres have an average rating of 4.0 or more?\nSELECT genre, ROUND(AVG(rating), 2) AS average\nFROM games\nGROUP BY genre\nHAVING AVG(rating) >= 4.0\nORDER BY average DESC\n\n-- Question B: Which three customers have been with us the longest?\nSELECT name, since\nFROM customers\nORDER BY since\nLIMIT 3;",
     "erklaerung": "Without a semicolon after the first query, SQL reads both as **one** statement and reports a syntax error at the second `SELECT`."
    },
    "fehler": [
     {
      "titel": "Sorted by COUNT without brackets",
      "code": "SELECT genre, COUNT(*) AS games\nFROM games\nGROUP BY genre\nORDER BY COUNT;",
      "erklaerung": "`COUNT` on its own isn’t a column. You sort by the alias (`ORDER BY games`) or by the complete expression (`ORDER BY COUNT(*)`)."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The shop report",
   "text": "The shop management has three questions. Answer them with **three queries in this order**:\n\n**Question 1 – Where are the customers?** Show all cities with **at least two** customers: columns `city` and `customers`. Sorted by `customers` descending, in a tie by `city` ascending.\n\n**Question 2 – What happened most recently?** Show the **three newest** orders: columns `id`, `order_date`, `quantity`. The newest first; with the same date the higher `id` first.\n\n**Question 3 – How is the range made up?** Show how many games there are in each price class: columns `price_class` and `games`. Classes as in SQL 7: `free` (0), `cheap` (under 15), `medium` (under 40), `expensive`. Sorted by `games` descending.",
   "anforderungen": [
    "Three queries, each with a semicolon, in the order of the questions.",
    "Question 1 uses `GROUP BY` and `HAVING`.",
    "Question 2 uses `ORDER BY` with two columns and `LIMIT`.",
    "Question 3 groups by a `CASE` expression."
   ],
   "erlaubt": [
    "Everything from SQL 1–11"
   ],
   "start": {
    "sql": "-- Question 1: Cities with at least two customers\n\n-- Question 2: The three newest orders\n\n-- Question 3: Games per price class\n"
   },
   "checks": [
    {
     "label": "Question 1 uses `HAVING`"
    },
    {
     "label": "Question 2 uses `LIMIT 3`"
    },
    {
     "label": "Question 3 uses `CASE`"
    },
    {
     "label": "Question 1: Berlin, Cologne and Hamburg with 2 customers each"
    },
    {
     "label": "Question 2: orders 15, 14 and 13 – the newest first"
    },
    {
     "label": "Question 3: medium 5, cheap 4, expensive 2, free 1"
    }
   ],
   "hilfen": [
    "Take the questions one at a time and run after each query. Question 1 is a grouping with a filter on groups, question 2 a sorted top list, question 3 a grouping by a calculated value.",
    "Question 1: `GROUP BY city HAVING COUNT(*) >= 2 ORDER BY customers DESC, city`. Question 2: `ORDER BY order_date DESC, id DESC LIMIT 3`. Question 3: name the `CASE` expression from SQL 7 with `AS price_class`, then `GROUP BY price_class` and `COUNT(*) AS games`.",
    {
     "text": "Skeleton:",
     "code": "SELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY ___\nHAVING ___\nORDER BY ___ DESC, ___;\n\nSELECT id, order_date, quantity\nFROM orders\nORDER BY ___ DESC, ___ DESC\nLIMIT ___;\n\nSELECT CASE\n         WHEN price = 0 THEN 'free'\n         WHEN ___ THEN 'cheap'\n         WHEN ___ THEN 'medium'\n         ELSE 'expensive'\n       END AS price_class,\n       COUNT(*) AS games\nFROM games\nGROUP BY ___\nORDER BY ___ DESC;"
    },
    {
     "text": "A comparable example – **grouping by age group**:",
     "code": "SELECT CASE\n         WHEN age < 18 THEN 'under 18'\n         ELSE '18 and over'\n       END AS age_group,\n       COUNT(*) AS number\nFROM customers\nGROUP BY age_group\nORDER BY number DESC;",
     "erklaerung": "A `CASE` expression gets an alias, and you group by this alias. Question 3 works exactly the same way – just with four price classes instead of two age groups."
    }
   ],
   "loesung": {
    "sql": "-- Question 1: Cities with at least two customers\nSELECT city, COUNT(*) AS customers\nFROM customers\nGROUP BY city\nHAVING COUNT(*) >= 2\nORDER BY customers DESC, city;\n\n-- Question 2: The three newest orders\nSELECT id, order_date, quantity\nFROM orders\nORDER BY order_date DESC, id DESC\nLIMIT 3;\n\n-- Question 3: Games per price class\nSELECT CASE\n         WHEN price = 0 THEN 'free'\n         WHEN price < 15 THEN 'cheap'\n         WHEN price < 40 THEN 'medium'\n         ELSE 'expensive'\n       END AS price_class,\n       COUNT(*) AS games\nFROM games\nGROUP BY price_class\nORDER BY games DESC;",
    "erklaerung": "Question 1 groups by city and uses `HAVING` to keep only groups with at least two rows; the second sort column fixes the order of the three equally large cities. Question 2 sorts by date and in a tie by id – that way the order is unambiguous. Question 3 calculates the class for every game, groups by this alias and counts. Every query ends with a semicolon, so three result tables appear."
   }
  },
  "zusatzaufgabe": {
   "titel": "Question 4",
   "text": "Add a fourth question: which month had the most orders? Print only this one month with the number.",
   "start": {
    "sql": "-- Question 4: Strongest month\n"
   }
  },
  "quiz": [
   {
    "frage": "Which clause do you start with in your head when you translate a question into a query?",
    "optionen": [
     "`SELECT`",
     "`FROM` – which table contains the answer",
     "`ORDER BY`",
     "`LIMIT`"
    ],
    "erklaerung": "First clarify where the data is. What exactly is output is best decided at the end."
   },
   {
    "frage": "Why does question 2 need a second sort column?",
    "optionen": [
     "Because otherwise LIMIT doesn’t work",
     "So that the order is unambiguous for the same date",
     "Because order_date is a text",
     "It doesn’t need one"
    ],
    "erklaerung": "If two rows have the same date, their order isn’t guaranteed without a second column – and so it isn’t guaranteed which rows end up in the top 3 either."
   },
   {
    "art": "Find the bug",
    "frage": "The query runs without errors but returns classes that shouldn’t exist. Why?",
    "code": "SELECT CASE WHEN price < 15 THEN 'cheap'\n            WHEN price = 0 THEN 'free'\n            ELSE 'expensive' END AS price_class, COUNT(*)\nFROM games GROUP BY price_class;",
    "optionen": [
     "GROUP BY price_class isn’t allowed",
     "The condition for free is never reached because 0 is already under 15",
     "COUNT needs an alias",
     "CASE mustn’t be grouped"
    ],
    "erklaerung": "The first matching condition wins – the free game ends up as “cheap”. The stricter condition has to come first."
   },
   {
    "frage": "How do you check whether a query that runs without errors really returns the right result?",
    "muster": "I do spot checks: I look at some rows in the original tables and recalculate by hand whether the number in the result is right. I check edge cases such as ties, limits and NULL values. And I consider whether the number of result rows is plausible – for example whether every group I expect appears."
   },
   {
    "art": "Practice",
    "frage": "Show the two customers who have been with the shop the longest (column `since`), with name and date.",
    "erklaerung": "Sorted in ascending order the earliest date is at the top, LIMIT 2 keeps the first two.",
    "tipp": "ORDER BY … LIMIT …",
    "muster": "SELECT name, since FROM customers ORDER BY since LIMIT 2;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Translate questions step by step: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.",
    "Separate several queries with semicolons and test them individually.",
    "Check results with spot checks – without errors doesn’t mean correct.",
    "For top lists with ties, give a second sort column."
   ],
   "begriffe": [
    {
     "begriff": "Report",
     "erklaerung": "A collection of several analyses on one topic."
    },
    {
     "begriff": "Spot check",
     "erklaerung": "Checking individual values by hand."
    },
    {
     "begriff": "Unambiguous sorting",
     "erklaerung": "Sorting in which every row has a fixed place."
    }
   ],
   "wiederholen": [
    "Listing the six steps from the question to the query by heart."
   ],
   "bonus": "Come up with two more questions that a shop management might be interested in and answer them with queries. Let someone else guess which question belongs to which query.",
   "vorschau": "**SQL 13** starts phase 3: you understand **keys** – how the shop’s three tables are connected."
  }
 },
 "sq13": {
  "en": true,
  "warum": "Hardly any real database consists of a single table. Customers, orders, products, invoices – everything is in its own table and connected by keys. If you understand keys, you understand how every database is built.",
  "bezug": "You already analysed the table `orders` in SQL 8–11. Its columns `customer_id` and `game_id` are exactly the keys this is about now.",
  "erklaerung": [
   {
    "titel": "Primary key",
    "text": "Every table has a column that identifies every row **uniquely** – the **primary key** (`PRIMARY KEY`). In the shop it is `id` each time. There are no two games with the same id, and the id never changes – even if the title or price changes.",
    "analogie": "The primary key is like an **ID card number**: two people can have the same name but never the same number."
   },
   {
    "titel": "Foreign key",
    "text": "An order doesn’t store the customer’s name and the game’s title, only their ids: `customer_id` and `game_id`. These columns are called **foreign keys** – they refer to the primary key of another table.\n\n- `orders.customer_id` → `customers.id`\n- `orders.game_id` → `games.id`\n\nA customer can have many orders, but every order belongs to exactly one customer. This is called a **one-to-many relationship**.",
    "code": "SELECT id, customer_id, game_id, order_date\nFROM orders\nWHERE customer_id = 1;"
   },
   {
    "titel": "Why not put everything in one table?",
    "text": "If the customer’s name were in every order, you would have to change it in many rows after a move or a change of name – and you are guaranteed to forget one. With keys every piece of information is in the database **exactly once**.\n\nThe database also protects the references: an order for a customer who doesn’t exist is rejected.",
    "achtung": "A foreign key is just a number. You only see what it means when you look it up in the other table – by hand as in this lesson or automatically with `JOIN` from SQL 14 on."
   }
  ],
  "andersErklaert": "Imagine a **library**. Every book has an inventory number, every member a card number. The loan slip doesn’t say “Harry Potter to Mila Smith, 4 Example Street”, but only “book 1043 to card 17”.\n\nIf you want to know who has the book, you look up 17 in the member directory. If Mila moves, you change the address **once** in the directory – all loan slips are still correct. The numbers on the slip are the foreign keys.",
  "beispiele": [
   {
    "titel": "Decoding an order",
    "code": "-- Order 5: who ordered what?\nSELECT customer_id, game_id FROM orders WHERE id = 5;\nSELECT name FROM customers WHERE id = 3;\nSELECT title FROM games WHERE id = 9;",
    "zeilen": {
     "2": "Order 5 refers to customer 3 and game 9.",
     "3": "Looking up in the customer directory: customer 3 is Aylin.",
     "4": "Looking up in the range: game 9 is Code Cracker."
    },
    "variante": {
     "titel": "Variant: reference to a customer who doesn’t exist",
     "code": "-- Create an order for customer 99\nINSERT INTO orders (customer_id, game_id, order_date)\nVALUES (99, 1, '2024-09-01');",
     "erklaerung": "Customer 99 doesn’t exist. The database rejects the order: `FOREIGN KEY constraint failed`. That’s how foreign keys prevent orders that point into nothing."
    },
    "fehler": [
     {
      "titel": "Asked the wrong table for the id",
      "code": "-- Who is customer 3?\nSELECT title FROM games WHERE id = 3;",
      "erklaerung": "No error, but wrong: `customer_id` refers to `customers.id`, not to `games.id`. Here you get the game Turbo League instead of the customer Aylin. Every foreign key belongs to exactly one table."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Aylin’s orders",
   "text": "Find all orders of the customer **Aylin** – in two steps:\n\n1. Query her **id** and **name** in `customers` (columns `id`, `name`).\n2. Use this id to get her orders from `orders`: columns `game_id`, `order_date`, `quantity`.",
   "anforderungen": [
    "Two queries; the first finds the id via the name.",
    "The second query filters `orders` via the foreign key `customer_id`.",
    "Columns of the second query: `game_id`, `order_date`, `quantity`."
   ],
   "erlaubt": [
    "`SELECT`, `WHERE`",
    "Two queries with semicolons"
   ],
   "start": {
    "sql": "-- 1. Find out Aylin’s id\n\n-- 2. Find her orders via customer_id\n"
   },
   "checks": [
    {
     "label": "The first query searches for the name `Aylin`"
    },
    {
     "label": "The second query filters with `customer_id = 3`"
    },
    {
     "label": "Query 1: id 3, Aylin"
    },
    {
     "label": "Query 2: three orders (games 1, 9 and 7)"
    }
   ],
   "hilfen": [
    "There is no name in `orders` – only a number. Which number belongs to Aylin? The table `customers` tells you.",
    "Query 1: `SELECT id, name FROM customers WHERE name = 'Aylin';` returns id 3. Query 2: `SELECT game_id, order_date, quantity FROM orders WHERE customer_id = 3;`",
    {
     "text": "Skeleton:",
     "code": "SELECT id, name\nFROM customers\nWHERE name = '___';\n\nSELECT game_id, order_date, quantity\nFROM orders\nWHERE ___ = ___;"
    },
    {
     "text": "A comparable example – **who bought Cooking Chaos?**",
     "code": "SELECT id, title\nFROM games\nWHERE title = 'Cooking Chaos';\n\nSELECT customer_id, order_date\nFROM orders\nWHERE game_id = 5;",
     "erklaerung": "First find the id via a meaningful feature (the title), then search for this id in the foreign key `game_id`."
    }
   ],
   "loesung": {
    "sql": "-- 1. Find out Aylin’s id\nSELECT id, name\nFROM customers\nWHERE name = 'Aylin';\n\n-- 2. Find her orders via customer_id\nSELECT game_id, order_date, quantity\nFROM orders\nWHERE customer_id = 3;",
    "erklaerung": "The first query translates the name into the primary key 3. The second uses it to find all matching orders in the foreign key `customer_id`. Exactly these two steps – looking up and connecting – are done by a single `JOIN` from SQL 14 on."
   }
  },
  "zusatzaufgabe": {
   "titel": "Looking up game titles",
   "text": "Look up the game titles for Aylin’s three orders – with one query on `games` and `WHERE id IN (…)`.",
   "start": {
    "sql": "SELECT id, title\nFROM games;\n"
   }
  },
  "quiz": [
   {
    "frage": "What is a primary key?",
    "optionen": [
     "The first column of every table",
     "A column that identifies every row uniquely",
     "A password for the database",
     "A column with texts"
    ],
    "erklaerung": "Every value appears only once; that way every row can be addressed uniquely."
   },
   {
    "frage": "What does `orders.game_id` refer to?",
    "optionen": [
     "`orders.id`",
     "`games.id`",
     "`customers.id`",
     "`games.title`"
    ],
    "erklaerung": "A foreign key refers to the primary key of another table."
   },
   {
    "art": "Prediction",
    "frage": "What happens with `INSERT INTO orders (customer_id, game_id, order_date) VALUES (42, 1, '2024-09-01');` if there is no customer 42?",
    "optionen": [
     "The order is saved",
     "The database creates customer 42 automatically",
     "The database rejects the order",
     "customer_id is set to NULL"
    ],
    "erklaerung": "The foreign key requires an existing customer: `FOREIGN KEY constraint failed`."
   },
   {
    "frage": "Why does an order only store the `customer_id` and not the customer’s name and address?",
    "muster": "So that every piece of information is stored only once. If the name and address were in every order, you would have to adjust many rows after a change and might forget some – then the data contradicts itself. With the id everything is in the customer table once, and via the key you can find it again at any time. It also saves storage."
   },
   {
    "art": "Practice",
    "frage": "Show all orders (all columns) of the game with id 7.",
    "erklaerung": "You filter via the foreign key game_id.",
    "tipp": "WHERE game_id = …",
    "muster": "SELECT * FROM orders WHERE game_id = 7;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "The primary key identifies every row uniquely.",
    "A foreign key refers to the primary key of another table.",
    "One-to-many: one customer, many orders.",
    "Foreign keys prevent references into nothing."
   ],
   "begriffe": [
    {
     "begriff": "Primary key",
     "erklaerung": "The unique identifier of every row (PRIMARY KEY)."
    },
    {
     "begriff": "Foreign key",
     "erklaerung": "A column that refers to the primary key of another table."
    },
    {
     "begriff": "Relationship",
     "erklaerung": "A connection between tables via keys."
    },
    {
     "begriff": "One-to-many",
     "erklaerung": "One entry here belongs to many entries there."
    },
    {
     "begriff": "Referential integrity",
     "erklaerung": "All references point to existing entries."
    }
   ],
   "wiederholen": [
    "Saying for every column of the table `orders` whether it is a primary key, a foreign key or a normal column."
   ],
   "bonus": "Draw the three tables as boxes on paper and connect the keys with arrows. Write “1” and “many” on each arrow. That’s what real database plans (ER diagrams) look like.",
   "vorschau": "In **SQL 14** `JOIN` does the looking up for you: orders and game titles in **one** query."
  }
 },
 "sq14": {
  "en": true,
  "warum": "`JOIN` is the heart of relational databases. Almost every real query – “orders with product names”, “invoices with customer address” – connects tables. If you master `JOIN`, you can answer every question whose answer is spread over several tables.",
  "bezug": "In SQL 13 you looked up ids by hand. `JOIN` does exactly that – automatically and for all rows at once.",
  "erklaerung": [
   {
    "titel": "JOIN … ON …",
    "text": "`JOIN` connects the rows of two tables for which the condition after `ON` is true – usually “foreign key = primary key”:",
    "code": "SELECT orders.id, games.title\nFROM orders\nJOIN games ON games.id = orders.game_id;",
    "analogie": "`JOIN` is like a **zip**: for every tooth on one side (an order) the matching tooth on the other side (the game with this id) is found and hooked in."
   },
   {
    "titel": "Table names and short names",
    "text": "Both tables have a column `id`. If you only write `id`, SQL doesn’t know which one is meant: `ambiguous column name: id`. That’s why you put the table name in front: `orders.id`.\n\nThat quickly gets long. **Short names** (aliases) for tables are usual:\n\n`FROM orders o JOIN games g ON g.id = o.game_id`\n\nAfter that it’s just `o.id`, `g.title`.",
    "achtung": "Without an `ON` condition (or with a wrong one) **every** row is connected with **every** row: 15 orders × 12 games = 180 rows of nonsense. After a JOIN always check whether the number of rows is plausible."
   },
   {
    "titel": "INNER JOIN",
    "text": "Written out in full, `JOIN` is `INNER JOIN`: only rows that have a partner in **both** tables appear. Games that were never ordered don’t show up. You learn how to find those too in SQL 15."
   }
  ],
  "andersErklaert": "Imagine two lists on the table: on the left the order slips with game numbers, on the right the range with number and title. You take the first order slip, read “game 7”, look for 7 on the right and write the title next to it. Then the next slip.\n\n`JOIN` does exactly that – for all slips at the same time. The `ON` condition is the instruction **which** numbers belong together.",
  "beispiele": [
   {
    "titel": "Orders with customer names",
    "code": "SELECT o.id, c.name, c.city, o.order_date\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nWHERE c.city = 'Hamburg'\nORDER BY o.order_date;",
    "zeilen": {
     "1": "Columns from both tables, each with the short name in front.",
     "2": "`o` is the short name for `orders`.",
     "3": "`c` for `customers`. Rows are connected where the customer id equals the order’s `customer_id`.",
     "4": "After the JOIN you can filter as usual – also by columns of the second table."
    },
    "variante": {
     "titel": "Variant: wrong ON condition",
     "code": "SELECT o.id, c.name, c.city, o.order_date\nFROM orders o\nJOIN customers c ON c.id = o.game_id\nWHERE c.city = 'Hamburg'\nORDER BY o.order_date;",
     "erklaerung": "Now the **game** number is compared with the **customer** id. SQL doesn’t report an error – but the names belong to the wrong orders. Always check whether the right foreign key is in `ON`."
    },
    "fehler": [
     {
      "titel": "Ambiguous column",
      "code": "SELECT id, title\nFROM orders\nJOIN games ON games.id = orders.game_id;",
      "erklaerung": "`id` exists in both tables: `ambiguous column name: id`. Write `orders.id` or `games.id`."
     },
     {
      "titel": "ON forgotten",
      "code": "SELECT COUNT(*)\nFROM orders\nJOIN games;",
      "erklaerung": "Without `ON`, SQLite connects every order with every game: the result is 180 instead of 15. No error – but a meaningless result."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Orders with game title",
   "text": "Show **all orders** with the **title** of the game ordered instead of the game number:\n\n- `id` of the order\n- `title` of the game\n- `order_date`\n- `quantity`\n\nSorted by the order `id`.",
   "anforderungen": [
    "`orders` and `games` are connected with `JOIN … ON …`.",
    "The `ON` condition connects `game_id` with the id of the game.",
    "Columns: `id`, `title`, `order_date`, `quantity`; all 15 orders, sorted by id."
   ],
   "erlaubt": [
    "`JOIN … ON …`",
    "Table short names",
    "`ORDER BY`"
   ],
   "start": {
    "sql": "-- All orders with game title\nSELECT id, game_id, order_date, quantity\nFROM orders;\n"
   },
   "checks": [
    {
     "label": "Connects with `JOIN games … ON …`"
    },
    {
     "label": "The connection uses the foreign key `game_id`"
    },
    {
     "label": "Columns `id`, `title`, `order_date`, `quantity`"
    },
    {
     "label": "All 15 orders with the right title, sorted by id"
    }
   ],
   "hilfen": [
    "The titles are in `games`, the orders in `orders`. Which column of the order points to which column of the game? And which `id` do you mean in `SELECT`?",
    "`FROM orders o JOIN games g ON g.id = o.game_id`, then in `SELECT` `o.id, g.title, o.order_date, o.quantity` and finally `ORDER BY o.id`.",
    {
     "text": "Skeleton:",
     "code": "SELECT o.id, g.___, o.order_date, o.quantity\nFROM orders o\nJOIN ___ g ON g.id = o.___\nORDER BY ___;"
    },
    {
     "text": "A comparable example – **orders with customer names**:",
     "code": "SELECT o.id, c.name, o.order_date\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nORDER BY o.id;",
     "erklaerung": "Same structure, just with the table `customers` and the foreign key `customer_id`. For the task you swap the table, short name, foreign key and column."
    }
   ],
   "loesung": {
    "sql": "-- All orders with game title\nSELECT o.id, g.title, o.order_date, o.quantity\nFROM orders o\nJOIN games g ON g.id = o.game_id\nORDER BY o.id;",
    "erklaerung": "`JOIN games g ON g.id = o.game_id` finds for every order the game whose id matches the `game_id`. The short names `o` and `g` make clear which table each column comes from – necessary above all for `id`, which exists in both tables. Dragon Path appears four times because it was ordered four times; Mini Golf Mania is missing because it was never ordered."
   }
  },
  "zusatzaufgabe": {
   "titel": "Amount per order",
   "text": "Extend the solution with a column `amount`: quantity times the price of the game, rounded to 2 places.",
   "start": {
    "sql": "SELECT o.id, g.title, o.quantity\nFROM orders o\nJOIN games g ON g.id = o.game_id\nORDER BY o.id;\n"
   }
  },
  "quiz": [
   {
    "frage": "What typically goes in the `ON` condition of a JOIN?",
    "optionen": [
     "A sort order",
     "Foreign key = primary key",
     "An aggregate function",
     "The name of the database"
    ],
    "erklaerung": "For example `g.id = o.game_id`: the order points to the game with this id."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this query report `ambiguous column name`?",
    "code": "SELECT id, name FROM orders\nJOIN customers ON customers.id = orders.customer_id;",
    "optionen": [
     "Because name appears in both tables",
     "Because id appears in both tables",
     "Because JOIN is written in capitals",
     "Because ON is wrong"
    ],
    "erklaerung": "Both tables have a column id. You have to say which one is meant."
   },
   {
    "art": "Prediction",
    "frage": "How many rows does the JOIN from the task return if one game was never ordered?",
    "optionen": [
     "12 – one per game",
     "15 – one per order",
     "16 – with an empty row for the game",
     "180"
    ],
    "erklaerung": "An INNER JOIN returns one row per order with a matching game. Games without an order don’t appear."
   },
   {
    "frage": "How can you tell that a JOIN is probably wrong even though there is no error message?",
    "muster": "Above all by the number of rows: a JOIN of orders with games should have as many rows as there are orders. If there are many more, the ON condition is missing or wrong. I also do spot checks: for one order I check by hand whether the title really matches the game_id."
   },
   {
    "art": "Practice",
    "frage": "Connect `orders` (short name `o`) with `customers` (short name `c`) and show `o.order_date` and `c.name`.",
    "erklaerung": "Short names after the table name, connected via the foreign key customer_id.",
    "tipp": "FROM a x JOIN b y ON y.id = x.foreign_id",
    "muster": "SELECT o.order_date, c.name FROM orders o JOIN customers c ON c.id = o.customer_id;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`JOIN … ON …` connects rows of two tables via a condition.",
    "With identical column names put the table name or short name in front.",
    "An (INNER) JOIN only shows rows with a partner in both tables.",
    "After every JOIN check the number of rows for plausibility."
   ],
   "begriffe": [
    {
     "begriff": "JOIN",
     "erklaerung": "Connects rows of two tables."
    },
    {
     "begriff": "ON",
     "erklaerung": "The condition for which rows belong together."
    },
    {
     "begriff": "INNER JOIN",
     "erklaerung": "Only rows with a partner in both tables."
    },
    {
     "begriff": "Table alias",
     "erklaerung": "A short name for a table, e.g. `o` for `orders`."
    }
   ],
   "wiederholen": [
    "Explaining why Dragon Path appears four times in the result and Mini Golf Mania not at all."
   ],
   "bonus": "Connect **three** tables: orders with customer names **and** game titles in one query. You need two `JOIN`s one after the other for that.",
   "vorschau": "In **SQL 15** you use `LEFT JOIN` to also find the entries **without** a partner – for example customers who have never ordered."
  }
 },
 "sq15": {
  "en": true,
  "warum": "“Which customers have never ordered?”, “Which products don’t sell at all?”, “Which employees haven’t had any training yet?” Precisely the entries **without** a partner are often the most interesting – for marketing, stock planning and quality control.",
  "bezug": "In SQL 14 entries without a partner simply disappeared in the `JOIN`. `NULL` and `COUNT(column)` from SQL 5 and 8 become important here.",
  "erklaerung": [
   {
    "titel": "LEFT JOIN",
    "text": "`LEFT JOIN` keeps **all** rows of the left table (the one after `FROM`). If a row has no partner in the right table, its columns are filled with `NULL`.",
    "code": "SELECT c.name, o.id AS order_id\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id;",
    "analogie": "A `LEFT JOIN` is like an **attendance list**: all names in the class are on it (left table). Next to them it is noted who handed in what. Anyone who handed in nothing is still on the list – with an empty field."
   },
   {
    "titel": "Finding entries without a partner",
    "text": "Because missing partners get `NULL`, you find them with `IS NULL`:\n\n```\nSELECT g.title\nFROM games g\nLEFT JOIN orders o ON o.game_id = g.id\nWHERE o.id IS NULL;\n```\n\nResult: Mini Golf Mania – the only game without an order."
   },
   {
    "titel": "Counting correctly",
    "text": "If you combine `LEFT JOIN` with `GROUP BY`, the way you count matters:\n\n- `COUNT(*)` counts **rows** – including the one row created for Noah with `NULL`. Result: 1 instead of 0!\n- `COUNT(o.id)` only counts values that are **not NULL**. Result: 0 – correct.",
    "achtung": "The order of the tables matters: `FROM customers LEFT JOIN orders` keeps all customers. `FROM orders LEFT JOIN customers` keeps all orders – then Noah is missing."
   }
  ],
  "andersErklaert": "Imagine a **dance school**: on the left are all registered people, on the right the dance partners. A normal `JOIN` only photographs the pairs – whoever stands alone isn’t in the photo.\n\nA `LEFT JOIN` photographs **everyone** from the left side, including those without a partner; the space next to them stays empty (`NULL`). If you want to know who still needs a partner, you look exactly at the empty spaces: `WHERE partner IS NULL`.",
  "beispiele": [
   {
    "titel": "Games that were never ordered",
    "code": "SELECT g.title, g.price\nFROM games g\nLEFT JOIN orders o ON o.game_id = g.id\nWHERE o.id IS NULL;",
    "zeilen": {
     "2": "The left table: all games are kept.",
     "3": "Orders are added where there are any.",
     "4": "Only games for which no order was found – there `o.id` is NULL. Result: Mini Golf Mania."
    },
    "variante": {
     "titel": "Variant: JOIN instead of LEFT JOIN",
     "code": "SELECT g.title, g.price\nFROM games g\nJOIN orders o ON o.game_id = g.id\nWHERE o.id IS NULL;",
     "erklaerung": "With a normal `JOIN`, games without an order disappear already when connecting. After that there is no row with `o.id IS NULL` any more – the result is empty."
    },
    "fehler": [
     {
      "titel": "Condition for the right table in WHERE",
      "code": "SELECT c.name, o.order_date\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nWHERE o.order_date >= '2024-06-01';",
      "erklaerung": "No error, but Noah disappears again: his row has `o.order_date = NULL`, and `NULL >= …` is never true. If the condition should only restrict the partners, it belongs in the `ON` condition: `ON o.customer_id = c.id AND o.order_date >= '2024-06-01'`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Orders per customer – all customers",
   "text": "Show **all** customers with the number of their orders – including those who have **never** ordered (then with `0`).\n\n- `name`\n- `orders` – the number of orders\n\nSorted by `orders` descending, in a tie by `name` ascending.",
   "anforderungen": [
    "`customers` is on the left and is connected with `orders` using `LEFT JOIN`.",
    "You group per customer.",
    "Customers without an order appear with `0` – not with `1`.",
    "Columns: `name`, `orders`; sorted as described."
   ],
   "erlaubt": [
    "`LEFT JOIN`, `GROUP BY`",
    "`COUNT(column)`",
    "`ORDER BY`"
   ],
   "start": {
    "sql": "-- All customers with the number of their orders (including 0)\nSELECT c.name\nFROM customers c;\n"
   },
   "checks": [
    {
     "label": "Uses `LEFT JOIN orders`"
    },
    {
     "label": "Uses `GROUP BY`"
    },
    {
     "label": "Columns `name`, `orders`"
    },
    {
     "label": "All 8 customers, Noah with 0 orders – in the required order"
    }
   ],
   "hilfen": [
    "Three steps: keep all customers and add the orders, group per customer, count. Counting decides whether Noah gets 0 or 1 – what exactly is being counted?",
    "`FROM customers c LEFT JOIN orders o ON o.customer_id = c.id`, then `GROUP BY c.id` and `COUNT(o.id) AS orders` – not `COUNT(*)`. Sort with `ORDER BY orders DESC, c.name`.",
    {
     "text": "Skeleton:",
     "code": "SELECT c.name, COUNT(___) AS orders\nFROM customers c\nLEFT JOIN orders o ON ___ = ___\nGROUP BY ___\nORDER BY ___ DESC, ___;"
    },
    {
     "text": "A comparable example – **sales per game, including 0**:",
     "code": "SELECT g.title, COUNT(o.id) AS sales\nFROM games g\nLEFT JOIN orders o ON o.game_id = g.id\nGROUP BY g.id\nORDER BY sales DESC, g.title;",
     "erklaerung": "The table whose entries should all appear is on the left. `COUNT(o.id)` only counts existing orders – that way Mini Golf Mania gets 0."
    }
   ],
   "loesung": {
    "sql": "-- All customers with the number of their orders (including 0)\nSELECT c.name, COUNT(o.id) AS orders\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id\nORDER BY orders DESC, c.name;",
    "erklaerung": "`LEFT JOIN` keeps all eight customers; for Noah a row is created in which all order columns are `NULL`. `COUNT(o.id)` only counts values that aren’t NULL – so 0 for Noah. With `COUNT(*)` the NULL row would be counted, and Noah would wrongly have 1 order. You group by `c.id` so that two customers with the same name wouldn’t be lumped together."
   }
  },
  "zusatzaufgabe": {
   "titel": "Inactive customers",
   "text": "Show only the names of the customers who have **never** ordered – with `LEFT JOIN` and `IS NULL`.",
   "start": {
    "sql": "SELECT c.name\nFROM customers c;\n"
   }
  },
  "quiz": [
   {
    "frage": "What distinguishes `LEFT JOIN` from `JOIN`?",
    "optionen": [
     "LEFT JOIN is faster",
     "LEFT JOIN also keeps rows of the left table without a partner",
     "LEFT JOIN only connects the first row",
     "LEFT JOIN doesn’t need an ON condition"
    ],
    "erklaerung": "Rows without a partner are kept; the columns of the right table are then NULL."
   },
   {
    "art": "Prediction",
    "frage": "A customer has no order. What does `COUNT(*)` return for them after `LEFT JOIN … GROUP BY`?",
    "optionen": [
     "0",
     "1",
     "NULL",
     "An error"
    ],
    "erklaerung": "A row (with NULL values) is created for them, and COUNT(*) counts rows. COUNT(o.id) counts correctly."
   },
   {
    "art": "Find the bug",
    "frage": "Why are customers without an order missing from the result?",
    "code": "SELECT c.name, o.id\nFROM orders o\nLEFT JOIN customers c ON c.id = o.customer_id;",
    "optionen": [
     "LEFT JOIN doesn’t work in SQLite",
     "The wrong table is on the left: all orders are kept, not all customers",
     "GROUP BY is missing",
     "o.id is ambiguous"
    ],
    "erklaerung": "LEFT JOIN keeps the left table completely. For all customers, customers has to be on the left."
   },
   {
    "frage": "Name a question from a company’s everyday work that can only be answered with a `LEFT JOIN`, and explain why.",
    "muster": "For example: “Which products weren’t sold at all this month?” A normal JOIN only shows products with sales – the products we are looking for disappear. With products LEFT JOIN sales all products are kept, and the ones without a sale can be recognised by the sales columns being NULL."
   },
   {
    "art": "Practice",
    "frage": "Show the titles of all games that were never ordered (short names `g` and `o`).",
    "erklaerung": "All games are kept; those without an order have NULL in the order columns.",
    "tipp": "LEFT JOIN … WHERE … IS NULL",
    "muster": "SELECT g.title FROM games g LEFT JOIN orders o ON o.game_id = g.id WHERE o.id IS NULL;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`LEFT JOIN` keeps all rows of the left table; missing partners become NULL.",
    "Entries without a partner are found with `WHERE right.id IS NULL`.",
    "After `LEFT JOIN` count with `COUNT(column)`, not with `COUNT(*)`.",
    "Conditions for the right table often belong in `ON`, not in `WHERE`."
   ],
   "begriffe": [
    {
     "begriff": "LEFT JOIN",
     "erklaerung": "A connection that keeps all rows of the left table."
    },
    {
     "begriff": "OUTER JOIN",
     "erklaerung": "The umbrella term for JOINs that keep rows without a partner."
    },
    {
     "begriff": "Orphan",
     "erklaerung": "An entry without a matching partner in the other table."
    }
   ],
   "wiederholen": [
    "Explaining why Noah “gets” an order with `COUNT(*)`."
   ],
   "bonus": "For every studio show how many copies of its games were ordered in total (sum of `quantity`) – including studios with 0. Tip: `COALESCE(SUM(o.quantity), 0)` turns NULL into 0.",
   "vorschau": "In **SQL 16** you connect **three** tables and analyse the result – for example sales per customer. This lesson is planned in the learning path and will be worked out next."
  }
 }
});
