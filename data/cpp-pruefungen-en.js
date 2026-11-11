/* Englische Varianten der C++-Prüfungen (Teil der Prüflogik, nicht der Übersetzung).
   Auf Englisch ersetzen die Felder xxxEN die Felder xxx der deutschen Prüfungen (siehe CA.inhalt.sprachVariante).
   Faustregel: Jede Variante akzeptiert die englische UND die deutsche Lösung, wo die Eingaben gleich sind.
   Wo die englische Aufgabe andere Eingaben verlangt (done statt fertig, englische Wörter im Wortzähler), folgen die Prüfungen der englischen Aufgabe. */
CA.daten.pruefVarianten({
 "cp01": {
  "checks": {
   "3": {
    "erwartetEN": "^\\*\\*\\* (My first C\\+\\+ program|Mein erstes C\\+\\+-Programm) \\*\\*\\*\\s*$"
   },
   "4": {
    "erwartetEN": "^(I am learning C\\+\\+ today|Ich lerne heute C\\+\\+)\\.\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "std::cout\\s*<<\\s*\"(Hello|Hallo)\"\\s*<<\\s*std::endl\\s*;"
    ]
   }
  }
 },
 "cp02": {
  "checks": {
   "1": {
    "musterEN": "\\bint\\s+(age|alter)\\s*="
   },
   "2": {
    "musterEN": "\\bdouble\\s+(height|groesse)\\s*="
   },
   "3": {
    "musterEN": "\\bbool\\s+(learnsCpp|lerntCpp)\\s*="
   },
   "4": {
    "musterEN": "\"(Name|Age|Alter):\\s*(Ada|17)"
   },
   "6": {
    "erwartetEN": "^(Age|Alter): 17\\s*$"
   },
   "7": {
    "erwartetEN": "^(Height|Größe): 1\\.68 m\\s*$"
   },
   "8": {
    "erwartetEN": "^(Learns|Lernt) C\\+\\+: true\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "double\\s+(price|preis)\\s*=\\s*9\\.99\\s*;"
    ]
   }
  }
 },
 "cp03": {
  "checks": {
   "0": {
    "musterEN": "%\\s*(people|personen)"
   },
   "3": {
    "erwartetEN": "^(Slices in total|Stücke gesamt): 24\\s*$"
   },
   "4": {
    "erwartetEN": "^(Per person|Pro Person): 4\\s*$"
   },
   "5": {
    "erwartetEN": "^(Left over|Übrig): 4\\s*$"
   },
   "6": {
    "erwartetEN": "^(Exact|Genau): 4\\.8\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "double\\s+(average|schnitt)\\s*=\\s*static_cast\\s*<\\s*double\\s*>\\s*\\(\\s*(sum|summe)\\s*\\)\\s*/\\s*(count|anzahl)"
    ]
   }
  }
 },
 "cp04": {
  "checks": {
   "2": {
    "erwartetEN": "^(Hello|Hallo) Ada!\\s*$"
   },
   "3": {
    "erwartetEN": "^(In 2030 you will be 20 years old|Im Jahr 2030 wirst du 20 Jahre alt)\\.\\s*$"
   },
   "4": {
    "erwartetEN": "^(Hello|Hallo) Ben!\\s*$[\\s\\S]*^(In 2030 you will be 31 years old|Im Jahr 2030 wirst du 31 Jahre alt)\\.\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "std::cin\\s*>>\\s*(age|alter)\\s*;"
    ]
   }
  }
 },
 "cp05": {
  "checks": {
   "2": {
    "erwartetEN": "^(excellent|sehr gut)\\s*$"
   },
   "3": {
    "erwartetEN": "^(excellent|sehr gut)\\s*$"
   },
   "4": {
    "erwartetEN": "^(good|gut)\\s*$"
   },
   "5": {
    "erwartetEN": "^(good|gut)\\s*$"
   },
   "6": {
    "erwartetEN": "^(passed|bestanden)\\s*$"
   },
   "7": {
    "erwartetEN": "^(passed|bestanden)\\s*$"
   },
   "8": {
    "erwartetEN": "^(failed|nicht bestanden)\\s*$"
   },
   "9": {
    "erwartetEN": "^(good|passed|failed|gut|bestanden|nicht bestanden)\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "if\\s*\\(\\s*(temperature|temperatur)\\s*<\\s*0\\s*\\)\\s*\\{",
     "std::cout\\s*<<\\s*\"Frost\"",
     "\\}"
    ]
   }
  }
 },
 "cp06": {
  "checks": {
   "0": {
    "musterEN": "\\bswitch\\s*\\(\\s*(day|tag)\\s*\\)"
   },
   "5": {
    "erwartetEN": "^(Day: Tuesday|Tag: Dienstag)\\s*$[\\s\\S]*^(Price: 4 euros|Preis: 4 Euro)\\s*$"
   },
   "6": {
    "erwartetEN": "^(Day: Friday|Tag: Freitag)\\s*$[\\s\\S]*^(Price: 10 euros|Preis: 10 Euro)\\s*$"
   },
   "7": {
    "erwartetEN": "^(Price: 4 euros|Preis: 4 Euro)\\s*$"
   },
   "8": {
    "erwartetEN": "^(Day: Sunday|Tag: Sonntag)\\s*$[\\s\\S]*^(Price: 6 euros|Preis: 6 Euro)\\s*$"
   },
   "9": {
    "erwartetEN": "^(Day: Monday|Tag: Montag)\\s*$[\\s\\S]*^(Price: 10 euros|Preis: 10 Euro)\\s*$"
   },
   "10": {
    "erwartetEN": "^(Price: 0 euros|Preis: 0 Euro)\\s*$"
   },
   "11": {
    "erwartetEN": "^(Day: unknown|Tag: unbekannt)\\s*$"
   },
   "12": {
    "erwartetEN": "^(Day: (Tuesday|Wednesday)|Tag: (Dienstag|Mittwoch))\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "if\\s*\\(\\s*(age|alter)\\s*>=\\s*18\\s*&&\\s*(age|alter)\\s*<\\s*65\\s*\\)",
     "std::cout\\s*<<\\s*\"(Adult|Erwachsen)\""
    ]
   }
  }
 },
 "cp07": {
  "checks": {
   "1": {
    "erwartetEN": "^(Months|Monate): 4\\s*$[\\s\\S]*^(Saved: 200 euros|Erspart: 200 Euro)\\s*$"
   },
   "2": {
    "erwartetEN": "^(Months|Monate): 5\\s*$[\\s\\S]*^(Saved: 300 euros|Erspart: 300 Euro)\\s*$"
   },
   "3": {
    "erwartetEN": "^(Months|Monate): 1\\s*$[\\s\\S]*^(Saved: 80 euros|Erspart: 80 Euro)\\s*$"
   },
   "4": {
    "erwartetEN": "^(With this rate you will never reach the goal|Mit dieser Rate erreichst du das Ziel nie)\\.\\s*$"
   },
   "5": {
    "erwartetEN": "^(With this rate you will never reach the goal|Mit dieser Rate erreichst du das Ziel nie)\\.\\s*$"
   },
   "6": {
    "erwartetEN": "^(Months|Monate):"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "while\\s*\\(\\s*(sum|summe)\\s*<\\s*100\\s*\\)\\s*\\{",
     "(sum|summe)\\s*(\\+=\\s*10|=\\s*(sum|summe)\\s*\\+\\s*10)\\s*;",
     "\\}"
    ]
   }
  }
 },
 "cp09": {
  "checks": {
   "0": {
    "musterEN": "\\bvoid\\s+(divider|trennlinie)\\s*\\(\\s*\\)\\s*\\{"
   },
   "1": {
    "musterEN": "\\bvoid\\s+(title|titel)\\s*\\(\\s*\\)\\s*\\{"
   },
   "2": {
    "musterEN": "\\bint\\s+(optionCount|anzahlOptionen)\\s*\\(\\s*\\)\\s*\\{[^}]*\\breturn\\b"
   },
   "3": {
    "musterEN": "(^|[^\\w])(divider|trennlinie)\\s*\\(\\s*\\)\\s*;"
   },
   "6": {
    "musterEN": "<<\\s*(optionCount|anzahlOptionen)\\s*\\(\\s*\\)"
   },
   "7": {
    "erwartetEN": "^-{20}\\s*$\\s*^(Welcome to the game menu!|Willkommen im Spielmenü!)\\s*$\\s*^-{20}\\s*$\\s*^1\\) (New game|Neues Spiel)\\s*$\\s*^2\\) (Load game|Spiel laden)\\s*$\\s*^3\\) (Quit|Beenden)\\s*$\\s*^(Options|Optionen): 3\\s*$\\s*^-{20}\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "int\\s+(doubled|doppelt)\\s*\\(\\s*int\\s+x\\s*\\)\\s*\\{",
     "return\\s+x\\s*\\*\\s*2\\s*;",
     "\\}"
    ]
   }
  }
 },
 "cp10": {
  "checks": {
   "0": {
    "musterEN": "\\bint\\s+(larger|groesser)\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)"
   },
   "1": {
    "musterEN": "\\bdouble\\s+(average|durchschnitt)\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)"
   },
   "2": {
    "musterEN": "\\bvoid\\s+(swap|tauschen)\\s*\\(\\s*int\\s*&\\s*\\w+\\s*,\\s*int\\s*&\\s*\\w+\\s*\\)"
   },
   "3": {
    "musterEN": "\\b(swap|tauschen)\\s*\\(\\s*a\\s*,\\s*b\\s*\\)\\s*;"
   },
   "4": {
    "erwartetEN": "^(Larger number|Größere Zahl): 9\\s*$[\\s\\S]*^(Average|Durchschnitt): 6\\.5\\s*$[\\s\\S]*^(After swapping|Nach dem Tauschen): a = 9, b = 4\\s*$"
   },
   "5": {
    "erwartetEN": "^(Larger number|Größere Zahl): 10\\s*$[\\s\\S]*^(Average|Durchschnitt): 6\\.5\\s*$[\\s\\S]*^(After swapping|Nach dem Tauschen): a = 3, b = 10\\s*$"
   },
   "6": {
    "erwartetEN": "^(Larger number|Größere Zahl): 5\\s*$[\\s\\S]*^(Average|Durchschnitt): 5\\s*$[\\s\\S]*^(After swapping|Nach dem Tauschen): a = 5, b = 5\\s*$"
   },
   "7": {
    "erwartetEN": "^(Average|Durchschnitt): 2\\.5\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "void\\s+(doubleIt|verdoppeln)\\s*\\(\\s*int\\s*&\\s*(\\w+)\\s*\\)\\s*\\{",
     "(\\w+)\\s*(\\*=\\s*2|=\\s*\\1\\s*\\*\\s*2)\\s*;",
     "\\}"
    ]
   }
  }
 },
 "cp11": {
  "checks": {
   "2": {
    "erwartetEN": "^(Average|Durchschnitt): 21\\s*$[\\s\\S]*^(Warmest day: 4 \\(25 degrees\\)|Wärmster Tag: 4 \\(25 Grad\\))\\s*$[\\s\\S]*^(Days above 20 degrees|Tage über 20 Grad): 4\\s*$"
   },
   "3": {
    "erwartetEN": "^(Average|Durchschnitt): 11\\s*$[\\s\\S]*^(Warmest day: 4 \\(13 degrees\\)|Wärmster Tag: 4 \\(13 Grad\\))\\s*$[\\s\\S]*^(Days above 20 degrees|Tage über 20 Grad): 0\\s*$"
   },
   "4": {
    "erwartetEN": "^(Average|Durchschnitt): 19\\.5714\\s*$[\\s\\S]*^(Warmest day: 2 \\(22 degrees\\)|Wärmster Tag: 2 \\(22 Grad\\))\\s*$[\\s\\S]*^(Days above 20 degrees|Tage über 20 Grad): 3\\s*$"
   },
   "5": {
    "erwartetEN": "^(Warmest day: 1 \\(30 degrees\\)|Wärmster Tag: 1 \\(30 Grad\\))\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "int\\s+(values|werte)\\s*\\[\\s*3?\\s*\\]\\s*=\\s*\\{\\s*4\\s*,\\s*8\\s*,\\s*15\\s*\\}\\s*;"
    ]
   }
  }
 },
 "cp12": {
  "stdinEN": "Milk\nBread\nApples\ndone",
  "checks": {
   "3": {
    "eingabeEN": "Milk\nBread\nApples\ndone",
    "erwartetEN": "^(Items|Artikel): 3\\s*$\\s*^1\\. Milk\\s*$\\s*^2\\. Bread\\s*$\\s*^3\\. Apples\\s*$"
   },
   "4": {
    "eingabeEN": "done",
    "erwartetEN": "^(Items|Artikel): 0\\s*$[\\s\\S]*^(The list is empty|Die Liste ist leer)\\.\\s*$"
   },
   "5": {
    "eingabeEN": "Tea\ndone\nCoffee",
    "erwartetEN": "^(Items|Artikel): 1\\s*$\\s*^1\\. Tea\\s*$"
   },
   "6": {
    "eingabeEN": "Tea\ndone\nCoffee",
    "erwartetEN": "Coffee"
   },
   "7": {
    "eingabeEN": "Juice\nWater",
    "erwartetEN": "^(Items|Artikel): 2\\s*$\\s*^1\\. Juice\\s*$\\s*^2\\. Water\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "(numbers|zahlen)\\.push_back\\s*\\(\\s*4\\s*\\)\\s*;"
    ]
   }
  }
 },
 "cp13": {
  "checks": {
   "4": {
    "erwartetEN": "^(Initials|Initialen): A\\.L\\.\\s*$\\s*^(Username|Benutzername): ada\\.lovelace\\s*$\\s*^(Length|Länge): 12\\s*$\\s*^(Code|Kürzel): LOV\\s*$"
   },
   "5": {
    "erwartetEN": "^(Initials|Initialen): A\\.T\\.\\s*$\\s*^(Username|Benutzername): alan\\.turing\\s*$\\s*^(Length|Länge): 11\\s*$\\s*^(Code|Kürzel): TUR\\s*$"
   },
   "6": {
    "erwartetEN": "^(Username|Benutzername): max\\.muster\\s*$[\\s\\S]*^(Code|Kürzel): MUS\\s*$"
   },
   "7": {
    "erwartetEN": "^(Initials|Initialen): B\\.L\\.\\s*$\\s*^(Username|Benutzername): bo\\.li\\s*$\\s*^(Length|Länge): 5\\s*$\\s*^(Code|Kürzel): LI\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "std::string\\s+(shortText|kurz)\\s*=\\s*text\\.substr\\s*\\(\\s*0\\s*,\\s*3\\s*\\)\\s*;"
    ]
   }
  }
 },
 "cp14": {
  "checks": {
   "4": {
    "erwartetEN": "^(Place|Platz) 1: 980\\s*$\\s*^(Place|Platz) 2: 720\\s*$\\s*^(Place|Platz) 3: 510\\s*$\\s*^(Is 720 included\\? yes|Ist 720 dabei\\? ja)\\s*$\\s*^(How often|Wie oft): 1\\s*$"
   },
   "5": {
    "erwartetEN": "^(Place|Platz) 1: 100\\s*$\\s*^(Place|Platz) 2: 50\\s*$\\s*^(Is 75 included\\? no|Ist 75 dabei\\? nein)\\s*$\\s*^(How often|Wie oft): 0\\s*$"
   },
   "6": {
    "erwartetEN": "^(Place|Platz) 3"
   },
   "7": {
    "erwartetEN": "^(Place|Platz) 1: 200\\s*$\\s*^(Place|Platz) 2: 200\\s*$\\s*^(Place|Platz) 3: 200\\s*$\\s*^(Is 200 included\\? yes|Ist 200 dabei\\? ja)\\s*$\\s*^(How often|Wie oft): 3\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "std::sort\\s*\\(\\s*(numbers|zahlen)\\.begin\\s*\\(\\s*\\)\\s*,\\s*(numbers|zahlen)\\.end\\s*\\(\\s*\\)\\s*\\)\\s*;"
    ]
   }
  }
 },
 "cp15": {
  "stdinEN": "the dog and the ball and the",
  "checks": {
   "3": {
    "eingabeEN": "the dog and the ball and the",
    "erwartetEN": "^and: 2\\s*$\\s*^ball: 1\\s*$\\s*^dog: 1\\s*$\\s*^the: 3\\s*$\\s*^(Different words|Verschiedene Wörter): 4\\s*$\\s*^(Most frequent word|Häufigstes Wort): the \\(3\\)\\s*$"
   },
   "4": {
    "erwartetEN": "^a: 2\\s*$\\s*^b: 2\\s*$\\s*^(Different words|Verschiedene Wörter): 2\\s*$\\s*^(Most frequent word|Häufigstes Wort): a \\(2\\)\\s*$"
   },
   "5": {
    "eingabeEN": "red\nblue red\ngreen",
    "erwartetEN": "^blue: 1\\s*$\\s*^green: 1\\s*$\\s*^red: 2\\s*$\\s*^(Different words|Verschiedene Wörter): 3\\s*$"
   },
   "6": {
    "eingabeEN": "one",
    "erwartetEN": "^one: 1\\s*$\\s*^(Different words|Verschiedene Wörter): 1\\s*$\\s*^(Most frequent word|Häufigstes Wort): one \\(1\\)\\s*$"
   }
  },
  "quiz": {
   "4": {
    "pruefenEN": [
     "std::map\\s*<\\s*std::string\\s*,\\s*int\\s*>\\s+(pointsOf|punkte_von)\\s*;",
     "(pointsOf|punkte_von)\\s*\\[\\s*\"Ada\"\\s*\\]\\s*=\\s*3\\s*;"
    ]
   }
  }
 }
});
