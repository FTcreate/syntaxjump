/* Englische Fassung der Lektionen py 11–15 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "py11": {
  "en": true,
  "warum": "A lot of data comes in pairs or in fixed groups: name and score, x and y of a coordinate, date and time. Tuples keep such groups together and protect them from being changed by accident – and unpacking makes the code much more readable.",
  "bezug": "Tuples are like the lists from Python 9 – only with round brackets and unchangeable. The loop from Python 8 can unpack them directly.",
  "erklaerung": [
   {
    "titel": "What is a tuple?",
    "text": "A tuple is written in **round brackets**: `point = (3, 7)`. Access by index works like with lists: `point[0]` is 3.\n\nThe difference: a tuple is **immutable**. There is no `append`, and `point[0] = 5` causes a `TypeError`. That’s intentional: values that belong together stay together.",
    "code": "birthday = (24, 12, 2010)\nprint(birthday[2])\nprint(len(birthday))",
    "analogie": "A list is a **shopping list** – you cross things out and add things. A tuple is a **date of birth** on an ID card – three values that belong together and never change."
   },
   {
    "titel": "Unpacking",
    "text": "With *unpacking* you spread the values of a tuple (or a list) across several variables in one step. On the left there must be exactly as many names as there are values on the right.",
    "code": "day, month, year = (24, 12, 2010)\nprint(month)            # 12\n\na, b = 1, 2\na, b = b, a             # swap values\nprint(a, b)             # 2 1",
    "achtung": "If the number doesn’t match, you get an error: `x, y = (1, 2, 3)` → `ValueError: too many values to unpack`."
   },
   {
    "titel": "Going through lists of tuples",
    "text": "Especially handy: a list whose elements are tuples. In the `for` loop you unpack every tuple directly into meaningful names – instead of working with `entry[0]` and `entry[1]`.",
    "code": "results = [(\"Ada\", 92), (\"Ben\", 78)]\nfor name, points in results:\n    print(name, \"has\", points, \"points\")"
   }
  ],
  "andersErklaert": "Imagine a **package with fixed contents**, e.g. a card game set: “card, suit, value”. The package is sealed – you can look inside but not swap anything. That’s a tuple.\n\n**Unpacking** means: you open the package and put every part into its own labelled compartment: `card, suit, value = package`. Important: you need exactly as many compartments as there are parts in the package.",
  "beispiele": [
   {
    "titel": "Coordinates with tuples",
    "code": "start = (0, 0)\ngoal = (3, 4)\nx1, y1 = start\nx2, y2 = goal\ndx = x2 - x1\ndy = y2 - y1\nprint(\"Steps to the right:\", dx)\nprint(\"Steps up:\", dy)",
    "zeilen": {
     "1": "A tuple with two values: x and y.",
     "3": "**Unpacking**: `x1` gets 0, `y1` gets 0.",
     "4": "The same for the goal: `x2` = 3, `y2` = 4.",
     "7": "With the unpacked names the calculation reads like maths."
    },
    "variante": {
     "titel": "Variant: without unpacking",
     "code": "start = (0, 0)\ngoal = (3, 4)\ndx = goal[0] - start[0]\ndy = goal[1] - start[1]\nprint(\"Steps to the right:\", dx)\nprint(\"Steps up:\", dy)",
     "erklaerung": "Works just the same, but is harder to read: what was `[0]` again, and what `[1]`? Unpacking gives the values names."
    },
    "fehler": [
     {
      "titel": "Trying to change a tuple",
      "code": "point = (3, 7)\npoint[0] = 5",
      "erklaerung": "Tuples are immutable: `TypeError: 'tuple' object does not support item assignment`. If you need changeable values, use a list."
     },
     {
      "titel": "Wrong number when unpacking",
      "code": "x, y = (1, 2, 3)",
      "erklaerung": "Three values but only two names: `ValueError: too many values to unpack (expected 2)`."
     }
    ]
   },
   {
    "titel": "A ranking made of tuples",
    "code": "ranking = [(\"Ada\", 92), (\"Ben\", 78), (\"Cem\", 85)]\nplace = 1\nfor name, points in ranking:\n    print(f\"{place}. {name}: {points} points\")\n    place = place + 1",
    "zeilen": {
     "1": "A **list** (square brackets) of **tuples** (round brackets).",
     "3": "Every tuple is unpacked directly into `name` and `points`.",
     "4": "Output e.g. `1. Ada: 92 points`."
    }
   }
  ],
  "aufgabe": {
   "titel": "Planet distances",
   "text": "The list `planets` contains tuples of name and distance to the sun (in millions of kilometres). Print all planets and then answer a question about one planet.\n\nFor every planet one line like `Mercury: 58 million km`. Then the program reads in a name and prints either `Mars: 228 million km` or `Unknown`.",
   "anforderungen": [
    "A `for` loop that **unpacks** every tuple directly into two names (`for name, distance in planets:`).",
    "For every planet exactly one line `Name: number million km`.",
    "For the question: search for the entered name in the list and print the distance – or `Unknown`."
   ],
   "erlaubt": [
    "Tuples, unpacking",
    "`for`, `if`, `input()`",
    "a helper variable like `found = False`"
   ],
   "start": {
    "py": "planets = [(\"Mercury\", 58), (\"Venus\", 108), (\"Earth\", 150), (\"Mars\", 228)]\n\n# 1. Print all planets with their distance\n\n# 2. Ask for a planet and print its distance or \"Unknown\"\n"
   },
   "checks": [
    {
     "label": "The loop unpacks the tuples (`for name, distance in planets:`)"
    },
    {
     "label": "All planets are printed, e.g. `Mercury: 58 million km`"
    },
    {
     "label": "With `Venus` the end shows `Venus: 108 million km`"
    },
    {
     "label": "With `Mars` the end shows `Mars: 228 million km`"
    },
    {
     "label": "With `Pluto`: `Unknown`"
    },
    {
     "label": "With a known planet **no** `Unknown` appears"
    }
   ],
   "hilfen": [
    "Two parts: first print everything, then search. When searching you have to remember whether you found something – otherwise you don’t know after the loop whether `Unknown` should appear.",
    "Output: `for name, distance in planets:` and `print(f\"{name}: {distance} million km\")`. Search: before a second loop `found = False`, in the loop `if name == wanted:` → print and `found = True`. After the loop: `if not found: print(\"Unknown\")`.",
    {
     "text": "Skeleton:",
     "code": "for ___, ___ in planets:\n    print(f\"{name}: {distance} million km\")\n\nwanted = input(\"Which planet? \")\nfound = ___\nfor name, distance in planets:\n    if name == ___:\n        print(f\"{name}: {distance} million km\")\n        found = ___\nif not ___:\n    print(\"Unknown\")"
    },
    {
     "text": "A comparable program – a **phone book made of tuples**:",
     "code": "contacts = [(\"Ada\", \"0151 123\"), (\"Ben\", \"0170 456\")]\nfor name, number in contacts:\n    print(name, \"→\", number)\n\nwho = input(\"Who are you looking for? \")\nfound = False\nfor name, number in contacts:\n    if name == who:\n        print(\"Number:\", number)\n        found = True\nif not found:\n    print(\"Not in the phone book\")",
     "erklaerung": "The loop unpacks every tuple. The variable `found` remembers whether there was a hit – only after the loop is it clear whether “Not in the phone book” has to appear."
    }
   ],
   "loesung": {
    "py": "planets = [(\"Mercury\", 58), (\"Venus\", 108), (\"Earth\", 150), (\"Mars\", 228)]\n\nfor name, distance in planets:\n    print(f\"{name}: {distance} million km\")\n\nwanted = input(\"Which planet? \")\nfound = False\nfor name, distance in planets:\n    if name == wanted:\n        print(f\"{name}: {distance} million km\")\n        found = True\nif not found:\n    print(\"Unknown\")",
    "erklaerung": "The first loop unpacks every tuple into `name` and `distance`. For the search, `found` remembers whether a planet matched. `Unknown` may only be decided **after** the loop – if it were an `else` inside the loop, it would appear once for every planet that doesn’t match."
   }
  },
  "zusatzaufgabe": {
   "titel": "Swapping without a helper variable",
   "text": "Swap the values of `left` and `right` with a single line and print both. Then try running `colours[0] = \"purple\"` – what does the error message say?",
   "start": {
    "py": "left = \"Sun\"\nright = \"Moon\"\ncolours = (\"red\", \"green\")\n"
   }
  },
  "quiz": [
   {
    "frage": "What distinguishes a tuple from a list?",
    "optionen": [
     "Tuples can only contain numbers",
     "Tuples are immutable and are written in round brackets",
     "Tuples have no index",
     "Tuples are always sorted"
    ],
    "erklaerung": "Tuples are written in round brackets and can’t be changed after they are created. Access by index works just like with lists, though."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "a, b = 5, 9\na, b = b, a\nprint(a)",
    "optionen": [
     "`5`",
     "`9`",
     "`(9, 5)`",
     "Error"
    ],
    "erklaerung": "The right-hand side is evaluated first: `(9, 5)`. Then `a` gets the 9 and `b` the 5 – the values are swapped."
   },
   {
    "art": "Find the bug",
    "frage": "Which line causes an error?",
    "code": "colour = (\"red\", 255, 0, 0)\nname = colour[0]\ncolour[1] = 200",
    "optionen": [
     "Line 1",
     "Line 2",
     "Line 3",
     "None"
    ],
    "erklaerung": "Reading by index works, but tuples can’t be changed: `TypeError`."
   },
   {
    "frage": "When would you use a tuple instead of a list? Give an example.",
    "muster": "I use a tuple for a **fixed group of related values** that shouldn’t change – for example a coordinate `(x, y)`, a date `(day, month, year)` or a pair of name and score. I use a list when the number of elements grows or shrinks, for example in a to-do list."
   },
   {
    "art": "Practice",
    "frage": "Unpack the tuple `(48.1, 11.6)` into the two variables `latitude` and `longitude`.",
    "erklaerung": "Two names on the left, two values on the right – Python distributes them in order.",
    "tipp": "Two names with a comma to the left of the =.",
    "muster": "latitude, longitude = (48.1, 11.6)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Tuples are written in round brackets and are immutable.",
    "Unpacking spreads values across several variables; the number has to match.",
    "`a, b = b, a` swaps two values.",
    "`for name, value in list_of_tuples:` makes loops readable."
   ],
   "begriffe": [
    {
     "begriff": "Tuple",
     "erklaerung": "An immutable group of values in round brackets."
    },
    {
     "begriff": "Unpacking",
     "erklaerung": "Spreading the values of a tuple across several variables."
    },
    {
     "begriff": "Immutable",
     "erklaerung": "Can’t be changed after it has been created."
    },
    {
     "begriff": "Flag variable",
     "erklaerung": "A helper variable like `found` that remembers a result across the loop."
    }
   ],
   "wiederholen": [
    "Explaining why `Unknown` may only be decided after the loop."
   ],
   "bonus": "Use a loop to find the planet with the **largest** distance. To do so, remember the best name and value so far in two variables. Pro version: `max(planets, key=lambda p: p[1])` – find out what `key` does.",
   "vorschau": "In **Python 12** you meet **dictionaries**: instead of finding values by their position, you find them by a name – like in a dictionary."
  }
 },
 "py12": {
  "en": true,
  "warum": "Dictionaries are everywhere: settings, user profiles, translations, stock levels. And they are the bridge to **JSON** – the format in which web apps and APIs exchange data. If you understand dictionaries, you understand half of every API response.",
  "bezug": "With lists (Python 9) you find values by their position. With tuples (Python 11) you already built pairs like `(\"Earth\", 150)` – a dictionary turns them into a reference book.",
  "erklaerung": [
   {
    "titel": "Keys and values",
    "text": "A dictionary is written in **curly braces**. Every entry consists of a **key** and a **value**, separated by a colon.\n\nYou access the value via the key: `population[\"Berlin\"]`. With the same notation and `=` you change a value or create a new entry.",
    "code": "population = {\"Berlin\": 3.8, \"Hamburg\": 1.9}\nprint(population[\"Berlin\"])\npopulation[\"Munich\"] = 1.5\npopulation[\"Berlin\"] = 3.9\nprint(len(population))",
    "analogie": "A dictionary is like a **real dictionary**: you look up a word (key) and find the translation (value). Nobody counts the pages to do that.",
    "achtung": "Every key appears only **once**. If you assign a new value to an existing key, the old one is overwritten."
   },
   {
    "titel": "Missing keys",
    "text": "If you ask for a key that doesn’t exist, Python stops with a `KeyError`. Two safe ways:\n\n- check beforehand: `if \"Cologne\" in population:` – with dictionaries, `in` checks the **keys**\n- `.get()`: `population.get(\"Cologne\", 0)` returns the value or – if the key doesn’t exist – the fallback value `0`."
   },
   {
    "titel": "Going through all entries",
    "text": "- `.keys()` – all keys\n- `.values()` – all values\n- `.items()` – all pairs as tuples, perfect for unpacking from Python 11",
    "code": "for city, millions in population.items():\n    print(f\"{city}: {millions} million\")"
   }
  ],
  "andersErklaert": "Think of a **cloakroom with tokens**:\n\n- You hand in your jacket and get the token “17”. The token is the **key**, the jacket the **value**.\n- Later you show the token and get exactly your jacket – without anyone searching all the hooks.\n- Each token exists only once. If someone hangs a new jacket on hook 17, the old one is gone.\n- If you show a token that doesn’t exist, there’s trouble – `KeyError`. More polite is `.get()`: “Do you have number 99? If not, just give me nothing.”",
  "beispiele": [
   {
    "titel": "A stock list",
    "code": "stock = {\"apples\": 12, \"pears\": 0, \"kiwis\": 7}\nprint(stock[\"apples\"])\nstock[\"pears\"] = stock[\"pears\"] + 20\nstock[\"mangos\"] = 5\nprint(stock.get(\"bananas\", 0))\nfor fruit, amount in stock.items():\n    print(f\"{fruit}: {amount} pieces\")",
    "zeilen": {
     "1": "A dictionary with three entries: key to the left of the colon, value to the right.",
     "2": "Access via the key: `12`.",
     "3": "Read a value, calculate, write it back: pears are now 20.",
     "4": "New key → new entry.",
     "5": "There are no bananas: `.get()` returns the fallback value `0` instead of an error.",
     "6": "`.items()` returns pairs that are unpacked directly."
    },
    "variante": {
     "titel": "Variant: missing key without get()",
     "code": "stock = {\"apples\": 12, \"pears\": 0, \"kiwis\": 7}\nprint(stock[\"apples\"])\nstock[\"pears\"] = stock[\"pears\"] + 20\nstock[\"mangos\"] = 5\nprint(stock[\"bananas\"])\nfor fruit, amount in stock.items():\n    print(f\"{fruit}: {amount} pieces\")",
     "erklaerung": "In line 5 `.get()` is missing. There are no bananas – the program stops with `KeyError: 'bananas'`, the loop is never reached."
    },
    "fehler": [
     {
      "titel": "Square instead of curly brackets",
      "code": "grades = [\"maths\": 2, \"English\": 1]",
      "erklaerung": "Colons only exist in dictionaries, and they need curly braces `{}`. With square brackets: `SyntaxError`."
     },
     {
      "titel": "Key without quotation marks",
      "code": "grades = {\"maths\": 2}\nprint(grades[maths])",
      "erklaerung": "Without quotation marks Python looks for a **variable** `maths`: `NameError`. Always put text keys in quotation marks."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The vocabulary trainer",
   "text": "The dictionary `vocabulary` contains English words (keys) and their Spanish translation (values). Extend it and build a small translator.",
   "anforderungen": [
    "Add the entry `\"sun\"` → `\"sol\"` in the code.",
    "Then print `Words: 5` – with `len()`.",
    "Print all pairs with `.items()`, one line each like `dog → perro`.",
    "Read in an English word. If the word exists, `cat in Spanish is gato.` appears, otherwise `I don't know car.`"
   ],
   "erlaubt": [
    "Dictionaries, `[]`, `len()`, `in`, `.get()`, `.items()`",
    "`for`, `if`/`else`, `input()`, f-strings"
   ],
   "start": {
    "py": "vocabulary = {\"dog\": \"perro\", \"cat\": \"gato\", \"house\": \"casa\", \"tree\": \"árbol\"}\n\n# 1. Add a new entry\n\n# 2. Print the count and all pairs\n\n# 3. Translate a word\n"
   },
   "checks": [
    {
     "label": "Entry `\"sun\": \"sol\"` is added"
    },
    {
     "label": "Pairs are gone through with `.items()`"
    },
    {
     "label": "The count is determined with `len(vocabulary)`"
    },
    {
     "label": "Output `Words: 5`"
    },
    {
     "label": "All pairs, from `dog → perro` to `sun → sol`"
    },
    {
     "label": "With `cat`: `cat in Spanish is gato.`"
    },
    {
     "label": "With `sun`: `sun in Spanish is sol.`"
    },
    {
     "label": "With `car`: `I don't know car.` (no crash)"
    }
   ],
   "hilfen": [
    "Three parts: add, list, look up. When looking up you have to think of a case that doesn’t exist – otherwise the program crashes for unknown words.",
    "Add: `vocabulary[\"sun\"] = \"sol\"`. List: `for en, es in vocabulary.items():` and `print(f\"{en} → {es}\")`. Look up: `if word in vocabulary:` and then `vocabulary[word]`, otherwise the second message.",
    {
     "text": "Skeleton:",
     "code": "vocabulary[___] = ___\nprint(\"Words:\", ___(vocabulary))\nfor en, es in vocabulary.___():\n    print(f\"{en} → {es}\")\n\nword = input(\"Which word? \")\nif word ___ vocabulary:\n    print(f\"{word} in Spanish is {vocabulary[___]}.\")\nelse:\n    print(f\"I don't know {word}.\")"
    },
    {
     "text": "A comparable program – **capital cities**:",
     "code": "capitals = {\"France\": \"Paris\", \"Italy\": \"Rome\"}\ncapitals[\"Spain\"] = \"Madrid\"\nprint(\"Countries:\", len(capitals))\nfor country, city in capitals.items():\n    print(country, \"→\", city)\nquestion = input(\"Which country? \")\nif question in capitals:\n    print(\"Capital:\", capitals[question])\nelse:\n    print(\"Unknown country\")",
     "erklaerung": "A new entry with `[key] = value`, all pairs printed with `.items()`, and before looking up the check with `in` – that way the program doesn’t crash for unknown countries."
    }
   ],
   "loesung": {
    "py": "vocabulary = {\"dog\": \"perro\", \"cat\": \"gato\", \"house\": \"casa\", \"tree\": \"árbol\"}\n\nvocabulary[\"sun\"] = \"sol\"\n\nprint(\"Words:\", len(vocabulary))\nfor english, spanish in vocabulary.items():\n    print(f\"{english} → {spanish}\")\n\nword = input(\"Which word? \")\nif word in vocabulary:\n    print(f\"{word} in Spanish is {vocabulary[word]}.\")\nelse:\n    print(f\"I don't know {word}.\")",
    "erklaerung": "A new key creates a new entry. `.items()` returns pairs that are unpacked directly. Before the access, `in` checks whether the word is a key – without this check `vocabulary[\"car\"]` would stop with a `KeyError`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Counting with a dictionary",
   "text": "Use a dictionary to count how often each colour appears in the list. Tip: `counter[colour] = counter.get(colour, 0) + 1`.",
   "start": {
    "py": "colours = [\"red\", \"blue\", \"red\", \"green\", \"red\", \"blue\"]\ncounter = {}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "d = {\"a\": 1, \"b\": 2}\nd[\"a\"] = 10\nd[\"c\"] = 3\nprint(len(d), d[\"a\"])",
    "optionen": [
     "`3 10`",
     "`4 10`",
     "`3 1`",
     "`2 10`"
    ],
    "erklaerung": "`d[\"a\"] = 10` overwrites the existing value. `d[\"c\"] = 3` creates a new entry. Result: 3 entries, `a` is 10."
   },
   {
    "frage": "What does `grades.get(\"physics\", 0)` return if the key `\"physics\"` doesn’t exist?",
    "optionen": [
     "A `KeyError`",
     "`0`",
     "`None`",
     "`\"physics\"`"
    ],
    "erklaerung": "`.get()` returns the fallback value – here `0` – instead of an error. Without a second value it would be `None`."
   },
   {
    "frage": "What does `in` refer to with a dictionary?",
    "optionen": [
     "The values",
     "The keys",
     "Keys and values",
     "The position"
    ],
    "erklaerung": "`\"dog\" in vocabulary` checks whether `\"dog\"` is a **key**. For values there is `in vocabulary.values()`."
   },
   {
    "frage": "Why is a dictionary better suited to a vocabulary trainer than a list?",
    "muster": "Because I can look up a translation directly by the word – `vocabulary[\"dog\"]` – instead of having to search the whole list and know the position. Every word appears only once as a key, and pairs of word and translation automatically stay together. That’s faster, more readable and less error-prone."
   },
   {
    "art": "Practice",
    "frage": "Create a dictionary `prices` in which `\"bread\"` has the value `2.5` and `\"milk\"` the value `1.2`.",
    "erklaerung": "Curly braces, key and value separated by a colon, pairs separated by commas.",
    "tipp": "{ key: value, key: value }",
    "muster": "prices = {\"bread\": 2.5, \"milk\": 1.2}"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Dictionaries store key-value pairs in `{}`.",
    "Access, change and add via `d[key]`.",
    "`in` checks keys, `.get()` avoids a `KeyError`.",
    "`.items()` returns all pairs for unpacking."
   ],
   "begriffe": [
    {
     "begriff": "Dictionary",
     "erklaerung": "A collection of key-value pairs in curly braces."
    },
    {
     "begriff": "Key",
     "erklaerung": "A unique name by which a value is found."
    },
    {
     "begriff": "Value",
     "erklaerung": "The content stored for a key."
    },
    {
     "begriff": "KeyError",
     "erklaerung": "Access to a key that doesn’t exist."
    },
    {
     "begriff": ".get()",
     "erklaerung": "Reads a value with a fallback value for missing keys."
    },
    {
     "begriff": ".items()",
     "erklaerung": "Returns all pairs of key and value."
    }
   ],
   "wiederholen": [
    "Explaining the difference between `d[\"x\"]` and `d.get(\"x\")`."
   ],
   "bonus": "Build a **grade book**: a dictionary whose values are lists, e.g. `{\"maths\": [2, 1, 3], \"English\": [1, 2]}`. Print the average for every subject (with `sum()` and `len()` from Python 10). By the way, many real API responses look like this.",
   "vorschau": "In **Python 13** you meet **sets**: collections without duplicates, with which you find common ground and differences in no time."
  }
 },
 "py13": {
  "en": true,
  "warum": "Sets answer typical questions in one line: which customers bought both products? Which tasks are new? How many **different** visitors were there? And with sets, `in` is lightning fast even with millions of entries.",
  "bezug": "Sets are similar to lists (Python 9), but have neither order nor duplicates. Like the dictionaries from Python 12 they are written in curly braces – only without colons.",
  "erklaerung": [
   {
    "titel": "Creating a set",
    "text": "A set is written in curly braces without colons: `{\"red\", \"green\"}`. Every value appears **at most once**, and there is **no fixed order** – so there is no index either.\n\nWith `set(list)` you turn a list into a set and thereby remove all duplicates. You create an **empty** set with `set()` – `{}` would be an empty dictionary.",
    "code": "visits = [\"Ali\", \"Bo\", \"Ali\", \"Cem\", \"Bo\"]\ndifferent = set(visits)\nprint(len(different))   # 3",
    "analogie": "A set is like a **guest list at the door**: whoever is on it is on it – adding them a second time changes nothing. And the order in which the names were written down doesn’t matter."
   },
   {
    "titel": "Comparing sets",
    "text": "- `a & b` – **intersection**: what is in both\n- `a | b` – **union**: what is in at least one\n- `a - b` – **difference**: what is in `a` but not in `b`\n\nThe result is again a set each time. For a sorted, easy-to-read output you use `sorted(set)` – that returns a list.",
    "code": "course_a = {\"Ada\", \"Ben\", \"Cem\"}\ncourse_b = {\"Ben\", \"Dana\"}\nprint(sorted(course_a & course_b))   # ['Ben']\nprint(sorted(course_a | course_b))   # ['Ada', 'Ben', 'Cem', 'Dana']\nprint(sorted(course_a - course_b))   # ['Ada', 'Cem']",
    "achtung": "Because sets have no order, `print(my_set)` can show the elements in any order. Whenever the order matters – for a check or a display, for example – always use `sorted()`."
   }
  ],
  "andersErklaert": "Imagine two **circles on paper**, one for Anna’s hobbies and one for Ben’s. Where the circles overlap are the shared hobbies – that’s `&`. Everything in both circles together is `|`. And what lies only in the left circle, without the overlap, is `anna - ben`.\n\nPictures like this are called *Venn diagrams* – sets in Python are exactly these circles.",
  "beispiele": [
   {
    "titel": "Comparing courses",
    "code": "python_course = {\"Ada\", \"Ben\", \"Cem\", \"Dana\"}\nweb_course = {\"Ben\", \"Dana\", \"Emil\"}\nboth = python_course & web_course\nanyone = python_course | web_course\nonly_python = python_course - web_course\nprint(\"Both courses:\", sorted(both))\nprint(\"In total:\", len(anyone), \"people\")\nprint(\"Only Python:\", sorted(only_python))\nprint(\"Emil\" in web_course)",
    "zeilen": {
     "1": "A set with four names – curly braces, no colons.",
     "3": "Intersection: Ben and Dana.",
     "4": "Union: all five people, each only once.",
     "5": "Difference: Ada and Cem – in the Python course but not in the web course.",
     "6": "`sorted()` turns the set into a sorted list – always the same order.",
     "9": "`in` works like with lists, but is much faster with large sets."
    },
    "variante": {
     "titel": "Variant: difference reversed",
     "code": "python_course = {\"Ada\", \"Ben\", \"Cem\", \"Dana\"}\nweb_course = {\"Ben\", \"Dana\", \"Emil\"}\nboth = python_course & web_course\nanyone = python_course | web_course\nonly_python = web_course - python_course\nprint(\"Both courses:\", sorted(both))\nprint(\"In total:\", len(anyone), \"people\")\nprint(\"Only Python:\", sorted(only_python))\nprint(\"Emil\" in web_course)",
     "erklaerung": "With `-` the order matters: `web_course - python_course` gives `['Emil']` – the people only in the **web** course. The name of the variable no longer matches its contents."
    },
    "fehler": [
     {
      "titel": "Empty set with {}",
      "code": "seen = {}\nseen.add(\"Ada\")",
      "erklaerung": "`{}` is an empty **dictionary**, not a set: `AttributeError: 'dict' object has no attribute 'add'`. Empty set: `set()`."
     },
     {
      "titel": "Index on a set",
      "code": "colours = {\"red\", \"blue\"}\nprint(colours[0])",
      "erklaerung": "Sets have no order and therefore no index: `TypeError: 'set' object is not subscriptable`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Shared hobbies",
   "text": "Anna and Ben have noted down their hobbies as sets. Evaluate them and then answer a question about one hobby.",
   "anforderungen": [
    "`common` – the intersection of both sets. Output: `Common: ['Cooking', 'Gaming']` (sorted).",
    "`only_anna` – hobbies only Anna has. Output: `Only Anna: ['Reading', 'Swimming']` (sorted).",
    "Output `All together: 6` – the number of different hobbies in total.",
    "Read in a hobby and print: `Both have Gaming.`, `Only Ben has Music.`, `Only Anna has Reading.` or `Nobody has Dancing.`"
   ],
   "erlaubt": [
    "Sets, `&`, `|`, `-`, `in`, `len()`, `sorted()`",
    "`if`/`elif`/`else`, `input()`, f-strings"
   ],
   "start": {
    "py": "anna = {\"Reading\", \"Swimming\", \"Gaming\", \"Cooking\"}\nben = {\"Gaming\", \"Football\", \"Cooking\", \"Music\"}\n\n# 1. Print common, only_anna and the total number\n\n# 2. Read in a hobby and classify it\n"
   },
   "checks": [
    {
     "label": "`common` is the intersection"
    },
    {
     "label": "`only_anna` is the difference"
    },
    {
     "label": "Intersection with `&`"
    },
    {
     "label": "Output `Common: ['Cooking', 'Gaming']`"
    },
    {
     "label": "Output `Only Anna: ['Reading', 'Swimming']`"
    },
    {
     "label": "Output `All together: 6`"
    },
    {
     "label": "With `Cooking`: `Both have Cooking.`"
    },
    {
     "label": "With `Music`: `Only Ben has Music.`"
    },
    {
     "label": "With `Reading`: `Only Anna has Reading.`"
    },
    {
     "label": "With `Dancing`: `Nobody has Dancing.`"
    }
   ],
   "hilfen": [
    "Which of the three set operations answers “in both”, “only Anna” and “in total”? For the question at the end: in which order do you have to check so that “both” isn’t hidden by “only Anna”?",
    "`common = anna & ben`, `only_anna = anna - ben`, the count with `len(anna | ben)`. For the output `sorted(...)`. For the question first `if hobby in common:`, then `elif hobby in anna:`, then `elif hobby in ben:`, otherwise `Nobody`.",
    {
     "text": "Skeleton:",
     "code": "common = anna ___ ben\nonly_anna = anna ___ ben\nprint(\"Common:\", sorted(___))\nprint(\"Only Anna:\", sorted(___))\nprint(\"All together:\", len(anna ___ ben))\n\nhobby = input(\"Which hobby? \")\nif hobby in ___:\n    print(f\"Both have {hobby}.\")\nelif hobby in ___:\n    print(f\"Only Anna has {hobby}.\")\nelif hobby in ___:\n    print(f\"Only Ben has {hobby}.\")\nelse:\n    print(f\"Nobody has {hobby}.\")"
    },
    {
     "text": "The example “Comparing courses” in section C uses the same operations. Another comparable program – **checking a delivery**:",
     "code": "ordered = {\"screws\", \"plugs\", \"cables\"}\ndelivered = {\"plugs\", \"cables\", \"glue\"}\nprint(\"Still missing:\", sorted(ordered - delivered))\nprint(\"Too much:\", sorted(delivered - ordered))\nprint(\"Correct:\", sorted(ordered & delivered))",
     "erklaerung": "The difference in both directions shows what is missing and what came in excess; the intersection what is right. `sorted()` ensures a reliable order."
    }
   ],
   "loesung": {
    "py": "anna = {\"Reading\", \"Swimming\", \"Gaming\", \"Cooking\"}\nben = {\"Gaming\", \"Football\", \"Cooking\", \"Music\"}\n\ncommon = anna & ben\nonly_anna = anna - ben\nprint(\"Common:\", sorted(common))\nprint(\"Only Anna:\", sorted(only_anna))\nprint(\"All together:\", len(anna | ben))\n\nhobby = input(\"Which hobby? \")\nif hobby in common:\n    print(f\"Both have {hobby}.\")\nelif hobby in anna:\n    print(f\"Only Anna has {hobby}.\")\nelif hobby in ben:\n    print(f\"Only Ben has {hobby}.\")\nelse:\n    print(f\"Nobody has {hobby}.\")",
    "erklaerung": "`&`, `-` and `|` each answer one of the three questions in a single expression. For the classification the order matters: “both” has to be checked first, because a shared hobby is also contained in `anna` and would otherwise appear as “only Anna”."
   }
  },
  "zusatzaufgabe": {
   "titel": "Counting duplicates",
   "text": "How many entries in the list are **duplicates**? Tip: compare `len(list)` with `len(set(list))`.",
   "start": {
    "py": "names = [\"Ada\", \"Ben\", \"Ada\", \"Cem\", \"Ben\", \"Ada\"]\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "numbers = [3, 1, 3, 2, 1]\nprint(len(set(numbers)))",
    "optionen": [
     "`5`",
     "`3`",
     "`2`",
     "`[1, 2, 3]`"
    ],
    "erklaerung": "The set contains every value only once: {1, 2, 3} – so 3 elements."
   },
   {
    "frage": "Which operator returns the elements that appear in **both** sets?",
    "optionen": [
     "`|`",
     "`&`",
     "`-`",
     "`+`"
    ],
    "erklaerung": "`&` is the intersection. `|` unites, `-` forms the difference. `+` doesn’t exist for sets."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this program crash?",
    "code": "visited = {}\nvisited.add(\"Paris\")",
    "optionen": [
     "`add` doesn’t exist",
     "`{}` is an empty dictionary, not a set",
     "Cities aren’t allowed in sets",
     "`print` is missing"
    ],
    "erklaerung": "Empty curly braces create a dictionary. You create an empty set with `set()`."
   },
   {
    "frage": "Why should you sort a set with `sorted()` before printing it if the order matters?",
    "muster": "Sets have no fixed order. So `print(my_set)` can show the elements in any order, which can even change between program runs. `sorted()` returns a sorted list – the output is then always the same, easy to read and reliably checkable for tests."
   },
   {
    "art": "Practice",
    "frage": "Turn the list `words` into a set called `unique` (without duplicates).",
    "erklaerung": "`set()` converts a list into a set and removes all duplicates in the process.",
    "tipp": "The function has the same name as the data type.",
    "muster": "unique = set(words)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Sets contain every value only once and have no order.",
    "`set(list)` removes duplicates; empty set: `set()`.",
    "`&` intersection, `|` union, `-` difference.",
    "Use `sorted()` for a reliable output."
   ],
   "begriffe": [
    {
     "begriff": "Set",
     "erklaerung": "A collection without duplicates and without order."
    },
    {
     "begriff": "Intersection",
     "erklaerung": "Elements that are in both sets (`&`)."
    },
    {
     "begriff": "Union",
     "erklaerung": "All elements from both sets (`|`)."
    },
    {
     "begriff": "Difference",
     "erklaerung": "Elements of the first that aren’t in the second (`-`)."
    },
    {
     "begriff": "Venn diagram",
     "erklaerung": "A picture of overlapping circles for sets."
    }
   ],
   "wiederholen": [
    "Working out all three operations for two sets."
   ],
   "bonus": "Use `^` (symmetric difference) to find the hobbies that **exactly one** of the two has. Check your result by comparing it with `(anna - ben) | (ben - anna)`.",
   "vorschau": "In **Python 14** you work with **texts**: splitting, joining, converting and searching them."
  }
 },
 "py14": {
  "en": true,
  "warum": "A large part of all data is text: form input, file names, chat messages, CSV lines. Cleaning up input (spaces at the edges, upper and lower case) prevents many bugs – for example `\"Anna \"` and `\"anna\"` counting as two different people.",
  "bezug": "Texts behave similarly to the lists from Python 9: they have a length, an index and `in`. With `split()` a text even turns directly into a list.",
  "erklaerung": [
   {
    "titel": "Cleaning and converting",
    "text": "- `text.strip()` – removes spaces and line breaks at the **beginning and end**\n- `text.lower()` / `text.upper()` – everything lower / upper case\n- `text.replace(\"old\", \"new\")` – replaces all occurrences\n\nAll these methods **return a new text**. The original stays unchanged – like tuples, texts are immutable. That’s why you often write `text = text.strip()`.",
    "code": "raw = \"  Hello world  \"\nclean = raw.strip()\nprint(clean.upper())\nprint(clean.replace(\"world\", \"Python\"))",
    "achtung": "`text.upper()` on its own, without an assignment or `print`, changes nothing – the result is lost."
   },
   {
    "titel": "Splitting and joining",
    "text": "- `text.split()` – splits at spaces and returns a **list** of words\n- `text.split(\",\")` – splits at a particular character\n- `\"-\".join(list)` – joins a list of texts with a connecting character",
    "code": "sentence = \"I learn Python\"\nwords = sentence.split()\nprint(words)            # ['I', 'learn', 'Python']\nprint(len(words))       # 3\nprint(\"_\".join(words))  # I_learn_Python",
    "analogie": "`split()` is like a pair of **scissors** that cuts a sentence at every gap. `join()` is the **glue** that sticks the snippets back together – with a character of your choice in between."
   },
   {
    "titel": "Searching regardless of upper and lower case",
    "text": "`\"python\" in text` distinguishes between upper and lower case. If you compare `\"python\" in text.lower()` instead, you also find “Python” and “PYTHON”. You need this pattern all the time, for example in search fields."
   }
  ],
  "andersErklaert": "Imagine a text as a **string of letter beads**:\n\n- `strip()` cuts off loose threads at both ends.\n- `upper()` turns all beads into capital letters – on a **new** string, the old one stays where it is.\n- `split()` cuts the string wherever there is a space bead and puts the pieces into a box (list).\n- `join()` threads the pieces back together, with a bead of your choice in between.",
  "beispiele": [
   {
    "titel": "Cleaning up and evaluating an input",
    "labor": {
     "py": "user_input = input(\"Your sentence: \")\nsentence = user_input.strip()\nwords = sentence.split()\nprint(\"Words:\", len(words))\nprint(\"First word:\", words[0])\nprint(\"Lower:\", sentence.lower())\nprint(\"With underscores:\", \"_\".join(words))"
    },
    "code": "user_input = input(\"Your sentence: \")\nsentence = user_input.strip()\nwords = sentence.split()\nprint(\"Words:\", len(words))\nprint(\"First word:\", words[0])\nprint(\"Lower:\", sentence.lower())\nprint(\"With underscores:\", \"_\".join(words))",
    "zeilen": {
     "2": "`strip()` removes spaces at the edges – important for input. The result is stored in a new variable.",
     "3": "`split()` returns a list of the words. Several spaces in a row don’t matter.",
     "4": "The number of words is simply the length of the list.",
     "7": "`join()` is called on the **connecting character**, not on the list."
    },
    "variante": {
     "titel": "Variant: result forgotten",
     "code": "user_input = input(\"Your sentence: \")\nuser_input.strip()\nwords = user_input.split()\nprint(\"Words:\", len(words))\nprint(\"First word:\", words[0])\nprint(\"Lower:\", user_input.lower())\nprint(\"With underscores:\", \"_\".join(words))",
     "erklaerung": "In line 2 `strip()` is called, but the result isn’t stored. `user_input` keeps the spaces at the edges – you can see them at `Lower:`. Texts never change “by themselves”."
    },
    "fehler": [
     {
      "titel": "join called on the list",
      "code": "words = [\"a\", \"b\"]\nprint(words.join(\"-\"))",
      "erklaerung": "`join` is a method of **texts**: `\"-\".join(words)`. On a list: `AttributeError: 'list' object has no attribute 'join'`."
     },
     {
      "titel": "Trying to change a text",
      "code": "word = \"house\"\nword[0] = \"m\"",
      "erklaerung": "Texts are immutable: `TypeError`. Build a new text instead: `word = \"m\" + word[1:]` or `word.replace(\"h\", \"m\")`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The text analyser",
   "text": "Write a program that reads in a sentence and analyses it. The input may have spaces at the edges – they should be ignored.\n\nOutput for `  I really like Python  `:\n\n- `Words: 4`\n- `First word: I`\n- `Upper: I REALLY LIKE PYTHON`\n- `Joined: I-really-like-Python`\n- `Contains Python: True` – no matter whether “Python”, “python” or “PYTHON” was written.",
   "anforderungen": [
    "The input is cleaned with `strip()`.",
    "Words with `split()`, joining with `\"-\".join(...)`.",
    "Capitals with `upper()`.",
    "The Python check ignores upper and lower case (`lower()` plus `in`)."
   ],
   "erlaubt": [
    "`strip()`, `split()`, `join()`, `upper()`, `lower()`, `in`",
    "`len()`, index, `input()`, `print()`"
   ],
   "start": {
    "py": "text = input(\"Your sentence: \")\n\n# Clean the text and print the five lines\n"
   },
   "checks": [
    {
     "label": "Uses `strip()`"
    },
    {
     "label": "Uses `\"-\".join(...)`"
    },
    {
     "label": "Output `Words: 4`"
    },
    {
     "label": "Output `First word: I`"
    },
    {
     "label": "Output `Upper: I REALLY LIKE PYTHON` (without spaces at the edges)"
    },
    {
     "label": "Output `Joined: I-really-like-Python`"
    },
    {
     "label": "`Contains Python: True`"
    },
    {
     "label": "With `PYTHON is fun`: `Contains Python: True` (case doesn’t matter)"
    },
    {
     "label": "With `Hello world`: 2 words and `Contains Python: False`"
    }
   ],
   "hilfen": [
    "Clean the text **once** at the start and afterwards only work with the cleaned version. For the word tasks you need a list – which method turns a text into a list?",
    "`text = text.strip()`, then `words = text.split()`. Count: `len(words)`, first word: `words[0]`, capitals: `text.upper()`, joined: `\"-\".join(words)`, Python check: `\"python\" in text.lower()`.",
    {
     "text": "Skeleton:",
     "code": "text = text.___()\nwords = text.___()\nprint(\"Words:\", ___(words))\nprint(\"First word:\", words[___])\nprint(\"Upper:\", text.___())\nprint(\"Joined:\", \"___\".join(___))\nprint(\"Contains Python:\", \"python\" in text.___())"
    },
    {
     "text": "A comparable program – **creating file names**:",
     "code": "title = input(\"Title: \").strip()\nparts = title.lower().split()\nfile_name = \"_\".join(parts) + \".txt\"\nprint(\"File name:\", file_name)\nprint(\"Contains draft:\", \"draft\" in title.lower())",
     "erklaerung": "First clean up, then lower-case and split, then join with underscores. The check for a word compares in lower case so that the spelling doesn’t matter."
    }
   ],
   "loesung": {
    "py": "text = input(\"Your sentence: \")\ntext = text.strip()\nwords = text.split()\n\nprint(\"Words:\", len(words))\nprint(\"First word:\", words[0])\nprint(\"Upper:\", text.upper())\nprint(\"Joined:\", \"-\".join(words))\nprint(\"Contains Python:\", \"python\" in text.lower())",
    "erklaerung": "`strip()` returns a new text without spaces at the edges, which is assigned to the variable again. `split()` turns it into a list of words. `\"-\".join(...)` is called on the connecting character. For the search the text is compared in lower case – so the spelling doesn’t matter."
   }
  },
  "zusatzaufgabe": {
   "titel": "Splitting a CSV line",
   "text": "Split the line at the commas, remove the spaces around every part and print name, age and city separately.",
   "start": {
    "py": "line = \"Ada , 17 , Hamburg\"\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "t = \"a,b,,c\"\nprint(len(t.split(\",\")))",
    "optionen": [
     "`3`",
     "`4`",
     "`5`",
     "`7`"
    ],
    "erklaerung": "Between the two commas there is an empty text. `split(\",\")` returns `['a', 'b', '', 'c']` – four parts."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "name = \"  anna  \"\nname.strip()\nprint(f\"[{name}]\")",
    "optionen": [
     "`[anna]`",
     "`[  anna  ]`",
     "`[Anna]`",
     "Error"
    ],
    "erklaerung": "`strip()` returns a **new** text, which isn’t stored here. `name` stays unchanged. Correct would be `name = name.strip()`."
   },
   {
    "frage": "How do you join the list `[\"2026\", \"10\", \"29\"]` into `2026-10-29`?",
    "optionen": [
     "`[\"2026\", \"10\", \"29\"].join(\"-\")`",
     "`\"-\".join([\"2026\", \"10\", \"29\"])`",
     "`\"-\".split([\"2026\", \"10\", \"29\"])`",
     "`\"2026\" + \"10\" + \"29\"`"
    ],
    "erklaerung": "`join` is called on the connecting character and is given the list."
   },
   {
    "frage": "Why should you process user input such as email addresses with `strip()` and `lower()` before comparing them?",
    "muster": "Because people accidentally type spaces or write things differently: `\" Anna@Mail.com\"` and `\"anna@mail.com\"` mean the same address. Without cleaning up, the program would treat them as different – for example someone could register twice or not find their account. `strip()` removes the spaces at the edges, `lower()` makes the comparison independent of the spelling."
   },
   {
    "art": "Practice",
    "frage": "Split the text in the variable `sentence` into a list of words called `words`.",
    "erklaerung": "Without an argument, `split()` splits at spaces and ignores multiple spaces.",
    "tipp": "The method is called split.",
    "muster": "words = sentence.split()"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Text methods return new texts – always store or print the result.",
    "`split()` splits into a list, `\"x\".join(list)` puts it back together.",
    "`strip()`, `lower()`, `upper()`, `replace()` clean up and convert.",
    "Search regardless of spelling: `\"word\" in text.lower()`."
   ],
   "begriffe": [
    {
     "begriff": "split()",
     "erklaerung": "Splits a text into a list."
    },
    {
     "begriff": "join()",
     "erklaerung": "Joins a list of texts with a separator."
    },
    {
     "begriff": "strip()",
     "erklaerung": "Removes spaces at the beginning and end."
    },
    {
     "begriff": "lower() / upper()",
     "erklaerung": "Converts to lower or upper case."
    },
    {
     "begriff": "replace()",
     "erklaerung": "Replaces parts of a text."
    },
    {
     "begriff": "Normalising",
     "erklaerung": "Making input uniform before comparing it."
    }
   ],
   "wiederholen": [
    "Explaining why `text.strip()` on its own does nothing."
   ],
   "bonus": "Write a **palindrome checker**: is a word the same forwards and backwards (e.g. “Level”, “Anna”)? Ignore upper and lower case. Tip: `word[::-1]` reverses a text – find out why.",
   "vorschau": "In **Python 15** you learn **list comprehensions**: creating lists from other lists in a single, readable line – including filtering."
  }
 },
 "py15": {
  "en": true,
  "warum": "List comprehensions are typical of Python: you find them in almost every project and in almost all AI-generated code. If you can read them, you understand other people’s code much faster – and write shorter, clearer programs yourself.",
  "bezug": "You already know the pattern from Python 10: empty list, loop, `append`. A list comprehension writes exactly that in one line. And `split()` from Python 14 provides the starting list.",
  "erklaerung": [
   {
    "titel": "From the loop pattern to the comprehension",
    "text": "These two variants do exactly the same thing:",
    "code": "# with a loop\ndoubled = []\nfor x in [1, 2, 3]:\n    doubled.append(x * 2)\n\n# as a list comprehension\ndoubled = [x * 2 for x in [1, 2, 3]]",
    "analogie": "Read a comprehension like a sentence: “Give me `x * 2` **for every** `x` **in** the list.”"
   },
   {
    "titel": "Filtering with if",
    "text": "With an `if` at the end, only the elements for which the condition is true go into the new list:\n\n`[x for x in points if x >= 50]` – “Give me every `x` from `points`, **but only if** `x >= 50`.”\n\nConverting and filtering can be combined: `[x * 2 for x in numbers if x > 0]`."
   },
   {
    "titel": "Converting input into numbers",
    "text": "A very common use: reading a line with several numbers and converting it into a list of `int`.",
    "code": "numbers = [int(t) for t in input(\"Numbers: \").split()]",
    "achtung": "Comprehensions are meant for **simple** conversions. If it gets long or nested, a normal loop is often more readable – readability comes before brevity."
   }
  ],
  "andersErklaert": "Imagine a **conveyor belt in a factory**:\n\n- On the left, raw parts arrive (`for x in list`).\n- In the middle there is a machine that changes every part (`x * 2`).\n- Before it there is an inspection that only lets suitable parts through (`if x >= 50`).\n- On the right, everything ends up in a new box – the new list.\n\nThe list comprehension describes the whole conveyor belt in one line: `[machine for part in box if inspection]`.",
  "beispiele": [
   {
    "titel": "Converting and filtering",
    "code": "prices = [4.99, 12.50, 0.99, 25.00]\nwith_tax = [round(p * 1.19, 2) for p in prices]\ncheap = [p for p in prices if p < 5]\nnames = [\"ada\", \"ben\", \"cem\"]\nupper = [n.upper() for n in names]\nprint(with_tax)\nprint(cheap)\nprint(upper)",
    "zeilen": {
     "2": "**Converting**: every price is multiplied by 1.19 and rounded to 2 places.",
     "3": "**Filtering**: only prices below 5 go into the new list: `[4.99, 0.99]`.",
     "5": "Works with everything, including the text methods from Python 14: `['ADA', 'BEN', 'CEM']`."
    },
    "variante": {
     "titel": "Variant: the same with loops",
     "code": "prices = [4.99, 12.50, 0.99, 25.00]\nwith_tax = []\nfor p in prices:\n    with_tax.append(round(p * 1.19, 2))\ncheap = []\nfor p in prices:\n    if p < 5:\n        cheap.append(p)\nnames = [\"ada\", \"ben\", \"cem\"]\nupper = []\nfor n in names:\n    upper.append(n.upper())\nprint(with_tax)\nprint(cheap)\nprint(upper)",
     "erklaerung": "The same result, but 15 lines instead of 8. The comparison shows: every comprehension replaces the pattern “empty list + loop + append”."
    },
    "fehler": [
     {
      "titel": "Order swapped",
      "code": "cheap = [for p in prices if p < 5 p]",
      "erklaerung": "What should go into the list comes **first**: `[p for p in prices if p < 5]`. Otherwise: `SyntaxError`."
     },
     {
      "titel": "Round instead of square brackets",
      "code": "squares = (x * x for x in range(5))\nprint(squares[0])",
      "erklaerung": "Round brackets create a *generator*, not a list – it has no index: `TypeError`. Use square brackets for a list."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The exam evaluation",
   "text": "Read in a line of scores (separated by spaces) and evaluate them with list comprehensions.\n\nOutput for `45 82 67 91 38 74`:\n\n- `Passed: [82, 67, 91, 74]` – all values from 50\n- `With bonus: [50, 87, 72, 96, 43, 79]` – every value plus 5\n- `Pass rate: 67%` – the share of passed scores, rounded to whole per cent",
   "anforderungen": [
    "The input is converted into a list of `int` with a comprehension.",
    "`passed` and `with_bonus` are each created with **one** list comprehension.",
    "The pass rate is calculated from `len(passed)` and `len(points)` and rounded with `round()`."
   ],
   "erlaubt": [
    "List comprehensions with and without `if`",
    "`input()`, `split()`, `int()`, `len()`, `round()`"
   ],
   "start": {
    "py": "# 1. Read in the points and convert them into a list of numbers\n\n# 2. Create passed and with_bonus\n\n# 3. Print the results\n"
   },
   "checks": [
    {
     "label": "At least three list comprehensions (reading in, filtering, bonus)"
    },
    {
     "label": "One comprehension filters with `if`"
    },
    {
     "label": "`points` contains the input as numbers"
    },
    {
     "label": "Output `Passed: [82, 67, 91, 74]`"
    },
    {
     "label": "Output `With bonus: [50, 87, 72, 96, 43, 79]`"
    },
    {
     "label": "Output `Pass rate: 67%`"
    },
    {
     "label": "Second test run with edge case 50: `Passed: [50, 100]`, `Pass rate: 50%`"
    }
   ],
   "hilfen": [
    "Put every list into a sentence: “Every number from the input as int”, “every value, but only if it is at least 50”, “every value plus 5”. Every sentence becomes a comprehension.",
    "Reading in: `points = [int(t) for t in input(...).split()]`. Filtering: `[p for p in points if p >= 50]`. Bonus: `[p + 5 for p in points]`. Pass rate: `round(len(passed) / len(points) * 100)` and a `%` after it in the f-string.",
    {
     "text": "Skeleton:",
     "code": "points = [int(t) for t in input(\"Points: \").___()]\npassed = [p for p in points if p ___ 50]\nwith_bonus = [p ___ 5 for p in ___]\nrate = round(len(___) / len(___) * 100)\n\nprint(\"Passed:\", passed)\nprint(\"With bonus:\", with_bonus)\nprint(f\"Pass rate: {rate}%\")"
    },
    {
     "text": "A comparable program – **temperatures**:",
     "code": "values = [float(t) for t in input(\"Temperatures: \").split()]\nfrost = [v for v in values if v < 0]\nfahrenheit = [round(v * 1.8 + 32) for v in values]\nprint(\"Frost days:\", len(frost))\nprint(\"In Fahrenheit:\", fahrenheit)",
     "erklaerung": "First convert the input into numbers with a comprehension, then filter (`if v < 0`) and convert. Every new list is created in one line."
    }
   ],
   "loesung": {
    "py": "points = [int(t) for t in input(\"Points: \").split()]\npassed = [p for p in points if p >= 50]\nwith_bonus = [p + 5 for p in points]\nrate = round(len(passed) / len(points) * 100)\n\nprint(\"Passed:\", passed)\nprint(\"With bonus:\", with_bonus)\nprint(f\"Pass rate: {rate}%\")",
    "erklaerung": "Three comprehensions do three jobs: converting (text → int), filtering (only from 50 – `>=` includes the limit) and changing (+5). The pass rate is the share of passed values among all values. The second check with 50 and 49 makes sure the limit is set correctly."
   }
  },
  "zusatzaufgabe": {
   "titel": "Translating into a comprehension",
   "text": "Rewrite the loop in the starter code as a single list comprehension and check whether both give the same result.",
   "start": {
    "py": "words = [\"Sun\", \"Moon\", \"Earth\", \"Mars\"]\nshort = []\nfor w in words:\n    if len(w) <= 4:\n        short.append(w.lower())\nprint(short)\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "print([x * x for x in range(4)])",
    "optionen": [
     "`[1, 4, 9, 16]`",
     "`[0, 1, 4, 9]`",
     "`[0, 2, 4, 6]`",
     "`16`"
    ],
    "erklaerung": "`range(4)` gives 0 to 3. Their squares: 0, 1, 4, 9."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "numbers = [3, -1, 7, 0, -5]\nprint([n for n in numbers if n > 0])",
    "optionen": [
     "`[3, 7]`",
     "`[3, 7, 0]`",
     "`[-1, -5]`",
     "`[True, False, True, False, False]`"
    ],
    "erklaerung": "Only values greater than 0 get through – not the 0 itself."
   },
   {
    "frage": "Which comprehension corresponds to “every word from `words` in capitals”?",
    "optionen": [
     "`[words.upper() for w in words]`",
     "`[w.upper() for w in words]`",
     "`[for w in words w.upper()]`",
     "`(w.upper() in words)`"
    ],
    "erklaerung": "What goes into the list comes first (`w.upper()`), then the loop (`for w in words`)."
   },
   {
    "frage": "When would you rather write a normal `for` loop instead of a list comprehension?",
    "muster": "When the logic contains more than a simple conversion or a simple filter – for example several conditions, intermediate steps, output or error handling. Then a comprehension quickly becomes confusing. Readability comes before brevity: code is read far more often than it is written."
   },
   {
    "art": "Practice",
    "frage": "Use a list comprehension to create the list `even` of all even numbers from 0 to 20 (from `range(21)`).",
    "erklaerung": "Even numbers have a remainder of 0 when divided by 2 – the `if` filters out exactly those. (Alternative: `list(range(0, 21, 2))`.)",
    "tipp": "Filter with if and the remainder operator %.",
    "muster": "even = [x for x in range(21) if x % 2 == 0]"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`[expression for x in list]` creates a new list in one line.",
    "An `if` at the end filters.",
    "Typical use: `[int(t) for t in text.split()]`.",
    "Readability comes before brevity – for complex logic, prefer a loop."
   ],
   "begriffe": [
    {
     "begriff": "List comprehension",
     "erklaerung": "A short way of creating a list from another one."
    },
    {
     "begriff": "Filtering",
     "erklaerung": "Only keeping elements that meet a condition."
    },
    {
     "begriff": "Transforming",
     "erklaerung": "Converting every element, e.g. `x * 2`."
    },
    {
     "begriff": "Readability",
     "erklaerung": "How quickly others (and you later) understand the code."
    }
   ],
   "wiederholen": [
    "Translating a loop with `append` into a comprehension – and back."
   ],
   "bonus": "There are also **dictionary comprehensions**: `{w: len(w) for w in words}` creates a dictionary of word and length. Use one to build a dictionary from a list of names that maps every name to its first letter.",
   "vorschau": "**Python 16** starts phase 3: **functions**. You bundle code into reusable building blocks. This lesson is planned in the learning path and will be worked out next."
  }
 }
});
