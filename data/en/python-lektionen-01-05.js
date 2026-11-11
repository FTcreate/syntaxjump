/* Englische Fassung der Lektionen py 1–5 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "py01": {
  "en": true,
  "warum": "Python is one of the most popular programming languages in the world: for automation, data analysis, artificial intelligence, web servers and games. And `print()` is your most important tool for seeing what your program is doing right now – later when debugging, too.",
  "bezug": "If you already know HTML: HTML describes what is on a page. Python is a real **programming language** – it runs commands, calculates and makes decisions.",
  "erklaerung": [
   {
    "titel": "What is a program?",
    "text": "A program is a list of **instructions** that the computer runs one after another. Python reads your file from the first to the last line and runs every line.\n\nIn the Python lab you click **▶ Run** for this (or press **Ctrl+Enter**). What your program prints appears on the right in the “Output” area.",
    "analogie": "A program is like a **recipe**: step 1, step 2, step 3. Swap the steps and you get a different result."
   },
   {
    "titel": "Printing with print()",
    "text": "`print()` is a **function**: a ready-made command that comes with Python. Whatever is inside the round brackets is printed.\n\n- **Text** (a *string*) goes in quotation marks: `print(\"Hello\")`. Single `'` or double `\"` quotation marks both work – as long as the start and end match.\n- **Numbers** go without quotation marks. Python calculates them: `print(7 * 6)` prints `42`.\n- You separate several values with a comma. Python then automatically puts a space between them: `print(\"Result:\", 42)`.",
    "code": "print(\"Hello, world!\")\nprint(7 * 6)\nprint(\"Result:\", 7 * 6)",
    "codeTitel": "Output: Hello, world! · 42 · Result: 42",
    "achtung": "`print(\"7 * 6\")` does **not** print 42, but the text `7 * 6`. Everything in quotation marks is simply text for Python – it isn’t calculated."
   },
   {
    "titel": "Comments",
    "text": "Everything after a hash `#` is a **comment**. Python ignores it completely. Comments are notes for people: what does this part do, and why?",
    "code": "# This program greets the world\nprint(\"Hello!\")  # also possible at the end of a line"
   },
   {
    "titel": "Upper and lower case",
    "text": "Python strictly distinguishes between upper and lower case letters. `print` works, `Print` or `PRINT` doesn’t – then Python reports a `NameError`: it doesn’t know this name."
   }
  ],
  "andersErklaert": "Think of Python as a very precise but literal **assistant**. You give them a note with tasks, one per line.\n\n- `print(\"Hello\")` means: “Say the word Hello out loud.”\n- `print(2 + 3)` means: “Calculate 2 plus 3 and say the result.”\n- `print(\"2 + 3\")` means: “Say the characters 2, plus, 3 out loud.” The assistant doesn’t calculate, because it’s in quotation marks – they just read it out.\n\nAnd if the note says `Print` instead of `print`, they say: “I don’t know this command.”",
  "beispiele": [
   {
    "titel": "The first program",
    "code": "# My first program\nprint(\"Hello, world!\")\nprint(\"I am learning Python.\")\nprint(7 * 6)\nprint(\"Result:\", 7 * 6)",
    "zeilen": {
     "1": "A **comment**. Python ignores this line.",
     "2": "`print()` prints the text in the quotation marks.",
     "4": "Without quotation marks Python calculates: output `42`.",
     "5": "Two values, separated by a comma. Python puts a space between them: `Result: 42`."
    },
    "variante": {
     "titel": "Variant: the calculation as text",
     "code": "# My first program\nprint(\"Hello, world!\")\nprint(\"I am learning Python.\")\nprint(\"7 * 6\")\nprint(\"Result:\", 7 * 6)",
     "erklaerung": "In line 4 the calculation is now in quotation marks. The output is `7 * 6` – Python only sees text and doesn’t calculate."
    },
    "fehler": [
     {
      "titel": "Quotation marks forgotten",
      "code": "print(Hello)",
      "erklaerung": "Without quotation marks Python thinks `Hello` is a name (a variable, lesson 2). It doesn’t exist: `NameError: name 'Hello' is not defined`."
     },
     {
      "titel": "Closing character missing",
      "code": "print(\"Hello)",
      "erklaerung": "The second quotation mark is missing. Python doesn’t know where the text ends: `SyntaxError: unterminated string literal`."
     },
     {
      "titel": "Capitalised",
      "code": "Print(\"Hello\")",
      "erklaerung": "Python distinguishes upper and lower case: `NameError: name 'Print' is not defined`."
     }
    ]
   },
   {
    "titel": "The order counts",
    "code": "print(\"1. Get up\")\nprint(\"2. Have breakfast\")\nprint(\"3. Learn Python\")",
    "zeilen": {
     "1": "This line runs first …",
     "3": "… and this one last. Swap two lines in the lab and watch the output."
    }
   }
  ],
  "aufgabe": {
   "titel": "Your business card",
   "text": "Write a program that prints a small business card. Start it with **▶ Run** and check the output before you click “Check solution”.",
   "anforderungen": [
    "At the very top there is a comment with `#` that describes what the program does.",
    "At least **three** `print()` calls.",
    "One line starts with `Name: ` followed by a (made-up) name.",
    "One line reads `Study hours per week: 10` – let Python calculate the 10, using `5 * 2`."
   ],
   "erlaubt": [
    "`print()`",
    "Texts in quotation marks, numbers, `*`",
    "Comments with `#`"
   ],
   "start": {
    "py": "# Write your business card here\n"
   },
   "checks": [
    {
     "label": "A comment with `#`"
    },
    {
     "label": "At least three `print()` calls"
    },
    {
     "label": "The output has at least three lines"
    },
    {
     "label": "One line starts with `Name: `"
    },
    {
     "label": "Output `Study hours per week: 10`",
     "tipp": "Watch the exact spelling and the colon."
    },
    {
     "label": "The 10 is calculated with `5 * 2`"
    }
   ],
   "hilfen": [
    "Every line of the business card is its own `print()` call. Think: which parts are text, and which part should Python calculate?",
    "Text goes in quotation marks, calculations don’t. You combine text and a result with a comma: `print(\"Text:\", 5 * 2)`. Write the comment in the first line with `#` in front.",
    {
     "text": "Fill in the gaps `___`:",
     "code": "# ___\nprint(\"Name: ___\")\nprint(\"___\")\nprint(\"Study hours per week:\", ___ * ___)"
    },
    {
     "text": "A comparable program – a **cinema ticket**:",
     "code": "# Prints a cinema ticket\nprint(\"Film: Outer Space\")\nprint(\"Screen 3, row 7\")\nprint(\"Price for 2 people:\", 2 * 9)",
     "erklaerung": "Every line is a `print()`. In the last line, text is combined with a calculation – the comma puts a space in between, and Python calculates `2 * 9` itself."
    }
   ],
   "loesung": {
    "py": "# My business card\nprint(\"Name: Alex\")\nprint(\"I am learning Python right now.\")\nprint(\"Study hours per week:\", 5 * 2)",
    "erklaerung": "The comment describes the program. Every line of the business card is a `print()`. In the last line Python first prints the text and then – separated by the comma – the calculated result of `5 * 2`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Text or calculation?",
   "text": "Load the starter code into the lab. For every line, predict **beforehand** what will be printed. Then run the program and compare."
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "optionen": [
     "`10`",
     "`2 * 5`",
     "An error message",
     "Nothing"
    ],
    "erklaerung": "Everything in quotation marks is text. Python prints the characters `2 * 5` without calculating."
   },
   {
    "art": "Find the bug",
    "frage": "Why does Python report an error here?",
    "code": "print(\"Hello world)",
    "optionen": [
     "`print` must be capitalised",
     "The closing quotation mark is missing",
     "There must be no space between Hello and world",
     "A comment is missing"
    ],
    "erklaerung": "Without the second quotation mark Python doesn’t know where the text ends: `SyntaxError`."
   },
   {
    "art": "Prediction",
    "frage": "What appears in the output?",
    "code": "print(\"Sum:\", 4 + 4)",
    "optionen": [
     "`Sum:8`",
     "`Sum: 8`",
     "`Sum: 4 + 4`",
     "`\"Sum:\", 8`"
    ],
    "erklaerung": "With several values separated by commas, `print()` automatically puts a space between them. `4 + 4` is calculated."
   },
   {
    "frage": "Explain in your own words what comments are good for if Python ignores them anyway.",
    "muster": "Comments are notes for **people** – for myself later or for others who read the code. They explain what a section does or why something was solved this way. Python ignores them, so they don’t change the program."
   },
   {
    "art": "Practice",
    "frage": "Write a line that prints the text `Hello, Python!`.",
    "erklaerung": "Text goes in quotation marks inside the round brackets of `print()`.",
    "tipp": "Watch the comma, the exclamation mark and both quotation marks.",
    "muster": "print(\"Hello, Python!\")"
   }
  ],
  "abschluss": {
   "gelernt": [
    "A program is run line by line from top to bottom.",
    "`print()` prints texts and results.",
    "Text goes in quotation marks, calculations don’t.",
    "Comments with `#` are notes for people."
   ],
   "begriffe": [
    {
     "begriff": "Program",
     "erklaerung": "A list of instructions that are run one after another."
    },
    {
     "begriff": "print()",
     "erklaerung": "A function that prints values."
    },
    {
     "begriff": "String",
     "erklaerung": "A sequence of characters, i.e. text in quotation marks."
    },
    {
     "begriff": "Comment",
     "erklaerung": "A note after `#`, ignored by Python."
    },
    {
     "begriff": "NameError",
     "erklaerung": "Python doesn’t know a name (typo, capitalisation)."
    },
    {
     "begriff": "SyntaxError",
     "erklaerung": "Python doesn’t understand the way something is written."
    }
   ],
   "wiederholen": [
    "Explaining the difference between `print(2 + 3)` and `print(\"2 + 3\")`."
   ],
   "bonus": "Use `print()` to print a small picture made of characters – for example a house or a rocket made of `/`, `\\`, `|` and `_`. Tip: a backslash `\\` has a special meaning in Python texts. Find out how to print it anyway (keyword “double backslash”).",
   "vorschau": "In **Python 2** you store values in **variables** and get to know the most important data types: whole numbers, decimal numbers, text and truth values."
  }
 },
 "py02": {
  "en": true,
  "warum": "Without variables a program couldn’t remember anything – no name, no score, no price. And the data type decides what is possible with a value: you can calculate with numbers, but not with text.",
  "bezug": "In Python 1 you wrote values directly into `print()`. Now you give them a name and can reuse them as often as you like.",
  "erklaerung": [
   {
    "titel": "A variable is a name for a value",
    "text": "You create a variable with `=`: the **name** on the left, the **value** on the right. After that you can use the name anywhere instead of the value.\n\nIn Python `=` does **not** mean “is equal to” but “gets the value”. So `points = points + 10` is not a contradiction: the variable gets its old value plus 10.",
    "code": "name = \"Alex\"\npoints = 20\npoints = points + 10\nprint(name, \"has\", points, \"points\")",
    "codeTitel": "Output: Alex has 30 points",
    "analogie": "A variable is like a **labelled box**: the label shows the name, the box holds the value. You can swap the contents – the label stays."
   },
   {
    "titel": "The four most important data types",
    "text": "- `int` (*integer*) – a whole number: `17`, `-3`, `0`\n- `float` – a decimal number, written **with a dot**: `1.78`, `3.0`\n- `str` (*string*) – text in quotation marks: `\"Alex\"`, `\"17\"`\n- `bool` (*boolean*) – a truth value: `True` or `False` (capitalised!)\n\nWith `type()` you ask Python for the type: `print(type(1.78))` prints `<class 'float'>`.",
    "achtung": "`\"17\"` and `17` are **not** the same: one is text, the other a number. `\"17\" + 1` causes a `TypeError`."
   },
   {
    "titel": "Good names",
    "text": "Rules (otherwise you get an error):\n\n- only letters, digits and the underscore `_`\n- must not start with a digit\n- no reserved words like `if`, `for` or `class`\n\nConventions (for readability): Python variables are written in lower case with underscores – this is called **snake_case**: `learns_python`, `number_of_planets`. And: names should say what’s inside. `age` is better than `a`."
   }
  ],
  "andersErklaert": "Picture a **fridge with labelled tins**:\n\n- One tin says `milk` (name), and inside there is `1.5` (the value, a decimal number).\n- Another says `shopping_done`, and inside there is a note with `True` or `False`.\n- When you write `milk = milk - 0.2`, you pour some out: the tin is still called `milk`, but the contents are now `1.3`.\n\nThe data type is the **kind** of contents. You can only put numbers into a calculation – not the note with the word “milk”.",
  "beispiele": [
   {
    "titel": "A profile made of variables",
    "code": "name = \"Mira\"\nage = 16\nheight = 1.68\nlearns_python = True\n\nprint(name, \"is\", age, \"years old.\")\nprint(\"Height:\", height, \"m\")\nprint(\"Learns Python:\", learns_python)\nprint(type(age), type(height), type(name), type(learns_python))",
    "zeilen": {
     "1": "The variable `name` of type `str` (text).",
     "2": "The variable `age` of type `int` (whole number).",
     "3": "The variable `height` of type `float`. Careful: a dot, not a comma!",
     "4": "The variable `learns_python` of type `bool`. `True` is capitalised.",
     "6": "Variables are used without quotation marks – Python inserts their value.",
     "9": "`type()` reveals the data type of every value."
    },
    "variante": {
     "titel": "Variant: changing a variable afterwards",
     "code": "name = \"Mira\"\nage = 16\nheight = 1.68\nlearns_python = True\nage = age + 1\n\nprint(name, \"is\", age, \"years old.\")\nprint(\"Height:\", height, \"m\")\nprint(\"Learns Python:\", learns_python)\nprint(type(age), type(height), type(name), type(learns_python))",
     "erklaerung": "Line 5 increases the age by 1. The output now shows 17 – the program always uses the **current** value of a variable."
    },
    "fehler": [
     {
      "titel": "Variable used before it is created",
      "code": "print(city)\ncity = \"Hamburg\"",
      "erklaerung": "Python works from top to bottom. In line 1 `city` doesn’t exist yet: `NameError`."
     },
     {
      "titel": "Comma instead of a dot",
      "code": "height = 1,68\nprint(height)",
      "erklaerung": "A comma doesn’t cause an error but something else: a *tuple* of `1` and `68` (Python 11). Output: `(1, 68)`. Always write decimal numbers with a dot."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "A profile with four data types",
   "text": "Create four variables with **exactly these names** and print them in at least two sentences. Also show the type of one variable with `type()`.",
   "anforderungen": [
    "`name` – a text",
    "`age` – a whole number",
    "`height` – a decimal number (with a dot)",
    "`learns_python` – the truth value `True`",
    "At least two `print()` calls that use the variables, and `type()` once"
   ],
   "erlaubt": [
    "Variables, `=`",
    "`print()`, `type()`",
    "Text, whole numbers, decimal numbers, `True`/`False`"
   ],
   "start": {
    "py": "# Create the four variables here\n\n# Then print them with print()\n"
   },
   "checks": [
    {
     "label": "`name` is a text"
    },
    {
     "label": "`age` is a whole number (`int`)"
    },
    {
     "label": "`height` is a decimal number (`float`)"
    },
    {
     "label": "`learns_python` is `True`"
    },
    {
     "label": "At least two `print()` calls"
    },
    {
     "label": "`type()` is used"
    }
   ],
   "hilfen": [
    "For every value think: is it a text, a whole number, a decimal number or a yes/no? That tells you how to write it.",
    "Text in quotation marks, whole numbers without a dot, decimal numbers with a dot (`1.75`), truth values capitalised (`True`). You create a variable with `name = value`. `type(height)` returns the type.",
    {
     "text": "Skeleton:",
     "code": "name = \"___\"\nage = ___\nheight = ___\nlearns_python = ___\n\nprint(name, \"is\", ___, \"years old.\")\nprint(\"Type of height:\", ___(height))"
    },
    {
     "text": "A comparable profile – for a **book**:",
     "code": "title = \"The Little Prince\"\npages = 112\nprice = 9.99\nread = False\n\nprint(title, \"has\", pages, \"pages and costs\", price, \"euros.\")\nprint(\"Type of price:\", type(price))",
     "erklaerung": "Four variables with four types: text, whole number, decimal number, truth value. The names say what’s inside and are written in snake_case."
    }
   ],
   "loesung": {
    "py": "name = \"Alex\"\nage = 17\nheight = 1.78\nlearns_python = True\n\nprint(name, \"is\", age, \"years old and\", height, \"m tall.\")\nprint(\"Learns Python:\", learns_python)\nprint(\"Type of height:\", type(height))",
    "erklaerung": "Every variable gets a value of the fitting type. In the `print()` calls the names are used without quotation marks so that Python inserts the values. `type(height)` shows `<class 'float'>`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Guessing types",
   "text": "For every line in the starter code, predict the type **beforehand**, then run the program. Which results surprised you?"
  },
  "quiz": [
   {
    "frage": "Which data type does `3.0` have?",
    "optionen": [
     "`int`",
     "`float`",
     "`str`",
     "`bool`"
    ],
    "erklaerung": "As soon as there is a dot in the number, it is a `float` – even if only a 0 follows the dot."
   },
   {
    "frage": "Which variable name is valid in Python and easy to read?",
    "optionen": [
     "`2nd_level`",
     "`number-of-points`",
     "`number_of_points`",
     "`class`"
    ],
    "erklaerung": "Names must not start with a digit, must not contain a hyphen (that would be a minus) and must not be reserved words like `class`. `number_of_points` is correct and in snake_case."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "optionen": [
     "`5`",
     "`7`",
     "`52`",
     "`70`"
    ],
    "erklaerung": "First `x` is 5, then 5 + 2 = 7, then 7 * 10 = 70. Every line works with the current value."
   },
   {
    "frage": "Why is `\"17\"` not the same as `17`? What happens if you mix them up?",
    "muster": "`\"17\"` is a **text** (`str`), `17` a **number** (`int`). You can calculate with numbers, but not directly with text. If you mix them up you get errors like `TypeError` for `\"17\" + 1` – or surprising results, such as `\"17\" + \"1\"` = `\"171\"`, because texts are joined together."
   },
   {
    "art": "Practice",
    "frage": "Create a variable `city` with the text `Berlin`.",
    "erklaerung": "Name on the left, value on the right, text in quotation marks.",
    "tipp": "Variable = value – and text needs quotation marks.",
    "muster": "city = \"Berlin\""
   }
  ],
  "abschluss": {
   "gelernt": [
    "Variables store values under a name; `=` means “gets the value”.",
    "The types `int`, `float`, `str` and `bool` – and `type()` to check.",
    "Decimal numbers with a dot, `True`/`False` capitalised.",
    "Good names in snake_case say what’s inside."
   ],
   "begriffe": [
    {
     "begriff": "Variable",
     "erklaerung": "A name for a stored value."
    },
    {
     "begriff": "int",
     "erklaerung": "A whole number."
    },
    {
     "begriff": "float",
     "erklaerung": "A decimal number (with a dot)."
    },
    {
     "begriff": "str",
     "erklaerung": "Text in quotation marks."
    },
    {
     "begriff": "bool",
     "erklaerung": "A truth value: `True` or `False`."
    },
    {
     "begriff": "snake_case",
     "erklaerung": "A way of writing with lower-case letters and underscores."
    }
   ],
   "wiederholen": [
    "Determining the data type of five values.",
    "Explaining what `x = x + 1` does."
   ],
   "bonus": "Write a program that **swaps** two variables `a = 3` and `b = 8`, so that afterwards `a` is 8 and `b` is 3. Tip: you need a third helper variable – or you discover the elegant Python way with `a, b = b, a`.",
   "vorschau": "In **Python 3** you calculate with your variables – including floor division and remainder – and put the results neatly into sentences with **f-strings**."
  }
 },
 "py03": {
  "en": true,
  "warum": "Almost every program calculates: prices, points, times, amounts. And results have to be shown understandably – with two decimal places for money, without odd numbers like `12.499999999`.",
  "bezug": "In Python 2 you created variables. Now you calculate with them and print the results in a readable way.",
  "erklaerung": [
   {
    "titel": "The arithmetic operators",
    "text": "- `+` `-` `*` – plus, minus, times\n- `/` – divided by. The result is **always** a `float`: `10 / 2` gives `5.0`\n- `//` – floor division (rounded down): `16 // 3` gives `5`\n- `%` – remainder of the division (*modulo*): `16 % 3` gives `1`\n- `**` – to the power of: `2 ** 10` gives `1024`\n\nMultiplication before addition, brackets first: `2 + 3 * 4` is 14, `(2 + 3) * 4` is 20.",
    "analogie": "16 slices of pizza for 3 people: `16 // 3` = everyone gets 5 slices, `16 % 3` = 1 slice is left over."
   },
   {
    "titel": "f-strings: putting values into text",
    "text": "An **f-string** is a text with an `f` before the quotation mark. In curly braces `{}` Python inserts values and even calculations:\n\nWith `:.2f` after the value you specify: **2 decimal places** (*fixed*). Perfect for amounts of money.",
    "code": "price = 12.5\namount = 3\nprint(f\"{amount} pieces cost {price * amount} euros.\")\nprint(f\"Per piece: {price:.2f} euros\")",
    "codeTitel": "Output: 3 pieces cost 37.5 euros. · Per piece: 12.50 euros",
    "achtung": "Without the `f` in front, the curly braces are simply printed as text: `{price}` instead of `12.5`."
   },
   {
    "titel": "Odd numbers and round()",
    "text": "Computers store decimal numbers in binary, so in Python `0.1 + 0.2` gives `0.30000000000000004`. That isn’t a bug in your program, it’s normal. For display you round: with `round(value, 2)` or in an f-string with `:.2f`."
   }
  ],
  "andersErklaert": "Imagine a **fill-in-the-gap text**: “Each person pays ___ euros.” An f-string is exactly that: text with gaps `{}`. Python fills the gaps with whatever is in the braces – the value of a variable or the result of a calculation. `:.2f` is an instruction for the gap: “Write it with exactly two digits after the decimal point.”\n\nAnd `//` and `%`? That’s division like at primary school: “16 divided by 3 is 5, remainder 1.” `//` gives the 5, `%` gives the remainder 1.",
  "beispiele": [
   {
    "titel": "Calculating with all operators",
    "code": "a = 16\nb = 3\nprint(a + b, a - b, a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(2 ** 10)\nprint(f\"{a} divided by {b} is {a // b} remainder {a % b}\")",
    "zeilen": {
     "3": "Plus, minus, times: `19 13 48`.",
     "4": "Normal division gives a `float`: `5.333333333333333`.",
     "5": "Floor division: `5` – the remainder is cut off.",
     "6": "Remainder of the division: `1`.",
     "7": "Power: 2 to the power of 10 = `1024`.",
     "8": "f-string: values and calculations directly in the text."
    },
    "variante": {
     "titel": "Variant: without the f",
     "code": "a = 16\nb = 3\nprint(a + b, a - b, a * b)\nprint(a / b)\nprint(a // b)\nprint(a % b)\nprint(2 ** 10)\nprint(\"{a} divided by {b} is {a // b} remainder {a % b}\")",
     "erklaerung": "Without the `f`, Python prints the curly braces literally. A single letter makes the difference."
    },
    "fehler": [
     {
      "titel": "Joining text and a number with +",
      "code": "age = 17\nprint(\"Age: \" + age)",
      "erklaerung": "`+` can join texts or add numbers – but not mix the two: `TypeError: can only concatenate str (not \"int\") to str`. Solution: the f-string `f\"Age: {age}\"` or `str(age)`."
     }
    ]
   },
   {
    "titel": "Formatting amounts of money",
    "code": "total = 0.1 + 0.2\nprint(total)\nprint(round(total, 2))\nprint(f\"{total:.2f} euros\")",
    "zeilen": {
     "2": "Output: `0.30000000000000004` – a typical inaccuracy of decimal numbers.",
     "3": "`round(…, 2)` rounds to 2 places: `0.3`.",
     "4": "`:.2f` **always** shows exactly 2 places: `0.30 euros`."
    }
   }
  ],
  "aufgabe": {
   "titel": "The pizza calculator",
   "text": "Three friends order two pizzas for 37.50 euros in total. Every pizza has 8 slices. The values are already in the starter code. Calculate the price per person and how the slices are shared, and print both as a sentence.",
   "anforderungen": [
    "`per_person` – the price per person, **calculated** from `total_price` and `people`.",
    "`slices_per_person` – how many whole slices each person gets (floor division).",
    "`remainder` – how many slices are left over (modulo).",
    "Output exactly: `Each person pays 12.50 euros.` – with an f-string and two decimal places.",
    "A second line gives the slices per person and the remainder."
   ],
   "erlaubt": [
    "`+ - * / // % **`",
    "f-strings with `:.2f`",
    "`print()`"
   ],
   "start": {
    "py": "total_price = 37.5\npeople = 3\nslices = 16\n\n# Calculate per_person, slices_per_person and remainder here\n\n# Then print the results as sentences\n"
   },
   "checks": [
    {
     "label": "`per_person` is 12.5"
    },
    {
     "label": "`per_person` is calculated from `total_price` and `people`"
    },
    {
     "label": "`slices_per_person` is 5"
    },
    {
     "label": "`remainder` is 1"
    },
    {
     "label": "Output `Each person pays 12.50 euros.`"
    },
    {
     "label": "Two decimal places with `:.2f`"
    }
   ],
   "hilfen": [
    "Break the task down: first three calculations, then two outputs. Which operation do you need for “How much does everyone pay?”, which for “How many whole slices?” and which for “What is left over?”",
    "Price per person: `/`. Whole slices: `//`. Left over: `%`. Output with an f-string: `print(f\"Each person pays {per_person:.2f} euros.\")`.",
    {
     "text": "Skeleton:",
     "code": "per_person = total_price ___ people\nslices_per_person = slices ___ people\nremainder = slices ___ people\n\nprint(f\"Each person pays {per_person:___} euros.\")\nprint(f\"Each person gets {___} slices, {___} slice is left over.\")"
    },
    {
     "text": "A comparable calculator – **sharing sweets**:",
     "code": "gummy_bears = 50\nchildren = 4\nper_child = gummy_bears // children\nleft_over = gummy_bears % children\nprice = 2.99\nprint(f\"Every child gets {per_child} pieces, {left_over} are left over.\")\nprint(f\"The bag costs {price:.2f} euros.\")",
     "erklaerung": "Floor division and remainder split up the amount, the f-string puts the results into sentences, `:.2f` formats the price."
    }
   ],
   "loesung": {
    "py": "total_price = 37.5\npeople = 3\nslices = 16\n\nper_person = total_price / people\nslices_per_person = slices // people\nremainder = slices % people\n\nprint(f\"Each person pays {per_person:.2f} euros.\")\nprint(f\"Each person gets {slices_per_person} slices, {remainder} slice is left over.\")",
    "erklaerung": "`/` gives 12.5, `//` the 5 whole slices and `%` the remainder 1. In the f-string, `:.2f` makes 12.5 display as `12.50` – the way people expect amounts of money."
   }
  },
  "zusatzaufgabe": {
   "titel": "Converting seconds",
   "text": "Convert `seconds = 3725` into hours, minutes and seconds with `//` and `%` and print `1 h 2 min 5 s`. Tip: 1 hour has 3600 seconds.",
   "start": {
    "py": "seconds = 3725\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does `17 // 5` give?",
    "optionen": [
     "`3.4`",
     "`3`",
     "`2`",
     "`4`"
    ],
    "erklaerung": "`//` divides and rounds down: 17 / 5 = 3.4 → `3`."
   },
   {
    "art": "Prediction",
    "frage": "What does `17 % 5` give?",
    "optionen": [
     "`3`",
     "`2`",
     "`0.4`",
     "`85`"
    ],
    "erklaerung": "17 = 3 · 5 + **2**. `%` gives the remainder, so `2`."
   },
   {
    "art": "Prediction",
    "frage": "What does `print(10 / 2)` print?",
    "optionen": [
     "`5`",
     "`5.0`",
     "`5,0`",
     "`\"5\"`"
    ],
    "erklaerung": "Normal division with `/` **always** gives a `float` in Python – even if the result is a whole number."
   },
   {
    "art": "Find the bug",
    "frage": "Why does `{name}` appear instead of the name?",
    "code": "name = \"Sam\"\nprint(\"Hello {name}!\")",
    "optionen": [
     "The variable has the wrong name",
     "The `f` in front of the text is missing",
     "Curly braces only work with numbers",
     "`str()` is missing"
    ],
    "erklaerung": "Only f-strings (`f\"…\"`) insert values in `{}`. Without the `f` the braces are printed literally."
   },
   {
    "art": "Practice",
    "frage": "Use an f-string to print the variable `price` with **two decimal places** and the word `euros`.",
    "erklaerung": "`:.2f` after the variable name in the curly braces gives exactly two decimal places.",
    "tipp": "f before the quotation mark, then {price:.2f}.",
    "muster": "print(f\"{price:.2f} euros\")"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`/` always gives a float, `//` the whole number, `%` the remainder, `**` the power.",
    "f-strings insert values and calculations in `{}`.",
    "`:.2f` shows exactly two decimal places.",
    "Decimal numbers can be slightly inaccurate – round them for display."
   ],
   "begriffe": [
    {
     "begriff": "//",
     "erklaerung": "Floor division (rounded down)."
    },
    {
     "begriff": "% (modulo)",
     "erklaerung": "The remainder of a division."
    },
    {
     "begriff": "**",
     "erklaerung": "Power."
    },
    {
     "begriff": "f-string",
     "erklaerung": "Text with an `f` in front; values in `{}` are inserted."
    },
    {
     "begriff": ":.2f",
     "erklaerung": "Formatting with two decimal places."
    },
    {
     "begriff": "TypeError",
     "erklaerung": "Values don’t fit together, e.g. text + number."
    }
   ],
   "wiederholen": [
    "Explaining `//` and `%` with an example.",
    "Formatting an amount of money with an f-string."
   ],
   "bonus": "Use `%` to check whether a number is even: print the result of `number % 2` for `number = 14`. What comes out for even and for odd numbers? In Python 5 you use exactly this in a condition.",
   "vorschau": "In **Python 4** your program becomes interactive: with `input()` it asks for input – and you learn why input has to be turned into a number first."
  }
 },
 "py04": {
  "en": true,
  "warum": "Only input makes a program useful: it reacts to the person using it. And the difference between text and numbers is one of the most common sources of bugs of all – not only in Python, but also in forms on websites.",
  "bezug": "In Python 2 you learned that `\"17\"` and `17` are different types. That’s exactly what matters now.",
  "erklaerung": [
   {
    "titel": "input() asks for input",
    "text": "`input(\"Question\")` shows the question, waits for input and returns it. Usually you store it in a variable straight away:\n\n`name = input(\"What is your name? \")`\n\nIn this app’s Python lab you enter the input **in advance** in the “Inputs” box at the bottom right – **one line per `input()`**, in the order of the calls. In a real terminal you would type it live.",
    "analogie": "`input()` is like a **form field**: it asks something, and whatever the person writes into it ends up in a variable."
   },
   {
    "titel": "input() always returns text",
    "text": "Even if someone types `2000`: `input()` returns the text `\"2000\"`. You can’t calculate with it – `2026 - \"2000\"` causes a `TypeError`.\n\nThat’s why you convert:\n\n- `int(text)` – into a whole number\n- `float(text)` – into a decimal number\n- `str(number)` – back into text\n\nOften you write both in one line: `year = int(input(\"Year of birth? \"))`.",
    "code": "year_text = input(\"Year of birth? \")\nprint(type(year_text))\nyear = int(year_text)\nprint(2026 - year)",
    "achtung": "If someone enters letters, `int()` fails with a `ValueError`. You learn how to catch that in Python 20. Until then: choose the input in the lab so that it fits – and also deliberately enter something wrong once to see the error."
   }
  ],
  "andersErklaert": "Imagine you receive numbers by **text message**. Your phone shows “2000” – but that’s just a sequence of characters on the screen, not a number you calculate with. Only when you **type it** into a calculator (`int()`) can you calculate.\n\n`input()` is the text message, `int()` is typing it into the calculator.",
  "beispiele": [
   {
    "titel": "Asking for name and age",
    "labor": {
     "py": "name = input(\"What is your name? \")\nage = int(input(\"How old are you? \"))\nprint(f\"Hello {name}!\")\nprint(f\"In 10 years you will be {age + 10}.\")"
    },
    "code": "name = input(\"What is your name? \")\nage = int(input(\"How old are you? \"))\nprint(f\"Hello {name}!\")\nprint(f\"In 10 years you will be {age + 10}.\")",
    "zeilen": {
     "1": "Asks for the name. The input (text) ends up in `name`. In the lab: the first line in the “Inputs” box.",
     "2": "Asks for the age and **immediately** converts it into a number with `int()`. In the lab: the second line.",
     "4": "Because `age` is a number, Python can calculate `age + 10`."
    },
    "variante": {
     "titel": "Variant: without int()",
     "code": "name = input(\"What is your name? \")\nage = input(\"How old are you? \")\nprint(f\"Hello {name}!\")\nprint(f\"In 10 years you will be {age + 10}.\")",
     "erklaerung": "Without `int()`, `age` is a text. In line 4 Python tries to add text and a number: `TypeError`. Try it in the lab and read the error message."
    },
    "fehler": [
     {
      "titel": "Letters instead of a number",
      "code": "number = int(input(\"Number? \"))\n# Input: twelve",
      "erklaerung": "`int(\"twelve\")` doesn’t work: `ValueError: invalid literal for int() with base 10`. The input must consist of digits."
     },
     {
      "titel": "A decimal number with int()",
      "code": "price = int(input(\"Price? \"))\n# Input: 3.50",
      "erklaerung": "`int()` only accepts whole numbers. For `3.50` you need `float()`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The age calculator",
   "text": "Write a program that asks for the **name** and the **year of birth** and then prints how old the person will be in 2026.\n\nThe “Inputs” box already contains two example lines (`Sam` and `2000`). Change them and test your program with different years.",
   "anforderungen": [
    "Two `input()` calls: first the name, then the year of birth.",
    "The year of birth is converted into a number with `int()`.",
    "The age is calculated as `2026 - year of birth`.",
    "The output contains the name and the calculated age, e.g. `Hello Sam! In 2026 you will be 26 years old.`"
   ],
   "erlaubt": [
    "`input()`, `int()`",
    "Variables, calculations",
    "f-strings, `print()`"
   ],
   "start": {
    "py": "# Ask for name and year of birth and calculate the age in 2026\n"
   },
   "checks": [
    {
     "label": "Two `input()` calls"
    },
    {
     "label": "Conversion with `int()`"
    },
    {
     "label": "The entered name appears in the output"
    },
    {
     "label": "With year of birth 2000 the age is 26"
    },
    {
     "label": "With year of birth 1990 the age is 36"
    },
    {
     "label": "With year of birth 2010 the age is 16"
    }
   ],
   "hilfen": [
    "Your program has three steps: ask for two things, one calculation, one output. Which of the two values has to be a number for the calculation to work?",
    "Store the name directly: `name = input(\"…\")`. Convert the year: `year = int(input(\"…\"))`. Then `age = 2026 - year` and an output with an f-string.",
    {
     "text": "Skeleton:",
     "code": "name = ___(\"What is your name? \")\nyear = ___(input(\"In which year were you born? \"))\nage = ___ - year\nprint(f\"Hello {___}! In 2026 you will be {___} years old.\")"
    },
    {
     "text": "A comparable program – a **pocket money calculator**:",
     "code": "name = input(\"Name? \")\nper_week = float(input(\"Pocket money per week? \"))\nper_year = per_week * 52\nprint(f\"{name} gets {per_year:.2f} euros a year.\")",
     "erklaerung": "The name stays text, the amount becomes a number with `float()` because it can have decimal places. Then it calculates and prints with an f-string."
    }
   ],
   "loesung": {
    "py": "name = input(\"What is your name? \")\nyear = int(input(\"In which year were you born? \"))\nage = 2026 - year\nprint(f\"Hello {name}! In 2026 you will be {age} years old.\")",
    "erklaerung": "The name is stored as text. The year of birth immediately becomes a number with `int()`, otherwise `2026 - year` would be a `TypeError`. The check tests the program with three different inputs – that’s how you make sure it really calculates and doesn’t just print a fixed value."
   }
  },
  "zusatzaufgabe": {
   "titel": "Text plus text",
   "text": "Run the starter code with the inputs `5` and `5`. Why does `55` come out and not `10`? Repair the program so that it adds correctly.",
   "start": {
    "py": "a = input(\"First number? \")\nb = input(\"Second number? \")\nprint(a + b)"
   }
  },
  "quiz": [
   {
    "frage": "What type does the value returned by `input()` have?",
    "optionen": [
     "Always `int`",
     "Always `str`",
     "`int` or `str` depending on the input",
     "`bool`"
    ],
    "erklaerung": "`input()` **always** returns text (`str`) – even if only digits were entered."
   },
   {
    "art": "Prediction",
    "frage": "Inputs: `3` and `4`. What does the program print?",
    "optionen": [
     "`7`",
     "`34`",
     "`TypeError`",
     "`3 4`"
    ],
    "erklaerung": "Both values are text. `+` joins texts together: `\"3\" + \"4\"` = `\"34\"`."
   },
   {
    "art": "Find the bug",
    "frage": "With the input `2.5` the program crashes. Why?",
    "code": "amount = int(input(\"Amount? \"))",
    "optionen": [
     "`input()` doesn’t allow dots",
     "`int()` can’t convert decimal numbers – you need `float()` here",
     "A `print()` is missing",
     "The variable has the wrong name"
    ],
    "erklaerung": "`int(\"2.5\")` gives a `ValueError`. For input with decimal places you use `float()`."
   },
   {
    "frage": "Why does the check test the age calculator with three different years of birth instead of just one?",
    "muster": "With only one test case a program could look right by chance – for example if someone simply writes `print(\"26\")`. Several different inputs make sure that it really **calculates** and that the program works for every case. Automated tests in real projects work the same way."
   },
   {
    "art": "Practice",
    "frage": "Write two lines: read in a whole number and print double its value.",
    "erklaerung": "First convert the input into a number with `int()`, then calculate.",
    "tipp": "int(input(...)) and then a calculation with * 2 in print().",
    "muster": "number = int(input(\"Number? \"))\nprint(number * 2)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`input()` asks for input and always returns text.",
    "`int()` and `float()` turn text into numbers.",
    "Wrong input leads to a `ValueError`.",
    "Test programs with several inputs."
   ],
   "begriffe": [
    {
     "begriff": "input()",
     "erklaerung": "Asks for input and returns it as text."
    },
    {
     "begriff": "int()",
     "erklaerung": "Converts into a whole number."
    },
    {
     "begriff": "float()",
     "erklaerung": "Converts into a decimal number."
    },
    {
     "begriff": "str()",
     "erklaerung": "Converts into text."
    },
    {
     "begriff": "Type conversion",
     "erklaerung": "Turning a value into another data type."
    },
    {
     "begriff": "ValueError",
     "erklaerung": "A value has the wrong format, e.g. `int(\"abc\")`."
    }
   ],
   "wiederholen": [
    "Explaining why `\"5\" + \"5\"` gives `\"55\"`."
   ],
   "bonus": "Write a **unit converter**: it asks for a distance in kilometres (decimal numbers allowed) and prints it in metres and miles (1 mile = 1.609 km). Format the miles with two decimal places.",
   "vorschau": "In **Python 5** your program makes decisions: with `if`, `elif` and `else` it reacts differently to different input – and you learn why indentation matters so much in Python."
  }
 },
 "py05": {
  "en": true,
  "warum": "Decisions are the heart of every program: is the password right? Is there enough credit? Has the player won? And edge cases – exactly 50 points, exactly 0 euros – are the places where software most often has bugs.",
  "bezug": "With `input()` from Python 4 your program can now react **differently** to input.",
  "erklaerung": [
   {
    "titel": "Comparisons give True or False",
    "text": "- `==` equal (two equals signs! One is assignment)\n- `!=` not equal\n- `<` `>` less than, greater than\n- `<=` `>=` less than or equal, greater than or equal\n\nEvery comparison gives a `bool`: `print(5 > 3)` prints `True`.",
    "achtung": "`if points = 50:` is a `SyntaxError`. Comparing needs `==`."
   },
   {
    "titel": "if, elif, else",
    "text": "Python checks the conditions **from top to bottom** and runs only the **first** matching block. Then it jumps to the end.\n\n- `if` – the first condition\n- `elif` (*else if*) – any number of further conditions\n- `else` – everything that is left (without a condition)\n\nEvery condition is followed by a **colon** `:`.",
    "code": "temperature = 18\nif temperature >= 25:\n    print(\"Off to the pool!\")\nelif temperature >= 15:\n    print(\"Let’s go for a walk!\")\nelse:\n    print(\"Better stay inside.\")",
    "codeTitel": "Output: Let’s go for a walk!",
    "analogie": "Like a **railway switch**: the train checks track after track and takes the first one that fits. It never takes two tracks at once."
   },
   {
    "titel": "Indentation is required",
    "text": "In many languages curly braces mark which lines belong to a condition. In Python it’s the **indentation**: all lines that belong to the `if` are indented equally – usually **4 spaces**. The editor does this automatically after a `:`.\n\nWrong indentation leads to an `IndentationError` – or, worse, to a program that runs but does the wrong thing.",
    "code": "age = 15\nif age >= 18:\n    print(\"Adult\")\n    print(\"May vote\")\nprint(\"This line always runs\")"
   },
   {
    "titel": "The order of the conditions",
    "text": "Because only the first matching block runs, the **order** matters. Check from the strictest to the loosest condition: first `>= 90`, then `>= 75`, then `>= 50`. The other way round, `>= 50` would already apply for 95 points."
   }
  ],
  "andersErklaert": "Imagine a **bouncer with a list**:\n\n1. “Do you have a VIP wristband? → VIP area.” (`if`)\n2. “Otherwise: do you have a ticket? → Normal entrance.” (`elif`)\n3. “Otherwise: sorry, no.” (`else`)\n\nThey ask in order and stop at the first matching answer. Someone with a VIP wristband isn’t asked for a ticket as well.\n\nThe **indentation** shows what belongs to which answer: everything indented under “VIP area” only happens for VIPs.",
  "beispiele": [
   {
    "titel": "Even or odd?",
    "labor": {
     "py": "number = int(input(\"Enter a number: \"))\nif number % 2 == 0:\n    print(number, \"is even.\")\nelse:\n    print(number, \"is odd.\")\nprint(\"Done.\")"
    },
    "code": "number = int(input(\"Enter a number: \"))\nif number % 2 == 0:\n    print(number, \"is even.\")\nelse:\n    print(number, \"is odd.\")\nprint(\"Done.\")",
    "zeilen": {
     "2": "Condition: is the remainder of dividing by 2 equal to 0? Note `==` and the colon.",
     "3": "Indented: belongs to the `if`, only runs for even numbers.",
     "4": "`else` needs no condition – it catches everything else.",
     "6": "Not indented: always runs, no matter which branch was chosen."
    },
    "variante": {
     "titel": "Variant: wrong indentation",
     "code": "number = int(input(\"Enter a number: \"))\nif number % 2 == 0:\n    print(number, \"is even.\")\nelse:\n    print(number, \"is odd.\")\n    print(\"Done.\")",
     "erklaerung": "The last line is now indented and belongs to the `else`. “Done.” only appears for odd numbers now. Not an error – but different behaviour. You only find such bugs by testing with different inputs."
    },
    "fehler": [
     {
      "titel": "Colon forgotten",
      "code": "if number > 0\n    print(\"positive\")",
      "erklaerung": "Without `:` at the end of the condition Python reports `SyntaxError: expected ':'`."
     },
     {
      "titel": "Not indented",
      "code": "if number > 0:\nprint(\"positive\")",
      "erklaerung": "After the colon Python expects an indented block: `IndentationError: expected an indented block`."
     },
     {
      "titel": "= instead of ==",
      "code": "if number = 0:\n    print(\"zero\")",
      "erklaerung": "`=` assigns, `==` compares. In a condition `=` is a `SyntaxError`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The grade calculator",
   "text": "Write a program that reads in a score (0–100) and prints the matching grade:\n\n- from 90 points: `excellent`\n- from 75 points: `good`\n- from 50 points: `passed`\n- below that: `failed`\n\nTest your program with several inputs – especially with the **edge values** 90, 75, 50 and 49. Those are exactly what the app checks too.",
   "anforderungen": [
    "The score is read in with `input()` and converted into a number.",
    "A chain of `if`, `elif` and `else`.",
    "The output is exactly one of the four texts.",
    "The edge values count towards the better grade: 90 is `excellent`, 75 is `good`, 50 is `passed`."
   ],
   "erlaubt": [
    "`input()`, `int()`",
    "`if`, `elif`, `else`",
    "Comparison operators"
   ],
   "start": {
    "py": "points = int(input(\"Points: \"))\n\n# Print the matching grade depending on the score\n"
   },
   "checks": [
    {
     "label": "Uses `elif`"
    },
    {
     "label": "Uses `else`"
    },
    {
     "label": "95 points → `excellent`"
    },
    {
     "label": "Edge case 90 → `excellent`"
    },
    {
     "label": "Edge case 75 → `good`"
    },
    {
     "label": "Edge case 50 → `passed`"
    },
    {
     "label": "49 points → `failed`"
    }
   ],
   "erfolgExtra": "The check expects the grade on a line of its own. The question from `input()` is on the line before – that’s fine.",
   "hilfen": [
    "Draw a number line from 0 to 100 and mark the limits. In which order do you have to ask so that 95 points don’t get stuck at “from 50” already?",
    "Start with the highest limit: `if points >= 90:`, then `elif points >= 75:`, then `elif points >= 50:`, finally `else:`. Use `>=` so that the edge values count towards the better grade. Every output is indented below.",
    {
     "text": "Skeleton:",
     "code": "points = int(input(\"Points: \"))\n\nif points ___ 90:\n    print(\"excellent\")\n___ points >= ___:\n    print(\"good\")\nelif points >= ___:\n    print(\"___\")\n___:\n    print(\"failed\")"
    },
    {
     "text": "A comparable program – **ticket prices by age**:",
     "code": "age = int(input(\"Age: \"))\n\nif age >= 65:\n    print(\"Senior ticket\")\nelif age >= 18:\n    print(\"Standard ticket\")\nelif age >= 6:\n    print(\"Child ticket\")\nelse:\n    print(\"Free entry\")",
     "erklaerung": "From the highest limit to the lowest, each with `>=`. Python takes the first matching branch. Test it with 65, 18, 6 and 5 – those are the edge cases."
    }
   ],
   "loesung": {
    "py": "points = int(input(\"Points: \"))\n\nif points >= 90:\n    print(\"excellent\")\nelif points >= 75:\n    print(\"good\")\nelif points >= 50:\n    print(\"passed\")\nelse:\n    print(\"failed\")",
    "erklaerung": "The conditions go from the strictest to the loosest. Because Python stops at the first hit, `elif points >= 75` doesn’t also need to check `points < 90` – that is already clear at this point. `>=` makes the edge values count towards the better grade."
   }
  },
  "zusatzaufgabe": {
   "titel": "The wrong order",
   "text": "In the starter code the conditions are in the wrong order. Test with 95, 80 and 55: what happens? Explain why in a comment and repair the program.",
   "start": {
    "py": "points = int(input(\"Points: \"))\n\nif points >= 50:\n    print(\"passed\")\nelif points >= 75:\n    print(\"good\")\nelif points >= 90:\n    print(\"excellent\")\nelse:\n    print(\"failed\")"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "optionen": [
     "`A`",
     "`B`",
     "`A` and `B`",
     "`C`"
    ],
    "erklaerung": "Python takes the **first** matching branch. `x > 5` is true, so `A` is printed – `elif` isn’t checked at all any more."
   },
   {
    "art": "Find the bug",
    "frage": "Which line causes an error?",
    "code": "age = 20\nif age = 18:\n    print(\"exactly 18\")",
    "optionen": [
     "Line 1",
     "Line 2 – `=` instead of `==`",
     "Line 3",
     "None"
    ],
    "erklaerung": "Comparing needs `==`. A single `=` in a condition is a `SyntaxError`."
   },
   {
    "frage": "How does Python recognise which lines belong to an `if`?",
    "optionen": [
     "By curly braces",
     "By the indentation",
     "By a semicolon",
     "By blank lines"
    ],
    "erklaerung": "In Python the indentation forms the block. 4 spaces per level is usual."
   },
   {
    "frage": "What are edge cases, and why should you test a program with them in particular?",
    "muster": "Edge cases are inputs exactly at the transitions, e.g. 90, 75, 50 and 49 points. That’s where it is decided whether `>` or `>=` is right – a common mistake. A program can be right for 95 and 20 points and still be wrong for exactly 90. That’s why you deliberately test the limits and the values right next to them."
   },
   {
    "art": "Practice",
    "frage": "Write a condition: if `number` is greater than 0, print `positive`.",
    "erklaerung": "A condition with a colon, the instruction indented below.",
    "tipp": "A colon after the condition and indent the next line.",
    "muster": "if number > 0:\n    print(\"positive\")"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Comparisons (`==`, `!=`, `<`, `>`, `<=`, `>=`) give `True` or `False`.",
    "`if`/`elif`/`else`: only the first matching branch runs.",
    "Indentation forms the blocks in Python; after `:` you indent.",
    "Put conditions in a sensible order and test edge cases deliberately."
   ],
   "begriffe": [
    {
     "begriff": "if / elif / else",
     "erklaerung": "Branching: if / else if / otherwise."
    },
    {
     "begriff": "==",
     "erklaerung": "A comparison for equality (not assignment)."
    },
    {
     "begriff": "Block",
     "erklaerung": "Related lines indented equally far."
    },
    {
     "begriff": "IndentationError",
     "erklaerung": "The indentation is wrong."
    },
    {
     "begriff": "Edge case",
     "erklaerung": "Input exactly at a transition, e.g. 50 points."
    }
   ],
   "wiederholen": [
    "Justifying the order of an elif chain.",
    "Explaining what a colon means in Python."
   ],
   "bonus": "Extend the grade calculator: for input below 0 or above 100 it should print `invalid score`. Where in the chain must this check go? Tip: in Python 6 you learn `or`, which lets you do it in one line.",
   "vorschau": "In **Python 6** you combine conditions with `and`, `or` and `not` – and use them to check several conditions at once."
  }
 }
});
