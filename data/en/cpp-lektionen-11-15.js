/* Englische Fassung der Lektionen cp 11–15 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "cp11": {
  "en": true,
  "warum": "Seven temperatures, ten game fields, 64 chess squares: as soon as there are several values of the same kind, individual variables (`t1`, `t2`, `t3` …) would be impractical. Arrays are the simplest collection in C++ and the basis that `std::vector` and strings build on.",
  "bezug": "The `for` loop from C++ 8 is the perfect tool for arrays: the loop counter becomes the index.",
  "erklaerung": [
   {
    "titel": "Creating an array",
    "text": "An array has a type, a name and a **fixed size** in square brackets:\n\n`int points[5] = {10, 20, 30, 40, 50};`\n\nAll elements have the same type. The size must be fixed at compile time and can’t change afterwards.",
    "analogie": "An array is like a **row of numbered lockers**: there are exactly as many lockers as were decided when it was built, and each has a number – starting at 0."
   },
   {
    "titel": "Access by index",
    "text": "`points[0]` is the **first** element, `points[4]` the **last** of five. With the index you can read and write: `points[2] = 99;`.\n\nWith a loop you go through all the elements:",
    "code": "int points[5] = {10, 20, 30, 40, 50};\nint sum = 0;\nfor (int i = 0; i < 5; i++) {\n    sum += points[i];\n}\nstd::cout << sum << std::endl;    // 150",
    "achtung": "C++ does **not** check the limits. `points[5]` is outside the array: the program reads or overwrites someone else’s memory – often without an error message, with wrong results or a crash. That’s why the loop runs with `i < 5`, not `i <= 5`."
   },
   {
    "titel": "Finding the maximum",
    "text": "A typical pattern: you remember the position of the largest value so far and compare every element with it.\n\n`int maxIndex = 0;` – then in the loop `if (values[i] > values[maxIndex]) maxIndex = i;`\n\nBecause `>` only switches for a **really** larger value, the first element wins in a tie."
   }
  ],
  "andersErklaert": "Imagine a **weekly planner on the fridge door**: seven boxes side by side, one per day. Instead of seven separate notes lying around, everything is in one row – and you can run your finger over it from left to right (the loop).\n\nThe special thing in C++: the first box has the number **0**. Monday is `day[0]`, Sunday `day[6]`. There is no box `day[7]` – whoever writes something there is scribbling on the fridge door next to it.",
  "beispiele": [
   {
    "titel": "Evaluating grades",
    "code": "#include <iostream>\n\nint main() {\n    int grades[6] = {2, 1, 3, 2, 4, 1};\n    int ones = 0;\n    int sum = 0;\n    for (int i = 0; i < 6; i++) {\n        sum += grades[i];\n        if (grades[i] == 1) {\n            ones++;\n        }\n    }\n    std::cout << \"Average: \" << sum / 6.0 << std::endl;\n    std::cout << \"Number of 1s: \" << ones << std::endl;\n    std::cout << \"First grade: \" << grades[0] << std::endl;\n    return 0;\n}",
    "zeilen": {
     "4": "An array with six `int` values, filled with starting values straight away.",
     "7": "The index runs from 0 to 5 – exactly six passes.",
     "8": "`grades[i]` is the element at position `i`.",
     "13": "Thanks to `6.0` the division is done as a decimal number (C++ 3): average 2.16667.",
     "15": "The first element has the index **0**."
    },
    "variante": {
     "titel": "Variant: <= instead of <",
     "code": "#include <iostream>\n\nint main() {\n    int grades[6] = {2, 1, 3, 2, 4, 1};\n    int ones = 0;\n    int sum = 0;\n    for (int i = 0; i <= 6; i++) {\n        sum += grades[i];\n        if (grades[i] == 1) {\n            ones++;\n        }\n    }\n    std::cout << \"Average: \" << sum / 6.0 << std::endl;\n    std::cout << \"Number of 1s: \" << ones << std::endl;\n    std::cout << \"First grade: \" << grades[0] << std::endl;\n    return 0;\n}",
     "erklaerung": "With `i <= 6` the loop also reads `grades[6]` – an element that doesn’t exist. What is in memory there is chance: the average may be right or completely wrong. That’s exactly why these bugs are so tricky in C++."
    },
    "fehler": [
     {
      "titel": "Too many starting values",
      "code": "#include <iostream>\n\nint main() {\n    int values[3] = {1, 2, 3, 4};\n    std::cout << values[0] << std::endl;\n    return 0;\n}",
      "erklaerung": "The array has room for 3 values but gets 4. Here the compiler pays attention: `excess elements in array initializer`."
     },
     {
      "titel": "Printing an array as a whole",
      "code": "#include <iostream>\n\nint main() {\n    int values[3] = {1, 2, 3};\n    std::cout << values << std::endl;\n    return 0;\n}",
      "erklaerung": "No error, but instead of `1 2 3` a strange number appears – the **memory address** of the array (more on that in phase 3). Arrays are printed element by element with a loop."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The weather week",
   "text": "Read in the daily maximum temperatures of one week – **seven whole numbers**, Monday to Sunday – and store them in an **array**. Then print:\n\n```\nAverage: 21\nWarmest day: 4 (25 degrees)\nDays above 20 degrees: 4\n```\n\n- **Average** as an exact decimal number\n- **Warmest day** as day number 1–7 (Monday = 1); in a tie the **first** of these days\n- **Days above 20 degrees**: really greater than 20",
   "anforderungen": [
    "The values are in an array `int …[7]`.",
    "Reading and evaluating with `for` loops.",
    "For the output, the index is converted into a day number starting at 1."
   ],
   "erlaubt": [
    "Arrays, `for`",
    "`if`, operators"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    // 1. Create an array for 7 temperatures and read them in\n\n    // 2. Work out the average, the warmest day and the days above 20 degrees\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "An array `int …[7]`"
    },
    {
     "label": "Uses a `for` loop"
    },
    {
     "label": "Week 1: average 21, warmest day 4 (25 degrees), 4 days above 20"
    },
    {
     "label": "Week 2: cold week, 0 days above 20"
    },
    {
     "label": "Week 3: exact average 19.5714, tie → day 2, exactly 20 doesn’t count"
    },
    {
     "label": "Tie on the first and last day → day 1"
    }
   ],
   "hilfen": [
    "Three parts: read in, go through, print. While going through you can add up, remember the warmest day and count the warm days at the same time in **one** loop. Remember: the index starts at 0, the day number at 1.",
    "`int temp[7];` and `for (int i = 0; i < 7; i++) { std::cin >> temp[i]; }`. For the warmest day `int maxIndex = 0;` and `if (temp[i] > temp[maxIndex]) maxIndex = i;`. Printing the day number: `maxIndex + 1`. Average: `sum / 7.0`.",
    {
     "text": "Skeleton:",
     "code": "int temp[7];\nfor (int i = 0; i < ___; i++) {\n    std::cin >> temp[___];\n}\n\nint sum = 0;\nint maxIndex = 0;\nint warm = 0;\nfor (int i = 0; i < 7; i++) {\n    sum += ___;\n    if (temp[i] > temp[___]) {\n        maxIndex = i;\n    }\n    if (___) {\n        warm++;\n    }\n}\nstd::cout << \"Average: \" << sum / ___ << std::endl;\nstd::cout << \"Warmest day: \" << ___ << \" (\" << temp[maxIndex] << \" degrees)\" << std::endl;\nstd::cout << \"Days above 20 degrees: \" << warm << std::endl;"
    },
    {
     "text": "A comparable program – **goal scorers**:",
     "code": "#include <iostream>\n\nint main() {\n    int goals[5];\n    for (int i = 0; i < 5; i++) {\n        std::cin >> goals[i];\n    }\n    int bestIndex = 0;\n    int total = 0;\n    for (int i = 0; i < 5; i++) {\n        total += goals[i];\n        if (goals[i] > goals[bestIndex]) {\n            bestIndex = i;\n        }\n    }\n    std::cout << \"Total: \" << total << std::endl;\n    std::cout << \"Best match day: \" << bestIndex + 1 << std::endl;\n    return 0;\n}",
     "erklaerung": "First read in, then in one loop add up and remember the maximum via its index. For the output the index (from 0) becomes a number from 1."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int temp[7];\n    std::cout << \"Temperatures: \";\n    for (int i = 0; i < 7; i++) {\n        std::cin >> temp[i];\n    }\n\n    int sum = 0;\n    int maxIndex = 0;\n    int warm = 0;\n    for (int i = 0; i < 7; i++) {\n        sum += temp[i];\n        if (temp[i] > temp[maxIndex]) {\n            maxIndex = i;\n        }\n        if (temp[i] > 20) {\n            warm++;\n        }\n    }\n\n    std::cout << \"Average: \" << sum / 7.0 << std::endl;\n    std::cout << \"Warmest day: \" << maxIndex + 1 << \" (\" << temp[maxIndex] << \" degrees)\" << std::endl;\n    std::cout << \"Days above 20 degrees: \" << warm << std::endl;\n    return 0;\n}",
    "erklaerung": "The first loop fills the array, the second evaluates it. `maxIndex` remembers the **position** of the warmest day; because it only switches with `>`, the earlier day wins in a tie. For the output the index (0–6) becomes the day number (1–7) with `+ 1`. `sum / 7.0` divides as a decimal number, so 19.5714 appears instead of 19."
   }
  },
  "zusatzaufgabe": {
   "titel": "Printing backwards",
   "text": "Read five numbers into an array and print them in reverse order. Watch out for the start and end value of the index.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int numbers[5];\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "frage": "An array has 10 elements. Which index does the **last** one have?",
    "optionen": [
     "10",
     "9",
     "11",
     "1"
    ],
    "erklaerung": "Counting starts at 0: the indices go from 0 to 9."
   },
   {
    "art": "Prediction",
    "frage": "What does this code print?",
    "optionen": [
     "`10`",
     "`25`",
     "`15`",
     "`35`"
    ],
    "erklaerung": "a[0] is 5, a[3] is 20 – together 25. This value ends up in a[1]."
   },
   {
    "art": "Find the bug",
    "frage": "What is dangerous about this loop?",
    "code": "int values[5] = {1, 2, 3, 4, 5};\nfor (int i = 1; i <= 5; i++) {\n    std::cout << values[i] << std::endl;\n}",
    "optionen": [
     "Nothing",
     "It skips values[0] and reads values[5], which doesn’t exist",
     "It prints everything twice",
     "Arrays mustn’t be used in loops"
    ],
    "erklaerung": "Correct would be `for (int i = 0; i < 5; i++)`. Accessing values[5] reads someone else’s memory."
   },
   {
    "frage": "Why is access outside the array limits particularly tricky in C++?",
    "muster": "Because C++ doesn’t check the limits and usually no error message appears. The program simply reads the memory next to it or overwrites other data there. Sometimes the result happens to be right, sometimes it is wrong, sometimes the program crashes – and that can change every time it starts. Such bugs are hard to find and can even be security holes."
   },
   {
    "art": "Practice",
    "frage": "Create an array `values` with the three numbers 4, 8 and 15.",
    "erklaerung": "Type, name, size in square brackets, starting values in curly braces.",
    "tipp": "type name[size] = { … };",
    "muster": "int values[3] = {4, 8, 15};"
   }
  ],
  "abschluss": {
   "gelernt": [
    "An array stores a fixed number of values of the same type.",
    "The index starts at 0; the last element has the index size − 1.",
    "With `for (int i = 0; i < n; i++)` you go through all elements.",
    "C++ doesn’t check array limits – mistakes often go unnoticed."
   ],
   "begriffe": [
    {
     "begriff": "Array",
     "erklaerung": "A fixed row of values of the same type."
    },
    {
     "begriff": "Index",
     "erklaerung": "The position of an element, starting at 0."
    },
    {
     "begriff": "Element",
     "erklaerung": "A single value in the array."
    },
    {
     "begriff": "Buffer overflow",
     "erklaerung": "Access beyond the end of an array."
    }
   ],
   "wiederholen": [
    "Explaining why `maxIndex + 1` is printed in the solution."
   ],
   "bonus": "Add the **coldest** day and the **biggest temperature change** between two consecutive days. For the change you compare `temp[i]` with `temp[i + 1]` – how far may `i` run then?",
   "vorschau": "In **C++ 12** you meet `std::vector`: a list that can grow as much as you like – without a fixed size."
  }
 },
 "cp12": {
  "en": true,
  "warum": "Usually you don’t know beforehand how many values will come: shopping lists, chat messages, high scores. `std::vector` is the most important container in C++ and is found in almost every C++ program. Where other languages say “list”, C++ says “vector”.",
  "bezug": "A `std::vector` works like an array from C++ 11 – index from 0, access with `[]` – but it can grow and knows its own size.",
  "erklaerung": [
   {
    "titel": "Creating and filling a vector",
    "text": "For `std::vector` you need `#include <vector>`. Always include it yourself – even if a program sometimes works without it because another library like `<iostream>` happens to bring it along. With a different compiler it then breaks. The angle brackets say **which type** the elements have:",
    "code": "std::vector<int> scores;          // empty\nscores.push_back(120);            // add at the end\nscores.push_back(80);\nstd::cout << scores.size() << std::endl;    // 2\nstd::cout << scores[0] << std::endl;        // 120",
    "analogie": "A `std::vector` is like an **expanding file**: it gets thicker with every new sheet (`push_back`), and you can count how many sheets are in it at any time (`size()`)."
   },
   {
    "titel": "Going through it",
    "text": "The **range-based** `for` loop goes through every element in turn – without an index:\n\n`for (int s : scores) { std::cout << s << std::endl; }`\n\nIf you need the position (e.g. for numbering), you use the classic loop with `std::size_t i` – the type that `size()` returns too.",
    "achtung": "`scores[i]` does **not** check the limits (as with arrays). `scores.at(i)` checks them and stops the program with a wrong index – safer while learning and testing."
   },
   {
    "titel": "Reading until no more input comes",
    "text": "`std::cin >> word` is itself a condition: it is **true** if reading worked and **false** if the input has ended. That lets you read elegantly until an end word comes or there is nothing left:\n\n`while (std::cin >> word && word != \"done\") { … }`"
   }
  ],
  "andersErklaert": "An array is an **egg box** with exactly 10 hollows – no more fit in. A `std::vector` is a **shopping basket**: you put in as many things as you like (`push_back`), and at the checkout someone counts them (`size()`).\n\nAnd reading in? That’s like **unpacking a bag**: you keep reaching in until you come across the note “done” – or until the bag is empty. Your program has to recognise both.",
  "beispiele": [
   {
    "titel": "Collecting measurements",
    "labor": {
     "cpp": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<double> values;\n    double x = 0;\n    while (std::cin >> x) {\n        values.push_back(x);\n    }\n    double sum = 0;\n    for (double v : values) {\n        sum += v;\n    }\n    std::cout << values.size() << \" values, sum \" << sum << std::endl;\n    if (!values.empty()) {\n        std::cout << \"Last value: \" << values.back() << std::endl;\n    }\n    return 0;\n}"
    },
    "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<double> values;\n    double x = 0;\n    while (std::cin >> x) {\n        values.push_back(x);\n    }\n    double sum = 0;\n    for (double v : values) {\n        sum += v;\n    }\n    std::cout << values.size() << \" values, sum \" << sum << std::endl;\n    if (!values.empty()) {\n        std::cout << \"Last value: \" << values.back() << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "2": "Without `#include <vector>` the compiler doesn’t know `std::vector`.",
     "5": "An empty vector for decimal numbers.",
     "7": "Read as long as numbers come. When the input ends, the condition becomes false.",
     "8": "Every value read is added at the end.",
     "11": "Range-based `for` loop: `v` is every element in turn.",
     "15": "`empty()` checks whether the vector is empty; `back()` returns the last element."
    },
    "variante": {
     "titel": "Variant: back() without checking",
     "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<double> values;\n    double x = 0;\n    while (std::cin >> x) {\n        values.push_back(x);\n    }\n    double sum = 0;\n    for (double v : values) {\n        sum += v;\n    }\n    std::cout << values.size() << \" values, sum \" << sum << std::endl;\n    std::cout << \"Last value: \" << values.back() << std::endl;\n    return 0;\n}",
     "erklaerung": "Without the check with `empty()`, `back()` is also called on an empty vector – that is undefined behaviour. Leave the input box empty and try it: you get nonsense or a crash."
    },
    "fehler": [
     {
      "titel": "Access past the end",
      "code": "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> numbers = {4, 8, 15};\n    std::cout << numbers.at(3) << std::endl;\n    return 0;\n}",
      "erklaerung": "The vector only has positions 0 to 2. `at(3)` notices that and stops the program – in the lab “Program aborted” appears. With `numbers[3]` there would be no check but an unpredictable value."
     },
     {
      "titel": "Wrong type added",
      "code": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<int> numbers;\n    std::string text = \"ten\";\n    numbers.push_back(text);\n    return 0;\n}",
      "erklaerung": "A `std::vector<int>` only takes whole numbers. The compiler reports adding a text as an error."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The shopping list",
   "text": "Write a shopping list. The program reads items (one word each) until the word `done` comes – **or** until the input ends. Then it prints the number and the numbered list:\n\n```\nItems: 3\n1. Milk\n2. Bread\n3. Apples\n```\n\nIf the list is empty, this appears instead of the numbering: `The list is empty.`",
   "anforderungen": [
    "The items are stored in a `std::vector<std::string>`.",
    "New items are added with `push_back`.",
    "The number comes from `size()`.",
    "The program also ends without `done` when no more input comes."
   ],
   "erlaubt": [
    "`std::vector`, `push_back`, `size()`, `empty()`",
    "`while`, `for`"
   ],
   "start": {
    "cpp": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    // Read items until \"done\" comes or the input ends\n\n    // Print the number and the numbered list\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "A `std::vector<std::string>`"
    },
    {
     "label": "Uses `push_back`"
    },
    {
     "label": "Uses `size()`"
    },
    {
     "label": "Milk, Bread, Apples → `Items: 3` and a numbered list"
    },
    {
     "label": "Only `done` → `Items: 0` and `The list is empty.`"
    },
    {
     "label": "After `done` nothing more is read"
    },
    {
     "label": "`Coffee` after `done` doesn’t appear"
    },
    {
     "label": "Without `done`: the program still ends with 2 items"
    }
   ],
   "hilfen": [
    "The reading loop needs two reasons to stop: the word `done` and the end of the input. Both can be checked in a single `while` condition. For the numbering you need the position – so the classic `for` loop.",
    "`while (std::cin >> item && item != \"done\") { list.push_back(item); }`. After that `if (list.empty())` for the empty list, otherwise `for (std::size_t i = 0; i < list.size(); i++)` and `i + 1` as the number.",
    {
     "text": "Skeleton:",
     "code": "std::vector<std::string> list;\nstd::string item;\nwhile (std::cin >> item && item != \"___\") {\n    list.___(item);\n}\nstd::cout << \"Items: \" << list.___() << std::endl;\nif (list.___()) {\n    std::cout << \"The list is empty.\" << std::endl;\n} else {\n    for (std::size_t i = 0; i < list.size(); i++) {\n        std::cout << ___ << \". \" << list[i] << std::endl;\n    }\n}"
    },
    {
     "text": "A comparable program – **guest list**:",
     "code": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> guests;\n    std::string name;\n    while (std::cin >> name && name != \"end\") {\n        guests.push_back(name);\n    }\n    std::cout << \"Guests: \" << guests.size() << std::endl;\n    for (std::size_t i = 0; i < guests.size(); i++) {\n        std::cout << i + 1 << \") \" << guests[i] << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "The condition `std::cin >> name && name != \"end\"` ends the loop at the end word **and** at the end of the input. The numbering comes from the index plus 1."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> list;\n    std::string item;\n    std::cout << \"Items (finish with done): \";\n    while (std::cin >> item && item != \"done\") {\n        list.push_back(item);\n    }\n\n    std::cout << \"Items: \" << list.size() << std::endl;\n    if (list.empty()) {\n        std::cout << \"The list is empty.\" << std::endl;\n    } else {\n        for (std::size_t i = 0; i < list.size(); i++) {\n            std::cout << i + 1 << \". \" << list[i] << std::endl;\n        }\n    }\n    return 0;\n}",
    "erklaerung": "`std::cin >> item` is false as soon as the input has ended; `item != \"done\"` stops at the end word. Combined with `&&` the loop ends in both cases – without the first condition the program would run endlessly if `done` were missing. The index `i` is of type `std::size_t` because `size()` returns this type; for the display `i + 1` is printed."
   }
  },
  "zusatzaufgabe": {
   "titel": "Duplicate items",
   "text": "Extend the list: if an item is already on it, it isn’t added again, and instead `Milk is already on the list.` appears.",
   "start": {
    "cpp": "#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> list;\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this code print?",
    "optionen": [
     "`3 7`",
     "`3 3`",
     "`2 3`",
     "`3 9`"
    ],
    "erklaerung": "Three elements; v[1] is the second – the 3."
   },
   {
    "frage": "What distinguishes `v.at(i)` from `v[i]`?",
    "optionen": [
     "at is faster",
     "at checks whether the index is valid",
     "at always returns the first element",
     "There is no difference"
    ],
    "erklaerung": "at() checks the limits and stops with an invalid index; [] doesn’t check."
   },
   {
    "frage": "When is `while (std::cin >> x)` false?",
    "optionen": [
     "When x equals 0",
     "When reading doesn’t work, e.g. at the end of the input",
     "Never",
     "After exactly 10 passes"
    ],
    "erklaerung": "The reading expression is true as long as reading was successful – no matter which value."
   },
   {
    "frage": "When would you use an array and when a `std::vector`?",
    "muster": "I use an array when the number is fixed when writing the program and never changes, for example seven weekdays. I use a std::vector when the number is only known when the program runs or changes, for example for a shopping list. In modern C++ std::vector is usually the better choice because it knows its size and can grow."
   },
   {
    "art": "Practice",
    "frage": "Add the number 4 to the vector `numbers`.",
    "erklaerung": "push_back adds an element at the end.",
    "tipp": "vector.push_back(value);",
    "muster": "numbers.push_back(4);"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`std::vector<type>` is a list that can grow (`#include <vector>`).",
    "`push_back` adds, `size()` counts, `empty()` checks for empty.",
    "Range-based `for` loop for all elements, classic loop with `std::size_t` when you need the index.",
    "`while (std::cin >> x && …)` reads until the end word or the end of the input."
   ],
   "begriffe": [
    {
     "begriff": "std::vector",
     "erklaerung": "A dynamic list from the standard library."
    },
    {
     "begriff": "Container",
     "erklaerung": "An object that manages several elements."
    },
    {
     "begriff": "push_back",
     "erklaerung": "Adds an element at the end."
    },
    {
     "begriff": "Template argument",
     "erklaerung": "The type in angle brackets, e.g. `<int>`."
    }
   ],
   "wiederholen": [
    "Explaining why the reading loop needs two conditions."
   ],
   "bonus": "Also print the shopping list **backwards** and find the **longest** item name. Tip: `list[i].length()` returns the length of a text – more on that in C++ 13.",
   "vorschau": "In **C++ 13** you work with texts using `std::string`: cutting out parts, converting letters, putting them together."
  }
 },
 "cp13": {
  "en": true,
  "warum": "User names, file names, codes, search terms: texts constantly have to be made uniform and taken apart. If you master `std::string`, you can clean up input, create formats and analyse data.",
  "bezug": "In many ways a `std::string` behaves like a `std::vector` of characters (C++ 12): `size()`, access with `[]`, going through it with `for`.",
  "erklaerung": [
   {
    "titel": "Length and single characters",
    "text": "- `text.length()` (or `text.size()`) – the number of characters\n- `text[0]` – the first character, a `char`\n- `text + \"!\"` – putting texts together\n- `text.substr(start, length)` – part of the text; `start` counts **from 0**",
    "code": "std::string name = \"Lovelace\";\nstd::cout << name.length() << std::endl;        // 8\nstd::cout << name[0] << std::endl;              // L\nstd::cout << name.substr(0, 4) << std::endl;    // Love",
    "analogie": "A `std::string` is like a **string of letter beads**, each bead with a number from 0. `substr` cuts out a piece, `+` ties two strings together."
   },
   {
    "titel": "Upper and lower case",
    "text": "`std::tolower(c)` and `std::toupper(c)` from `<cctype>` convert **a single character**. For a whole text you go through every character with a reference:\n\n`for (char& c : text) { c = std::tolower(c); }`\n\nThe `&` makes sure the characters in the text itself are changed – as with the references from C++ 10.",
    "achtung": "Letters like `ä` or `é` consist internally of **two** bytes. `std::tolower` and `length()` work byte by byte: `\"Äpfel\".length()` is 6, and `Ä` doesn’t become `ä`. There are separate libraries for such cases – in this lesson we stick to letters without accents."
   },
   {
    "titel": "Careful with substr",
    "text": "If the text is shorter than requested, `substr` simply returns as much as there is: `\"Li\".substr(0, 3)` gives `\"Li\"`. But if even the **start** is beyond the end, the program stops."
   }
  ],
  "andersErklaert": "Imagine you are making **name badges for a class reunion**:\n\n- You take the initials from the first letter of each name – `firstName[0]`.\n- For the user name you stick first and last name together with a dot and write everything in lower case – `+` and `tolower`.\n- For the code you cut off the first three letters of the last name and write them in capitals – `substr` and `toupper`.\n\nYou practise exactly these three moves in the task.",
  "beispiele": [
   {
    "titel": "A file name is created",
    "code": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"My Report\";\n    std::string file = title + \".txt\";\n    for (char& c : file) {\n        if (c == ' ') {\n            c = '_';\n        } else {\n            c = std::tolower(c);\n        }\n    }\n    std::cout << file << std::endl;\n    std::cout << \"Length: \" << file.length() << std::endl;\n    std::cout << \"Extension: \" << file.substr(file.length() - 4) << std::endl;\n    return 0;\n}",
    "zeilen": {
     "1": "`<cctype>` contains `std::tolower` and `std::toupper`.",
     "7": "Texts are put together with `+`.",
     "8": "Every character by **reference**: changes end up in the text itself.",
     "9": "Single characters go in **single** quotation marks.",
     "15": "Output: `my_report.txt`.",
     "17": "`substr` with only one value returns everything from this position: `.txt`."
    },
    "variante": {
     "titel": "Variant: without &",
     "code": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string title = \"My Report\";\n    std::string file = title + \".txt\";\n    for (char c : file) {\n        if (c == ' ') {\n            c = '_';\n        } else {\n            c = std::tolower(c);\n        }\n    }\n    std::cout << file << std::endl;\n    std::cout << \"Length: \" << file.length() << std::endl;\n    std::cout << \"Extension: \" << file.substr(file.length() - 4) << std::endl;\n    return 0;\n}",
     "erklaerung": "Without `&`, `c` is only a **copy** of the character. The copy is changed, the text stays `My Report.txt`. The same difference as with parameters in C++ 10."
    },
    "fehler": [
     {
      "titel": "A character in double quotation marks",
      "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string text = \"Hello\";\n    if (text[0] == \"H\") {\n        std::cout << \"Starts with H\" << std::endl;\n    }\n    return 0;\n}",
      "erklaerung": "`text[0]` is a single character (`char`), but `\"H\"` is a text. The comparison isn’t allowed like this; correct is `'H'` with single quotation marks."
     },
     {
      "titel": "Adding two text literals",
      "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string greeting = \"Hello, \" + \"world\";\n    std::cout << greeting << std::endl;\n    return 0;\n}",
      "erklaerung": "Two texts in quotation marks aren’t `std::string` objects yet and can’t be joined with `+` – the compiler reports an error. At least one side has to be a `std::string`, e.g. `std::string(\"Hello, \") + \"world\"`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The user name generator",
   "text": "Read in a **first name** and a **last name** (one word each, without accented letters) and create from them:\n\n```\nInitials: A.L.\nUsername: ada.lovelace\nLength: 12\nCode: LOV\n```\n\n- **Initials**: the first letter of each name with a dot\n- **Username**: first name, dot, last name – all in lower case\n- **Length**: the number of characters of the user name\n- **Code**: the first three letters of the last name in capitals (fewer for shorter last names)",
   "anforderungen": [
    "The user name is created with `+` from the first name, `\".\"` and the last name.",
    "Lower and upper case with `std::tolower` and `std::toupper`.",
    "The code is created with `substr`.",
    "The length comes from `length()` or `size()`."
   ],
   "erlaubt": [
    "`std::string`, `length()`, `substr`, `+`, `[]`",
    "`std::tolower`, `std::toupper` from `<cctype>`",
    "`for (char& c : text)`"
   ],
   "start": {
    "cpp": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string firstName;\n    std::string lastName;\n    std::cout << \"First name: \";\n    std::cin >> firstName;\n    std::cout << \"Last name: \";\n    std::cin >> lastName;\n\n    // Print the initials, user name, length and code\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Uses `substr`"
    },
    {
     "label": "Uses `std::tolower`"
    },
    {
     "label": "Uses `std::toupper`"
    },
    {
     "label": "Uses `length()` or `size()`"
    },
    {
     "label": "Ada Lovelace → A.L., ada.lovelace, 12, LOV"
    },
    {
     "label": "Alan Turing → A.T., alan.turing, 11, TUR"
    },
    {
     "label": "Input in capitals → user name still in lower case"
    },
    {
     "label": "Short last name `Li` → code `LI` (no crash)"
    }
   ],
   "hilfen": [
    "Four separate outputs. For the initials you need the first character of each. For the user name, first put it together, then convert every character. For the code, first cut it out, then convert every character.",
    "Initials: `firstName[0] << \".\" << lastName[0] << \".\"`. User name: `std::string user = firstName + \".\" + lastName;` and `for (char& c : user) { c = std::tolower(c); }`. Code: `std::string code = lastName.substr(0, 3);` and the same with `std::toupper`.",
    {
     "text": "Skeleton:",
     "code": "std::cout << \"Initials: \" << firstName[___] << \".\" << lastName[___] << \".\" << std::endl;\n\nstd::string user = firstName + ___ + lastName;\nfor (char& c : user) {\n    c = std::___(c);\n}\nstd::cout << \"Username: \" << user << std::endl;\nstd::cout << \"Length: \" << user.___() << std::endl;\n\nstd::string code = lastName.substr(___, ___);\nfor (char& c : code) {\n    c = std::___(c);\n}\nstd::cout << \"Code: \" << code << std::endl;"
    },
    {
     "text": "A comparable program – **hashtag generator**:",
     "code": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string word;\n    std::cin >> word;\n    std::string tag = \"#\" + word;\n    for (char& c : tag) {\n        c = std::tolower(c);\n    }\n    std::cout << tag << \" (\" << tag.length() << \" characters)\" << std::endl;\n    std::cout << \"Start: \" << word.substr(0, 2) << std::endl;\n    return 0;\n}",
     "erklaerung": "Putting together with `+`, converting character by character by reference, the length with `length()` and cutting out a part with `substr`."
    }
   ],
   "loesung": {
    "cpp": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string firstName;\n    std::string lastName;\n    std::cout << \"First name: \";\n    std::cin >> firstName;\n    std::cout << \"Last name: \";\n    std::cin >> lastName;\n\n    std::cout << \"Initials: \" << firstName[0] << \".\" << lastName[0] << \".\" << std::endl;\n\n    std::string user = firstName + \".\" + lastName;\n    for (char& c : user) {\n        c = std::tolower(c);\n    }\n    std::cout << \"Username: \" << user << std::endl;\n    std::cout << \"Length: \" << user.length() << std::endl;\n\n    std::string code = lastName.substr(0, 3);\n    for (char& c : code) {\n        c = std::toupper(c);\n    }\n    std::cout << \"Code: \" << code << std::endl;\n    return 0;\n}",
    "erklaerung": "`firstName[0]` is the first character. The user name is put together with `+` and then written in lower case character by character – the `&` in the loop makes sure the characters in the text itself are changed. `substr(0, 3)` returns at most three characters; for `Li` it is just two. The initials are also right for `MAX`, because only the first character is printed there."
   }
  },
  "zusatzaufgabe": {
   "titel": "Palindrome checker",
   "text": "Read in a word and check whether it is the same forwards and backwards (e.g. `Otto`, `Level`). Upper and lower case shouldn’t matter.",
   "start": {
    "cpp": "#include <cctype>\n#include <iostream>\n#include <string>\n\nint main() {\n    std::string word;\n    std::cin >> word;\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does `std::string(\"Programm\").substr(3, 4)` return?",
    "optionen": [
     "`\"gram\"`",
     "`\"ogra\"`",
     "`\"Prog\"`",
     "`\"ramm\"`"
    ],
    "erklaerung": "Start at index 3 (the g), four characters: gram."
   },
   {
    "frage": "Why is there an `&` in `for (char& c : text)`?",
    "optionen": [
     "Because characters are always references",
     "So that changes to c change the text itself",
     "So that the loop counts faster",
     "Without & the code can’t be compiled"
    ],
    "erklaerung": "Without &, c is a copy – changes would be lost."
   },
   {
    "art": "Find the bug",
    "frage": "Why can’t this line be compiled?",
    "code": "std::string s = \"Hello, \" + \"world\";",
    "optionen": [
     "A semicolon is missing",
     "Two text literals can’t be joined with +",
     "Commas aren’t allowed in texts",
     "std::string needs round brackets"
    ],
    "erklaerung": "At least one side has to be a std::string, e.g. std::string(\"Hello, \") + \"world\"."
   },
   {
    "frage": "Why should user names be written in lower case when they are created?",
    "muster": "So that the same person doesn’t count as two different users: “Ada.Lovelace” and “ada.lovelace” should be the same name. Names written uniformly in lower case can be reliably compared, searched and checked for duplicates. It also avoids mix-ups when logging in."
   },
   {
    "art": "Practice",
    "frage": "Store the first three characters of the string `text` in a new variable `shortText`.",
    "erklaerung": "substr(0, 3) starts at the first character and takes three.",
    "tipp": "text.substr(start, length)",
    "muster": "std::string shortText = text.substr(0, 3);"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`length()`, `[]`, `+` and `substr(start, length)` – counting starts at 0.",
    "`std::tolower` and `std::toupper` from `<cctype>` convert single characters.",
    "With `for (char& c : text)` you change every character in the text itself.",
    "Single characters in `'…'`, texts in `\"…\"`; accented letters consist of several bytes."
   ],
   "begriffe": [
    {
     "begriff": "std::string",
     "erklaerung": "The text data type of the standard library."
    },
    {
     "begriff": "char",
     "erklaerung": "A single character."
    },
    {
     "begriff": "substr",
     "erklaerung": "Returns part of a text."
    },
    {
     "begriff": "Normalising",
     "erklaerung": "Making texts uniform, e.g. all in lower case."
    }
   ],
   "wiederholen": [
    "Explaining why `\"Bo\"` and `\"Li\"` don’t cause a crash with `substr(0, 3)`."
   ],
   "bonus": "Create an email address `a.lovelace@school.test` from the first letter of the first name and the whole last name – all in lower case.",
   "vorschau": "In **C++ 14** you sort, search and count with ready-made **algorithms** from `<algorithm>` – without loops of your own."
  }
 },
 "cp14": {
  "en": true,
  "warum": "Almost every program needs sorting and searching. The standard library has tried-and-tested, fast algorithms for that. If you know them, you write shorter code with fewer bugs – and recognise them immediately in other people’s C++ code.",
  "bezug": "So far you wrote your own loops for the maximum and for counting (C++ 11). These algorithms do exactly that – with a single call on a `std::vector` from C++ 12.",
  "erklaerung": [
   {
    "titel": "begin() and end()",
    "text": "Algorithms work on a **range** that is fixed by a start and an end:\n\n- `v.begin()` points to the first element\n- `v.end()` points **behind** the last element\n\nThat way an algorithm can work with any container – vector, array or string.",
    "analogie": "`begin()` and `end()` are like **two bookmarks in a book**: one before the first page to be read, one right behind the last. Everything in between is processed."
   },
   {
    "titel": "Sorting, searching, counting",
    "text": "- `std::sort(v.begin(), v.end());` – sort in ascending order\n- `std::sort(v.begin(), v.end(), std::greater<int>());` – descending (needs `<functional>`)\n- `std::find(v.begin(), v.end(), x)` – searches for `x`; returns `v.end()` if nothing was found\n- `std::count(v.begin(), v.end(), x)` – how often `x` appears\n- `*std::max_element(v.begin(), v.end())` – the largest value",
    "code": "std::vector<int> v = {5, 2, 9, 2};\nstd::sort(v.begin(), v.end());                    // 2 2 5 9\nbool there = std::find(v.begin(), v.end(), 9) != v.end();   // true\nint twos = std::count(v.begin(), v.end(), 2);               // 2",
    "achtung": "`std::find` doesn’t return a truth value but a **position**. You check whether something was found with `!= v.end()`. And `*` in front of `std::max_element` gets the value at the position found – you mustn’t do that with an empty vector."
   }
  ],
  "andersErklaert": "Imagine a **card index of high scores**. You used to leaf through it by hand to find the highest value or to count how often a number appears. The standard library is like a **sorting machine in the office**: you put the pile in (from `begin()` to `end()`), press “sort”, “search” or “count” – done.\n\nIf the machine finds nothing when searching, it points to the place **behind** the pile – that’s `end()`.",
  "beispiele": [
   {
    "titel": "Analysing dice rolls",
    "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> rolls = {3, 6, 1, 6, 4, 2, 6};\n    std::cout << \"Sixes: \" << std::count(rolls.begin(), rolls.end(), 6) << std::endl;\n    std::cout << \"Highest: \" << *std::max_element(rolls.begin(), rolls.end()) << std::endl;\n    std::sort(rolls.begin(), rolls.end());\n    for (int r : rolls) {\n        std::cout << r << \" \";\n    }\n    std::cout << std::endl;\n    if (std::find(rolls.begin(), rolls.end(), 5) == rolls.end()) {\n        std::cout << \"No 5 rolled.\" << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "1": "The algorithms are in `<algorithm>`.",
     "7": "`std::count` counts how often 6 appears: 3.",
     "8": "`std::max_element` returns the position of the largest value, `*` gets the value: 6.",
     "9": "Sorts the vector **in place** in ascending order.",
     "14": "Nothing found means: the result is `end()`."
    },
    "variante": {
     "titel": "Variant: sorting in descending order",
     "code": "#include <algorithm>\n#include <functional>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> rolls = {3, 6, 1, 6, 4, 2, 6};\n    std::sort(rolls.begin(), rolls.end(), std::greater<int>());\n    for (int r : rolls) {\n        std::cout << r << \" \";\n    }\n    std::cout << std::endl;\n    return 0;\n}",
     "erklaerung": "With `std::greater<int>()` as the third argument, `std::sort` sorts in descending order: `6 6 6 4 3 2 1`. For that you need `#include <functional>`."
    },
    "fehler": [
     {
      "titel": "find used like a bool",
      "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v = {1, 2, 3};\n    if (std::find(v.begin(), v.end(), 7)) {\n        std::cout << \"found\" << std::endl;\n    }\n    return 0;\n}",
      "erklaerung": "`std::find` returns a position, not a truth value – the compiler rejects the condition. Correct: `std::find(…) != v.end()`."
     },
     {
      "titel": "begin and end mixed up",
      "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v = {3, 1, 2};\n    std::sort(v.end(), v.begin());\n    std::cout << v[0] << std::endl;\n    return 0;\n}",
      "erklaerung": "The range is “the wrong way round”. It compiles, but it is invalid: the program may crash or do nonsense. Always `begin()` first, then `end()`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The high score list",
   "text": "A game stores scores. First read the **number** `n`, then `n` scores and finally a score to **search for**. Then print:\n\n```\nPlace 1: 980\nPlace 2: 720\nPlace 3: 510\nIs 720 included? yes\nHow often: 1\n```\n\n- The **best three** scores, in descending order. If there are fewer than three, only as many as there are.\n- Whether the number searched for appears (`yes`/`no`) and how often.",
   "anforderungen": [
    "The scores are in a `std::vector<int>`.",
    "Sorting is done with `std::sort`.",
    "Searching is done with `std::find`, counting with `std::count`."
   ],
   "erlaubt": [
    "`std::sort`, `std::find`, `std::count`, `std::max_element`",
    "`std::greater<int>()`",
    "`std::vector`, loops"
   ],
   "start": {
    "cpp": "#include <algorithm>\n#include <functional>\n#include <iostream>\n#include <vector>\n\nint main() {\n    int n = 0;\n    std::cin >> n;\n    // Read n scores, then the number to search for\n\n    // Print the top 3, search and count\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "A `std::vector<int>`"
    },
    {
     "label": "Uses `std::sort`"
    },
    {
     "label": "Uses `std::find`"
    },
    {
     "label": "Uses `std::count`"
    },
    {
     "label": "Five values: top 3 980, 720, 510; 720 included, once"
    },
    {
     "label": "Only two values: no place 3; 75 not included"
    },
    {
     "label": "With two values no `Place 3` appears"
    },
    {
     "label": "Equal values: 200 three times"
    }
   ],
   "hilfen": [
    "First read everything in, then sort in descending order – after that the best values are at the front. For the top 3 you need a loop that stops at 3 **or** at the end of the vector.",
    "`std::sort(scores.begin(), scores.end(), std::greater<int>());`. Top 3: `for (std::size_t i = 0; i < scores.size() && i < 3; i++)`. Search: `std::find(scores.begin(), scores.end(), wanted) != scores.end()`. Count: `std::count(scores.begin(), scores.end(), wanted)`.",
    {
     "text": "Skeleton:",
     "code": "std::vector<int> scores;\nfor (int i = 0; i < n; i++) {\n    int s = 0;\n    std::cin >> s;\n    scores.push_back(s);\n}\nint wanted = 0;\nstd::cin >> wanted;\n\nstd::sort(scores.___(), scores.___(), std::greater<int>());\nfor (std::size_t i = 0; i < scores.size() && i < ___; i++) {\n    std::cout << \"Place \" << i + 1 << \": \" << scores[i] << std::endl;\n}\nbool found = std::find(scores.begin(), scores.end(), wanted) != ___;\nstd::cout << \"Is \" << wanted << \" included? \" << (found ? \"yes\" : \"no\") << std::endl;\nstd::cout << \"How often: \" << std::count(___, ___, wanted) << std::endl;"
    },
    {
     "text": "A comparable program – **favourite numbers**:",
     "code": "#include <algorithm>\n#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> numbers = {7, 3, 7, 1, 9};\n    std::sort(numbers.begin(), numbers.end());\n    std::cout << \"Smallest: \" << numbers[0] << std::endl;\n    if (std::find(numbers.begin(), numbers.end(), 3) != numbers.end()) {\n        std::cout << \"3 is included\" << std::endl;\n    }\n    std::cout << \"Sevens: \" << std::count(numbers.begin(), numbers.end(), 7) << std::endl;\n    return 0;\n}",
     "erklaerung": "Sorting, searching and counting – each with `begin()` and `end()`. `find` is compared with `end()`. The expression `condition ? \"yes\" : \"no\"` in the skeleton chooses one of two texts – a short form of `if`/`else`."
    }
   ],
   "loesung": {
    "cpp": "#include <algorithm>\n#include <functional>\n#include <iostream>\n#include <vector>\n\nint main() {\n    int n = 0;\n    std::cin >> n;\n    std::vector<int> scores;\n    for (int i = 0; i < n; i++) {\n        int s = 0;\n        std::cin >> s;\n        scores.push_back(s);\n    }\n    int wanted = 0;\n    std::cin >> wanted;\n\n    std::sort(scores.begin(), scores.end(), std::greater<int>());\n    for (std::size_t i = 0; i < scores.size() && i < 3; i++) {\n        std::cout << \"Place \" << i + 1 << \": \" << scores[i] << std::endl;\n    }\n\n    bool found = std::find(scores.begin(), scores.end(), wanted) != scores.end();\n    if (found) {\n        std::cout << \"Is \" << wanted << \" included? yes\" << std::endl;\n    } else {\n        std::cout << \"Is \" << wanted << \" included? no\" << std::endl;\n    }\n    std::cout << \"How often: \" << std::count(scores.begin(), scores.end(), wanted) << std::endl;\n    return 0;\n}",
    "erklaerung": "`std::greater<int>()` sorts in descending order, so the best values are at the front. The loop condition `i < scores.size() && i < 3` stops after three places – or earlier if there are fewer values. `std::find` returns `end()` if nothing was found; `std::count` counts all occurrences. None of these tasks needs a search or counting loop of its own."
   }
  },
  "zusatzaufgabe": {
   "titel": "Without duplicates",
   "text": "Print the scores sorted and **without duplicate values**. Tip: after sorting, `std::unique` helps – find out what it returns."
  },
  "quiz": [
   {
    "frage": "What does `std::find` return if the value doesn’t appear?",
    "optionen": [
     "`-1`",
     "`false`",
     "`v.end()`",
     "`0`"
    ],
    "erklaerung": "The position behind the last element – that’s why you check `!= v.end()`."
   },
   {
    "art": "Prediction",
    "frage": "What is in `v[0]` after sorting?",
    "optionen": [
     "`4`",
     "`1`",
     "`9`",
     "`7`"
    ],
    "erklaerung": "std::sort sorts in ascending order – the smallest element is at the front."
   },
   {
    "frage": "What does the `*` in `*std::max_element(v.begin(), v.end())` stand for?",
    "optionen": [
     "Multiplication",
     "It gets the value at the position found",
     "It sorts first",
     "It counts all elements"
    ],
    "erklaerung": "max_element returns a position; * reads the value there. More on this principle in phase 3 (pointers)."
   },
   {
    "frage": "Why is it usually better to use `std::sort` instead of writing a sorting algorithm yourself?",
    "muster": "std::sort is thoroughly tested, very fast and works for many data types. A sorting algorithm you write yourself needs more code, is more error-prone and usually slower. Also, other programmers understand std::sort immediately, while they would first have to read someone else’s sorting code. Writing it yourself is mainly worthwhile for learning how sorting works."
   },
   {
    "art": "Practice",
    "frage": "Sort the vector `numbers` in ascending order.",
    "erklaerung": "The range goes from begin() to end().",
    "tipp": "std::sort(start, end);",
    "muster": "std::sort(numbers.begin(), numbers.end());"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Algorithms work on ranges from `begin()` to `end()`.",
    "`std::sort` sorts, with `std::greater<int>()` in descending order.",
    "`std::find` returns a position; not found means `== end()`.",
    "`std::count` counts, `*std::max_element` returns the maximum."
   ],
   "begriffe": [
    {
     "begriff": "Algorithm",
     "erklaerung": "A fixed sequence of steps, e.g. for sorting."
    },
    {
     "begriff": "Iterator",
     "erklaerung": "A position in a container, e.g. `begin()`."
    },
    {
     "begriff": "Range",
     "erklaerung": "All elements from a start up to before an end."
    },
    {
     "begriff": "std::greater",
     "erklaerung": "A comparison for sorting in descending order."
    }
   ],
   "wiederholen": [
    "Explaining why `end()` points behind the last element."
   ],
   "bonus": "Add the average of all scores with `std::accumulate` from `<numeric>`. Make sure the result becomes a decimal number.",
   "vorschau": "In **C++ 15** you meet `std::map`: finding values via a key – for example how often each word appears in a text."
  }
 },
 "cp15": {
  "en": true,
  "warum": "Word counters, phone books, stock levels, player statistics: as soon as you want to find values by a name instead of a position, you need a map. Next to `std::vector` it is the most important container in C++.",
  "bezug": "If you know Python: `std::map` corresponds to a dictionary – with the difference that the keys are always **sorted**. You know reading until the end of the input from C++ 12.",
  "erklaerung": [
   {
    "titel": "Creating and using a map",
    "text": "The angle brackets contain the type of the **key** and of the **value**. For `std::map` you need `#include <map>`:",
    "code": "std::map<std::string, int> stock;\nstock[\"apples\"] = 12;\nstock[\"pears\"] = 5;\nstock[\"apples\"] += 3;                     // now 15\nstd::cout << stock[\"apples\"] << std::endl;",
    "analogie": "A `std::map` is like a **phone book**: you look up a name (key) and find the number (value). And as in the phone book, everything is sorted alphabetically."
   },
   {
    "titel": "Counting with []",
    "text": "If a key doesn’t exist yet, `[]` creates it **automatically** – with the starting value 0 for numbers. That’s why counting works in one line:\n\n`counter[word]++;`\n\nAt the first occurrence the entry is created with 0 and increased to 1, after that it is only increased.",
    "achtung": "Exactly this property can get in the way: even **reading** with `stock[\"kiwis\"]` creates the entry “kiwis” with 0. To just look something up you use `stock.contains(\"kiwis\")` (C++20) or `stock.count(\"kiwis\")`."
   },
   {
    "titel": "Going through all pairs",
    "text": "With a **structured binding** you get the key and the value directly as two names:\n\n`for (const auto& [name, amount] : stock) { … }`\n\n`auto` lets the compiler work out the type, `const &` avoids copies. The pairs come out **sorted by key**."
   }
  ],
  "andersErklaert": "Imagine a **tally sheet in a class representative election**. Every name mentioned gets a line; for every vote you put a tick behind it. If a new name comes up, you simply start a new line.\n\nThat’s exactly `counter[name]++`: find or create the line, add a tick. At the end you read the list from top to bottom – sorted alphabetically, because a `std::map` always keeps its lines in order.",
  "beispiele": [
   {
    "titel": "Counting votes",
    "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> votes;\n    std::string name;\n    while (std::cin >> name) {\n        votes[name]++;\n    }\n    for (const auto& [candidate, count] : votes) {\n        std::cout << candidate << \": \" << count << std::endl;\n    }\n    if (votes.contains(\"Mila\")) {\n        std::cout << \"Mila was voted for.\" << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "2": "Without `#include <map>`, `std::map` is unknown.",
     "6": "Key: text, value: whole number.",
     "9": "New name → create an entry with 0, then increase by 1. Known name → just increase.",
     "11": "Structured binding: `candidate` is the key, `count` the value. The output is sorted alphabetically.",
     "14": "`contains` only checks – it doesn’t create an entry."
    },
    "variante": {
     "titel": "Variant: looking up with []",
     "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> votes;\n    std::string name;\n    while (std::cin >> name) {\n        votes[name]++;\n    }\n    if (votes[\"Mila\"] > 0) {\n        std::cout << \"Mila was voted for.\" << std::endl;\n    }\n    for (const auto& [candidate, count] : votes) {\n        std::cout << candidate << \": \" << count << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "If nobody voted for Mila, `votes[\"Mila\"]` **creates** the entry with 0 – and suddenly `Mila: 0` is in the list. So use `contains` for looking things up."
    },
    "fehler": [
     {
      "titel": "include forgotten",
      "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::map<std::string, int> m;\n    m[\"a\"] = 1;\n    return 0;\n}",
      "erklaerung": "`no template named 'map' in namespace 'std'`: without `#include <map>` the compiler doesn’t know `std::map`."
     },
     {
      "titel": "Wrong value type",
      "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> ageOf;\n    ageOf[\"Ada\"] = \"seventeen\";\n    return 0;\n}",
      "erklaerung": "The value type is `int`, but a text is assigned – the compiler rejects that."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The word counter",
   "text": "Read words until the input ends (they may be on one or several lines) and count how often each word appears. Print:\n\n```\nand: 2\nball: 1\ndog: 1\nthe: 3\nDifferent words: 4\nMost frequent word: the (3)\n```\n\n- Every word with its count, sorted **alphabetically**\n- the number of different words\n- the most frequent word; in a tie the **alphabetically first**",
   "anforderungen": [
    "The count is kept in a `std::map<std::string, int>`.",
    "Counting is done with `[]` and `++`.",
    "The pairs are printed with a loop over the map.",
    "The number of different words comes from `size()`."
   ],
   "erlaubt": [
    "`std::map`, `[]`, `size()`, `contains`",
    "Structured binding `auto& [a, b]`",
    "`while (std::cin >> word)`"
   ],
   "start": {
    "cpp": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    // Read and count words\n\n    // Print all words with their count, the number of different words and the most frequent word\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "A `std::map<std::string, int>`"
    },
    {
     "label": "Counting with `[word]++`"
    },
    {
     "label": "Uses `size()`"
    },
    {
     "label": "Example sentence: alphabetical list, 4 words, most frequent `the (3)`"
    },
    {
     "label": "Tie → the alphabetically first word"
    },
    {
     "label": "Words over several lines"
    },
    {
     "label": "Only one word"
    }
   ],
   "hilfen": [
    "Three steps: count (one line in the loop), print everything (a loop over the map), find the maximum (another loop – or the same one). In a tie it helps that the map is already sorted alphabetically.",
    "Count: `while (std::cin >> word) { counter[word]++; }`. Print: `for (const auto& [w, count] : counter)`. Maximum: `if (count > max) { max = count; best = w; }` – with `>` (not `>=`) the first word stays in a tie.",
    {
     "text": "Skeleton:",
     "code": "std::map<std::string, int> counter;\nstd::string word;\nwhile (std::cin >> ___) {\n    counter[___]++;\n}\n\nstd::string best;\nint max = 0;\nfor (const auto& [w, count] : counter) {\n    std::cout << w << \": \" << count << std::endl;\n    if (count ___ max) {\n        max = count;\n        best = w;\n    }\n}\nstd::cout << \"Different words: \" << counter.___() << std::endl;\nstd::cout << \"Most frequent word: \" << best << \" (\" << max << \")\" << std::endl;"
    },
    {
     "text": "A comparable program – **favourite colours**:",
     "code": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> colours;\n    std::string c;\n    while (std::cin >> c) {\n        colours[c]++;\n    }\n    for (const auto& [colour, count] : colours) {\n        std::cout << colour << \" – \" << count << std::endl;\n    }\n    std::cout << colours.size() << \" different colours\" << std::endl;\n    return 0;\n}",
     "erklaerung": "Read until the end, count with `[]++`, print with a structured binding. The order is automatically alphabetical."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> counter;\n    std::string word;\n    while (std::cin >> word) {\n        counter[word]++;\n    }\n\n    std::string best;\n    int max = 0;\n    for (const auto& [w, count] : counter) {\n        std::cout << w << \": \" << count << std::endl;\n        if (count > max) {\n            max = count;\n            best = w;\n        }\n    }\n    std::cout << \"Different words: \" << counter.size() << std::endl;\n    std::cout << \"Most frequent word: \" << best << \" (\" << max << \")\" << std::endl;\n    return 0;\n}",
    "erklaerung": "`counter[word]++` creates unknown words with 0 and increases them – that’s how the count happens in one line. The map is sorted by key, so the words appear alphabetically. Because the search for the maximum runs in this sorted order and only switches with `>`, the alphabetically first word wins in a tie."
   }
  },
  "zusatzaufgabe": {
   "titel": "Phone book",
   "text": "Create a `std::map<std::string, std::string>` with three names and numbers. Read in a name and print the number – or `Not found.`, without creating a new entry."
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this code print?",
    "optionen": [
     "`bac`",
     "`abc`",
     "`cba`",
     "`123`"
    ],
    "erklaerung": "A std::map is always sorted by key – regardless of the order in which things were inserted."
   },
   {
    "frage": "What happens with `m[\"new\"]++;` if the key doesn’t exist yet?",
    "optionen": [
     "A crash",
     "A compile error",
     "The entry is created with 0 and increased to 1",
     "Nothing"
    ],
    "erklaerung": "[] creates missing keys with the default value – for int that’s 0."
   },
   {
    "frage": "How do you check whether a key exists **without** creating it?",
    "optionen": [
     "`m[\"x\"] != 0`",
     "`m.contains(\"x\")`",
     "`m[\"x\"] == true`",
     "`m.size() > 0`"
    ],
    "erklaerung": "contains (C++20) or count only check. Access with [] creates the entry."
   },
   {
    "frage": "When would you use a `std::map` instead of a `std::vector`?",
    "muster": "I use a std::map when I want to find values via a key, for example the count for a word or the phone number for a name. A std::vector fits when the order or position matters and I simply store the elements one after the other. With a vector I would have to search the whole list every time to look something up."
   },
   {
    "art": "Practice",
    "frage": "Create a map `pointsOf` from `std::string` to `int` and set the value for `\"Ada\"` to 3.",
    "erklaerung": "Key and value type in angle brackets; access and assignment with [].",
    "tipp": "std::map<key, value> name;",
    "muster": "std::map<std::string, int> pointsOf; pointsOf[\"Ada\"] = 3;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`std::map<Key, Value>` stores pairs, sorted by key (`#include <map>`).",
    "`m[k]` reads, writes – and creates missing keys; `m[k]++` counts.",
    "`contains` checks without creating.",
    "`for (const auto& [k, v] : m)` goes through all pairs in sorted order."
   ],
   "begriffe": [
    {
     "begriff": "std::map",
     "erklaerung": "A sorted container of key-value pairs."
    },
    {
     "begriff": "Key",
     "erklaerung": "A unique name by which a value is found."
    },
    {
     "begriff": "Structured binding",
     "erklaerung": "Splits a pair into two names: `auto& [k, v]`."
    },
    {
     "begriff": "auto",
     "erklaerung": "The compiler works out the type itself."
    }
   ],
   "wiederholen": [
    "Explaining why the alphabetically first word wins in a tie in the solution."
   ],
   "bonus": "Make the word counter independent of upper and lower case: `The` and `the` should count as the same word. You need `std::tolower` from C++ 13 for that.",
   "vorschau": "**C++ 16** completes phase 2: scopes, `const` and `auto`. This lesson is planned in the learning path and will be worked out next."
  }
 }
});
