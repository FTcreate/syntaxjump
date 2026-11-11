/* Englische Fassung der Lektionen cp 1–5 (erzeugt aus den Übersetzungen, Aufbau wie die deutschen Daten).
   Enthält nur Texte und Anzeige-Code; Prüfregeln und richtige Antworten kommen aus data/lektionen-*.js. en: true = ganze Lektion übersetzt. */
CA.datenEN.lektionen({
 "cp01": {
  "en": true,
  "warum": "C++ is found wherever speed matters: in game engines, browsers, operating systems, cars and robots. If you understand C++, you also understand what happens “under the bonnet” of a computer – and this knowledge helps you in every other language.",
  "bezug": "If you already know Python: there the interpreter runs every line directly. In C++ the whole program is first translated into machine code by a **compiler**. That makes C++ very fast – and stricter.",
  "erklaerung": [
   {
    "titel": "Translate, then run",
    "text": "A C++ program runs in two steps:\n\n1. The **compiler** reads your source code and translates it into an executable program. If it finds errors, it stops – the program then doesn’t start at all.\n2. Only after that is the program **run**.\n\nIn the lab, “Run” does both: a real Clang compiler translates your code in the browser and starts it.",
    "analogie": "The compiler is like a **translation agency**: you hand in a whole letter, it is translated completely – and only then sent. If the letter contains a sentence nobody understands, it comes back with an error message."
   },
   {
    "titel": "The basic structure",
    "text": "Every C++ program needs a function `main`. That’s where it starts.",
    "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, C++!\" << std::endl;\n    return 0;\n}",
    "achtung": "C++ is strict: every statement ends with a **semicolon** `;`, and every `{` needs a `}`. Upper and lower case matter – `Main` is not `main`."
   },
   {
    "titel": "Output with std::cout",
    "text": "- `#include <iostream>` brings the library for input and output into the program.\n- `std::cout` is the console output. With `<<` you send values there – several in a row are allowed.\n- `std::endl` ends the line.\n- Texts go in **double** quotation marks. Calculations without quotation marks are worked out: `std::cout << 2 + 3;` prints `5`.\n- `std::` means: “from the standard library”. Many people write `using namespace std;` instead – in this app we stick with the explicit `std::`."
   }
  ],
  "andersErklaert": "Imagine `std::cout` as a **conveyor belt to the screen**. With `<<` you put parcels on it: first a text, then a number, then `std::endl` – that’s the “new line” parcel. The belt delivers everything in exactly this order.\n\n`main` is the **front door** of your program: that’s where the computer comes in and works through the statements from top to bottom. `return 0;` means on the way out: “Everything’s fine.”",
  "beispiele": [
   {
    "titel": "Several outputs",
    "code": "#include <iostream>\n\nint main() {\n    // A greeting\n    std::cout << \"Welcome!\" << std::endl;\n    std::cout << \"10 * 7 = \" << 10 * 7 << std::endl;\n    std::cout << \"Done.\" << std::endl;\n    return 0;\n}",
    "zeilen": {
     "1": "Includes the input and output library. Without this line the compiler doesn’t know `std::cout`.",
     "3": "This is where the program starts. `int` means: `main` returns a whole number at the end.",
     "4": "A **comment**. The compiler ignores everything after `//`.",
     "6": "Text and a calculation combined: the text is printed literally, `10 * 7` is worked out as `70`.",
     "8": "`return 0;` tells the operating system: the program has finished without errors."
    },
    "variante": {
     "titel": "Variant: without std::endl",
     "code": "#include <iostream>\n\nint main() {\n    // A greeting\n    std::cout << \"Welcome!\";\n    std::cout << \"10 * 7 = \" << 10 * 7;\n    std::cout << \"Done.\";\n    return 0;\n}",
     "erklaerung": "Without `std::endl` there are no line breaks – everything sticks together on one line: `Welcome!10 * 7 = 70Done.`"
    },
    "fehler": [
     {
      "titel": "Semicolon forgotten",
      "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Hello\" << std::endl\n    return 0;\n}",
      "erklaerung": "The compiler reports `expected ';' after expression` – and often points to the end of the line **before**. The program isn’t even started."
     },
     {
      "titel": "std:: forgotten",
      "code": "#include <iostream>\n\nint main() {\n    cout << \"Hello\" << std::endl;\n    return 0;\n}",
      "erklaerung": "`use of undeclared identifier 'cout'`: without `std::` (or `using namespace std;`) the compiler can’t find `cout`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "Hello, C++!",
   "text": "Write a program that prints exactly these three lines:\n\n```\n*** My first C++ program ***\nI am learning C++ today.\n2 + 3 = 5\n```\n\nThe **5** shouldn’t be written as text but **calculated** by the program.",
   "anforderungen": [
    "The program has `#include <iostream>` and a function `int main()`.",
    "Three outputs with `std::cout`, each on its own line.",
    "The result `5` comes from the calculation `2 + 3` in the code."
   ],
   "erlaubt": [
    "`#include`, `int main()`, `return 0;`",
    "`std::cout`, `<<`, `std::endl`",
    "Operators"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    // Write your three outputs here\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "`#include <iostream>` is there"
    },
    {
     "label": "There is a function `int main()`"
    },
    {
     "label": "The 5 is calculated with `2 + 3` (outside the quotation marks)"
    },
    {
     "label": "Line 1: `*** My first C++ program ***`"
    },
    {
     "label": "Line 2: `I am learning C++ today.`"
    },
    {
     "label": "Line 3: `2 + 3 = 5`"
    }
   ],
   "hilfen": [
    "Every line needs its own output with `std::cout` that ends with `std::endl`. In the third line you combine a text and a calculation.",
    "Text in double quotation marks: `std::cout << \"I am learning C++ today.\" << std::endl;`. For the third line: first the text `\"2 + 3 = \"`, then `<< 2 + 3`, then `<< std::endl`.",
    {
     "text": "Skeleton:",
     "code": "#include <iostream>\n\nint main() {\n    std::cout << \"___\" << std::endl;\n    std::cout << \"___\" << std::endl;\n    std::cout << \"2 + 3 = \" << ___ << std::endl;\n    return 0;\n}"
    },
    {
     "text": "A comparable program:",
     "code": "#include <iostream>\n\nint main() {\n    std::cout << \"=== Calculator ===\" << std::endl;\n    std::cout << \"Today we calculate.\" << std::endl;\n    std::cout << \"6 * 7 = \" << 6 * 7 << std::endl;\n    return 0;\n}",
     "erklaerung": "Three outputs, each with `std::endl`. In the last line the text is in quotation marks and the calculation without – so it gets worked out."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    std::cout << \"*** My first C++ program ***\" << std::endl;\n    std::cout << \"I am learning C++ today.\" << std::endl;\n    std::cout << \"2 + 3 = \" << 2 + 3 << std::endl;\n    return 0;\n}",
    "erklaerung": "Every line is a statement with `std::cout` that ends with `std::endl`. In the third line `\"2 + 3 = \"` is text in quotation marks – that’s why it appears literally – while `2 + 3` without quotation marks is worked out as `5` by the program."
   }
  },
  "zusatzaufgabe": {
   "titel": "Provoking an error",
   "text": "Delete a semicolon on purpose and run the program. Read the error message: in which line and column does the compiler report the error? Then put the semicolon back.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    std::cout << \"I am error-free.\" << std::endl;\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "frage": "What does the **compiler** do?",
    "optionen": [
     "It runs every line one by one immediately",
     "It translates the whole program into executable code before it starts",
     "It adds missing semicolons automatically",
     "It saves the program on the internet"
    ],
    "erklaerung": "The compiler translates the whole source code beforehand. If there are errors, the program doesn’t start at all."
   },
   {
    "art": "Prediction",
    "frage": "What does this line print?",
    "code": "std::cout << \"4 + 4 = \" << 4 + 4 << std::endl;",
    "optionen": [
     "`4 + 4 = 4 + 4`",
     "`4 + 4 = 8`",
     "`8 = 8`",
     "An error"
    ],
    "erklaerung": "The text in quotation marks is printed literally, the calculation without quotation marks is worked out."
   },
   {
    "art": "Find the bug",
    "frage": "Why can’t this program be compiled?",
    "code": "#include <iostream>\n\nint main() {\n    std::cout << \"Hello\" << std::endl\n    return 0;\n}",
    "optionen": [
     "`return 0;` isn’t needed",
     "A semicolon is missing after the output",
     "`main` has to be capitalised",
     "Texts need single quotation marks"
    ],
    "erklaerung": "Every statement ends with `;`. The compiler often only reports the error at the start of the next line."
   },
   {
    "frage": "What is one advantage and one disadvantage of C++ being translated before it starts?",
    "muster": "Advantage: the finished program is very fast because the computer runs machine code directly, and many mistakes (typos, wrong types) are noticed already during compilation – before the program even runs. Disadvantage: after every change it has to be compiled again, and the compiler is strict – even one missing semicolon stops the program from starting."
   },
   {
    "art": "Practice",
    "frage": "Write a statement that prints `Hello` and ends the line.",
    "erklaerung": "Text in double quotation marks, sent to std::cout with <<, std::endl for the new line, a semicolon at the end.",
    "tipp": "std::cout << … << std::endl;",
    "muster": "std::cout << \"Hello\" << std::endl;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "The compiler translates the whole program before it starts.",
    "Every program starts in `int main()` and ends with `return 0;`.",
    "`std::cout << … << std::endl;` prints a line.",
    "Statements end with `;`, blocks are in `{ }`."
   ],
   "begriffe": [
    {
     "begriff": "Compiler",
     "erklaerung": "Translates source code into an executable program."
    },
    {
     "begriff": "Source code",
     "erklaerung": "The code you write."
    },
    {
     "begriff": "main",
     "erklaerung": "The function in which every C++ program starts."
    },
    {
     "begriff": "#include",
     "erklaerung": "Includes a library, e.g. `<iostream>`."
    },
    {
     "begriff": "std::cout",
     "erklaerung": "The console output of the standard library."
    }
   ],
   "wiederholen": [
    "Writing down the basic structure of a C++ program from memory."
   ],
   "bonus": "Use `std::cout` to print a small picture over several lines, for example a house made of `/`, `|` and `_`. Careful: the backslash has a special meaning in texts – find out how to print it anyway.",
   "vorschau": "In **C++ 2** you store values in **variables** – and learn why every variable in C++ has a fixed data type."
  }
 },
 "cp02": {
  "en": true,
  "warum": "Almost every program remembers values: scores, names, prices, settings. In C++ you always decide **what kind** of value a variable contains. That seems strict at first, but it prevents many mistakes already during compilation.",
  "bezug": "In C++ 1 you printed fixed texts and calculations. Now you store values in variables and print those.",
  "erklaerung": [
   {
    "titel": "Declaring variables",
    "text": "A variable is created with a **data type**, a **name** and preferably straight away a **starting value**:\n\n`int points = 0;`\n\nAfter that you only use the name: `points = points + 10;`. You only write the type when creating it.",
    "analogie": "A variable is a **labelled box with a fixed shape**: a box for whole numbers doesn’t take a decimal number or a text. The label is the name, the shape the data type.",
    "achtung": "A variable without a starting value (`int x;`) contains a **random** value. So always give variables a starting value right away."
   },
   {
    "titel": "The most important data types",
    "text": "- `int` – whole numbers: `17`, `-3`\n- `double` – decimal numbers, written with a **dot**: `1.68`\n- `bool` – truth values: `true` or `false`\n- `char` – a single character in **single** quotation marks: `'A'`\n- `std::string` – text in **double** quotation marks: `\"Ada\"`. For that you need `#include <string>`.",
    "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string city = \"Hamburg\";\n    int population = 1900000;\n    std::cout << city << \" has \" << population << \" inhabitants.\" << std::endl;\n    return 0;\n}"
   },
   {
    "titel": "Printing truth values",
    "text": "If you print a `bool`, C++ shows `1` for `true` and `0` for `false` by default. With `std::boolalpha` the words appear:\n\n`std::cout << std::boolalpha << true;` prints `true`.\n\n`std::boolalpha` applies to all further output from then on."
   }
  ],
  "andersErklaert": "Imagine a **form**: there is a field for the name (text), one for the age (whole number), one for the height (decimal number) and a box to tick (yes/no). You can’t write a name in a number field.\n\nIn C++ you create this form yourself: every variable is a field with a fixed type. The compiler checks whether every entry fits the right field – like an office that sends back a form filled in wrongly.",
  "beispiele": [
   {
    "titel": "A game state",
    "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string player = \"Mila\";\n    int level = 3;\n    double progress = 0.75;\n    bool bossDefeated = false;\n    std::cout << player << \" is in level \" << level << std::endl;\n    std::cout << \"Progress: \" << progress << std::endl;\n    std::cout << std::boolalpha << \"Boss defeated: \" << bossDefeated << std::endl;\n    return 0;\n}",
    "zeilen": {
     "2": "The library `<string>` is included for `std::string`.",
     "5": "A text variable with a starting value. Text goes in double quotation marks.",
     "6": "A whole number.",
     "7": "A decimal number – with a **dot**, not a comma.",
     "8": "A truth value: `true` or `false`.",
     "11": "`std::boolalpha` makes `false` appear as a word instead of `0`."
    },
    "variante": {
     "titel": "Variant: without std::boolalpha",
     "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string player = \"Mila\";\n    int level = 3;\n    double progress = 0.75;\n    bool bossDefeated = false;\n    std::cout << player << \" is in level \" << level << std::endl;\n    std::cout << \"Progress: \" << progress << std::endl;\n    std::cout << \"Boss defeated: \" << bossDefeated << std::endl;\n    return 0;\n}",
     "erklaerung": "Now `Boss defeated: 0` appears. For the computer it’s the same – for people the word is easier to understand."
    },
    "fehler": [
     {
      "titel": "Text into a number",
      "code": "#include <iostream>\n\nint main() {\n    int age = \"17\";\n    std::cout << age << std::endl;\n    return 0;\n}",
      "erklaerung": "`\"17\"` is a **text**, not a number. The compiler reports that it can’t convert text into an `int`. Correct: `int age = 17;`"
     },
     {
      "titel": "Variable created twice",
      "code": "#include <iostream>\n\nint main() {\n    int points = 10;\n    int points = 20;\n    std::cout << points << std::endl;\n    return 0;\n}",
      "erklaerung": "`redefinition of 'points'`: the type only belongs to the **first** creation. To change it you write `points = 20;` without `int`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The profile",
   "text": "Create four variables and use them to print a profile:\n\n- `name` (text) with the value `Ada`\n- `age` (whole number) with the value `17`\n- `height` (decimal number) with the value `1.68`\n- `learnsCpp` (truth value) with the value `true`\n\nThe output should look like this:\n\n```\nName: Ada\nAge: 17\nHeight: 1.68 m\nLearns C++: true\n```\n\nThe values should come from the **variables**, not be written as fixed text.",
   "anforderungen": [
    "Four variables with the types `std::string`, `int`, `double` and `bool`.",
    "The output uses the variables.",
    "The truth value appears as `true`, not as `1`."
   ],
   "erlaubt": [
    "`int`, `double`, `bool`, `std::string`",
    "`std::cout`, `std::endl`, `std::boolalpha`"
   ],
   "start": {
    "cpp": "#include <iostream>\n#include <string>\n\nint main() {\n    // 1. Create the four variables\n\n    // 2. Print the profile\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Text variable `name`"
    },
    {
     "label": "Whole number `age`"
    },
    {
     "label": "Decimal number `height`"
    },
    {
     "label": "Truth value `learnsCpp`"
    },
    {
     "label": "The values come from the variables (not fixed in the text)"
    },
    {
     "label": "`Name: Ada`"
    },
    {
     "label": "`Age: 17`"
    },
    {
     "label": "`Height: 1.68 m`"
    },
    {
     "label": "`Learns C++: true` (as a word)"
    }
   ],
   "hilfen": [
    "Every variable needs a type, a name and a starting value. For the output you combine a fixed text with the variable. And for `true` instead of `1` there is a switch for `std::cout`.",
    "For example `int age = 17;` and `std::cout << \"Age: \" << age << std::endl;`. For the last line: `std::cout << std::boolalpha << \"Learns C++: \" << learnsCpp << std::endl;`.",
    {
     "text": "Skeleton:",
     "code": "std::string name = ___;\nint age = ___;\ndouble height = ___;\nbool learnsCpp = ___;\n\nstd::cout << \"Name: \" << ___ << std::endl;\nstd::cout << \"Age: \" << ___ << std::endl;\nstd::cout << \"Height: \" << ___ << \" m\" << std::endl;\nstd::cout << std::boolalpha << \"Learns C++: \" << ___ << std::endl;"
    },
    {
     "text": "A comparable program – **product card**:",
     "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string product = \"Headphones\";\n    int stock = 42;\n    double price = 59.9;\n    bool available = true;\n    std::cout << \"Product: \" << product << std::endl;\n    std::cout << \"Stock: \" << stock << std::endl;\n    std::cout << \"Price: \" << price << \" euros\" << std::endl;\n    std::cout << std::boolalpha << \"Available: \" << available << std::endl;\n    return 0;\n}",
     "erklaerung": "Four variables of different types, each in its own output with a fixed text in front. `std::boolalpha` turns `1` into the word `true`."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = \"Ada\";\n    int age = 17;\n    double height = 1.68;\n    bool learnsCpp = true;\n\n    std::cout << \"Name: \" << name << std::endl;\n    std::cout << \"Age: \" << age << std::endl;\n    std::cout << \"Height: \" << height << \" m\" << std::endl;\n    std::cout << std::boolalpha << \"Learns C++: \" << learnsCpp << std::endl;\n    return 0;\n}",
    "erklaerung": "Every variable has the type that fits its content. In the outputs the fixed text is in quotation marks, the value comes from the variable. `std::boolalpha` makes `true` appear as a word – without the switch there would be `1`."
   }
  },
  "zusatzaufgabe": {
   "titel": "Storing a character",
   "text": "Create a variable `grade` of type `char` with the value `A` and print `Grade: A`. What happens if you use double instead of single quotation marks?"
  },
  "quiz": [
   {
    "frage": "Which data type fits the price `4.99`?",
    "optionen": [
     "`int`",
     "`double`",
     "`bool`",
     "`char`"
    ],
    "erklaerung": "Decimal numbers are stored in `double`. In an `int` the decimal places would be lost."
   },
   {
    "art": "Prediction",
    "frage": "What does this piece of code print?",
    "code": "bool done = true;\nstd::cout << done << std::endl;",
    "optionen": [
     "`true`",
     "`1`",
     "`done`",
     "An error"
    ],
    "erklaerung": "Without `std::boolalpha` truth values are printed as `1` and `0`."
   },
   {
    "art": "Find the bug",
    "frage": "Which line can’t be compiled?",
    "code": "int points = 10;\npoints = 15;\nint points = 20;",
    "optionen": [
     "Line 1",
     "Line 2",
     "Line 3",
     "None"
    ],
    "erklaerung": "In line 3 `points` is **created** a second time. To change it you leave out the type – as in line 2."
   },
   {
    "frage": "Why is it helpful that every variable in C++ has a fixed data type?",
    "muster": "That way the compiler can already check during compilation whether values fit together – for example that no text ends up in a number. Many mistakes are noticed before the program even runs. The compiler also knows exactly how much memory it needs, which makes the program fast."
   },
   {
    "art": "Practice",
    "frage": "Create a variable `price` of type `double` with the value `9.99`.",
    "erklaerung": "Type, name, equals sign, value with a dot, semicolon.",
    "tipp": "type name = value;",
    "muster": "double price = 9.99;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Variables have a fixed type in C++: `int`, `double`, `bool`, `char`, `std::string`.",
    "Always create variables with a starting value.",
    "You only write the type when creating the variable.",
    "`std::boolalpha` prints `true`/`false` as words."
   ],
   "begriffe": [
    {
     "begriff": "Variable",
     "erklaerung": "A named storage place for a value."
    },
    {
     "begriff": "Data type",
     "erklaerung": "Decides what kind of value a variable contains."
    },
    {
     "begriff": "Declaration",
     "erklaerung": "Creating a variable with a type and name."
    },
    {
     "begriff": "Initialisation",
     "erklaerung": "Setting the starting value when creating it."
    },
    {
     "begriff": "std::string",
     "erklaerung": "The data type for texts from `<string>`."
    }
   ],
   "wiederholen": [
    "Naming the fitting data type for five example values."
   ],
   "bonus": "Find out what `sizeof(int)`, `sizeof(double)` and `sizeof(bool)` print – that’s the memory size in bytes. Why does a `double` need more space than an `int`?",
   "vorschau": "In **C++ 3** you calculate with variables – and meet a typical C++ trap: why does `7 / 2` only give `3`?"
  }
 },
 "cp03": {
  "en": true,
  "warum": "Calculations are part of almost every program: prices, points, times, positions in games. Integer division is one of the most common sources of bugs in C++ – the program runs but silently returns a wrong result.",
  "bezug": "In C++ 2 you met `int` and `double`. Now you see why the difference matters so much when calculating.",
  "erklaerung": [
   {
    "titel": "Arithmetic operators",
    "text": "- `+`, `-`, `*`, `/` – as usual\n- `%` – the **remainder** of an integer division: `17 % 5` is `2`\n- Short forms: `points += 10;` instead of `points = points + 10;`, and `counter++;` increases by 1\n\nMultiplication comes before addition; brackets change the order."
   },
   {
    "titel": "The integer trap",
    "text": "If you divide two **whole** numbers, the result is whole too – the remainder is **cut off**, not rounded:\n\n- `7 / 2` gives `3`\n- `7.0 / 2` gives `3.5`\n\nAs soon as one of the two values is a `double`, the calculation is exact.",
    "code": "int slices = 7;\nint people = 2;\nstd::cout << slices / people << std::endl;    // 3\nstd::cout << slices % people << std::endl;    // 1",
    "analogie": "Integer division is like **sharing out whole apples**: 7 apples for 2 people – each gets 3, one is left over (`% 2` = 1). Nothing gets cut up."
   },
   {
    "titel": "Converting with static_cast",
    "text": "If you have two `int` variables and still want to divide exactly, you convert one value first:\n\n`static_cast<double>(slices) / people` gives `3.5`.\n\n`static_cast<type>(value)` means: “Treat this value as this type.”",
    "achtung": "`static_cast<double>(slices / people)` does **not** help: here the integer division happens first (`3`) and only then is the result converted (`3.0`). The bracket must only go around the one value."
   }
  ],
  "andersErklaert": "Imagine a **till** that can only pay out whole euros. €7 shared between 2 people: each gets €3, €1 stays in the till. The till calculates `7 / 2 = 3` and `7 % 2 = 1`.\n\nIf you want to pay out exactly €3.50, you need a till with coins – that’s `double`. `static_cast<double>` means: “For this calculation, use the till with coins.”",
  "beispiele": [
   {
    "titel": "Converting time",
    "code": "#include <iostream>\n\nint main() {\n    int seconds = 200;\n    int minutes = seconds / 60;\n    int rest = seconds % 60;\n    std::cout << minutes << \" min \" << rest << \" s\" << std::endl;\n    double exact = static_cast<double>(seconds) / 60;\n    std::cout << \"Exact: \" << exact << \" min\" << std::endl;\n    return 0;\n}",
    "zeilen": {
     "5": "Integer division: 200 / 60 gives `3` – exactly right for “full minutes”.",
     "6": "The remainder: 200 % 60 gives `20` seconds.",
     "7": "Output: `3 min 20 s`.",
     "8": "`static_cast<double>` turns `seconds` into a decimal number, so the division is exact: `3.33333`."
    },
    "variante": {
     "titel": "Variant: without static_cast",
     "code": "#include <iostream>\n\nint main() {\n    int seconds = 200;\n    int minutes = seconds / 60;\n    int rest = seconds % 60;\n    std::cout << minutes << \" min \" << rest << \" s\" << std::endl;\n    double exact = seconds / 60;\n    std::cout << \"Exact: \" << exact << \" min\" << std::endl;\n    return 0;\n}",
     "erklaerung": "Although `exact` is a `double`, it says `3`: the division `200 / 60` happens **before** with two `int` values. Only the finished result `3` is put into the `double`."
    },
    "fehler": [
     {
      "titel": "Dividing by zero",
      "code": "#include <iostream>\n\nint main() {\n    int divisor = 0;\n    std::cout << 10 / divisor << std::endl;\n    return 0;\n}",
      "erklaerung": "Integer division by 0 is forbidden – the program crashes. Check beforehand whether the divisor is 0 (you learn that with `if` in C++ 5)."
     },
     {
      "titel": "Comma instead of a dot",
      "code": "#include <iostream>\n\nint main() {\n    double price = 4,99;\n    std::cout << price << std::endl;\n    return 0;\n}",
      "erklaerung": "C++ doesn’t read `4,99` as a decimal number. Depending on where it is, you get an error or a wrong result. Always write decimal numbers with a **dot**: `4.99`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The pizza calculator",
   "text": "For a games night there are `3` pizzas with `8` slices each for `5` people. The three values are already in the starter code. Calculate and print:\n\n```\nSlices in total: 24\nPer person: 4\nLeft over: 4\nExact: 4.8\n```\n\n- **Per person**: how many **whole** slices does each person get?\n- **Left over**: how many slices are left over then?\n- **Exact**: how many slices per person would it be if you could share them exactly?\n\nAll results should be **calculated** – if you change the values at the top, the results should still be right.",
   "anforderungen": [
    "The results are calculated from the three variables, not printed as fixed values.",
    "“Left over” is calculated with the remainder operator `%`.",
    "“Exact” uses `static_cast<double>`."
   ],
   "erlaubt": [
    "`+`, `-`, `*`, `/`, `%`",
    "`static_cast<double>`",
    "More variables"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int pizzas = 3;\n    int slicesPerPizza = 8;\n    int people = 5;\n\n    // Calculate and print the four lines\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "The remainder is calculated with `% people`"
    },
    {
     "label": "Uses `static_cast<double>`"
    },
    {
     "label": "Results are calculated, not printed as a fixed number"
    },
    {
     "label": "`Slices in total: 24`"
    },
    {
     "label": "`Per person: 4`"
    },
    {
     "label": "`Left over: 4`"
    },
    {
     "label": "`Exact: 4.8`"
    }
   ],
   "hilfen": [
    "First calculate the total number of slices and store it in a variable of its own. All the other results can be calculated from it. For each line think: do I need integer division, the remainder or exact division?",
    "`int total = pizzas * slicesPerPizza;`. After that: `total / people` (whole slices), `total % people` (remainder) and `static_cast<double>(total) / people` (exact).",
    {
     "text": "Skeleton:",
     "code": "int total = ___ * ___;\nstd::cout << \"Slices in total: \" << total << std::endl;\nstd::cout << \"Per person: \" << total ___ people << std::endl;\nstd::cout << \"Left over: \" << total ___ people << std::endl;\nstd::cout << \"Exact: \" << static_cast<double>(___) / people << std::endl;"
    },
    {
     "text": "A comparable program – **sharing biscuits**:",
     "code": "#include <iostream>\n\nint main() {\n    int tins = 2;\n    int biscuitsPerTin = 15;\n    int children = 4;\n    int all = tins * biscuitsPerTin;\n    std::cout << \"Biscuits: \" << all << std::endl;\n    std::cout << \"Per child: \" << all / children << std::endl;\n    std::cout << \"Remainder: \" << all % children << std::endl;\n    std::cout << \"Exact: \" << static_cast<double>(all) / children << std::endl;\n    return 0;\n}",
     "erklaerung": "First the total, then integer division for whole biscuits, `%` for the remainder and `static_cast<double>` for the exact result (`7.5`)."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int pizzas = 3;\n    int slicesPerPizza = 8;\n    int people = 5;\n\n    int total = pizzas * slicesPerPizza;\n    std::cout << \"Slices in total: \" << total << std::endl;\n    std::cout << \"Per person: \" << total / people << std::endl;\n    std::cout << \"Left over: \" << total % people << std::endl;\n    std::cout << \"Exact: \" << static_cast<double>(total) / people << std::endl;\n    return 0;\n}",
    "erklaerung": "`total / people` divides two `int` values and cuts off: 24 / 5 = 4. The remainder `24 % 5` is 4. For the exact result `total` becomes a decimal number with `static_cast<double>`, so C++ calculates 24.0 / 5 = 4.8. Because everything is calculated from the variables, the results are also right with other values."
   }
  },
  "zusatzaufgabe": {
   "titel": "Even or odd?",
   "text": "For the numbers 7, 10 and 13, print the remainder when dividing by 2. What do you notice? (In C++ 5 you turn this into a decision.)"
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does `17 / 5` give in C++ if both values are `int`?",
    "optionen": [
     "`3.4`",
     "`3`",
     "`4`",
     "`2`"
    ],
    "erklaerung": "Integer division cuts off: 17 / 5 = 3 (remainder 2)."
   },
   {
    "art": "Prediction",
    "frage": "What does `17 % 5` give?",
    "optionen": [
     "`3`",
     "`2`",
     "`3.4`",
     "`0`"
    ],
    "erklaerung": "5 fits into 17 three times (= 15), leaving the remainder 2."
   },
   {
    "frage": "Which expression gives `3.5` if `a = 7` and `b = 2` are both `int`?",
    "optionen": [
     "`a / b`",
     "`static_cast<double>(a / b)`",
     "`static_cast<double>(a) / b`",
     "`a % b`"
    ],
    "erklaerung": "Only if a value becomes a `double` **before** the division does C++ calculate exactly. In the second option the integer division happens first."
   },
   {
    "frage": "Give an example where integer division is exactly right, and one where it leads to a mistake.",
    "muster": "It is right when only whole units count: how many full boxes of 6 bottles can I pack from 20 bottles? 20 / 6 = 3 (and 20 % 6 = 2 bottles are left over). It leads to a mistake for example with the average of grades: (2 + 3) / 2 gives 2 instead of 2.5 – here you have to convert with static_cast<double> first."
   },
   {
    "art": "Practice",
    "frage": "Calculate the exact average into the variable `average` if `sum` and `count` are both `int`.",
    "erklaerung": "sum becomes a decimal number before the division, then C++ calculates exactly.",
    "tipp": "static_cast<double>(…) / …",
    "muster": "double average = static_cast<double>(sum) / count;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`/` with two `int` values cuts off; `%` gives the remainder.",
    "With `static_cast<double>(x)` you convert before the division.",
    "Short forms: `+=`, `-=`, `++`.",
    "Integer division by 0 makes the program crash."
   ],
   "begriffe": [
    {
     "begriff": "Integer division",
     "erklaerung": "Division of two whole numbers without decimal places."
    },
    {
     "begriff": "Modulo (%)",
     "erklaerung": "The remainder of an integer division."
    },
    {
     "begriff": "static_cast",
     "erklaerung": "Explicitly converts a value into another type."
    },
    {
     "begriff": "Operator",
     "erklaerung": "A symbol for a calculation or comparison, e.g. `+` or `%`."
    }
   ],
   "wiederholen": [
    "Explaining why `double x = 7 / 2;` contains the value 3."
   ],
   "bonus": "Convert a number of seconds (e.g. `100000`) into days, hours, minutes and seconds – only with `/` and `%`.",
   "vorschau": "In **C++ 4** your program becomes interactive: with `std::cin` it reads input and keeps calculating with it."
  }
 },
 "cp04": {
  "en": true,
  "warum": "Programs only become really useful when they react to input: game moves, form data, commands. And because users type in all sorts of things, you also learn here exactly how `std::cin` reads input.",
  "bezug": "So far all values were fixed in the code (C++ 2 and 3). Now they come from outside.",
  "erklaerung": [
   {
    "titel": "Reading with std::cin",
    "text": "`std::cin` is the keyboard input. With `>>` you read a value into a variable **created beforehand**:\n\n```\nint age = 0;\nstd::cin >> age;\n```\n\nThe type of the variable decides what is read: with `int` a whole number, with `double` a decimal number, with `std::string` a word. A conversion like in Python isn’t necessary.",
    "analogie": "`std::cout <<` is the conveyor belt **to** the screen, `std::cin >>` the conveyor belt **from** the keyboard into your variable. The arrows show which way the data flows."
   },
   {
    "titel": "Prompt and input",
    "text": "So that users know what to type, you print a prompt first – usually **without** `std::endl`, so that the input appears on the same line:\n\n```\nstd::cout << \"How old are you? \";\nstd::cin >> age;\n```\n\nIn the lab you enter the input in the “Input for cin” box at the bottom right – one line per input."
   },
   {
    "titel": "One word or a whole line",
    "text": "`std::cin >> text;` only reads up to the next **space**. With the input `Ada Lovelace` only `Ada` ends up in the variable.\n\nFor a whole line there is `std::getline(std::cin, text);`.",
    "achtung": "If `std::cin` can’t read the input – for example `abc` for an `int` –, the variable stays unchanged and all further inputs fail. That’s why you always create variables with a starting value. You learn how to check input later."
   }
  ],
  "andersErklaert": "Imagine a **waiter**: they ask “What would you like to drink?” (`std::cout`), wait for your answer and write it on their pad (`std::cin >> drink`). Only then do they move on.\n\nThe pad has a prepared field with a fixed type for every question – for “How many people?” a number. If you say “lots”, they can’t write anything down.",
  "beispiele": [
   {
    "titel": "Adding two numbers",
    "code": "#include <iostream>\n\nint main() {\n    int a = 0;\n    int b = 0;\n    std::cout << \"First number: \";\n    std::cin >> a;\n    std::cout << \"Second number: \";\n    std::cin >> b;\n    std::cout << a << \" + \" << b << \" = \" << a + b << std::endl;\n    return 0;\n}",
    "zeilen": {
     "4": "The variable is created **before** reading – with the starting value 0.",
     "6": "The prompt without `std::endl`: the input follows on the same line.",
     "7": "`std::cin >> a` waits for input and stores it as a whole number in `a`.",
     "10": "You calculate directly with the numbers read in – no conversion needed."
    },
    "variante": {
     "titel": "Variant: with double",
     "code": "#include <iostream>\n\nint main() {\n    double a = 0;\n    double b = 0;\n    std::cout << \"First number: \";\n    std::cin >> a;\n    std::cout << \"Second number: \";\n    std::cin >> b;\n    std::cout << a << \" + \" << b << \" = \" << a + b << std::endl;\n    return 0;\n}",
     "erklaerung": "With `double` you can also enter `2.5`. With `int`, `std::cin` would stop reading at the dot."
    },
    "fehler": [
     {
      "titel": "Arrows swapped",
      "code": "#include <iostream>\n\nint main() {\n    int a = 0;\n    std::cin << a;\n    return 0;\n}",
      "erklaerung": "With `std::cin` the arrows point **to the variable**: `std::cin >> a;`. With `<<` the compiler reports an error, because you can’t write anything into the keyboard."
     },
     {
      "titel": "Variable not created",
      "code": "#include <iostream>\n\nint main() {\n    std::cin >> number;\n    std::cout << number << std::endl;\n    return 0;\n}",
      "erklaerung": "`use of undeclared identifier 'number'`: before reading, the variable has to be created with a type, e.g. `int number = 0;`."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The age calculator",
   "text": "Write a program that asks for the **name** and the **year of birth** and then prints how old the person will be in the year **2030**.\n\nExample with the inputs `Ada` and `2010`:\n\n```\nWhat is your name? Ada\nIn which year were you born? 2010\nHello Ada!\nIn 2030 you will be 20 years old.\n```",
   "anforderungen": [
    "The name and year of birth are read with `std::cin`.",
    "The year of birth is stored in an `int` variable.",
    "The age is calculated: `2030 - yearOfBirth`.",
    "The last two lines are exactly as in the example."
   ],
   "erlaubt": [
    "`std::cin >>`, `std::cout <<`",
    "`int`, `std::string`",
    "Operators"
   ],
   "start": {
    "cpp": "#include <iostream>\n#include <string>\n\nint main() {\n    // Ask for the name and year of birth and print the age in 2030\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Two inputs with `std::cin >>`"
    },
    {
     "label": "The year of birth is in an `int` variable"
    },
    {
     "label": "With `Ada`: `Hello Ada!`"
    },
    {
     "label": "With 2010: `In 2030 you will be 20 years old.`"
    },
    {
     "label": "Second test run: `Ben` and `1999` give 31 years"
    }
   ],
   "hilfen": [
    "For every input you need three things: a variable with a fitting type, a prompt with `std::cout` and reading with `std::cin`. After that you calculate with the year like with any other number.",
    "Create `std::string name;` and `int year = 0;`. Read with `std::cin >> name;` and `std::cin >> year;`. The age is `2030 - year`.",
    {
     "text": "Skeleton:",
     "code": "std::string name;\nint year = 0;\nstd::cout << \"What is your name? \";\nstd::cin >> ___;\nstd::cout << \"In which year were you born? \";\nstd::cin >> ___;\nstd::cout << \"Hello \" << ___ << \"!\" << std::endl;\nstd::cout << \"In 2030 you will be \" << ___ << \" years old.\" << std::endl;"
    },
    {
     "text": "A comparable program – **pocket money calculator**:",
     "code": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    int perWeek = 0;\n    std::cout << \"Name: \";\n    std::cin >> name;\n    std::cout << \"Pocket money per week: \";\n    std::cin >> perWeek;\n    std::cout << \"Hello \" << name << \"!\" << std::endl;\n    std::cout << \"In one year that is \" << perWeek * 52 << \" euros.\" << std::endl;\n    return 0;\n}",
     "erklaerung": "Two variables, two prompts, two inputs. You calculate directly with the number read in."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name;\n    int yearOfBirth = 0;\n\n    std::cout << \"What is your name? \";\n    std::cin >> name;\n    std::cout << \"In which year were you born? \";\n    std::cin >> yearOfBirth;\n\n    int age = 2030 - yearOfBirth;\n    std::cout << \"Hello \" << name << \"!\" << std::endl;\n    std::cout << \"In 2030 you will be \" << age << \" years old.\" << std::endl;\n    return 0;\n}",
    "erklaerung": "Both variables are created before reading. Because `yearOfBirth` is an `int`, `std::cin` reads a number directly – so you can calculate with it straight away. The prompts end without `std::endl` so that the input is on the same line."
   }
  },
  "zusatzaufgabe": {
   "titel": "First and last name",
   "text": "Use `std::getline(std::cin, name);` to read a full name like `Ada Lovelace` and print `Welcome, Ada Lovelace!`. For comparison, try `std::cin >> name;` – what happens?"
  },
  "quiz": [
   {
    "frage": "Which line reads a number into the variable `points`?",
    "optionen": [
     "`std::cout >> points;`",
     "`std::cin >> points;`",
     "`std::cin << points;`",
     "`points = std::cin;`"
    ],
    "erklaerung": "For input the arrows point from `std::cin` to the variable."
   },
   {
    "art": "Prediction",
    "frage": "The user enters `Ada Lovelace`. What is in `name` afterwards?",
    "code": "std::string name;\nstd::cin >> name;",
    "optionen": [
     "`Ada Lovelace`",
     "`Ada`",
     "`Lovelace`",
     "Nothing"
    ],
    "erklaerung": "`std::cin >>` only reads up to the first space. For whole lines you use `std::getline`."
   },
   {
    "frage": "Why does the input prompt usually end **without** `std::endl`?",
    "optionen": [
     "Because `std::endl` isn’t allowed with input",
     "So that the input is on the same line as the question",
     "Because otherwise the program runs faster",
     "Because otherwise `std::cin` doesn’t read anything"
    ],
    "erklaerung": "It’s a question of display: `How old are you? 17` looks more natural than two separate lines."
   },
   {
    "frage": "Why don’t you need a conversion like `int(input())` in Python when you read a number in C++?",
    "muster": "Because the variable in C++ already has a fixed type. If it is an int, std::cin automatically reads a whole number and converts the typed characters in the process. In Python, on the other hand, input() always returns text that has to be converted first."
   },
   {
    "art": "Practice",
    "frage": "Read a number into the already created variable `age`.",
    "erklaerung": "std::cin, then >> towards the variable, semicolon.",
    "tipp": "std::cin >> variable;",
    "muster": "std::cin >> age;"
   }
  ],
  "abschluss": {
   "gelernt": [
    "`std::cin >> variable;` reads a value that fits the variable’s type.",
    "Create variables before reading, preferably with a starting value.",
    "`>>` only reads one word; `std::getline` reads a whole line.",
    "Prompts without `std::endl` keep the question and answer on one line."
   ],
   "begriffe": [
    {
     "begriff": "std::cin",
     "erklaerung": "The keyboard input of the standard library."
    },
    {
     "begriff": "Input operator >>",
     "erklaerung": "Reads a value from `std::cin` into a variable."
    },
    {
     "begriff": "std::getline",
     "erklaerung": "Reads a whole line including spaces."
    },
    {
     "begriff": "Input prompt",
     "erklaerung": "Text that tells the user what to enter."
    }
   ],
   "wiederholen": [
    "Explaining which way the arrows point with `std::cout` and `std::cin` – and why."
   ],
   "bonus": "Extend the age calculator: also ask for a target year instead of building in 2030. What happens if the target year is before the year of birth?",
   "vorschau": "In **C++ 5** your program makes decisions: with `if`, `else if` and `else` it reacts differently to input."
  }
 },
 "cp05": {
  "en": true,
  "warum": "Without decisions a program always does the same thing. With `if` it reacts: is the password right? Does the player have lives left? Is there enough money in the account? Almost all program logic consists of such branches.",
  "bezug": "With `std::cin` from C++ 4, values come from outside. Now your program reacts differently to them.",
  "erklaerung": [
   {
    "titel": "Comparisons",
    "text": "- `==` equal, `!=` not equal\n- `<`, `>`, `<=`, `>=`\n\nA comparison gives `true` or `false` – a `bool`.",
    "achtung": "`=` **assigns**, `==` **compares**. `if (points = 100)` sets `points` to 100 and is then always true. The compiler warns about it – take warnings seriously!"
   },
   {
    "titel": "if, else if, else",
    "text": "The condition goes in **round** brackets, the block in **curly** braces:",
    "code": "if (temperature >= 30) {\n    std::cout << \"Heatwave!\" << std::endl;\n} else if (temperature >= 15) {\n    std::cout << \"Pleasant.\" << std::endl;\n} else {\n    std::cout << \"Put a jacket on!\" << std::endl;\n}",
    "analogie": "An `if` chain is like a **railway switch**: the train checks the switches from top to bottom and takes the **first** matching track. If none fits, it takes the `else` track."
   },
   {
    "titel": "The order matters",
    "text": "C++ checks the conditions from top to bottom and runs **only the first** matching block. So with levels the strictest condition comes first: first `>= 90`, then `>= 75`, then `>= 50`.\n\nCurly braces are optional with a single statement, but **always** use them – otherwise the second line no longer belongs to the `if`, even though it is indented."
   }
  ],
  "andersErklaert": "Imagine a **bouncer with a list of rules**:\n\n1. “With a VIP card: lounge.”\n2. “Otherwise, with a ticket: main hall.”\n3. “Otherwise: box office.”\n\nThey go through the rules **from the top** and send you to the **first** one that fits. Anyone with a VIP card **and** a ticket goes to the lounge – rule 2 isn’t even read.\n\nThat’s why the best level has to be at the top for grades: someone with 95 points also meets `>= 50` – but should get “excellent”.",
  "beispiele": [
   {
    "titel": "Access with a PIN",
    "labor": {
     "cpp": "#include <iostream>\n\nint main() {\n    int pin = 0;\n    std::cout << \"PIN: \";\n    std::cin >> pin;\n    if (pin == 1234) {\n        std::cout << \"Access granted.\" << std::endl;\n    } else {\n        std::cout << \"Wrong PIN.\" << std::endl;\n    }\n    return 0;\n}"
    },
    "code": "#include <iostream>\n\nint main() {\n    int pin = 0;\n    std::cout << \"PIN: \";\n    std::cin >> pin;\n    if (pin == 1234) {\n        std::cout << \"Access granted.\" << std::endl;\n    } else {\n        std::cout << \"Wrong PIN.\" << std::endl;\n    }\n    return 0;\n}",
    "zeilen": {
     "7": "The condition in round brackets: is the PIN entered **equal** to 1234? Two equals signs!",
     "8": "This block only runs if the condition is true.",
     "9": "`else` catches all other cases."
    },
    "variante": {
     "titel": "Variant: = instead of ==",
     "code": "#include <iostream>\n\nint main() {\n    int pin = 0;\n    std::cout << \"PIN: \";\n    std::cin >> pin;\n    if (pin = 1234) {\n        std::cout << \"Access granted.\" << std::endl;\n    } else {\n        std::cout << \"Wrong PIN.\" << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "With `=`, `pin` is **set** to 1234. The result isn’t 0 and therefore counts as true – every PIN is accepted! The compiler shows a warning; the program runs anyway. Try it in the lab."
    },
    "fehler": [
     {
      "titel": "Semicolon after the condition",
      "code": "#include <iostream>\n\nint main() {\n    int pin = 1;\n    if (pin == 1234); {\n        std::cout << \"Access granted.\" << std::endl;\n    }\n    return 0;\n}",
      "erklaerung": "The `;` directly after the bracket ends the `if` with an empty statement. The block after it **always** runs. No semicolon goes after the condition."
     },
     {
      "titel": "Missing curly braces",
      "code": "#include <iostream>\n\nint main() {\n    int pin = 1;\n    if (pin == 1234)\n        std::cout << \"Access granted.\" << std::endl;\n        std::cout << \"Safe opened!\" << std::endl;\n    return 0;\n}",
      "erklaerung": "Without `{ }` only the **first** line belongs to the `if`. “Safe opened!” always appears – the indentation is misleading. So: always use curly braces."
     }
    ]
   }
  ],
  "aufgabe": {
   "titel": "The grade calculator",
   "text": "Write a program that reads in a score (0–100) and prints the matching grade:\n\n- from 90 points: `excellent`\n- from 75 points: `good`\n- from 50 points: `passed`\n- below that: `failed`\n\nPay particular attention to the **limit values** 90, 75 and 50 – those are exactly what the app checks.",
   "anforderungen": [
    "The score is read into an `int` with `std::cin`.",
    "A chain of `if`, `else if` and `else`.",
    "The output is exactly one of the four texts.",
    "The limit values count towards the better grade: 90 is `excellent`, 75 is `good`, 50 is `passed`."
   ],
   "erlaubt": [
    "`std::cin`, `int`",
    "`if`, `else if`, `else`",
    "Comparison operators"
   ],
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int points = 0;\n    std::cout << \"Points: \";\n    std::cin >> points;\n\n    // Print the matching grade\n\n    return 0;\n}\n"
   },
   "checks": [
    {
     "label": "Uses `else if`"
    },
    {
     "label": "Uses `else` for the last case"
    },
    {
     "label": "95 → `excellent`"
    },
    {
     "label": "Limit value 90 → `excellent`"
    },
    {
     "label": "89 → `good`"
    },
    {
     "label": "Limit value 75 → `good`"
    },
    {
     "label": "74 → `passed`"
    },
    {
     "label": "Limit value 50 → `passed`"
    },
    {
     "label": "49 → `failed`"
    },
    {
     "label": "With 95 **only** `excellent` appears (no second grade)"
    }
   ],
   "hilfen": [
    "You need four cases but only three conditions – the last case is “everything else”. In which order do you have to check so that 95 points don’t end up as “passed”?",
    "Start with the strictest condition: `if (points >= 90)`, then `else if (points >= 75)`, then `else if (points >= 50)`, finally `else`. `>=` includes the limit value.",
    {
     "text": "Skeleton:",
     "code": "if (points >= ___) {\n    std::cout << \"excellent\" << std::endl;\n} else if (points >= ___) {\n    std::cout << \"good\" << std::endl;\n} else if (___) {\n    std::cout << \"passed\" << std::endl;\n} ___ {\n    std::cout << \"failed\" << std::endl;\n}"
    },
    {
     "text": "A comparable program – **ticket prices**:",
     "code": "#include <iostream>\n\nint main() {\n    int age = 0;\n    std::cout << \"Age: \";\n    std::cin >> age;\n    if (age >= 65) {\n        std::cout << \"Senior ticket\" << std::endl;\n    } else if (age >= 18) {\n        std::cout << \"Standard ticket\" << std::endl;\n    } else if (age >= 6) {\n        std::cout << \"Child ticket\" << std::endl;\n    } else {\n        std::cout << \"free\" << std::endl;\n    }\n    return 0;\n}",
     "erklaerung": "The levels are checked from the highest to the lowest. Because only the first matching block runs, a 70-year-old gets the senior ticket – even though they also meet `>= 18`."
    }
   ],
   "loesung": {
    "cpp": "#include <iostream>\n\nint main() {\n    int points = 0;\n    std::cout << \"Points: \";\n    std::cin >> points;\n\n    if (points >= 90) {\n        std::cout << \"excellent\" << std::endl;\n    } else if (points >= 75) {\n        std::cout << \"good\" << std::endl;\n    } else if (points >= 50) {\n        std::cout << \"passed\" << std::endl;\n    } else {\n        std::cout << \"failed\" << std::endl;\n    }\n    return 0;\n}",
    "erklaerung": "The chain checks from the highest level downwards and only runs the first matching block. That’s why `else if (points >= 75)` doesn’t also need `points < 90` – that is already certain at that point. `>=` makes sure the limit values count towards the better grade."
   }
  },
  "zusatzaufgabe": {
   "titel": "Even or odd?",
   "text": "Read in a number and print `even` or `odd`. Tip: the remainder operator `%` from C++ 3 helps.",
   "start": {
    "cpp": "#include <iostream>\n\nint main() {\n    int number = 0;\n    std::cin >> number;\n\n    return 0;\n}\n"
   }
  },
  "quiz": [
   {
    "art": "Prediction",
    "frage": "What does this piece of code print?",
    "optionen": [
     "`A`",
     "`A` and `B`",
     "`B`",
     "`C`"
    ],
    "erklaerung": "Only the first matching block runs. 7 > 5 is true, so `A` – the other conditions aren’t even checked."
   },
   {
    "art": "Find the bug",
    "frage": "Why is **every** input recognised as correct here?",
    "code": "if (answer = 42) {\n    std::cout << \"Correct!\" << std::endl;\n}",
    "optionen": [
     "Because 42 is always right",
     "Because `=` assigns instead of comparing",
     "Because the curly braces are missing",
     "Because `answer` is a text"
    ],
    "erklaerung": "`answer = 42` sets the value to 42; the result isn’t 0 and therefore counts as true. To compare: `==`."
   },
   {
    "frage": "Which condition is true if `points` is exactly 50?",
    "optionen": [
     "`points > 50`",
     "`points >= 50`",
     "`points < 50`",
     "`points != 50`"
    ],
    "erklaerung": "`>=` includes the limit value."
   },
   {
    "frage": "Why should you put curly braces around the `if` block even with just one statement?",
    "muster": "Without braces only the first statement belongs to the if. If you add a second line later and indent it, it looks as if it belongs to it – but it always runs. Such mistakes are hard to find. With curly braces it is unambiguous which lines belong to the block."
   },
   {
    "art": "Practice",
    "frage": "Write an `if` that prints `Frost` if `temperature` is less than 0.",
    "erklaerung": "The condition in round brackets, the block in curly braces.",
    "tipp": "if (condition) { … }",
    "muster": "if (temperature < 0) { std::cout << \"Frost\" << std::endl; }"
   }
  ],
  "abschluss": {
   "gelernt": [
    "Comparisons with `==`, `!=`, `<`, `>`, `<=`, `>=` give `true` or `false`.",
    "`if`, `else if`, `else`: only the first matching block runs.",
    "With levels, check the strictest condition first.",
    "Always use curly braces; no `;` after the condition; `==` instead of `=`."
   ],
   "begriffe": [
    {
     "begriff": "Condition",
     "erklaerung": "An expression that is true or false."
    },
    {
     "begriff": "Branch",
     "erklaerung": "A point where the program continues differently depending on a condition."
    },
    {
     "begriff": "Block",
     "erklaerung": "Statements in curly braces."
    },
    {
     "begriff": "Limit value",
     "erklaerung": "The value exactly at a level boundary, e.g. 50."
    },
    {
     "begriff": "Compiler warning",
     "erklaerung": "A hint about suspicious code that is compiled anyway."
    }
   ],
   "wiederholen": [
    "Explaining why with 95 points “good” and “passed” don’t appear as well."
   ],
   "bonus": "Add a check to the grade calculator: if the input is below 0 or above 100, `invalid score` should appear. Where in the chain does this check have to go?",
   "vorschau": "In **C++ 6** you combine conditions with `&&` and `||` and meet `switch`."
  }
 }
});
