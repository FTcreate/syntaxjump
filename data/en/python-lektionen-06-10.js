/* Englische Fassung der Lektionen py 6–10 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "py06": {
  "en": true,
  "warum": "Real decisions hardly ever depend on just one condition: “of age **and** logged in”, “admin **or** owner”, “**not** blocked”. If you combine `and` and `or` confidently, you write rules that do exactly what is meant – and avoid security holes caused by conditions that are too loose.",
  "bezug": "In Python 5 every condition checked exactly one comparison. Now you combine several comparisons into one decision.",
  "erklaerung": [
   {
    "titel": "and, or, not",
    "text": "- `a and b` – true if **both** are true\n- `a or b` – true if **at least one** side is true\n- `not a` – reverses: `True` becomes `False` and vice versa",
    "code": "age = 16\nhas_ticket = True\nprint(age >= 16 and has_ticket)   # True\nprint(age >= 18 or has_ticket)    # True\nprint(not has_ticket)             # False",
    "analogie": "`and` is like a safe with **two** locks: both have to be open. `or` is like a room with **two** doors: one open door is enough."
   },
   {
    "titel": "Checking ranges",
    "text": "Whether a number lies between two limits can be written in a particularly readable way in Python as a **chain**: `0 <= points <= 100`. That means the same as `points >= 0 and points <= 100`.\n\nThe opposite – “outside the range” – is `points < 0 or points > 100`.",
    "code": "points = 105\nif 0 <= points <= 100:\n    print(\"valid\")\nelse:\n    print(\"invalid score\")"
   },
   {
    "titel": "Precedence and brackets",
    "text": "Python evaluates `not` first, then `and`, then `or`. So `a or b and c` means `a or (b and c)`. With mixed conditions, use **brackets** – that is unambiguous and immediately readable for others.",
    "achtung": "A common mistake: `if colour == \"red\" or \"blue\":` is **always** true, because `\"blue\"` on its own counts as true. Correct is `if colour == \"red\" or colour == \"blue\":` or shorter `if colour in (\"red\", \"blue\"):`."
   },
   {
    "titel": "True and false without a comparison",
    "text": "In a condition Python treats some values as “false”: `0`, `0.0`, the empty text `\"\"`, empty lists `[]` and `None`. Everything else counts as “true”. That’s why `if name:` works, for example – it checks whether the name is **not empty**. This is called *truthy* and *falsy*."
   }
  ],
  "andersErklaert": "Think of the rules at the **entrance to a concert**:\n\n- “Ticket **and** ID” – you need both (`and`).\n- “Cash **or** card” – one of the two is enough (`or`).\n- “**Not** on the blacklist” – the condition is reversed (`not`).\n\nAnd “between 16 and 99 years old” is like a door frame: whoever fits through is in – in Python `16 <= age <= 99`.",
  "beispiele": [
   {
    "titel": "Access check",
    "labor": {
     "py": "age = int(input(\"Age: \"))\nlogged_in = input(\"Logged in (yes/no)? \") == \"yes\"\nblocked = False\n\nif age >= 16 and logged_in and not blocked:\n    print(\"Access granted\")\nelif age < 16 or not logged_in:\n    print(\"Access denied\")"
    },
    "code": "age = int(input(\"Age: \"))\nlogged_in = input(\"Logged in (yes/no)? \") == \"yes\"\nblocked = False\n\nif age >= 16 and logged_in and not blocked:\n    print(\"Access granted\")\nelif age < 16 or not logged_in:\n    print(\"Access denied\")",
    "zeilen": {
     "2": "The comparison `== \"yes\"` gives `True` or `False` directly – so the variable `logged_in` is a truth value.",
     "5": "Three conditions with `and`: **all** of them must be true. `not blocked` is true as long as `blocked` is false.",
     "7": "`or`: one of the two conditions is enough for the refusal."
    },
    "variante": {
     "titel": "Variant: and and or swapped",
     "code": "age = int(input(\"Age: \"))\nlogged_in = input(\"Logged in (yes/no)? \") == \"yes\"\nblocked = False\n\nif age >= 16 or logged_in or not blocked:\n    print(\"Access granted\")\nelif age < 16 or not logged_in:\n    print(\"Access denied\")",
     "erklaerung": "With `or` **one** condition is now enough – and because `not blocked` is almost always true, practically everyone gets in. A single word turns an access control into an open door. Test both versions with `12` and `no`."
    },
    "fehler": [
     {
      "titel": "Comparison on one side only",
      "code": "if colour == \"red\" or \"blue\":\n    print(\"Favourite colour\")",
      "erklaerung": "`\"blue\"` on its own is a non-empty text and therefore always true. So the condition is **always** met. Correct: `colour == \"red\" or colour == \"blue\"`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The cinema entrance",
   "text": "A film is rated **12 and over**. Children **aged 6 and over** may go in accompanied by an adult. Write the entrance check.\n\nThe program first reads the age, then the answer to “Accompanied (yes/no)?” and prints exactly one of these texts:\n\n- `Admitted`\n- `Admitted with an adult`\n- `No entry`",
   "anforderungen": [
    "From 12 years: `Admitted` – whether accompanied or not.",
    "From 6 to 11 years **and** accompanied `yes`: `Admitted with an adult`.",
    "In all other cases: `No entry`.",
    "The combination is checked with `and`."
   ],
   "erlaubt": [
    "`input()`, `int()`",
    "`if`, `elif`, `else`",
    "`and`, `or`, `not`, comparisons"
   ],
   "start": {
    "py": "age = int(input(\"Age: \"))\naccompanied = input(\"Accompanied (yes/no)? \")\n\n# Decide about the entrance here\n"
   },
   "checks": [
    {
     "label": "Uses `and`"
    },
    {
     "label": "14 years, not accompanied → `Admitted`"
    },
    {
     "label": "Edge case 12 years → `Admitted`"
    },
    {
     "label": "8 years, accompanied → `Admitted with an adult`"
    },
    {
     "label": "Edge case 6 years, accompanied → `Admitted with an adult`"
    },
    {
     "label": "8 years, not accompanied → `No entry`"
    },
    {
     "label": "5 years, accompanied → `No entry`"
    }
   ],
   "hilfen": [
    "Go through the cases in your head: when does the age alone decide? When is an adult needed as well? And which case is left for “No entry”?",
    "First `if age >= 12:`. Then `elif` with two conditions that must both be true: `age >= 6 and accompanied == \"yes\"`. Everything else is caught by `else:`.",
    {
     "text": "Skeleton:",
     "code": "if age ___ 12:\n    print(\"Admitted\")\nelif age >= ___ ___ accompanied == \"___\":\n    print(\"Admitted with an adult\")\n___:\n    print(\"No entry\")"
    },
    {
     "text": "A comparable program – **open-air pool entry**:",
     "code": "age = int(input(\"Age: \"))\nswimmer = input(\"Swimming badge (yes/no)? \")\n\nif age >= 14:\n    print(\"Free access\")\nelif age >= 8 and swimmer == \"yes\":\n    print(\"Access to the swimmers’ pool\")\nelse:\n    print(\"Non-swimmers’ pool only\")",
     "erklaerung": "The first condition only checks the age. The second combines age and badge with `and` – both must be true. Whatever is left ends up in `else`."
    }
   ],
   "loesung": {
    "py": "age = int(input(\"Age: \"))\naccompanied = input(\"Accompanied (yes/no)? \")\n\nif age >= 12:\n    print(\"Admitted\")\nelif age >= 6 and accompanied == \"yes\":\n    print(\"Admitted with an adult\")\nelse:\n    print(\"No entry\")",
    "erklaerung": "From 12 the age alone decides. In the `elif` the age (at least 6) **and** the adult must be right – that’s why `and`. The upper limit 11 doesn’t need to be checked: anyone aged 12 or older was already caught by the first `if`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Truth table",
   "text": "Run the starter code and read the table. Then add two lines for `or` and note in which cases `and` and `or` give different results.",
   "start": {
    "py": "for a in (True, False):\n    for b in (True, False):\n        print(a, \"and\", b, \"=\", a and b)\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "x = 7\nprint(x > 5 and x < 10)\nprint(x < 5 or x > 10)",
    "optionen": [
     "`True` and `True`",
     "`True` and `False`",
     "`False` and `True`",
     "`False` and `False`"
    ],
    "erklaerung": "7 is greater than 5 **and** less than 10 → `True`. 7 is neither less than 5 nor greater than 10 → `False`."
   },
   {
    "art": "Find the bug",
    "frage": "This program prints “Favourite colour!” for **every** input. Why?",
    "code": "colour = input(\"Colour? \")\nif colour == \"red\" or \"blue\":\n    print(\"Favourite colour!\")",
    "optionen": [
     "`input()` doesn’t return a colour",
     "To the right of `or` there is only `\"blue\"` – a non-empty text is always true",
     "`or` only works with numbers",
     "`else` is missing"
    ],
    "erklaerung": "Each side of `or` is a condition of its own. `\"blue\"` on its own is *truthy*. Correct: `colour == \"red\" or colour == \"blue\"`."
   },
   {
    "frage": "Which condition checks whether `grade` lies **between 1 and 6** (both limits included)?",
    "optionen": [
     "`1 < grade < 6`",
     "`1 <= grade <= 6`",
     "`grade >= 1 or grade <= 6`",
     "`not 1 <= grade <= 6`"
    ],
    "erklaerung": "`<=` includes the limits. With `or` every number would be valid (every number is ≥ 1 or ≤ 6), and `not` would check exactly the opposite."
   },
   {
    "frage": "For a login the rule is: password correct AND account not blocked. A developer accidentally writes `or` instead of `and`. What would the consequences be?",
    "muster": "With `or`, **one** of the two conditions is enough. Then someone with a wrong password would get in as long as the account isn’t blocked – and a blocked account would still get in with the right password. A security check becomes an open door. Mistakes like this only show up if you deliberately test the “no” cases."
   },
   {
    "art": "Practice",
    "frage": "Write a condition that prints `invalid` if `number` is **less than 0 or greater than 100**.",
    "erklaerung": "Outside a range means: below the lower **or** above the upper limit. Alternatively: `if not 0 <= number <= 100:`.",
    "tipp": "Two comparisons, joined with or.",
    "muster": "if number < 0 or number > 100:\n    print(\"invalid\")"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`and`: both true · `or`: at least one true · `not`: reverse.",
    "Check ranges readably with `0 <= x <= 100`.",
    "Brackets for mixed conditions; each side of `or` is a condition of its own.",
    "Empty values and 0 count as false (*falsy*)."
   ],
   "begriffe": [
    {
     "begriff": "and",
     "erklaerung": "True if both conditions are true."
    },
    {
     "begriff": "or",
     "erklaerung": "True if at least one condition is true."
    },
    {
     "begriff": "not",
     "erklaerung": "Reverses a truth value."
    },
    {
     "begriff": "Chained comparisons",
     "erklaerung": "`a <= x <= b` checks a range."
    },
    {
     "begriff": "truthy / falsy",
     "erklaerung": "Values that count as true or false in conditions."
    }
   ],
   "wiederholen": [
    "Giving an everyday example each for `and` and `or`.",
    "Explaining the mistake `x == \"a\" or \"b\"`."
   ],
   "bonus": "Write a **leap year checker**: a year is a leap year if it is divisible by 4 but not by 100 – unless it is divisible by 400. Test with 2024 (yes), 1900 (no), 2000 (yes) and 2023 (no). Tip: you check divisibility with `%` from Python 3.",
   "vorschau": "In **Python 7** you meet your first loop: `while` repeats instructions as long as a condition holds – and you learn how to avoid endless loops."
  }
 },
 "py07": {
  "en": true,
  "warum": "Computers are powerful because they repeat things a thousand times without getting tired: until a goal is reached, until an input is valid, until the game is over. Loops are the tool for that – and endless loops are one of the most common reasons why programs “hang”.",
  "bezug": "`while` works like the `if` from Python 5 – with one difference: after the block, the condition is checked again.",
  "erklaerung": [
   {
    "titel": "How while works",
    "text": "1. Python checks the condition.\n2. If it is true, the indented block runs once.\n3. Back to step 1.\n4. If it is false, the program continues after the loop.\n\nIf the condition is already false at the start, the block runs **not even once**.",
    "code": "counter = 1\nwhile counter <= 3:\n    print(\"Round\", counter)\n    counter = counter + 1\nprint(\"Done\")",
    "codeTitel": "Output: Round 1 · Round 2 · Round 3 · Done",
    "analogie": "`while` is like climbing stairs: “**As long as** I’m not at the top, I take the next step.” With every step you get closer to the goal – that’s important, otherwise you climb forever."
   },
   {
    "titel": "Avoiding endless loops",
    "text": "A loop must change the variable its condition depends on. If `counter = counter + 1` is missing, `counter` always stays 1 – the condition is true forever.\n\nIn this lab the app stops a program after 10 seconds and reports “Time limit”. On your own computer you stop a hanging program with **Ctrl+C**.",
    "achtung": "For every `while` loop check: **What changes in each pass?** And does that make the condition reliably false at some point?"
   },
   {
    "titel": "break and continue",
    "text": "- `break` ends the loop **immediately**, even if the condition is still true.\n- `continue` skips the rest of the current pass and jumps to the next check.\n\nA common pattern is `while True:` with a `break` inside – for example to keep asking until an input fits.",
    "code": "while True:\n    answer = input(\"Continue? (yes/no) \")\n    if answer == \"no\":\n        break\n    print(\"Okay, let’s go on!\")\nprint(\"Bye\")"
   }
  ],
  "andersErklaert": "Imagine you are filling a **glass with water** – sip by sip from a bottle:\n\n“**As long as** the glass isn’t full: pour in a sip.”\n\n- The condition is “glass not full”.\n- The block is “pour in a sip”.\n- With every sip the level changes – that’s why it ends at some point.\n\nAn endless loop would be: “As long as the glass isn’t full: look at the glass.” You look and look – but it never gets any fuller.",
  "beispiele": [
   {
    "titel": "Countdown",
    "code": "start = 5\nwhile start > 0:\n    print(start)\n    start = start - 1\nprint(\"Go!\")",
    "zeilen": {
     "2": "As long as `start` is greater than 0, the block runs.",
     "4": "This is where the variable of the condition changes. Without this line it would be an endless loop.",
     "5": "Not indented: only runs after the loop – exactly once."
    },
    "variante": {
     "titel": "Variant: endless loop",
     "code": "start = 5\nwhile start > 0:\n    print(start)\nprint(\"Go!\")",
     "erklaerung": "The line `start = start - 1` is missing. `start` stays 5, the condition is always true – the program prints `5` endlessly. Try it in the lab: after 10 seconds the app stops and reports “Time limit”."
    },
    "fehler": [
     {
      "titel": "Counting the wrong way",
      "code": "counter = 1\nwhile counter <= 3:\n    print(counter)\n    counter = counter - 1",
      "erklaerung": "The counter gets smaller instead of bigger: 1, 0, -1, -2 … The condition `<= 3` stays true forever. That’s an endless loop too."
     }
    ]
   },
   {
    "titel": "Asking until the input fits",
    "labor": {
     "py": "number = int(input(\"Number from 1 to 10: \"))\nwhile number < 1 or number > 10:\n    print(\"That is not between 1 and 10.\")\n    number = int(input(\"Once more: \"))\nprint(\"Thanks, you chose\", number, \".\")"
    },
    "code": "number = int(input(\"Number from 1 to 10: \"))\nwhile number < 1 or number > 10:\n    print(\"That is not between 1 and 10.\")\n    number = int(input(\"Once more: \"))\nprint(\"Thanks, you chose\", number, \".\")",
    "zeilen": {
     "2": "The loop only runs if the input is **invalid** – `or` from Python 6.",
     "4": "New input: this is where the variable of the condition changes. In the lab, enter for example `15`, `0` and `7` as three lines."
    }
   }
  ],
  "aufgabe": {
   "titel": "The savings plan",
   "text": "You save the same amount every month. How many months does it take until you reach your savings goal?\n\nThe program first reads the **monthly saving rate**, then the **savings goal**. For every month it prints a line like `Month 3: 150 euros` and at the end `Months to goal: 4`.",
   "anforderungen": [
    "A `while` loop that runs as long as the balance is less than the goal.",
    "In every pass: increase the month by 1, add the saving rate to the balance, print the line `Month X: Y euros`.",
    "After the loop: `Months to goal: X`.",
    "If the goal is `0`, the loop doesn’t run at all and `Months to goal: 0` appears."
   ],
   "erlaubt": [
    "`input()`, `int()`",
    "`while`",
    "Variables, calculations, f-strings"
   ],
   "start": {
    "py": "rate = int(input(\"Saving rate per month: \"))\ngoal = int(input(\"Savings goal: \"))\n\nbalance = 0\nmonths = 0\n\n# Write the loop here\n"
   },
   "checks": [
    {
     "label": "Uses a `while` loop"
    },
    {
     "label": "With 50/200: line `Month 3: 150 euros`"
    },
    {
     "label": "With 50/200: `Months to goal: 4`"
    },
    {
     "label": "With 30/100 (goal is exceeded): 4 months"
    },
    {
     "label": "With 100/100 (reached exactly): 1 month"
    },
    {
     "label": "Edge case goal 0: 0 months"
    },
    {
     "label": "Edge case goal 0: no month line"
    }
   ],
   "hilfen": [
    "Put the condition into a sentence: “As long as the balance is still less than the goal, …” What happens in one month? And which line only comes **after** the loop?",
    "The condition is `while balance < goal:`. In the block: `months = months + 1`, `balance = balance + rate` and an output with an f-string. The final line is **not** indented.",
    {
     "text": "Skeleton:",
     "code": "while balance ___ goal:\n    months = months + ___\n    balance = ___ + rate\n    print(f\"Month {___}: {___} euros\")\n\nprint(f\"Months to goal: {___}\")"
    },
    {
     "text": "A comparable program – **plant growth**:",
     "code": "height = 5\ngoal = 30\nweeks = 0\nwhile height < goal:\n    weeks = weeks + 1\n    height = height + 7\n    print(f\"Week {weeks}: {height} cm\")\nprint(f\"Weeks until {goal} cm: {weeks}\")",
     "erklaerung": "The loop runs as long as the plant is smaller than the goal. In every pass it grows – so the condition becomes false at some point. The summary comes after the loop."
    }
   ],
   "loesung": {
    "py": "rate = int(input(\"Saving rate per month: \"))\ngoal = int(input(\"Savings goal: \"))\n\nbalance = 0\nmonths = 0\n\nwhile balance < goal:\n    months = months + 1\n    balance = balance + rate\n    print(f\"Month {months}: {balance} euros\")\n\nprint(f\"Months to goal: {months}\")",
    "erklaerung": "The loop runs as long as the goal hasn’t been reached. In every pass the balance grows – so the condition reliably becomes false at some point. With a goal of 0 the condition is already false at the start, the loop doesn’t run at all, and the output is correctly 0 months."
   }
  },
  "zusatzaufgabe": {
   "titel": "Loop step by step",
   "text": "On paper, draw a table with the columns `counter` and `total`. Go through the starter code pass by pass and fill in the values. Only then run it and compare.",
   "start": {
    "py": "counter = 1\ntotal = 0\nwhile counter <= 4:\n    total = total + counter\n    counter = counter + 1\nprint(total)"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How often is `Hello` printed?",
    "code": "i = 0\nwhile i < 3:\n    print(\"Hello\")\n    i = i + 1",
    "optionen": [
     "2 times",
     "3 times",
     "4 times",
     "Endlessly"
    ],
    "erklaerung": "`i` takes the values 0, 1, 2 – three passes. With `i = 3`, `i < 3` is false and the loop ends."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this program never stop?",
    "code": "n = 10\nwhile n > 0:\n    print(n)\nn = n - 1",
    "optionen": [
     "`n` is too big",
     "The last line isn’t indented and therefore doesn’t belong to the loop",
     "`print` mustn’t be inside a loop",
     "`>` should be `>=`"
    ],
    "erklaerung": "Only indented lines belong to the loop. `n = n - 1` would only run **after** the loop – which never ends because `n` doesn’t change inside it."
   },
   {
    "frage": "What does `break` do in a loop?",
    "optionen": [
     "It pauses the program",
     "It ends the loop immediately",
     "It only skips the current pass",
     "It restarts the loop"
    ],
    "erklaerung": "`break` leaves the loop immediately. Skipping the current pass would be `continue`."
   },
   {
    "frage": "When reading a `while` loop, how can you tell whether it will end at some point?",
    "muster": "I look at which variable is in the condition and search the indented block for the place where it changes. Then I check whether the change goes in the right direction – whether it makes the condition false at some point. If the change is missing, is outside the block or goes in the wrong direction, you get an endless loop. Alternatively, a loop ends via a reachable `break`."
   },
   {
    "art": "Practice",
    "frage": "Write a `while` loop that prints the numbers 1 to 5 (start value `i = 1`).",
    "erklaerung": "Start at 1, condition up to and including 5, output and increase in the indented block.",
    "tipp": "Start value, condition, output and increase – the last two indented.",
    "muster": "i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`while` repeats a block as long as the condition is true.",
    "The variable of the condition must change in the block – otherwise endless loop.",
    "`break` ends a loop immediately, `continue` skips a pass.",
    "Check edge cases: what happens if the condition is already false at the start?"
   ],
   "begriffe": [
    {
     "begriff": "Loop",
     "erklaerung": "A block that is run several times."
    },
    {
     "begriff": "while",
     "erklaerung": "A loop that runs as long as a condition is true."
    },
    {
     "begriff": "Endless loop",
     "erklaerung": "A loop whose condition never becomes false."
    },
    {
     "begriff": "break",
     "erklaerung": "Ends the loop immediately."
    },
    {
     "begriff": "continue",
     "erklaerung": "Jumps to the next pass."
    },
    {
     "begriff": "Counter variable",
     "erklaerung": "A variable that is counted up or down in every pass."
    }
   ],
   "wiederholen": [
    "Predicting how often someone else’s while loop runs."
   ],
   "bonus": "What happens in the savings plan with the saving rate `0`? Try it out. Then add a check before the loop that prints the message `With this saving rate you will never reach the goal.` for a saving rate of 0 or less and doesn’t start the loop at all.",
   "vorschau": "In **Python 8** you meet the second loop: `for` with `range()`. It’s ideal when you already know beforehand how often something should be repeated."
  }
 },
 "py08": {
  "en": true,
  "warum": "`for` loops are the most common loop in Python: for tables, lists, lines of a file, pixels of an image. They are shorter and safer than `while` because you don’t have to manage the counter variable yourself – endless loops are practically ruled out.",
  "bezug": "In Python 7 you repeated with `while` and a counter. `for` does the counting for you.",
  "erklaerung": [
   {
    "titel": "for with range()",
    "text": "`for i in range(5):` runs the block 5 times. The variable `i` takes the values **0, 1, 2, 3, 4** one after the other.\n\n`range()` comes in three forms:\n\n- `range(stop)` – from 0 up to **before** `stop`\n- `range(start, stop)` – from `start` up to **before** `stop`\n- `range(start, stop, step)` – with its own step size, also backwards: `range(10, 0, -1)`",
    "code": "for i in range(1, 4):\n    print(\"Round\", i)",
    "codeTitel": "Output: Round 1 · Round 2 · Round 3",
    "achtung": "The upper limit is **not** included. `range(1, 10)` ends at 9. For 1 to 10 you need `range(1, 11)`.",
    "analogie": "`range(1, 11)` is like a **list of start numbers** from 1 to 10. The `for` loop calls every number once – you don’t have to keep count."
   },
   {
    "titel": "Building sums",
    "text": "A very common pattern: create a variable with 0 before the loop, add every value to it in the loop, print the result after the loop.",
    "code": "total = 0\nfor number in range(1, 101):\n    total = total + number\nprint(total)   # 5050"
   },
   {
    "titel": "for or while?",
    "text": "- **`for`** if the number of passes is known beforehand: ten times, every number from 1 to 100, every element of a list (Python 9).\n- **`while`** if it depends on something that only turns out along the way: until the goal is reached, until the input is right."
   }
  ],
  "andersErklaert": "Imagine a **stamp** you use to stamp numbered tickets:\n\n`for number in range(1, 6):` means: “Take tickets 1, 2, 3, 4, 5 – and with each ticket do whatever is indented below.”\n\nYou don’t have to remember which ticket you’re at, and you can’t accidentally keep stamping forever: after ticket 5 it’s over. That’s the big advantage over `while`.",
  "beispiele": [
   {
    "titel": "range() in three variants",
    "code": "for i in range(4):\n    print(\"A\", i)\n\nfor i in range(2, 5):\n    print(\"B\", i)\n\nfor i in range(10, 0, -3):\n    print(\"C\", i)",
    "zeilen": {
     "1": "0, 1, 2, 3 – four passes, the 4 itself is not included.",
     "4": "From 2 up to before 5: 2, 3, 4.",
     "7": "Backwards in steps of three: 10, 7, 4, 1."
    },
    "variante": {
     "titel": "Variant: one number short",
     "code": "for i in range(4):\n    print(\"A\", i)\n\nfor i in range(2, 4):\n    print(\"B\", i)\n\nfor i in range(10, 0, -3):\n    print(\"C\", i)",
     "erklaerung": "With `range(2, 4)` the 4 is missing – exactly the “one too few” mistake that people make most often. Programmers call it an *off-by-one error*."
    },
    "fehler": [
     {
      "titel": "Colon forgotten",
      "code": "for i in range(5)\n    print(i)",
      "erklaerung": "Like `if` and `while`, `for` also needs a colon at the end of the line: `SyntaxError: expected ':'`."
     }
    ]
   },
   {
    "titel": "A small pattern",
    "code": "for row in range(1, 6):\n    print(\"*\" * row)",
    "zeilen": {
     "1": "Five passes with `row` = 1 to 5.",
     "2": "A text times a number repeats the text: `\"*\" * 3` is `***`. That’s how a staircase appears."
    }
   }
  ],
  "aufgabe": {
   "titel": "The times table",
   "text": "Write a program that reads in a number and prints its times table from 1 to 10 – one line per calculation, e.g. `3 x 7 = 21`. At the end it prints the **sum** of all ten results: `Sum: 385`.",
   "anforderungen": [
    "A `for` loop with `range()`.",
    "Exactly ten lines in the format `i x number = result`, from `1 x …` to `10 x …`.",
    "The sum is built in the loop and printed afterwards as `Sum: …`."
   ],
   "erlaubt": [
    "`input()`, `int()`",
    "`for`, `range()`",
    "Variables, calculations, f-strings"
   ],
   "start": {
    "py": "number = int(input(\"Number: \"))\ntotal = 0\n\n# Write the for loop here\n"
   },
   "checks": [
    {
     "label": "Uses `for` with `range()`"
    },
    {
     "label": "First line `1 x 7 = 7`"
    },
    {
     "label": "Last line `10 x 7 = 70` (the 10 is included)"
    },
    {
     "label": "No line with `0 x` or `11 x`"
    },
    {
     "label": "With 7: `Sum: 385`"
    },
    {
     "label": "With 3: `Sum: 165`"
    }
   ],
   "hilfen": [
    "Which numbers should the loop go through? Remember that `range()` doesn’t include the upper limit. And where does the sum have to go so that it is printed only once?",
    "`for i in range(1, 11):` goes through 1 to 10. In the block: `result = i * number`, output with an f-string, `total = total + result`. The line with the sum comes **after** the loop, not indented.",
    {
     "text": "Skeleton:",
     "code": "for i in range(___, ___):\n    result = ___ * ___\n    print(f\"{i} x {number} = {___}\")\n    total = total + ___\n\nprint(f\"Sum: {___}\")"
    },
    {
     "text": "A comparable program – **square numbers**:",
     "code": "n = int(input(\"Up to where? \"))\ntotal = 0\nfor k in range(1, n + 1):\n    square = k * k\n    print(f\"{k}² = {square}\")\n    total = total + square\nprint(f\"Sum of the squares: {total}\")",
     "erklaerung": "`range(1, n + 1)` includes `n`. In every pass it calculates, prints and adds up; the sum comes after the loop."
    }
   ],
   "loesung": {
    "py": "number = int(input(\"Number: \"))\ntotal = 0\n\nfor i in range(1, 11):\n    result = i * number\n    print(f\"{i} x {number} = {result}\")\n    total = total + result\n\nprint(f\"Sum: {total}\")",
    "erklaerung": "`range(1, 11)` gives 1 to 10 – the 11 is no longer included. Every pass calculates, prints and adds to the sum. Because the last line isn’t indented, the sum appears only once at the end."
   }
  },
  "zusatzaufgabe": {
   "titel": "What does range() give?",
   "text": "With `list(range(…))` you see all the numbers at once. Predict the output for every line in the starter code, then run it and compare."
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "Which numbers does this program print?",
    "code": "for i in range(2, 6):\n    print(i)",
    "optionen": [
     "2, 3, 4, 5, 6",
     "2, 3, 4, 5",
     "3, 4, 5",
     "2, 4, 6"
    ],
    "erklaerung": "Start 2, end **before** 6: 2, 3, 4, 5."
   },
   {
    "frage": "How do you print the numbers 10, 8, 6, 4, 2?",
    "optionen": [
     "`range(10, 2, -2)`",
     "`range(10, 0, -2)`",
     "`range(2, 10, 2)`",
     "`range(10, 1, 2)`"
    ],
    "erklaerung": "Backwards with step -2. The end 0 is not included, so it stops at 2. With end 2 the 2 would be missing."
   },
   {
    "art": "Find the bug",
    "frage": "The sum should be printed only once, but it appears ten times. Why?",
    "code": "total = 0\nfor i in range(1, 11):\n    total = total + i\n    print(\"Sum:\", total)",
    "optionen": [
     "`range` is wrong",
     "The `print` is indented and is therefore inside the loop",
     "`total` has to be 1",
     "`break` is missing"
    ],
    "erklaerung": "Indented lines belong to the loop and run in every pass. The output belongs after the loop – without indentation."
   },
   {
    "frage": "When do you use a `for` loop and when a `while` loop? Give an example for each.",
    "muster": "`for` when the number of passes is fixed beforehand – for example “print the numbers 1 to 10” or “do something with every element of a list”. `while` when it depends on a condition that only turns out while the program runs – for example “keep asking until the input is valid” or “save until the goal is reached”."
   },
   {
    "art": "Practice",
    "frage": "Write a `for` loop that prints the numbers **1 to 5**.",
    "erklaerung": "`range(1, 6)` – the 6 is no longer included, so it ends at 5.",
    "tipp": "The upper limit of range() is not included.",
    "muster": "for i in range(1, 6):\n    print(i)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`for i in range(…)` repeats a block a fixed number of times.",
    "`range(start, stop, step)` – the upper limit is not included.",
    "Sums: 0 before the loop, add in the loop, print afterwards.",
    "`for` for a fixed number, `while` for an open condition."
   ],
   "begriffe": [
    {
     "begriff": "for",
     "erklaerung": "A loop over a sequence of values."
    },
    {
     "begriff": "range()",
     "erklaerung": "Creates a sequence of numbers; the upper limit is not included."
    },
    {
     "begriff": "Step size",
     "erklaerung": "The third value of range(), can also be negative."
    },
    {
     "begriff": "Off-by-one error",
     "erklaerung": "One too many or one too few, usually at a limit."
    },
    {
     "begriff": "Accumulator",
     "erklaerung": "A variable in which a result is collected step by step (e.g. a sum)."
    }
   ],
   "wiederholen": [
    "Predicting `range()` with three values.",
    "Writing the sum pattern without a template."
   ],
   "bonus": "With **two nested** `for` loops, write the complete times table as a table (1 to 10 times 1 to 10). Tip: with `print(value, end=\" \")` the output stays on the same line; an empty `print()` starts a new line.",
   "vorschau": "In **Python 9** phase 2 begins: **lists**. With them you store many values under one name – and `for` goes through them element by element."
  }
 },
 "py09": {
  "en": true,
  "warum": "Almost every application manages collections: messages, products, tasks, high scores. Lists are the simplest and most important data structure in Python – and the principle “counting from 0” meets you in almost every programming language.",
  "bezug": "With `for` from Python 8 you went through sequences of numbers. Now you go through your own collections of values.",
  "erklaerung": [
   {
    "titel": "Creating a list",
    "text": "A list is written in **square brackets**, the values are separated by commas. It can contain any values – even mixed.",
    "code": "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\"]\npoints = [12, 7, 30]\nempty = []",
    "analogie": "A list is like a **shelf with numbered compartments**. Important: the first compartment has the number **0**."
   },
   {
    "titel": "Access by index",
    "text": "With `list[number]` you take out an element. The number is called the **index** and starts at **0**:\n\n- `planets[0]` → `\"Mercury\"`\n- `planets[2]` → `\"Earth\"`\n- `planets[-1]` → the **last** element, `\"Mars\"`\n- `planets[-2]` → the second to last\n\n`len(planets)` gives the number of elements – here 4. So the last valid index is `len(planets) - 1`, i.e. 3.",
    "achtung": "`planets[4]` doesn’t exist – the list only has the indices 0 to 3: `IndexError: list index out of range`."
   },
   {
    "titel": "Going through and searching lists",
    "text": "With `for element in list:` you get every element in turn – without any index.\n\nWith `value in list` you check whether a value is contained. The result is `True` or `False` – perfect for a condition.",
    "code": "for planet in planets:\n    print(\"Hello\", planet)\n\nif \"Earth\" in planets:\n    print(\"Our home is included.\")"
   }
  ],
  "andersErklaert": "Think of a **train with carriages**:\n\n- The list is the whole train.\n- Every carriage has a number – but the locomotive counts as carriage **0**.\n- `train[0]` is the first carriage, `train[-1]` the last, no matter how long the train is.\n- `len(train)` counts the carriages.\n- `for carriage in train:` is a conductor who walks through the whole train and visits every carriage once.\n- And anyone asking for carriage 12 when the train only has 8 gets an `IndexError`.",
  "beispiele": [
   {
    "titel": "Access, length, loop",
    "code": "colours = [\"red\", \"green\", \"blue\", \"yellow\"]\nprint(colours[0])\nprint(colours[-1])\nprint(len(colours))\nfor colour in colours:\n    print(\"-\", colour)\nprint(\"purple\" in colours)",
    "zeilen": {
     "1": "A list with four texts.",
     "2": "Index 0: the **first** element, `red`.",
     "3": "Index -1: the **last** element, `yellow`.",
     "4": "Number of elements: `4`.",
     "5": "The loop visits every element once; `colour` holds the current value each time.",
     "7": "`in` checks whether a value is contained: `False`."
    },
    "variante": {
     "titel": "Variant: index too big",
     "code": "colours = [\"red\", \"green\", \"blue\", \"yellow\"]\nprint(colours[0])\nprint(colours[4])\nprint(len(colours))\nfor colour in colours:\n    print(\"-\", colour)\nprint(\"purple\" in colours)",
     "erklaerung": "`colours[4]` doesn’t exist – four elements have the indices 0 to 3. Python stops in line 3 with an `IndexError`. The most common thinking error: “Four elements, so the fourth is at index 4.”"
    },
    "fehler": [
     {
      "titel": "Round instead of square brackets",
      "code": "planets = (\"Earth\", \"Mars\")\nplanets.append(\"Venus\")",
      "erklaerung": "Round brackets create a *tuple* (Python 11). Tuples can’t be changed: `AttributeError`. Lists need square brackets."
     }
    ]
   },
   {
    "titel": "Printing with numbers",
    "code": "shopping = [\"Bread\", \"Milk\", \"Apples\"]\nnumber = 1\nfor item in shopping:\n    print(f\"{number}. {item}\")\n    number = number + 1",
    "zeilen": {
     "2": "A separate counter variable for the numbering, starting at 1 – for people you count from 1.",
     "4": "Output: `1. Bread`, `2. Milk`, `3. Apples`.",
     "5": "After every element the number is increased."
    }
   }
  ],
  "aufgabe": {
   "titel": "The planet catalogue",
   "text": "The list `planets` is already prepared. Write a program that prints the following:\n\n1. `First: Mercury` – using the index\n2. `Last: Neptune` – with a **negative** index\n3. `Count: 8` – with `len()`\n4. all planets numbered: `1. Mercury` to `8. Neptune`\n5. Then it asks for a name and answers `Yes, Earth is a planet.` or `No, Pluto is not a planet.`",
   "anforderungen": [
    "First and last planet via indices, the last with `planets[-1]`.",
    "The count with `len(planets)` – not as a fixed number.",
    "The numbered list with a `for` loop.",
    "The check of the entered name with `in`."
   ],
   "erlaubt": [
    "Lists, index, negative indices",
    "`len()`, `in`, `for`",
    "`input()`, `if`/`else`, f-strings"
   ],
   "start": {
    "py": "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\", \"Jupiter\", \"Saturn\", \"Uranus\", \"Neptune\"]\n\n# Print First, Last, Count and the numbered list here\n\n# Then ask for a name and check whether it is in the list\n"
   },
   "checks": [
    {
     "label": "The last planet is taken with `planets[-1]`"
    },
    {
     "label": "The count is determined with `len(planets)`"
    },
    {
     "label": "A `for` loop over `planets`"
    },
    {
     "label": "Output `First: Mercury`"
    },
    {
     "label": "Output `Last: Neptune`"
    },
    {
     "label": "Output `Count: 8`"
    },
    {
     "label": "Numbered list from `1. Mercury` to `8. Neptune`"
    },
    {
     "label": "With `Earth`: `Yes, Earth is a planet.`"
    },
    {
     "label": "With `Pluto`: `No, Pluto is not a planet.`"
    }
   ],
   "hilfen": [
    "Tackle the five outputs one by one. Which need an index, which a function, which a loop and which a condition?",
    "First: `planets[0]`, last: `planets[-1]`, count: `len(planets)`. For the numbering, a counter variable `number = 1` before the loop and `number = number + 1` in the loop. For the check: `if name in planets:`.",
    {
     "text": "Skeleton:",
     "code": "print(\"First:\", planets[___])\nprint(\"Last:\", planets[___])\nprint(\"Count:\", ___(planets))\n\nnumber = 1\nfor planet in ___:\n    print(f\"{number}. {___}\")\n    number = ___ + 1\n\nname = input(\"Which planet? \")\nif name ___ planets:\n    print(f\"Yes, {name} is a planet.\")\nelse:\n    print(f\"No, {name} is not a planet.\")"
    },
    {
     "text": "A comparable program – a **playlist**:",
     "code": "songs = [\"Intro\", \"Sun Song\", \"Night Drive\", \"Outro\"]\nprint(\"First song:\", songs[0])\nprint(\"Last song:\", songs[-1])\nprint(\"Songs:\", len(songs))\nplace = 1\nfor song in songs:\n    print(f\"{place}. {song}\")\n    place = place + 1\nwish = input(\"Which song? \")\nif wish in songs:\n    print(\"Coming up next!\")\nelse:\n    print(\"Not in the playlist.\")",
     "erklaerung": "Index 0 and -1 take the first and last entry, `len()` counts. The loop numbers with its own counter variable, and `in` checks the input."
    }
   ],
   "loesung": {
    "py": "planets = [\"Mercury\", \"Venus\", \"Earth\", \"Mars\", \"Jupiter\", \"Saturn\", \"Uranus\", \"Neptune\"]\n\nprint(\"First:\", planets[0])\nprint(\"Last:\", planets[-1])\nprint(\"Count:\", len(planets))\n\nnumber = 1\nfor planet in planets:\n    print(f\"{number}. {planet}\")\n    number = number + 1\n\nname = input(\"Which planet? \")\nif name in planets:\n    print(f\"Yes, {name} is a planet.\")\nelse:\n    print(f\"No, {name} is not a planet.\")",
    "erklaerung": "`planets[-1]` works regardless of the length of the list – if a planet is added, the output is still right. The same goes for `len()`. The loop needs no index because `for` delivers the elements directly; the number for people is counted by a separate variable from 1."
   }
  },
  "zusatzaufgabe": {
   "titel": "Index training",
   "text": "For every line, predict **beforehand** what comes out. One line deliberately causes an error – which one, and why?",
   "start": {
    "py": "days = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\"]\nprint(days[1])\nprint(days[-2])\nprint(len(days))\nprint(days[len(days) - 1])\nprint(days[5])"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does `print(numbers[2])` print?",
    "code": "numbers = [10, 20, 30, 40]",
    "optionen": [
     "`20`",
     "`30`",
     "`40`",
     "`IndexError`"
    ],
    "erklaerung": "Counting starts at 0: index 0 is 10, index 1 is 20, index 2 is 30."
   },
   {
    "frage": "How do you get the **last** element of a list, no matter how long it is?",
    "optionen": [
     "`list[len(list)]`",
     "`list[-1]`",
     "`list[last]`",
     "`list[0]`"
    ],
    "erklaerung": "`list[-1]` is always the last element. `list[len(list)]` is one too big and gives an `IndexError`."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "animals = [\"Dog\", \"Cat\", \"Mouse\"]\nprint(\"cat\" in animals)",
    "optionen": [
     "`True`",
     "`False`",
     "`Cat`",
     "`1`"
    ],
    "erklaerung": "`in` compares exactly – including upper and lower case. `\"cat\"` is not the same as `\"Cat\"`."
   },
   {
    "frage": "Why is `print(\"Count:\", len(planets))` better than `print(\"Count: 8\")`?",
    "muster": "Because `len()` determines the count from the list every time. If the list changes – an element is added or removed – the output is automatically right. A typed-in 8 would then be wrong, and mistakes like that often go unnoticed for a long time. As people say: don’t “hard-code” values that follow from the data."
   },
   {
    "art": "Practice",
    "frage": "Create a list `colours` with the three texts `red`, `green` and `blue`.",
    "erklaerung": "Square brackets, values separated by commas, texts in quotation marks.",
    "tipp": "Square brackets and commas.",
    "muster": "colours = [\"red\", \"green\", \"blue\"]"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Lists are written in square brackets and store many values.",
    "The index starts at 0; `list[-1]` is the last element.",
    "`len()` gives the count, `in` checks whether a value is contained.",
    "`for element in list:` visits every element."
   ],
   "begriffe": [
    {
     "begriff": "List",
     "erklaerung": "An ordered collection of values in square brackets."
    },
    {
     "begriff": "Index",
     "erklaerung": "The position of an element, starting at 0."
    },
    {
     "begriff": "Negative index",
     "erklaerung": "Counts from the back: -1 is the last element."
    },
    {
     "begriff": "len()",
     "erklaerung": "The number of elements."
    },
    {
     "begriff": "in",
     "erklaerung": "Checks whether a value is contained."
    },
    {
     "begriff": "IndexError",
     "erklaerung": "Access to a position that doesn’t exist."
    }
   ],
   "wiederholen": [
    "Determining the last valid index of a list.",
    "Printing a list with numbers."
   ],
   "bonus": "Python can also do the numbering itself: `for number, planet in enumerate(planets, start=1):`. Rewrite the planet list with it. Also find out what `planets.index(\"Mars\")` returns.",
   "vorschau": "In **Python 10** you change lists: add elements, remove them, sort them – and cut out pieces with *slicing*."
  }
 },
 "py10": {
  "en": true,
  "warum": "Data is rarely fixed: new entries are added, old ones are removed, rankings are re-sorted. That’s exactly what happens in every to-do list, every shopping cart and every leaderboard – and the distinction “the list is changed” or “a new list is created” prevents many hard-to-find bugs.",
  "bezug": "In Python 9 you read lists. Now you write into them – and combine that with loops and `input()`.",
  "erklaerung": [
   {
    "titel": "Adding and removing",
    "text": "- `list.append(value)` – adds a value **at the end**\n- `list.insert(index, value)` – inserts at a particular position\n- `list.remove(value)` – removes the **first** element with this value\n- `list.pop()` – removes the **last** element and returns it; `list.pop(0)` the first\n\nThese commands are called **methods**: functions that belong to a value. You call them with a dot.",
    "code": "tasks = [\"Shopping\"]\ntasks.append(\"Studying\")\ntasks.insert(0, \"Getting up\")\ndone = tasks.pop(0)\nprint(tasks)   # ['Shopping', 'Studying']\nprint(done)    # Getting up",
    "analogie": "`append` is like joining a queue at the **back**, `insert` like **jumping the queue**, `pop(0)` like “Next, please!”."
   },
   {
    "titel": "Sorting: sort() or sorted()?",
    "text": "- `list.sort()` sorts the list **itself** – the original order is gone afterwards. Return value: `None`.\n- `sorted(list)` returns a **new**, sorted list. The original one stays unchanged.\n\nYou sort in descending order with `reverse=True`: `list.sort(reverse=True)`.",
    "achtung": "`numbers = numbers.sort()` is a classic mistake: `sort()` returns `None` – afterwards your list is gone and `numbers` is `None`."
   },
   {
    "titel": "Slicing: cutting out pieces",
    "text": "`list[start:stop]` returns a new list with the elements from `start` up to **before** `stop` – just like with `range()`.\n\n- `list[:3]` – the first three\n- `list[2:]` – from index 2 to the end\n- `list[-2:]` – the last two",
    "code": "numbers = [10, 20, 30, 40, 50]\nprint(numbers[:3])    # [10, 20, 30]\nprint(numbers[1:4])   # [20, 30, 40]\nprint(numbers[-2:])   # [40, 50]"
   },
   {
    "titel": "Calculating with lists",
    "text": "`sum(list)` adds up all numbers, `min()` and `max()` find the smallest and largest value. You calculate the average with `sum(list) / len(list)`."
   }
  ],
  "andersErklaert": "Imagine a **leaderboard on the wall** of a bowling alley:\n\n- A new result is **added at the bottom** (`append`).\n- Then the board is **re-sorted**, best at the top (`sort(reverse=True)`). Afterwards the board looks different – the old order is gone.\n- If you want to keep the old board, you take a photo of a **sorted copy** (`sorted()`).\n- The “top 3” are simply the top three lines (`[:3]`).",
  "beispiele": [
   {
    "titel": "A list grows and shrinks",
    "code": "basket = [\"Bread\", \"Milk\"]\nbasket.append(\"Cheese\")\nbasket.insert(1, \"Butter\")\nbasket.remove(\"Milk\")\nlast = basket.pop()\nprint(basket)\nprint(\"Removed:\", last)\nprint(\"Count:\", len(basket))",
    "zeilen": {
     "2": "`append`: at the end → `[\"Bread\", \"Milk\", \"Cheese\"]`.",
     "3": "`insert(1, …)`: at index 1 → `[\"Bread\", \"Butter\", \"Milk\", \"Cheese\"]`.",
     "4": "`remove`: removes the **value** `\"Milk\"`.",
     "5": "`pop()`: removes the last element (`\"Cheese\"`) and returns it.",
     "6": "Output: `['Bread', 'Butter']`."
    },
    "variante": {
     "titel": "Variant: removing a value that isn’t there",
     "code": "basket = [\"Bread\", \"Milk\"]\nbasket.append(\"Cheese\")\nbasket.insert(1, \"Butter\")\nbasket.remove(\"Eggs\")\nlast = basket.pop()\nprint(basket)\nprint(\"Removed:\", last)\nprint(\"Count:\", len(basket))",
     "erklaerung": "`remove(\"Eggs\")` fails with a `ValueError` because there are no eggs in the basket. Check beforehand: `if \"Eggs\" in basket: basket.remove(\"Eggs\")`."
    },
    "fehler": [
     {
      "titel": "Assigning the result of sort()",
      "code": "numbers = [3, 1, 2]\nnumbers = numbers.sort()\nprint(numbers)",
      "erklaerung": "`sort()` sorts the list itself and returns `None`. Output: `None` – the list is lost. Correct: just `numbers.sort()`, or `numbers = sorted(numbers)`."
     }
    ]
   },
   {
    "titel": "Collecting values with a loop",
    "labor": {
     "py": "temperatures = []\nfor day in range(3):\n    value = float(input(f\"Temperature day {day + 1}: \"))\n    temperatures.append(value)\nprint(\"All values:\", temperatures)\nprint(\"Highest:\", max(temperatures))\nprint(f\"Average: {sum(temperatures) / len(temperatures):.1f}\")"
    },
    "code": "temperatures = []\nfor day in range(3):\n    value = float(input(f\"Temperature day {day + 1}: \"))\n    temperatures.append(value)\nprint(\"All values:\", temperatures)\nprint(\"Highest:\", max(temperatures))\nprint(f\"Average: {sum(temperatures) / len(temperatures):.1f}\")",
    "zeilen": {
     "1": "An **empty** list as a container.",
     "3": "It asks three times – in the lab you enter three values as three lines, e.g. `12.5`, `14` and `9`.",
     "4": "Every value is added at the end.",
     "7": "Average = sum divided by count, with one decimal place."
    }
   }
  ],
  "aufgabe": {
   "titel": "The leaderboard",
   "text": "A game has five rounds. Read in the points of the five rounds, store them in the list `points` and then print:\n\n- `Top 3: [90, 85, 75]` – the three best results\n- `Best: 90`\n- `Average: 70.00` – with two decimal places",
   "anforderungen": [
    "An empty list `points` that is filled in a `for` loop with `append()` (five `input()` calls).",
    "The list is sorted in **descending** order (best first).",
    "The top 3 with **slicing**.",
    "The average with `sum()` and `len()`, formatted with `:.2f`."
   ],
   "erlaubt": [
    "`append()`, `sort()`, `sorted()`",
    "Slicing `[:3]`",
    "`sum()`, `len()`, `max()`",
    "`for`, `range()`, `input()`, f-strings"
   ],
   "start": {
    "py": "points = []\n\n# 1. Read in five results and add them to the list\n\n# 2. Sort in descending order\n\n# 3. Print Top 3, Best and Average\n"
   },
   "checks": [
    {
     "label": "The list is filled with `append()`"
    },
    {
     "label": "Top 3 with slicing `[:3]`"
    },
    {
     "label": "`points` contains all five values, sorted in descending order"
    },
    {
     "label": "Output `Top 3: [90, 85, 75]`"
    },
    {
     "label": "Output `Best: 90`"
    },
    {
     "label": "Output `Average: 70.00`"
    },
    {
     "label": "Second test run (1, 2, 3, 4, 6): Top 3 `[6, 4, 3]`, average `3.20`"
    }
   ],
   "hilfen": [
    "Three steps: collect, sort, evaluate. How often do you have to ask – and which loop fits when the number is fixed?",
    "Collect: `for round in range(5):` with `points.append(int(input(…)))`. Sort: `points.sort(reverse=True)`. Evaluate: `points[:3]`, `points[0]` and `sum(points) / len(points)` in an f-string with `:.2f`.",
    {
     "text": "Skeleton:",
     "code": "for round in range(___):\n    value = int(input(f\"Points round {round + 1}: \"))\n    points.___(value)\n\npoints.sort(reverse=___)\nprint(\"Top 3:\", points[___])\nprint(\"Best:\", points[___])\nprint(f\"Average: {___(points) / ___(points):.2f}\")"
    },
    {
     "text": "A comparable program – **running times** (smaller is better):",
     "code": "times = []\nfor run in range(4):\n    times.append(float(input(f\"Time run {run + 1}: \")))\ntimes.sort()\nprint(\"Best two:\", times[:2])\nprint(f\"Average: {sum(times) / len(times):.2f} s\")",
     "erklaerung": "Values are collected with `append` in a `for` loop. Because smaller times are better here, it sorts in **ascending** order – without `reverse`. Slicing gives the best two, `sum()/len()` the average."
    }
   ],
   "loesung": {
    "py": "points = []\n\nfor round in range(5):\n    value = int(input(f\"Points round {round + 1}: \"))\n    points.append(value)\n\npoints.sort(reverse=True)\nprint(\"Top 3:\", points[:3])\nprint(\"Best:\", points[0])\nprint(f\"Average: {sum(points) / len(points):.2f}\")",
    "erklaerung": "The loop collects five values in the list. `sort(reverse=True)` sorts the list itself in descending order – so the best value is at index 0 afterwards and the top 3 are simply `points[:3]`. `print()` automatically shows a list in square brackets. The average is sum divided by count, formatted to two places."
   }
  },
  "zusatzaufgabe": {
   "titel": "sort() or sorted()?",
   "text": "Run the starter code. Explain in a comment why `original` is unchanged after `sorted()`, but not after `sort()`.",
   "start": {
    "py": "original = [5, 2, 8, 1]\ncopy = sorted(original)\nprint(\"original:\", original)\nprint(\"copy:\", copy)\noriginal.sort()\nprint(\"original after sort():\", original)"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "items = [1, 2, 3]\nitems.append(4)\nitems.insert(0, 0)\nprint(items)",
    "optionen": [
     "`[1, 2, 3, 4, 0]`",
     "`[0, 1, 2, 3, 4]`",
     "`[0, 2, 3, 4]`",
     "`[4, 1, 2, 3, 0]`"
    ],
    "erklaerung": "`append(4)` adds at the back, `insert(0, 0)` inserts at the front (index 0)."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this program print `None`?",
    "code": "numbers = [3, 1, 2]\nnumbers = numbers.sort()\nprint(numbers)",
    "optionen": [
     "`sort()` only works with text",
     "`sort()` returns `None` – the assignment overwrites the list",
     "`reverse=True` is missing",
     "`print` can’t print lists"
    ],
    "erklaerung": "`sort()` changes the list itself and returns `None`. Either just write `numbers.sort()` or `numbers = sorted(numbers)`."
   },
   {
    "art": "Prediction",
    "frage": "What does `letters[1:3]` return?",
    "code": "letters = [\"a\", \"b\", \"c\", \"d\", \"e\"]",
    "optionen": [
     "`[\"a\", \"b\", \"c\"]`",
     "`[\"b\", \"c\"]`",
     "`[\"b\", \"c\", \"d\"]`",
     "`\"b\"`"
    ],
    "erklaerung": "From index 1 up to **before** index 3: `\"b\"` and `\"c\"`."
   },
   {
    "frage": "Explain the difference between `list.sort()` and `sorted(list)` with an example of your own. When would you use which?",
    "muster": "`list.sort()` sorts the existing list itself – the old order is gone afterwards, and the return value is `None`. `sorted(list)` creates a new sorted list and leaves the original one unchanged. I use `sort()` when I no longer need the original order (e.g. re-sorting a leaderboard). I use `sorted()` when I want to keep the original order (e.g. showing inputs in the order they were entered and additionally sorted)."
   },
   {
    "art": "Practice",
    "frage": "Add the number `42` to the list `numbers`.",
    "erklaerung": "Methods are called with a dot after the list name.",
    "tipp": "The method for adding is called append.",
    "muster": "numbers.append(42)"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`append`, `insert`, `remove`, `pop` change a list.",
    "`sort()` sorts the list itself (returns `None`), `sorted()` creates a new one.",
    "Slicing `list[start:stop]` – the end is not included.",
    "`sum()`, `len()`, `max()`, `min()` evaluate lists."
   ],
   "begriffe": [
    {
     "begriff": "Method",
     "erklaerung": "A function that belongs to a value, called with a dot: `list.append(…)`."
    },
    {
     "begriff": "append()",
     "erklaerung": "Adds an element at the end."
    },
    {
     "begriff": "pop()",
     "erklaerung": "Removes an element and returns it."
    },
    {
     "begriff": "sort() / sorted()",
     "erklaerung": "Sorts the list itself / returns a new sorted list."
    },
    {
     "begriff": "Slicing",
     "erklaerung": "A piece of a list with `[start:stop]`."
    },
    {
     "begriff": "None",
     "erklaerung": "The value “nothing” – e.g. the return value of `sort()`."
    }
   ],
   "wiederholen": [
    "Explaining the mistake `numbers = numbers.sort()`.",
    "Determining the top 3 of a list with slicing."
   ],
   "bonus": "Extend the leaderboard: after reading in, **duplicate** results should be removed before the top 3 are determined. Tip: before `append`, check whether the value is already `in points`. (In Python 13 you learn an even shorter way with `set()`.)",
   "vorschau": "In **Python 11** you meet **tuples** – lists that can’t be changed – and learn how to spread values elegantly across several variables."
  }
 }
});
