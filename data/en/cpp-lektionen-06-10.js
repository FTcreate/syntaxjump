/* Englische Fassung der Lektionen cp 6–10 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "cp06": {
  "en": true,
  "warum": "Real rules almost always have several conditions: “discount for children **or** seniors”, “entry only with ID **and** ticket”. And for menus or weekdays, where a number selects one of many fixed cases, `switch` is clearer than a long `if` chain.",
  "bezug": "In C++ 5 you had one condition per `if`. Now you combine several – and with `switch` you learn a second way of making decisions.",
  "erklaerung": [
   {
    "titel": "&&, || and !",
    "text": "- `a && b` – **and**: both conditions must be true\n- `a || b` – **or**: at least one must be true\n- `!a` – **not**: reverses the condition",
    "code": "if (age >= 13 && age <= 19) {\n    std::cout << \"Teenager\" << std::endl;\n}\nif (day == 6 || day == 7) {\n    std::cout << \"Weekend\" << std::endl;\n}",
    "achtung": "`&&` binds more strongly than `||` – like multiplication before addition. As soon as you mix both, use brackets: `(a || b) && c`."
   },
   {
    "titel": "switch",
    "text": "`switch` compares **one** whole-number value with several fixed cases:",
    "code": "switch (day) {\n    case 1:\n        std::cout << \"Monday\" << std::endl;\n        break;\n    case 2:\n        std::cout << \"Tuesday\" << std::endl;\n        break;\n    default:\n        std::cout << \"unknown\" << std::endl;\n}",
    "analogie": "`switch` is like a **drinks machine**: you press a number and exactly the matching compartment opens. `default` is the “invalid selection” display."
   },
   {
    "titel": "Don’t forget break",
    "text": "Without `break` the program simply runs on into the **next** `case` (“fall through”). For day 1 it would then print “Monday” **and** “Tuesday”. That’s why every case ends with `break;`.\n\n`switch` only works with whole numbers and characters (`int`, `char`), not with texts or decimal numbers."
   }
  ],
  "andersErklaert": "Imagine a **cinema cashier**. Their rules:\n\n- “Children **and** pensioners pay less” – wait: nobody is a child and a pensioner at the same time! What’s meant is “children **or** pensioners” (`||`).\n- “On Tuesday **and** with a loyalty card there’s an extra discount” – here both things really have to be true (`&&`).\n\nAnd for the weekday they have a **board with seven slots**: they only look in the matching slot (`case`) and then stop searching (`break`).",
  "beispiele": [
   {
    "titel": "Free entry?",
    "labor": {
     "cpp": "#include <iostream>\n\nint main() {\n    int age = 0;\n    bool member = false;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << \"Member (1 = yes, 0 = no): \";\n    std::cin >> member;\n    if (age < 6 || (member && age >= 65)) {\n        std::cout << \"Free entry\" << std::endl;\n    } else {\n        std::cout << \"Please pay\" << std::endl;\n    }\n    return 0;\n}"
    },
    "code": "#include <iostream>\n\nint main() {\n    int age = 0;\n    bool member = false;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << \"Member (1 = yes, 0 = no): \";\n    std::cin >> member;\n    if (age < 6 || (member && age >= 65)) {\n        std::cout << \"Free entry\" << std::endl;\n    } else {\n        std::cout << \"Please pay\" << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "9": "`std::cin` reads a `bool` as `1` or `0`.",
     "10": "Free for small children **or** for members aged 65 and over. The bracket makes clear that `member` and `age >= 65` belong together.",
     "12": "`else` catches all other cases."
    },
    "variante": {
     "titel": "Variant: && instead of ||",
     "code": "#include <iostream>\n\nint main() {\n    int age = 0;\n    bool member = false;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << \"Member (1 = yes, 0 = no): \";\n    std::cin >> member;\n    if (age < 6 && (member && age >= 65)) {\n        std::cout << \"Free entry\" << std::endl;\n    } else {\n        std::cout << \"Please pay\" << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "Now someone would have to be under 6 **and** at least 65 at the same time – that’s impossible. Nobody gets in for free any more. The compiler reports nothing, because the condition is formally correct."
    },
    "fehler": [
     {
      "titel": "break forgotten",
      "code": "#include <iostream>\n\nint main() {\n    int choice = 1;\n    switch (choice) {\n        case 1:\n            std::cout << \"New game\" << std::endl;\n        case 2:\n            std::cout << \"Load game\" << std::endl;\n            break;\n    }\n    return 0;\n}",
      "erklaerung": "With `choice = 1` “New game” **and** “Load game” appear: without `break` the program runs on into the next case. Clang only warns about this with `-Wimplicit-fallthrough` if you ask it to – so watch out yourself."
     },
     {
      "titel": "switch with text",
      "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string colour = \"red\";\n    switch (colour) {\n        case \"red\":\n            std::cout << \"Stop\" << std::endl;\n            break;\n    }\n    return 0;\n}",
      "erklaerung": "`switch` only works with whole numbers and characters. For texts you need an `if`-`else if` chain with `==`. The compiler reports an error."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The cinema till",
   "text": "Write a program that reads the **age** and the **day of the week** (1 = Monday … 7 = Sunday).\n\n1. Use `switch` to print the name of the day: `Day: Tuesday`. For a number outside 1–7: `Day: unknown`.\n2. Calculate the price:\n- under 6 years: `0` euros\n- under 18 **or** 65 and over: `6` euros\n- everyone else: `10` euros\n- On **Tuesday** (cinema day) there is another `2` euros off every price above 0.\n\nOutput at the end: `Price: 4 euros`",
   "anforderungen": [
    "The name of the day is determined with `switch`, `case` and `break`; `default` for invalid days.",
    "The price rule uses `||` (young people or seniors).",
    "The Tuesday discount uses `&&` (Tuesday and a price above 0)."
   ],
   "erlaubt": [
    "`&&`, `||`, `!`",
    "`if`, `else if`, `else`",
    "`switch`, `case`, `break`, `default`"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int age = 0;\n    int day = 0;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << \"Day (1-7): \";\n    std::cin >> day;\n\n    // 1. Print the name of the day with switch\n\n    // 2. Calculate and print the price\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Uses `switch (day)`"
    },
    {
     "label": "Every case ends with `break`"
    },
    {
     "label": "`default` for invalid days"
    },
    {
     "label": "Uses `||`"
    },
    {
     "label": "Uses `&&`"
    },
    {
     "label": "15 years, Tuesday → `Day: Tuesday`, `Price: 4 euros`"
    },
    {
     "label": "30 years, Friday → 10 euros"
    },
    {
     "label": "70 years, Tuesday → 4 euros"
    },
    {
     "label": "Limit value 65, Sunday → 6 euros"
    },
    {
     "label": "Limit value 18, Monday → 10 euros"
    },
    {
     "label": "4 years on Tuesday → 0 euros (no negative price)"
    },
    {
     "label": "Day 9 → `Day: unknown`"
    },
    {
     "label": "On Monday no second day name appears (break!)"
    }
   ],
   "hilfen": [
    "Two separate parts: the `switch` only takes care of the name of the day. After that you calculate the price in a variable – first the basic price with an `if` chain, then possibly subtract the discount.",
    "Basic price: `if (age < 6) price = 0; else if (age < 18 || age >= 65) price = 6; else price = 10;`. Discount: `if (day == 2 && price > 0) price -= 2;`. In the `switch` every `case` ends with `break;`.",
    {
     "text": "Skeleton:",
     "code": "switch (day) {\n    case 1:\n        std::cout << \"Day: Monday\" << std::endl;\n        break;\n    // … case 2 to case 7 …\n    default:\n        std::cout << \"Day: ___\" << std::endl;\n}\n\nint price = 10;\nif (age < 6) {\n    price = 0;\n} else if (age < 18 ___ age >= 65) {\n    price = 6;\n}\nif (day == 2 ___ price > 0) {\n    price = price - 2;\n}\nstd::cout << \"Price: \" << price << \" euros\" << std::endl;"
    },
    {
     "text": "A comparable program – **swimming pool**:",
     "code": "#include <iostream>\n\nint main() {\n    int age = 0;\n    int hour = 0;\n    std::cin >> age;\n    std::cin >> hour;\n    switch (hour) {\n        case 8:\n            std::cout << \"Early swim\" << std::endl;\n            break;\n        case 20:\n            std::cout << \"Evening swim\" << std::endl;\n            break;\n        default:\n            std::cout << \"Normal opening\" << std::endl;\n    }\n    int price = 5;\n    if (age < 12 || age >= 70) {\n        price = 3;\n    }\n    if (hour == 8 && price > 3) {\n        price = price - 1;\n    }\n    std::cout << \"Price: \" << price << std::endl;\n    return 0;\n}",
     "erklaerung": "The `switch` chooses a text based on a number, every case ends with `break`. For the price: `||` for “children or seniors”, `&&` for “early swim and not already reduced”."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int age = 0;\n    int day = 0;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    std::cout << \"Day (1-7): \";\n    std::cin >> day;\n\n    switch (day) {\n        case 1:\n            std::cout << \"Day: Monday\" << std::endl;\n            break;\n        case 2:\n            std::cout << \"Day: Tuesday\" << std::endl;\n            break;\n        case 3:\n            std::cout << \"Day: Wednesday\" << std::endl;\n            break;\n        case 4:\n            std::cout << \"Day: Thursday\" << std::endl;\n            break;\n        case 5:\n            std::cout << \"Day: Friday\" << std::endl;\n            break;\n        case 6:\n            std::cout << \"Day: Saturday\" << std::endl;\n            break;\n        case 7:\n            std::cout << \"Day: Sunday\" << std::endl;\n            break;\n        default:\n            std::cout << \"Day: unknown\" << std::endl;\n    }\n\n    int price = 10;\n    if (age < 6) {\n        price = 0;\n    } else if (age < 18 || age >= 65) {\n        price = 6;\n    }\n    if (day == 2 && price > 0) {\n        price = price - 2;\n    }\n    std::cout << \"Price: \" << price << \" euros\" << std::endl;\n    return 0;\n}",
    "erklaerung": "The `switch` chooses exactly one case based on `day`; `break` prevents further cases from running too, `default` catches invalid numbers. For the price, the chain first checks small children, then with `||` young people **or** seniors. The discount requires both with `&&`: Tuesday **and** a price above 0 – so 0 euros never becomes −2 euros."
   }
  },
  "zusatzaufgabe": {
   "titel": "Leap year",
   "text": "Read in a year and print `leap year` or `no leap year`. Rule: divisible by 4 but not by 100 – unless divisible by 400. Test 2024, 1900 and 2000.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int year = 0;\n    std::cin >> year;\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "Is `(age >= 13 && age <= 19)` true for `age = 20`?",
    "optionen": [
     "Yes",
     "No",
     "Only in C++20",
     "It can’t be compiled"
    ],
    "erklaerung": "The second condition `20 <= 19` is false – with `&&` that’s enough to make everything false."
   },
   {
    "art": "Prediction",
    "frage": "What does this code print with `choice = 1`?",
    "code": "switch (choice) {\n    case 1: std::cout << \"A\";\n    case 2: std::cout << \"B\"; break;\n    case 3: std::cout << \"C\";\n}",
    "optionen": [
     "`A`",
     "`AB`",
     "`ABC`",
     "Nothing"
    ],
    "erklaerung": "`break` is missing after `case 1`, so the program runs on into `case 2` and only stops at the `break`."
   },
   {
    "frage": "Which values does `switch` work with?",
    "optionen": [
     "Only with texts",
     "With whole numbers and characters",
     "With all data types",
     "Only with `bool`"
    ],
    "erklaerung": "`switch` needs whole-number values like `int` or `char`. Texts and decimal numbers don’t work."
   },
   {
    "frage": "When would you use `switch` instead of an `if` chain – and when not?",
    "muster": "switch fits when a single whole-number value is compared with many fixed values, for example a menu item or a weekday. That is clearer than lots of else if with ==. For ranges like “age >= 65”, for texts, for decimal numbers or for combined conditions with && and ||, on the other hand, you need an if chain."
   },
   {
    "art": "Practice",
    "frage": "Write an `if` that prints `Adult` if `age` is at least 18 **and** less than 65.",
    "erklaerung": "Both conditions are joined with && and go together in the round brackets.",
    "tipp": "if (a && b) { … }",
    "muster": "if (age >= 18 && age < 65) { std::cout << \"Adult\" << std::endl; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`&&` = and, `||` = or, `!` = not; `&&` binds more strongly than `||`.",
    "Use brackets with mixed conditions.",
    "`switch` chooses one of many fixed cases; `default` for the rest.",
    "Every `case` ends with `break`, otherwise the program runs on."
   ],
   "begriffe": [
    {
     "begriff": "Logical operator",
     "erklaerung": "`&&`, `||` or `!` – combine or negate conditions."
    },
    {
     "begriff": "switch",
     "erklaerung": "A choice between fixed whole-number cases."
    },
    {
     "begriff": "case / default",
     "erklaerung": "A single case / all remaining cases."
    },
    {
     "begriff": "Fall-through",
     "erklaerung": "Running on into the next `case` when `break` is missing."
    }
   ],
   "wiederholen": [
    "Explaining why a four-year-old doesn’t pay −2 euros on Tuesday."
   ],
   "bonus": "Add a loyalty card: with a card (`1`) there is another 1 euro off the final price – but only if the price doesn’t fall below 0 afterwards. Write the condition with `&&`.",
   "vorschau": "In **C++ 7** you let your program repeat things: with `while`, as long as a condition holds."
  }
 },
 "cp07": {
  "en": true,
  "warum": "Programs repeat things all the time: a game runs until you lose, a menu appears until you choose “Quit”, a download loads until the file is complete. Often you don’t know beforehand how many passes there will be – that’s exactly what `while` is for.",
  "bezug": "The conditions from C++ 5 and 6 now control not only **whether** something happens, but **how often**.",
  "erklaerung": [
   {
    "titel": "The while loop",
    "text": "`while (condition) { … }` checks the condition **before** every pass. If it is true, the block runs, then it is checked again. If it is false, the program continues after the loop.",
    "code": "int countdown = 3;\nwhile (countdown > 0) {\n    std::cout << countdown << std::endl;\n    countdown--;\n}\nstd::cout << \"Go!\" << std::endl;",
    "analogie": "A `while` loop is like **climbing the stairs to the floor you want**: before every step you check: “Am I at the top yet?” If not, you take the next step."
   },
   {
    "titel": "Avoiding endless loops",
    "text": "Something must change in the block that makes the condition **false** at some point – otherwise the loop runs forever. Typical causes:\n\n- The counter is never changed (`countdown--` forgotten).\n- The change goes in the wrong direction.\n- The condition can never become false, e.g. when you add 0 in every round.\n\nIn the lab the app stops programs after 5 seconds.",
    "achtung": "Check input that controls a loop: whoever saves 0 euros a month in a savings plan never reaches their goal – the program has to catch this case beforehand."
   },
   {
    "titel": "do … while",
    "text": "With `do { … } while (condition);` the block runs **at least once**, the check only comes afterwards. That suits menus: first show it, then ask whether to continue. Careful: here there is a semicolon after `while (…)`."
   }
  ],
  "andersErklaert": "Imagine a **piggy bank** you put money into every month. Before every month you check: “Do I have enough for the new game yet?” If not: money in, count the month, check again.\n\nThat’s a `while` loop. And what if you put **nothing** in every month? Then you keep checking forever and it’s never enough – an endless loop. That’s why a good program asks first: “Are you putting anything in at all?”",
  "beispiele": [
   {
    "titel": "Adding numbers until 0",
    "labor": {
     "cpp": "#include <iostream>\n\nint main() {\n    int number = 0;\n    int sum = 0;\n    int count = 0;\n    std::cin >> number;\n    while (number != 0) {\n        sum += number;\n        count++;\n        std::cin >> number;\n    }\n    std::cout << count << \" numbers, sum \" << sum << std::endl;\n    return 0;\n}"
    },
    "code": "#include <iostream>\n\nint main() {\n    int number = 0;\n    int sum = 0;\n    int count = 0;\n    std::cin >> number;\n    while (number != 0) {\n        sum += number;\n        count++;\n        std::cin >> number;\n    }\n    std::cout << count << \" numbers, sum \" << sum << std::endl;\n    return 0;\n}",
    "zeilen": {
     "5": "A **sum variable** starts at 0.",
     "7": "The first number is read **before** the loop so that the condition has something to check.",
     "8": "Repeat as long as no 0 has been entered.",
     "9": "`sum += number` is the short form of `sum = sum + number`.",
     "11": "Read the next number – **that** changes the condition. If this line is missing, the loop runs endlessly."
    },
    "variante": {
     "titel": "Variant: reading forgotten",
     "code": "#include <iostream>\n\nint main() {\n    int number = 0;\n    int sum = 0;\n    int count = 0;\n    std::cin >> number;\n    while (number != 0) {\n        sum += number;\n        count++;\n    }\n    std::cout << count << \" numbers, sum \" << sum << std::endl;\n    return 0;\n}",
     "erklaerung": "Without the second `std::cin`, `number` never changes – if the first number isn’t 0, the loop runs endlessly. In the lab the program is stopped after 5 seconds."
    },
    "fehler": [
     {
      "titel": "Semicolon after while",
      "code": "#include <iostream>\n\nint main() {\n    int i = 0;\n    while (i < 3);\n    {\n        std::cout << i << std::endl;\n        i++;\n    }\n    return 0;\n}",
      "erklaerung": "The `;` after `while (i < 3)` is an **empty loop body**. The loop repeats “nothing” – and because `i` never changes, endlessly. Clang warns about an empty loop body here."
     },
     {
      "titel": "Counter in the wrong direction",
      "code": "#include <iostream>\n\nint main() {\n    int i = 10;\n    while (i > 0) {\n        std::cout << i << std::endl;\n        i++;\n    }\n    return 0;\n}",
      "erklaerung": "`i` gets bigger instead of smaller, so `i > 0` always stays true – an endless loop (until the number overflows). Correct would be `i--`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The savings plan",
   "text": "Write a savings plan calculator. It reads a **savings goal** and a **monthly rate** (both whole euros) and uses a `while` loop to calculate after how many months the goal is reached or exceeded.\n\nOutput for goal `250` and rate `60`:\n\n```\nMonths: 5\nSaved: 300 euros\n```\n\nIf the rate is `0` or less, the program prints instead: `With this rate you will never reach the goal.` – and starts **no** loop.",
   "anforderungen": [
    "A `while` loop counts the months and adds up the savings.",
    "The loop ends as soon as the savings are at least as large as the goal.",
    "A rate of 0 or less is caught beforehand – no endless loop."
   ],
   "erlaubt": [
    "`while`",
    "`if`/`else`",
    "`+=`, `++`"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int goal = 0;\n    int rate = 0;\n    std::cout << \"Savings goal: \";\n    std::cin >> goal;\n    std::cout << \"Rate per month: \";\n    std::cin >> rate;\n\n    // Count months until the goal is reached\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Uses a `while` loop"
    },
    {
     "label": "Goal 200, rate 50 → 4 months, 200 euros"
    },
    {
     "label": "Goal 250, rate 60 → 5 months, 300 euros (goal exceeded)"
    },
    {
     "label": "Goal 50, rate 80 → 1 month"
    },
    {
     "label": "Rate 0 → a message instead of an endless loop"
    },
    {
     "label": "Negative rate → a message"
    },
    {
     "label": "With rate 0 no number of months appears"
    }
   ],
   "hilfen": [
    "You need two variables that grow in the loop: one for the months, one for the savings. And before the loop even starts: what happens if the rate is 0?",
    "`if (rate <= 0)` → print the message. Otherwise: `int months = 0; int saved = 0; while (saved < goal) { saved += rate; months++; }` and then print the two lines.",
    {
     "text": "Skeleton:",
     "code": "if (rate <= ___) {\n    std::cout << \"With this rate you will never reach the goal.\" << std::endl;\n} else {\n    int months = 0;\n    int saved = 0;\n    while (saved ___ goal) {\n        saved += ___;\n        months___;\n    }\n    std::cout << \"Months: \" << months << std::endl;\n    std::cout << \"Saved: \" << saved << \" euros\" << std::endl;\n}"
    },
    {
     "text": "A comparable program – **fitness goal**:",
     "code": "#include <iostream>\n\nint main() {\n    int goalKm = 0;\n    int perDay = 0;\n    std::cin >> goalKm;\n    std::cin >> perDay;\n    if (perDay <= 0) {\n        std::cout << \"You will never reach the goal like this.\" << std::endl;\n    } else {\n        int days = 0;\n        int run = 0;\n        while (run < goalKm) {\n            run += perDay;\n            days++;\n        }\n        std::cout << \"Days: \" << days << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "First the impossible case is caught, then the loop counts up until the goal is reached. `run` changes in every pass – that’s why it is certain to end."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int goal = 0;\n    int rate = 0;\n    std::cout << \"Savings goal: \";\n    std::cin >> goal;\n    std::cout << \"Rate per month: \";\n    std::cin >> rate;\n\n    if (rate <= 0) {\n        std::cout << \"With this rate you will never reach the goal.\" << std::endl;\n    } else {\n        int months = 0;\n        int saved = 0;\n        while (saved < goal) {\n            saved += rate;\n            months++;\n        }\n        std::cout << \"Months: \" << months << std::endl;\n        std::cout << \"Saved: \" << saved << \" euros\" << std::endl;\n    }\n    return 0;\n}",
    "erklaerung": "The loop runs as long as `saved < goal`; in every pass `saved` grows by the rate and `months` counts along. Because a rate of 0 or less is caught beforehand, the condition can’t stay true forever. With goal 250 and rate 60 the loop ends at 300 euros – the goal is exceeded, and that’s exactly how it should be shown."
   }
  },
  "zusatzaufgabe": {
   "titel": "Guess the number (without chance)",
   "text": "The secret number is `42`. Keep reading numbers until it is right and after every attempt print `too small` or `too big`. At the end: `Correct after 4 attempts.` Enter several lines in the input box.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int secret = 42;\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "How often is `Hello` printed?",
    "code": "int i = 0;\nwhile (i < 3) {\n    std::cout << \"Hello\" << std::endl;\n    i++;\n}",
    "optionen": [
     "2",
     "3",
     "4",
     "Endlessly"
    ],
    "erklaerung": "For i = 0, 1 and 2 the condition is true – three passes. At i = 3 the loop ends."
   },
   {
    "art": "Find the bug",
    "frage": "Why does this loop never end?",
    "code": "int n = 5;\nwhile (n > 0) {\n    std::cout << n << std::endl;\n}",
    "optionen": [
     "n is too big",
     "`n` is never changed in the block",
     "while needs a semicolon",
     "cout mustn’t be in loops"
    ],
    "erklaerung": "Without `n--`, n always stays 5 and the condition always true."
   },
   {
    "frage": "What distinguishes `do … while` from `while`?",
    "optionen": [
     "do … while is faster",
     "With do … while the block runs at least once",
     "do … while doesn’t need a condition",
     "There is no difference"
    ],
    "erklaerung": "With do … while the condition is only checked after the first pass."
   },
   {
    "frage": "How can you check before running it whether a `while` loop is certain to end?",
    "muster": "I look at which variable appears in the condition and check whether it is changed in the block – in the direction that makes the condition false at some point. I also think about whether there are inputs for which that never happens, such as a rate of 0 – I catch such cases before the loop."
   },
   {
    "art": "Practice",
    "frage": "Write a `while` loop that increases `sum` by 10 as long as `sum` is less than 100.",
    "erklaerung": "The condition checks sum, and in the block sum is changed so that the condition becomes false at some point.",
    "tipp": "while (condition) { … }",
    "muster": "while (sum < 100) { sum += 10; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`while` checks before every pass; `do … while` after the first.",
    "Whatever makes the condition false has to change in the block.",
    "Counters (`++`) and sums (`+=`) start at 0 before the loop.",
    "Catch input that would lead to endless loops beforehand."
   ],
   "begriffe": [
    {
     "begriff": "Loop",
     "erklaerung": "Repeats statements as long as a condition holds."
    },
    {
     "begriff": "Pass (iteration)",
     "erklaerung": "A single run of the loop block."
    },
    {
     "begriff": "Endless loop",
     "erklaerung": "A loop whose condition never becomes false."
    },
    {
     "begriff": "Counter variable",
     "erklaerung": "Counts the passes, e.g. `months`."
    }
   ],
   "wiederholen": [
    "Explaining why the solution starts no loop with rate 0."
   ],
   "bonus": "Extend the savings plan with interest: after every month the savings also grow by 1 % (use `double`). How many months is it now for 1000 euros at a rate of 50 euros?",
   "vorschau": "In **C++ 8** you meet the `for` loop – ideal when the number of passes is fixed beforehand."
  }
 },
 "cp08": {
  "en": true,
  "warum": "As soon as it is fixed how often something is repeated – ten rounds, every row of a table, every pixel of an image –, `for` is the usual choice. Nested `for` loops are the basis for tables, game boards and image processing.",
  "bezug": "The `while` loop with a counter from C++ 7 can be written more briefly as `for`. Everything you have learned about conditions still applies.",
  "erklaerung": [
   {
    "titel": "How the for loop is built",
    "text": "A `for` loop has three parts in the bracket, separated by semicolons:\n\n`for (int i = 1; i <= 5; i++)`\n\n1. **Start**: `int i = 1` – once before the loop\n2. **Condition**: `i <= 5` – checked before every pass\n3. **Step**: `i++` – carried out after every pass\n\nThat corresponds exactly to a `while` loop with a counter – just more compact, and you don’t forget the step so easily.",
    "code": "for (int i = 1; i <= 5; i++) {\n    std::cout << i << \" \";\n}\nstd::cout << std::endl;    // 1 2 3 4 5",
    "analogie": "A `for` loop is like a **training plan**: “Start at lap 1, run up to lap 5, count one on after every lap.” Everything important is on one line."
   },
   {
    "titel": "Backwards, in steps and nested",
    "text": "- Backwards: `for (int i = 10; i >= 1; i--)`\n- In steps of two: `for (int i = 0; i <= 10; i += 2)`\n- Nested: a loop inside a loop – the inner one runs completely for **every** pass of the outer one. With rows (outside) and columns (inside) this creates tables.",
    "achtung": "The variable `i` only exists inside the loop. For nested loops you use different names, usually `i` (outside) and `j` (inside)."
   },
   {
    "titel": "break and continue",
    "text": "- `break;` ends the loop immediately.\n- `continue;` skips the rest of the current pass and carries on with the next one."
   }
  ],
  "andersErklaert": "Imagine a **clock**: the minute hand is the inner loop, the hour hand the outer one. For **every** hour the minute hand goes all the way round from 0 to 59. Only then does the hour hand move on one.\n\nA nested loop runs exactly like that: with 3 rows and 4 columns the inner block is run 3 × 4 = 12 times.",
  "beispiele": [
   {
    "titel": "A rectangle of stars",
    "code": "#include <iostream>\n\nint main() {\n    int rows = 3;\n    int columns = 5;\n    for (int i = 1; i <= rows; i++) {\n        for (int j = 1; j <= columns; j++) {\n            std::cout << \"*\";\n        }\n        std::cout << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "6": "The **outer** loop: once per row.",
     "7": "The **inner** loop: five passes for every row.",
     "8": "One star – without a line break, so the stars are side by side.",
     "10": "A new line only starts **after** the inner loop."
    },
    "variante": {
     "titel": "Variant: triangle",
     "code": "#include <iostream>\n\nint main() {\n    int rows = 3;\n    int columns = 5;\n    for (int i = 1; i <= rows; i++) {\n        for (int j = 1; j <= i; j++) {\n            std::cout << \"*\";\n        }\n        std::cout << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "The inner loop now only runs up to `i`: row 1 has one star, row 2 two, row 3 three. So the inner loop may depend on the outer one. (`columns` isn’t needed here any more – the compiler can warn about that.)"
    },
    "fehler": [
     {
      "titel": "Commas instead of semicolons",
      "code": "#include <iostream>\n\nint main() {\n    for (int i = 0, i < 3, i++) {\n        std::cout << i << std::endl;\n    }\n    return 0;\n}",
      "erklaerung": "The three parts of the `for` bracket are separated by **semicolons**: `for (int i = 0; i < 3; i++)`. With commas the compiler doesn’t understand the line."
     },
     {
      "titel": "Line break in the wrong place",
      "code": "#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 2; i++) {\n        for (int j = 1; j <= 3; j++) {\n            std::cout << \"*\" << std::endl;\n        }\n    }\n    return 0;\n}",
      "erklaerung": "Here `std::endl` is in the **inner** loop – every star gets its own line. No compiler error, but instead of a rectangle you get six lines with one star each."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The times table",
   "text": "Write a program that reads a number `n` and prints a times table with `n` rows and `n` columns. Every row contains the products, separated by one space each.\n\nOutput for `n = 4`:\n\n```\n1 2 3 4\n2 4 6 8\n3 6 9 12\n4 8 12 16\n```",
   "anforderungen": [
    "Two nested `for` loops.",
    "The values are calculated (row × column).",
    "Every row of the table is on its own output line."
   ],
   "erlaubt": [
    "`for`",
    "`std::cin`, `std::cout`"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int n = 0;\n    std::cout << \"Size: \";\n    std::cin >> n;\n\n    // Print the table with two for loops\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Two `for` loops"
    },
    {
     "label": "n = 4: four rows from `1 2 3 4` to `4 8 12 16`"
    },
    {
     "label": "n = 3: three rows"
    },
    {
     "label": "n = 3: no fourth row"
    },
    {
     "label": "n = 1: only `1`"
    },
    {
     "label": "n = 6: last row `6 12 18 24 30 36`"
    }
   ],
   "hilfen": [
    "The outer loop counts the rows, the inner one the columns. Which value is at row `i`, column `j`? And when does the line break come?",
    "Outside `for (int i = 1; i <= n; i++)`, inside `for (int j = 1; j <= n; j++)`. Inside `std::cout << i * j << \" \";`, after the inner loop `std::cout << std::endl;`.",
    {
     "text": "Skeleton:",
     "code": "for (int i = 1; i <= ___; i++) {\n    for (int j = 1; j <= ___; j++) {\n        std::cout << ___ << \" \";\n    }\n    std::cout << ___;\n}"
    },
    {
     "text": "A comparable program – **coordinate grid**:",
     "code": "#include <iostream>\n\nint main() {\n    for (int row = 1; row <= 2; row++) {\n        for (int col = 1; col <= 3; col++) {\n            std::cout << row << col << \" \";\n        }\n        std::cout << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "Output: `11 12 13` and `21 22 23`. The inner loop writes the values of a row side by side; the line break only comes after it."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int n = 0;\n    std::cout << \"Size: \";\n    std::cin >> n;\n\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= n; j++) {\n            std::cout << i * j << \" \";\n        }\n        std::cout << std::endl;\n    }\n    return 0;\n}",
    "erklaerung": "For every row `i` the inner loop runs once completely through all columns `j` and writes `i * j` side by side with spaces. Only then does `std::endl` end the line. With `n = 4` the inner block is run 16 times."
   }
  },
  "zusatzaufgabe": {
   "titel": "Only even numbers",
   "text": "Print all numbers from 1 to 20, but skip the odd ones with `continue` and stop at 16 with `break`."
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this loop print?",
    "code": "for (int i = 10; i > 0; i -= 3) {\n    std::cout << i << \" \";\n}",
    "optionen": [
     "`10 7 4 1`",
     "`10 7 4`",
     "`7 4 1`",
     "`10 9 8 7`"
    ],
    "erklaerung": "Start at 10, then 3 less each time: 10, 7, 4, 1. At −2 the condition is false."
   },
   {
    "art": "Prediction",
    "frage": "How often is `x` printed?",
    "code": "for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 4; j++) {\n        std::cout << \"x\";\n    }\n}",
    "optionen": [
     "3",
     "4",
     "7",
     "12"
    ],
    "erklaerung": "For each of the 3 outer passes the inner loop runs 4 times: 3 × 4 = 12."
   },
   {
    "frage": "What does `continue` do in a loop?",
    "optionen": [
     "Ends the loop",
     "Skips the rest of the current pass",
     "Starts the loop from the beginning",
     "Repeats the current pass"
    ],
    "erklaerung": "`continue` jumps straight to the next pass; `break` ends the loop completely."
   },
   {
    "frage": "When do you use a `for` loop and when a `while` loop?",
    "muster": "I use for when the number of passes is fixed beforehand or I let a counter run from a start value to an end value – for example for every row of a table. I use while when I don’t know beforehand how often it will run and only know a condition – for example reading input until the user enters 0, or saving until a goal is reached."
   },
   {
    "art": "Practice",
    "frage": "Write a `for` loop that prints the numbers 1 to 5, each on its own line.",
    "erklaerung": "Start at 1, condition i <= 5, step i++. In the block i is printed with a line break.",
    "tipp": "for (start; condition; step)",
    "muster": "for (int i = 1; i <= 5; i++) { std::cout << i << std::endl; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`for (start; condition; step)` bundles a counting loop into one line.",
    "Backwards with `i--`, in steps with `i += 2`.",
    "Nested loops: the inner one runs completely for every outer pass.",
    "`break` ends the loop, `continue` skips a pass."
   ],
   "begriffe": [
    {
     "begriff": "for loop",
     "erklaerung": "A loop with start, condition and step on one line."
    },
    {
     "begriff": "Loop variable",
     "erklaerung": "The counter of a for loop, usually `i` or `j`."
    },
    {
     "begriff": "Nesting",
     "erklaerung": "A loop inside another one."
    },
    {
     "begriff": "break / continue",
     "erklaerung": "End the loop / start the next pass."
    }
   ],
   "wiederholen": [
    "Rewriting the times table solution with `while` loops."
   ],
   "bonus": "Align the table neatly: with `#include <iomanip>` and `std::setw(4)` before each number every column gets the same width.",
   "vorschau": "In **C++ 9** you break programs down into your own **functions** – reusable building blocks with their own name."
  }
 },
 "cp09": {
  "en": true,
  "warum": "Larger programs consist of many small functions with meaningful names. That makes code readable, testable and reusable: a divider line that is needed in ten places is written once – and changed in only one place too.",
  "bezug": "`main` is a function itself – the first one you know. Now you write more. The loops from C++ 7 and 8 often end up in functions of their own.",
  "erklaerung": [
   {
    "titel": "Defining and calling a function",
    "text": "A function has a **return type**, a **name**, round brackets and a block:",
    "code": "void greet() {\n    std::cout << \"Welcome!\" << std::endl;\n}\n\nint main() {\n    greet();\n    greet();\n    return 0;\n}",
    "analogie": "A function is like a **recipe with a name**: once it’s written down, you just say “Make pancakes!” – instead of listing all the steps every time."
   },
   {
    "titel": "void or a return value",
    "text": "- `void` means: the function **does** something (e.g. prints) and returns nothing.\n- Another type like `int` means: the function **delivers** a value with `return`.",
    "code": "int numberOfLives() {\n    return 3;\n}\n\n// Call: the value can be used directly\nstd::cout << \"Lives: \" << numberOfLives() << std::endl;",
    "achtung": "When calling, the round brackets always belong to it: `greet();`. Without brackets the function is **not** run."
   },
   {
    "titel": "Order in the source code",
    "text": "The compiler reads from top to bottom. A function must be known **before** its first call. That’s why your own functions usually go **above** `main`.\n\nAlternatively you write only a **declaration** at the top (`void greet();`) and the complete definition further down."
   }
  ],
  "andersErklaert": "Imagine a **remote control**. Every button is a function: “Louder” does something but gives you nothing back – that’s `void`. “Which channel is on?” shows you a number – that’s a function with a return value.\n\nYou don’t need to know what happens inside. You just press the button with the right name – and you can press it as often as you like.",
  "beispiele": [
   {
    "titel": "A game score screen",
    "code": "#include <iostream>\n\nvoid frame() {\n    std::cout << \"==========\" << std::endl;\n}\n\nint bonusPoints() {\n    return 250;\n}\n\nint main() {\n    frame();\n    std::cout << \"Level complete!\" << std::endl;\n    std::cout << \"Bonus: \" << bonusPoints() << std::endl;\n    frame();\n    return 0;\n}",
    "zeilen": {
     "3": "A `void` function: it prints a line and returns nothing.",
     "7": "A function with the return type `int`.",
     "8": "`return` delivers the value to the place where it was called.",
     "12": "A call with brackets and a semicolon.",
     "14": "The return value is printed directly.",
     "15": "The same function a second time – no duplicate code."
    },
    "variante": {
     "titel": "Variant: function below main",
     "code": "#include <iostream>\n\nint bonusPoints() {\n    return 250;\n}\n\nint main() {\n    frame();\n    std::cout << \"Level complete!\" << std::endl;\n    std::cout << \"Bonus: \" << bonusPoints() << std::endl;\n    frame();\n    return 0;\n}\n\nvoid frame() {\n    std::cout << \"==========\" << std::endl;\n}",
     "erklaerung": "`frame` is now **below** `main`. When reading `main`, the compiler doesn’t know the function yet: `use of undeclared identifier 'frame'`. Fix: move the function up – or declare `void frame();` at the top."
    },
    "fehler": [
     {
      "titel": "return forgotten",
      "code": "#include <iostream>\n\nint bonusPoints() {\n    std::cout << \"Bonus calculated\" << std::endl;\n}\n\nint main() {\n    std::cout << bonusPoints() << std::endl;\n    return 0;\n}",
      "erklaerung": "The function promises an `int` but doesn’t deliver one. Clang warns: `non-void function does not return a value`. The result is unpredictable – every function with a return type needs a `return`."
     },
     {
      "titel": "Function defined in main",
      "code": "#include <iostream>\n\nint main() {\n    void hello() {\n        std::cout << \"Hello\" << std::endl;\n    }\n    hello();\n    return 0;\n}",
      "erklaerung": "In C++ you can’t define functions inside other functions. The compiler reports an error. Your own functions belong outside `main`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The game menu",
   "text": "Build a game menu out of your own functions:\n\n- `void divider()` prints a line of exactly **20** hyphens – created with a `for` loop.\n- `void title()` prints `Welcome to the game menu!`.\n- `int optionCount()` returns the number `3`.\n\nIn `main` this produces the following output:\n\n```\n--------------------\nWelcome to the game menu!\n--------------------\n1) New game\n2) Load game\n3) Quit\nOptions: 3\n--------------------\n```",
   "anforderungen": [
    "The three functions are above `main` and have exactly these names.",
    "`divider()` uses a `for` loop and is called three times.",
    "`optionCount()` delivers the value with `return`; the number in `Options: 3` comes from the call."
   ],
   "erlaubt": [
    "Your own functions with `void` and `int`",
    "`return`",
    "`for`"
   ],
   "start": {
    "cpp": "#include <iostream>\n\n// Write the functions divider, title and optionCount here\n\nint main() {\n    // Call the functions to print the menu\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Function `void divider()`"
    },
    {
     "label": "Function `void title()`"
    },
    {
     "label": "Function `int optionCount()` with `return`"
    },
    {
     "label": "`divider()` is called three times"
    },
    {
     "label": "The line is created with a `for` loop"
    },
    {
     "label": "The 20 hyphens aren’t written into the code"
    },
    {
     "label": "The number comes from the call `optionCount()`"
    },
    {
     "label": "The output matches the menu exactly"
    }
   ],
   "hilfen": [
    "Three building blocks above `main`. The line is a loop that prints a character 20 times and then ends the line. `main` then only calls the building blocks in the right order.",
    "`void divider() { for (int i = 0; i < 20; i++) { std::cout << \"-\"; } std::cout << std::endl; }`. `int optionCount() { return 3; }`. In `main`: `std::cout << \"Options: \" << optionCount() << std::endl;`.",
    {
     "text": "Skeleton:",
     "code": "void divider() {\n    for (int i = 0; i < ___; i++) {\n        std::cout << \"-\";\n    }\n    std::cout << std::endl;\n}\n\nvoid title() {\n    std::cout << \"___\" << std::endl;\n}\n\nint optionCount() {\n    return ___;\n}\n\nint main() {\n    divider();\n    title();\n    ___;\n    std::cout << \"1) New game\" << std::endl;\n    // …\n    std::cout << \"Options: \" << ___ << std::endl;\n    divider();\n    return 0;\n}"
    },
    {
     "text": "A comparable program – **receipt**:",
     "code": "#include <iostream>\n\nvoid stars() {\n    for (int i = 0; i < 12; i++) {\n        std::cout << \"*\";\n    }\n    std::cout << std::endl;\n}\n\nint total() {\n    return 17;\n}\n\nint main() {\n    stars();\n    std::cout << \"Park kiosk\" << std::endl;\n    stars();\n    std::cout << \"Total: \" << total() << \" euros\" << std::endl;\n    stars();\n    return 0;\n}",
     "erklaerung": "A `void` function with a loop for the line, a function with `return` for the value, and `main` calls everything in the right order."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nvoid divider() {\n    for (int i = 0; i < 20; i++) {\n        std::cout << \"-\";\n    }\n    std::cout << std::endl;\n}\n\nvoid title() {\n    std::cout << \"Welcome to the game menu!\" << std::endl;\n}\n\nint optionCount() {\n    return 3;\n}\n\nint main() {\n    divider();\n    title();\n    divider();\n    std::cout << \"1) New game\" << std::endl;\n    std::cout << \"2) Load game\" << std::endl;\n    std::cout << \"3) Quit\" << std::endl;\n    std::cout << \"Options: \" << optionCount() << std::endl;\n    divider();\n    return 0;\n}",
    "erklaerung": "The three functions are above `main` so that the compiler already knows them when they are called. `divider()` creates the line with a loop and is reused three times – if the line should later be 30 characters long, you only change one number. `optionCount()` delivers a value with `return` that is inserted directly into the output."
   }
  },
  "zusatzaufgabe": {
   "titel": "Trying out a declaration",
   "text": "Move `title()` below `main` and add only the declaration `void title();` at the top. Does the program still run?",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    title();\n    return 0;\n}\n\nvoid title() {\n    std::cout << \"Hello from title()\" << std::endl;\n}\n"
   }
  },
  "quiz": [
   {
    "frage": "What does `void` in front of a function name mean?",
    "optionen": [
     "The function is empty",
     "The function doesn’t return a value",
     "The function mustn’t be called",
     "The function is invalid"
    ],
    "erklaerung": "`void` means “no return value”. The function can still do a lot, for example print something."
   },
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "int doubled() {\n    return 2 * 21;\n}\nint main() {\n    std::cout << doubled() + 1 << std::endl;\n    return 0;\n}",
    "optionen": [
     "`42`",
     "`43`",
     "`2 * 21 + 1`",
     "An error"
    ],
    "erklaerung": "`doubled()` delivers 42, plus 1 – so 43."
   },
   {
    "art": "Find the bug",
    "frage": "Why can’t this program be compiled?",
    "code": "int main() {\n    hello();\n    return 0;\n}\nvoid hello() {\n    std::cout << \"Hello\" << std::endl;\n}",
    "optionen": [
     "hello needs a return value",
     "hello isn’t known yet when it is called",
     "main has to be at the bottom",
     "void isn’t a valid type"
    ],
    "erklaerung": "The compiler reads from top to bottom. The function must be defined or declared before the call."
   },
   {
    "frage": "Name two advantages of moving code into functions of its own.",
    "muster": "First, you don’t have to write code several times: a function is defined once and called as often as you like, and changes are made in only one place. Second, the program becomes more readable because a good function name says what happens – main then reads like a list of steps. Also, individual functions can be tested separately."
   },
   {
    "art": "Practice",
    "frage": "Write a function `doubled` that gets a whole number `x` and returns `x * 2`.",
    "erklaerung": "Return type int, name, a parameter in brackets, return in the block. (You learn more about parameters in C++ 10.)",
    "tipp": "int name(int x) { return …; }",
    "muster": "int doubled(int x) { return x * 2; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "A function has a return type, a name, brackets and a block.",
    "`void` functions do something; other functions deliver a value with `return`.",
    "Always call with brackets: `name();`.",
    "Functions must be known before the first call (define or declare them at the top)."
   ],
   "begriffe": [
    {
     "begriff": "Function",
     "erklaerung": "A named, reusable block of code."
    },
    {
     "begriff": "Call",
     "erklaerung": "Running a function: `name();`."
    },
    {
     "begriff": "Return value",
     "erklaerung": "The value a function delivers with `return`."
    },
    {
     "begriff": "Declaration",
     "erklaerung": "Making a function known without its block: `void name();`."
    }
   ],
   "wiederholen": [
    "Explaining why the functions in the solution are above `main`."
   ],
   "bonus": "Change `divider()` so that it gets the length as a value: `divider(30)`. You learn exactly how in C++ 10 – try it out already.",
   "vorschau": "In **C++ 10** you give functions values: **parameters**, return values and **references**, with which a function can change variables from outside."
  }
 },
 "cp10": {
  "en": true,
  "warum": "Only with parameters do functions become really useful: `priceWithDiscount(price, percent)` works for every price. And the difference between a copy and a reference is one of the key points of C++ – it decides about bugs you would otherwise hunt for a long time, and about the speed of large programs.",
  "bezug": "In C++ 9 your functions had empty brackets. Now values go in and come out.",
  "erklaerung": [
   {
    "titel": "Parameters and arguments",
    "text": "The brackets of the definition contain **parameters** with type and name. When calling, you pass matching **arguments**:",
    "code": "int larger(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}\n\n// Call: 4 and 9 are the arguments\nstd::cout << larger(4, 9) << std::endl;    // 9",
    "achtung": "`return` ends the function **immediately**. That’s why the function above doesn’t need an `else`: if `a > b`, it’s already finished."
   },
   {
    "titel": "Copy: passing by value",
    "text": "Normally the function gets a **copy** of the argument. If it changes the parameter, the caller’s variable stays unchanged:",
    "code": "void doubleIt(int x) {\n    x = x * 2;    // only changes the copy\n}",
    "analogie": "Passing by value is like a **photocopy**: you can scribble on it, the original stays clean."
   },
   {
    "titel": "Reference: working on the original",
    "text": "With `&` after the type, the parameter becomes a **reference** – a second name for the original variable. Changes then take effect for the caller:\n\n`void doubleIt(int& x) { x = x * 2; }`\n\nFor large values like long texts you use `const std::string& text`: nothing is copied, and `const` promises that the function doesn’t change the original."
   }
  ],
  "andersErklaert": "Imagine you lend someone your **exercise book**:\n\n- **By value**: you give them a copy. What gets crossed out there doesn’t matter to you – your book stays as it is.\n- **By reference** (`&`): you give them your real book. Whatever the other person writes in it is then in your book.\n- **By const reference** (`const &`): you give them your real book, but only for reading – no copy needed, and nobody may change anything.\n\nAnd the **return value** is the note you get back at the end.",
  "beispiele": [
   {
    "titel": "Copy and reference compared",
    "code": "#include <iostream>\n\nvoid increaseCopy(int value) {\n    value = value + 10;\n}\n\nvoid increaseReference(int& value) {\n    value = value + 10;\n}\n\nint main() {\n    int points = 5;\n    increaseCopy(points);\n    std::cout << \"After copy: \" << points << std::endl;\n    increaseReference(points);\n    std::cout << \"After reference: \" << points << std::endl;\n    return 0;\n}",
    "zeilen": {
     "3": "The parameter is a **copy** of `points`.",
     "4": "Only the copy is increased by 10 – it disappears at the end of the function.",
     "7": "The `&` makes `value` another name for the original variable.",
     "14": "Output `After copy: 5` – unchanged.",
     "16": "Output `After reference: 15` – the original variable was changed."
    },
    "variante": {
     "titel": "Variant: return value instead of a reference",
     "code": "#include <iostream>\n\nint increased(int value) {\n    return value + 10;\n}\n\nint main() {\n    int points = 5;\n    points = increased(points);\n    std::cout << \"With return value: \" << points << std::endl;\n    return 0;\n}",
     "erklaerung": "A return value is often clearer than a reference: you can see at the call (`points = …`) that `points` changes. References are worthwhile when a function has to change **several** values – as with swapping."
    },
    "fehler": [
     {
      "titel": "Wrong number of arguments",
      "code": "#include <iostream>\n\nint larger(int a, int b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << larger(4) << std::endl;\n    return 0;\n}",
      "erklaerung": "The function expects two arguments but only gets one: `no matching function for call to 'larger'`. Call and definition have to match."
     },
     {
      "titel": "Passing a number to a reference",
      "code": "#include <iostream>\n\nvoid doubleIt(int& x) {\n    x = x * 2;\n}\n\nint main() {\n    doubleIt(5);\n    return 0;\n}",
      "erklaerung": "A reference needs a **variable** that it can change. The fixed number `5` can’t be changed – the compiler reports an error."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Two numbers, three functions",
   "text": "Write three functions and use them for two numbers `a` and `b` that are read in:\n\n- `int larger(int a, int b)` – returns the larger number\n- `double average(int a, int b)` – returns the exact average\n- `void swap(int& a, int& b)` – swaps the values of the two variables\n\nOutput for `4` and `9`:\n\n```\nLarger number: 9\nAverage: 6.5\nAfter swapping: a = 9, b = 4\n```",
   "anforderungen": [
    "The three functions have exactly these names and parameters.",
    "`larger` and `average` deliver their result with `return`.",
    "`swap` works with references `int&` and changes the variables in `main`.",
    "The average is exact (no cutting off as with `int / int`)."
   ],
   "erlaubt": [
    "Functions with parameters",
    "`return`, references `&`",
    "`static_cast<double>`"
   ],
   "start": {
    "cpp": "#include <iostream>\n\n// Write larger, average and swap here\n\nint main() {\n    int a = 0;\n    int b = 0;\n    std::cout << \"First number: \";\n    std::cin >> a;\n    std::cout << \"Second number: \";\n    std::cin >> b;\n\n    // Use the three functions\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Function `int larger(int a, int b)`"
    },
    {
     "label": "Function `double average(int a, int b)`"
    },
    {
     "label": "Function `void swap(int& a, int& b)` with references"
    },
    {
     "label": "`swap(a, b);` is called in `main`"
    },
    {
     "label": "4 and 9 → 9, 6.5, a = 9, b = 4"
    },
    {
     "label": "10 and 3 → 10, 6.5, a = 3, b = 10"
    },
    {
     "label": "Equal numbers 5 and 5"
    },
    {
     "label": "−2 and 7 → average 2.5 (exact)"
    }
   ],
   "hilfen": [
    "Two functions **calculate** something and return it, one **changes** the two variables themselves. Which one needs references for that? And when swapping: what gets lost if you simply write `a = b;`?",
    "Swapping needs a helper variable: `int temp = a; a = b; b = temp;`. For the exact average: `return (a + b) / 2.0;` or `static_cast<double>(a + b) / 2`.",
    {
     "text": "Skeleton:",
     "code": "int larger(int a, int b) {\n    if (a > b) {\n        return ___;\n    }\n    return ___;\n}\n\ndouble average(int a, int b) {\n    return ___;\n}\n\nvoid swap(int& a, int& b) {\n    int temp = ___;\n    a = ___;\n    b = ___;\n}\n\n// in main:\nstd::cout << \"Larger number: \" << larger(a, b) << std::endl;\nstd::cout << \"Average: \" << ___ << std::endl;\nswap(a, b);\nstd::cout << \"After swapping: a = \" << a << \", b = \" << b << std::endl;"
    },
    {
     "text": "A comparable program – **minimum and reset**:",
     "code": "#include <iostream>\n\nint smaller(int x, int y) {\n    if (x < y) {\n        return x;\n    }\n    return y;\n}\n\nvoid reset(int& value) {\n    value = 0;\n}\n\nint main() {\n    int p = 7;\n    int q = 3;\n    std::cout << \"Smaller: \" << smaller(p, q) << std::endl;\n    reset(p);\n    std::cout << \"p is now \" << p << std::endl;\n    return 0;\n}",
     "erklaerung": "`smaller` gets copies and returns a result. `reset` gets a reference and therefore changes the variable `p` in `main`."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint larger(int a, int b) {\n    if (a > b) {\n        return a;\n    }\n    return b;\n}\n\ndouble average(int a, int b) {\n    return (a + b) / 2.0;\n}\n\nvoid swap(int& a, int& b) {\n    int temp = a;\n    a = b;\n    b = temp;\n}\n\nint main() {\n    int a = 0;\n    int b = 0;\n    std::cout << \"First number: \";\n    std::cin >> a;\n    std::cout << \"Second number: \";\n    std::cin >> b;\n\n    std::cout << \"Larger number: \" << larger(a, b) << std::endl;\n    std::cout << \"Average: \" << average(a, b) << std::endl;\n    swap(a, b);\n    std::cout << \"After swapping: a = \" << a << \", b = \" << b << std::endl;\n    return 0;\n}",
    "erklaerung": "`larger` and `average` get copies and deliver their result with `return`. Thanks to `2.0` the division is done as a decimal number, so (4 + 9) / 2.0 gives exactly 6.5. `swap` needs references because it should change the variables in `main`; the helper variable `temp` prevents the first value from getting lost when it is overwritten. Note: the parameter names `a` and `b` in the functions are names of their own – they just happen to be the same as the variables in `main`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Several results",
   "text": "Write `void minMax(int a, int b, int c, int& smallest, int& largest)`, which returns the smallest and largest of three numbers via references.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int s = 0;\n    int l = 0;\n    // minMax(7, 2, 9, s, l);\n    std::cout << s << \" \" << l << std::endl;\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this program print?",
    "code": "void plusOne(int x) {\n    x = x + 1;\n}\nint main() {\n    int n = 5;\n    plusOne(n);\n    std::cout << n << std::endl;\n    return 0;\n}",
    "optionen": [
     "`5`",
     "`6`",
     "`1`",
     "An error"
    ],
    "erklaerung": "The parameter is a copy. Only the copy is increased – n stays 5."
   },
   {
    "art": "Prediction",
    "frage": "And if the function is `void plusOne(int& x)`?",
    "optionen": [
     "`5`",
     "`6`",
     "`7`",
     "An error"
    ],
    "erklaerung": "With `&`, x is another name for n – the increase affects the original."
   },
   {
    "frage": "Why do you often use `const std::string& text` as a parameter for long texts?",
    "optionen": [
     "So that the text can be changed",
     "So that nothing is copied and the text is still protected",
     "Because otherwise std::string can’t be passed",
     "So that the function compiles faster"
    ],
    "erklaerung": "The reference saves the copy, `const` prevents changes to the original."
   },
   {
    "frage": "Explain the difference between passing by value and passing by reference with an example of your own.",
    "muster": "When passing by value the function gets a copy; changes inside the function don’t affect the caller’s variable. When passing by reference (int&) the function works with the original. Example: a function takeDamage(int& lives, int damage) subtracts something from the player’s lives – as a reference, so that the player really has fewer lives afterwards. The damage itself is passed by value because it doesn’t have to be changed."
   },
   {
    "art": "Practice",
    "frage": "Write a function `doubleIt` that doubles an `int` variable via a reference.",
    "erklaerung": "The & after int makes x a reference to the variable passed in.",
    "tipp": "void name(int& x) { … }",
    "muster": "void doubleIt(int& x) { x = x * 2; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Parameters are in the definition, arguments in the call – number and types have to match.",
    "The default is passing a copy; changes stay inside the function.",
    "With `&` a parameter becomes a reference to the original.",
    "`const &` saves copies of large values and protects them from changes."
   ],
   "begriffe": [
    {
     "begriff": "Parameter",
     "erklaerung": "A placeholder in the function definition, e.g. `int a`."
    },
    {
     "begriff": "Argument",
     "erklaerung": "The actual value in the call, e.g. `4`."
    },
    {
     "begriff": "Passing by value",
     "erklaerung": "The function gets a copy."
    },
    {
     "begriff": "Reference",
     "erklaerung": "A second name for an existing variable (`int&`)."
    },
    {
     "begriff": "const reference",
     "erklaerung": "A reference through which you may only read."
    }
   ],
   "wiederholen": [
    "Explaining why `swap` needs a helper variable."
   ],
   "bonus": "Write `void sortThree(int& a, int& b, int& c)`, which sorts three variables in ascending order – using only your function `swap` and three comparisons.",
   "vorschau": "**C++ 11** is where you store many values of the same type in **arrays**."
  }
 }
});
